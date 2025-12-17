/**
 * Docs Routes - API para exploracao de documentacao
 *
 * Aligned with n8n workflow (workflows/docs.json)
 * All responses follow: { code: 200, data: T } or { code: 4XX, message: string }
 *
 * Multi-library support via ?lib=xxx parameter
 *
 * Endpoints:
 * - GET /config - Retorna configuracao com bibliotecas
 * - GET /libraries - Retorna lista de bibliotecas disponiveis
 * - GET /tree?lib=xxx - Retorna arvore hierarquica de documentos
 * - GET /tags?lib=xxx - Retorna lista de tags
 * - GET /content?lib=xxx - Retorna conteudo de um arquivo .md
 * - GET /resolve?lib=xxx - Resolve link por proximidade
 * - GET /search?lib=xxx - Busca full-text nos documentos
 * - GET /files/by-tag?lib=xxx&tag=xxx - Busca arquivos por tag
 *
 * Sync endpoints:
 * - GET /sync/status?lib=xxx - Status da sincronizacao
 * - POST /sync/trigger?lib=xxx - Disparar sincronizacao manual
 * - GET /sync/progress?lib=xxx - Progresso do sync em andamento
 * - POST /index/rebuild?lib=xxx - Reconstruir indice local
 */

import { Router, Request, Response } from 'express';
import { docsService } from '../services/docs.service.js';
import { docsSyncService } from '../services/docs-sync.service.js';
import { docsIndexService } from '../services/docs-index.service.js';

const router = Router();

// ============================================
// CONFIG & LIBRARIES ENDPOINTS
// ============================================

/**
 * GET /api/1/docs/config
 * Retorna configuracao completa com bibliotecas
 * Usa token do request para buscar bibliotecas do backbone
 */
router.get('/config', async (req: Request, res: Response) => {
  try {
    const token = (req as any).token;
    const config = await docsService.getConfigWithLibraries(token);
    res.json({ code: 200, data: config });
  } catch (error) {
    console.error('Docs: Error getting config:', error);
    res.status(500).json({ code: 500, message: 'Failed to get docs config' });
  }
});

/**
 * GET /api/1/docs/libraries
 * Retorna lista de bibliotecas disponiveis
 * Usa token do request para buscar bibliotecas do backbone
 */
router.get('/libraries', async (req: Request, res: Response) => {
  try {
    const token = (req as any).token;
    const libraries = await docsService.getLibraries(token);
    res.json({ code: 200, data: libraries });
  } catch (error) {
    console.error('Docs: Error getting libraries:', error);
    res.status(500).json({ code: 500, message: 'Failed to get libraries' });
  }
});

// ============================================
// TREE & TAGS ENDPOINTS
// ============================================

/**
 * GET /api/1/docs/tree?lib=xxx
 * Retorna arvore hierarquica de documentos
 */
router.get('/tree', async (req: Request, res: Response) => {
  try {
    const { lib } = req.query as { lib?: string };
    const tree = await docsService.getTree(lib);
    res.json({ code: 200, data: tree });
  } catch (error) {
    console.error('Docs: Error getting tree:', error);
    res.status(500).json({ code: 500, message: 'Failed to get tree' });
  }
});

/**
 * GET /api/1/docs/tags?lib=xxx
 * Retorna lista de tags disponiveis na biblioteca
 */
router.get('/tags', async (req: Request, res: Response) => {
  try {
    const { lib } = req.query as { lib?: string };
    const tags = await docsService.getTagsList(lib);
    res.json({ code: 200, data: tags });
  } catch (error) {
    console.error('Docs: Error getting tags:', error);
    res.status(500).json({ code: 500, message: 'Failed to get tags' });
  }
});

// ============================================
// CONTENT ENDPOINTS
// ============================================

/**
 * GET /api/1/docs/content?lib=xxx
 * Query params:
 *   - lib: Biblioteca (opcional)
 *   - folder + filename: Path tradicional (folder/filename.md)
 *   - slug: Slug da URL (alternativa a folder+filename)
 * Retorna conteudo de um arquivo .md
 */
