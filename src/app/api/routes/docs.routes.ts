/**
 * Docs Routes - API para exploração de documentação
 *
 * Endpoints:
 * - GET /config - Retorna configuração (enabled, basePath)
 * - GET /menu - Retorna menu.json (navegação hierárquica)
 * - GET /tags - Retorna tags.json (filtros)
 * - GET /file - Retorna conteúdo de um arquivo .md
 * - GET /resolve?target=X&context=Y - Resolve link por proximidade
 * - GET /search - Busca full-text nos documentos
 */

import { Router, Request, Response } from 'express';
import { docsService } from '../services/docs.service.js';

const router = Router();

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
    res.status(500).json({ error: 'Failed to get docs config' });
  }
});

/**
 * GET /api/1/docs/menu
 * Retorna estrutura de navegação hierárquica (menu.json)
 */
router.get('/menu', async (_req: Request, res: Response) => {
  try {
    const menu = await docsService.getMenu();
    res.json(menu);
  } catch (error) {
    console.error('Docs: Error getting menu:', error);
    res.status(500).json({ error: 'Failed to get menu' });
  }
});

/**
 * GET /api/1/docs/tags
 * Retorna estrutura de tags para filtros (tags.json)
 */
router.get('/tags', async (_req: Request, res: Response) => {
  try {
    const tags = await docsService.getTags();
    res.json(tags);
  } catch (error) {
    console.error('Docs: Error getting tags:', error);
    res.status(500).json({ error: 'Failed to get tags' });
  }
});

/**
 * GET /api/1/docs/file
 * Query params: pasta, arquivo
 * Retorna conteúdo de um arquivo .md com frontmatter parseado
 */
router.get('/file', async (req: Request, res: Response) => {
  try {
    const { pasta = '', arquivo } = req.query as { pasta?: string; arquivo?: string };

    if (!arquivo) {
      return res.status(400).json({ error: 'Missing required parameter: arquivo' });
    }

    const doc = await docsService.getFile(pasta, arquivo);
    res.json(doc);
  } catch (error) {
    console.error('Docs: Error getting file:', error);
    if (error instanceof Error && error.message.includes('not found')) {
      return res.status(404).json({ error: 'File not found' });
    }
    res.status(500).json({ error: 'Failed to get file' });
  }
});

/**
 * GET /api/1/docs/resolve
 * Query params:
 *   - target: Nome do arquivo buscado (ex: "README")
 *   - context: Caminho do documento atual (ex: "A/B/doc.md") - opcional
 *
 * Resolve link [[NomeArquivo]] para o arquivo mais próximo do contexto.
 * Retorna lista ordenada por proximidade, com flag de desambiguação.
 */
router.get('/resolve', async (req: Request, res: Response) => {
  try {
    const { target, context } = req.query as { target?: string; context?: string };

    if (!target) {
      return res.status(400).json({ error: 'Missing required parameter: target' });
    }

    const result = await docsService.resolve(target, context);
    res.json(result);
  } catch (error) {
    console.error('Docs: Error resolving file:', error);
    res.status(500).json({ error: 'Failed to resolve file' });
  }
});

/**
 * GET /api/1/docs/search
 * Query params: q (query string), limit (default 20)
 * Retorna resultados de busca full-text
 */
router.get('/search', async (req: Request, res: Response) => {
  try {
    const { q, limit = '20' } = req.query as { q?: string; limit?: string };

    if (!q || q.length < 2) {
      return res.status(400).json({ error: 'Query must be at least 2 characters' });
    }

    const results = await docsService.search(q, parseInt(limit, 10));
    res.json({ results, total: results.length });
  } catch (error) {
    console.error('Docs: Error searching:', error);
    res.status(500).json({ error: 'Failed to search' });
  }
});

export default router;
