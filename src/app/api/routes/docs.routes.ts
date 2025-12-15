/**
 * Docs Routes - API para exploração de documentação
 *
 * Aligned with n8n workflow (wokflows/docs.json)
 * All responses follow: { code: 200, data: T } or { code: 4XX, message: string }
 *
 * Endpoints:
 * - GET /config - Retorna configuração (enabled, basePath)
 * - GET /tree - Retorna árvore hierárquica de documentos
 * - GET /tags - Retorna lista de tags
 * - GET /content - Retorna conteúdo de um arquivo .md
 * - GET /resolve - Resolve link por proximidade
 * - GET /search - Busca full-text nos documentos
 *
 * Legacy endpoints (FOLDER provider):
 * - GET /menu - Retorna menu.json (navegação hierárquica)
 * - GET /file - Alias para /content (deprecated)
 */

import { Router, Request, Response } from 'express';
import { docsService } from '../services/docs.service.js';

const router = Router();

/**
 * Extract auth token from cookies or Authorization header
 * Returns "Bearer {token}" format for n8n backbone
 */
function getAuthHeader(req: Request): string | undefined {
  const tokenFromCookie = req.cookies?.access_token;
  const tokenFromHeader = req.headers.authorization?.replace('Bearer ', '');
  const token = tokenFromCookie || tokenFromHeader;
  return token ? `Bearer ${token}` : undefined;
}

/**
 * GET /api/1/docs/config
 * Retorna se docs está habilitado e caminho base
 */
router.get('/config', (_req: Request, res: Response) => {
  try {
    const config = docsService.getConfig();
    res.json(config);
  } catch (error) {
    console.error('Docs: Error getting config:', error);
    res.status(500).json({ code: 500, message: 'Failed to get docs config' });
  }
});

/**
 * GET /api/1/docs/tree
 * Retorna árvore hierárquica de documentos
 */
router.get('/tree', async (req: Request, res: Response) => {
  try {
    const authHeader = getAuthHeader(req);
    const tree = await docsService.getTree(authHeader);
    res.json({ code: 200, data: tree });
  } catch (error) {
    console.error('Docs: Error getting tree:', error);
    res.status(500).json({ code: 500, message: 'Failed to get tree' });
  }
});

/**
 * GET /api/1/docs/menu (legacy, FOLDER provider)
 * Retorna estrutura de navegação hierárquica (menu.json)
 */
router.get('/menu', async (_req: Request, res: Response) => {
  try {
    const menu = await docsService.getMenu();
    res.json(menu);
  } catch (error) {
    console.error('Docs: Error getting menu:', error);
    res.status(500).json({ code: 500, message: 'Failed to get menu' });
  }
});

/**
 * GET /api/1/docs/tags
 * Retorna lista de tags disponíveis
 */
router.get('/tags', async (req: Request, res: Response) => {
  try {
    const authHeader = getAuthHeader(req);
    const tags = await docsService.getTagsList(authHeader);
    res.json({ code: 200, data: tags });
  } catch (error) {
    console.error('Docs: Error getting tags:', error);
    res.status(500).json({ code: 500, message: 'Failed to get tags' });
  }
});

/**
 * GET /api/1/docs/content
 * Query params: folder, filename (required)
 * Retorna conteúdo de um arquivo .md
 */
router.get('/content', async (req: Request, res: Response) => {
  const { folder = '', filename } = req.query as { folder?: string; filename?: string };
  const authHeader = getAuthHeader(req);

  if (!filename) {
    return res.status(400).json({ code: 400, message: 'Parameter filename is required' });
  }

  const path = folder ? `${folder}/${filename}` : filename;

  try {
    const content = await docsService.getContent(folder, filename, authHeader);
    res.json({ code: 200, data: content });
  } catch (error) {
    const err = error as Error & { code?: number };
    console.error(`Docs: Error getting content [${path}]:`, err.message);

    // Determina o código HTTP baseado no erro
    const httpCode = err.code || (err.message.includes('not found') ? 404 : 500);
    const message = err.message || 'Failed to get content';

    res.status(httpCode).json({
      code: httpCode,
      message,
      path,
    });
  }
});

/**
 * GET /api/1/docs/file (legacy alias for /content)
 * Query params: pasta, arquivo
 * @deprecated Use /content with folder, filename instead
 */
router.get('/file', async (req: Request, res: Response) => {
  try {
    const { pasta = '', arquivo, folder, filename } = req.query as {
      pasta?: string;
      arquivo?: string;
      folder?: string;
      filename?: string;
    };
    const authHeader = getAuthHeader(req);

    // Support both old and new parameter names
    const actualFolder = folder || pasta;
    const actualFilename = filename || arquivo;

    if (!actualFilename) {
      return res.status(400).json({ code: 400, message: 'Parameter filename is required' });
    }

    const content = await docsService.getContent(actualFolder, actualFilename, authHeader);
    res.json({ code: 200, data: content });
  } catch (error) {
    console.error('Docs: Error getting file:', error);
    if (error instanceof Error && error.message.includes('not found')) {
      return res.status(404).json({ code: 404, message: 'Document not found' });
    }
    res.status(500).json({ code: 500, message: 'Failed to get file' });
  }
});

/**
 * GET /api/1/docs/resolve
 * Query params:
 *   - target: Nome do arquivo buscado (ex: "README") - required
 *   - context: Caminho do documento atual (ex: "A/B/doc.md") - optional
 *
 * Resolve link [[NomeArquivo]] para o arquivo mais próximo do contexto.
 * Retorna lista ordenada por proximidade, com flag de desambiguação.
 */
router.get('/resolve', async (req: Request, res: Response) => {
  try {
    const { target, context } = req.query as { target?: string; context?: string };
    const authHeader = getAuthHeader(req);

    if (!target) {
      return res.status(400).json({ code: 400, message: 'Parameter target is required' });
    }

    const result = await docsService.resolve(target, context, authHeader);
    res.json({ code: 200, data: result });
  } catch (error) {
    console.error('Docs: Error resolving file:', error);
    res.status(500).json({ code: 500, message: 'Failed to resolve file' });
  }
});

/**
 * GET /api/1/docs/search
 * Query params: q (query string, min 2 chars), limit (default 20)
 * Retorna resultados de busca full-text
 */
router.get('/search', async (req: Request, res: Response) => {
  try {
    const { q, limit = '20' } = req.query as { q?: string; limit?: string };
    const authHeader = getAuthHeader(req);

    if (!q || q.length < 2) {
      return res.status(400).json({ code: 400, message: 'Parameter q is required (minimum 2 characters)' });
    }

    const results = await docsService.searchDocs(q, parseInt(limit, 10), authHeader);
    res.json({ code: 200, data: results });
  } catch (error) {
    console.error('Docs: Error searching:', error);
    res.status(500).json({ code: 500, message: 'Failed to search' });
  }
});

export default router;