router.get('/content', async (req: Request, res: Response) => {
  const { lib, folder = '', filename, slug } = req.query as {
    lib?: string;
    folder?: string;
    filename?: string;
    slug?: string;
  };

  let resolvedFolder = folder;
  let resolvedFilename = filename;
  let path = '';

  // Se slug foi fornecido, resolve para path real
  if (slug) {
    try {
      const file = await docsIndexService.getFileBySlug(slug, lib);
      if (!file) {
        return res.status(404).json({
          code: 404,
          message: `Document not found for slug: ${slug}`,
          slug,
        });
      }
      resolvedFolder = file.folder;
      resolvedFilename = `${file.name}${file.extension}`;
      path = file.path;
    } catch (error) {
      console.error(`Docs: Error resolving slug [${slug}]:`, error);
      return res.status(500).json({ code: 500, message: 'Failed to resolve slug' });
    }
  } else {
    if (!resolvedFilename) {
      return res.status(400).json({ code: 400, message: 'Parameter filename or slug is required' });
    }
    path = resolvedFolder ? `${resolvedFolder}/${resolvedFilename}` : resolvedFilename;
  }

  try {
    const content = await docsService.getContent(resolvedFolder, resolvedFilename, lib);
    res.json({ code: 200, data: content });
  } catch (error) {
    const err = error as Error & { code?: number };
    console.error(`Docs: Error getting content [${path}]:`, err.message);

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
 * GET /api/1/docs/slug?lib=xxx&slug=xxx
 * Resolve um slug para o path real do arquivo
 * Retorna { path, slug, folder, filename }
 */
router.get('/slug', async (req: Request, res: Response) => {
  const { lib, slug } = req.query as { lib?: string; slug?: string };

  if (!slug) {
    return res.status(400).json({ code: 400, message: 'Parameter slug is required' });
  }

  try {
    const file = await docsIndexService.getFileBySlug(slug, lib);
    if (!file) {
      return res.status(404).json({
        code: 404,
        message: `Document not found for slug: ${slug}`,
        slug,
      });
    }

    res.json({
      code: 200,
      data: {
        path: file.path,
        slug: file.slug,
        folder: file.folder,
        filename: `${file.name}${file.extension}`,
        title: file.title,
      },
    });
  } catch (error) {
    console.error(`Docs: Error resolving slug [${slug}]:`, error);
    res.status(500).json({ code: 500, message: 'Failed to resolve slug' });
  }
});

/**
 * GET /api/1/docs/resolve?lib=xxx
 * Query params:
 *   - lib: Biblioteca para buscar (opcional)
 *   - target: Nome do arquivo buscado (ex: "README") - required
 *   - context: Caminho do documento atual (ex: "A/B/doc.md") - optional
 *
 * Resolve link [[NomeArquivo]] para o arquivo mais proximo do contexto.
 */
router.get('/resolve', async (req: Request, res: Response) => {
  try {
    const { lib, target, context } = req.query as { lib?: string; target?: string; context?: string };

    if (!target) {
      return res.status(400).json({ code: 400, message: 'Parameter target is required' });
    }

    const result = await docsService.resolve(target, context, lib);
    res.json({ code: 200, data: result });
  } catch (error) {
    console.error('Docs: Error resolving file:', error);
    res.status(500).json({ code: 500, message: 'Failed to resolve file' });
  }
});

/**
 * GET /api/1/docs/search?lib=xxx
 * Query params: lib, q (query string, min 2 chars), limit (default 20)
 * Retorna resultados de busca full-text na biblioteca
 */
router.get('/search', async (req: Request, res: Response) => {
  try {
    const { lib, q, limit = '20' } = req.query as { lib?: string; q?: string; limit?: string };

    if (!q || q.length < 2) {
      return res.status(400).json({ code: 400, message: 'Parameter q is required (minimum 2 characters)' });
    }

    const results = await docsService.searchDocs(q, parseInt(limit, 10), lib);
    res.json({ code: 200, data: results });
  } catch (error) {
    console.error('Docs: Error searching:', error);
    res.status(500).json({ code: 500, message: 'Failed to search' });
  }
});

/**
 * GET /api/1/docs/files/by-tag?lib=xxx&tag=xxx
 * Retorna arquivos que possuem determinada tag
 */
router.get('/files/by-tag', async (req: Request, res: Response) => {
  try {
    const { lib, tag } = req.query as { lib?: string; tag?: string };

    if (!tag) {
      return res.status(400).json({ code: 400, message: 'Parameter tag is required' });
    }

    const results = await docsService.searchByTag(tag, lib);
    res.json({ code: 200, data: results });
  } catch (error) {
    console.error('Docs: Error searching by tag:', error);
    res.status(500).json({ code: 500, message: 'Failed to search by tag' });
  }
});

// ============================================
// SYNC ENDPOINTS
// ============================================

/**
 * GET /api/1/docs/sync/status?lib=xxx
 * Retorna status da sincronizacao da biblioteca
 * Sempre retorna 200 com info - erros sao tratados como status 'unknown'
 */
router.get('/sync/status', async (req: Request, res: Response) => {
  try {
    const { lib } = req.query as { lib?: string };
    const status = await docsSyncService.getSyncStatus(lib);
    res.json({ code: 200, data: status });
  } catch (error) {
    console.error('Docs: Error getting sync status:', error);
    res.json({
      code: 200,
      data: {
        status: 'unknown',
        lastSync: null,
        localVersion: null,
        backboneVersion: null,
        pendingChanges: 0,
        errorMessage: 'Could not determine sync status',
      },
    });
  }
});

/**
 * POST /api/1/docs/sync/trigger?lib=xxx
 * Dispara sincronizacao manual da biblioteca
 * Body: { force?: boolean }
 *
 * Response codes:
 * - 200 status=started: Sync iniciado em background
 * - 200 status=already_running: Ja existe sync em andamento
 * - 200 status=not_needed: Docs ja estao atualizados
 * - 200 status=disabled: Sync desabilitado (nao eh erro)
 * - 200 status=backbone_offline: Backbone nao disponivel (nao eh erro)
 */
router.post('/sync/trigger', async (req: Request, res: Response) => {
  try {
    const { lib } = req.query as { lib?: string };
    const { force = false } = (req.body || {}) as { force?: boolean };

    // Verifica se sync esta habilitado
    if (!docsSyncService.isEnabled()) {
      return res.json({
        code: 200,
        data: {
          status: 'disabled',
          message: 'Sync is disabled. Set DOCS_SYNC_ENABLED=true to enable.',
          canRetry: false,
        },
      });
    }

    // Verifica se ja esta sincronizando
    const progress = docsSyncService.getSyncProgress(lib);
    if (progress.phase !== 'idle') {
      return res.json({
        code: 200,
        data: {
          status: 'already_running',
          message: 'Sync is already in progress',
          progress,
          canRetry: false,
        },
      });
    }

    // Se nao forcar, verifica se precisa sync
    if (!force) {
      try {
        const versionCheck = await docsSyncService.checkVersion(lib);

        if (versionCheck.remote === null) {
          return res.json({
            code: 200,
            data: {
              status: 'backbone_offline',
              message: 'Cannot connect to backbone. Documentation sync unavailable.',
              localVersion: versionCheck.local,
              canRetry: true,
            },
          });
        }

        if (!versionCheck.needsSync) {
          return res.json({
            code: 200,
            data: {
              status: 'not_needed',
              message: 'Documentation is already up to date',
              localVersion: versionCheck.local,
              remoteVersion: versionCheck.remote,
              canRetry: false,
            },
          });
        }
      } catch {
        return res.json({
          code: 200,
          data: {
            status: 'backbone_offline',
            message: 'Cannot connect to backbone. Try again later.',
            canRetry: true,
          },
        });
      }
    }

    // Inicia sync em background
    const syncPromise = docsSyncService.executeSync({ force, library: lib });

    res.json({
      code: 200,
      data: {
        status: 'started',
        message: force ? 'Force sync started in background' : 'Sync started in background',
        library: lib,
        canRetry: false,
      },
    });

    syncPromise.then(result => {
      if (result.success) {
        console.log(`Docs sync [${lib || 'default'}] completed:`, {
          downloaded: result.downloaded,
          updated: result.updated,
          deleted: result.deleted,
          duration: result.duration,
        });
      } else {
        console.warn(`Docs sync [${lib || 'default'}] completed with errors:`, result.errors);
      }
    }).catch(err => {
      console.error(`Docs sync [${lib || 'default'}] failed:`, err);
    });

  } catch (error) {
    console.error('Docs: Unexpected error triggering sync:', error);
    res.json({
      code: 200,
      data: {
        status: 'error',
        message: 'An unexpected error occurred. Please try again.',
        canRetry: true,
      },
    });
  }
});

/**
 * GET /api/1/docs/sync/progress?lib=xxx
 * Retorna progresso do sync em andamento
 */
router.get('/sync/progress', (req: Request, res: Response) => {
  try {
    const { lib } = req.query as { lib?: string };
    const progress = docsSyncService.getSyncProgress(lib);
    res.json({ code: 200, data: progress });
  } catch (error) {
    console.error('Docs: Error getting sync progress:', error);
    res.status(500).json({ code: 500, message: 'Failed to get sync progress' });
  }
});

// ============================================
// INDEX ENDPOINTS
// ============================================

/**
 * POST /api/1/docs/index/rebuild?lib=xxx
 * Reconstroi o indice local a partir do filesystem
 */
router.post('/index/rebuild', async (req: Request, res: Response) => {
  try {
    const { lib } = req.query as { lib?: string };
    const startTime = Date.now();
    const index = await docsIndexService.rebuildIndex(lib);
    const duration = Date.now() - startTime;

    res.json({
      code: 200,
      data: {
        success: true,
        library: lib,
        filesIndexed: index.files.length,
        tagsFound: Object.keys(index.tagIndex).length,
        duration,
      },
    });
  } catch (error) {
    console.error('Docs: Error rebuilding index:', error);
    res.status(500).json({ code: 500, message: 'Failed to rebuild index' });
  }
});

/**
 * GET /api/1/docs/index/status?lib=xxx
 * Retorna informacoes sobre o indice local
 */
router.get('/index/status', async (req: Request, res: Response) => {
  try {
    const { lib } = req.query as { lib?: string };
    const index = await docsIndexService.loadIndex(lib);
    res.json({
      code: 200,
      data: {
        library: lib,
        version: index.version,
        lastSync: index.lastSync,
        syncStatus: index.syncStatus,
        generatedAt: index.generatedAt,
        fileCount: index.files.length,
        tagCount: Object.keys(index.tagIndex).length,
      },
    });
  } catch (error) {
    console.error('Docs: Error getting index status:', error);
    res.status(500).json({ code: 500, message: 'Failed to get index status' });
  }
});

export default router;
