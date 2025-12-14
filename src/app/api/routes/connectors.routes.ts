import { Router, Response } from 'express';
import { joinUrl } from '../utils/url.js';

const router = Router();

// Configuração do Backbone (n8n)
const BACKBONE_PREFIX = process.env.BACKBONE_N8N_PREFIX || 'https://host.com/webhook/api/v1';
const N8N_CONNECTORS_BASE = joinUrl(BACKBONE_PREFIX, '/connectors');

// =============================================================================
// Connectors Management - proxy para n8n Backbone
// =============================================================================
// API Format (n8n workflow):
// - GET  /connectors           - Lista todos os connectors
// - PATCH /connectors          - Upsert (body: { connector_name, access_token })
// - DELETE /connectors         - Remove (body: { connector_name })
// - POST /connectors/test      - Testa (body: { connector_name })
// =============================================================================

/**
 * GET /api/1/connectors
 * Lista status de todos os conectores disponíveis para o usuário
 *
 * Response: { code: 200, data: [{ name: "gitlab", access_token: "...xxx" | null }] }
 */
router.get('/', async (req: any, res: Response) => {
  try {
    const token = req.token;
    if (!token) {
      return res.status(401).json({ code: 401, message: 'Token não encontrado' });
    }

    const response = await fetch(N8N_CONNECTORS_BASE, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      return res.status(response.status).json(error);
    }

    const data = await response.json();
    res.json(data);
  } catch (error: any) {
    console.error('Erro ao listar conectores:', error);
    res.status(503).json({ code: 503, message: 'Serviço indisponível' });
  }
});

/**
 * PATCH /api/1/connectors
 * Conecta/atualiza token de um connector
 *
 * Body: { connector_name: "gitlab", access_token: "glpat-xxx" }
 * Response: { code: 200, message: "Token salvo com sucesso" }
 */
router.patch('/', async (req: any, res: Response) => {
  try {
    const token = req.token;
    if (!token) {
      return res.status(401).json({ code: 401, message: 'Token não encontrado' });
    }

    const response = await fetch(N8N_CONNECTORS_BASE, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(req.body),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      return res.status(response.status).json(error);
    }

    const data = await response.json();
    res.json(data);
  } catch (error: any) {
    console.error('Erro ao conectar:', error);
    res.status(503).json({ code: 503, message: 'Serviço indisponível' });
  }
});

/**
 * DELETE /api/1/connectors
 * Desconecta um connector (remove token)
 *
 * Body: { connector_name: "gitlab" }
 * Response: { code: 200, message: "Token removido" }
 */
router.delete('/', async (req: any, res: Response) => {
  try {
    const token = req.token;
    if (!token) {
      return res.status(401).json({ code: 401, message: 'Token não encontrado' });
    }

    const response = await fetch(N8N_CONNECTORS_BASE, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(req.body),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      return res.status(response.status).json(error);
    }

    const data = await response.json();
    res.json(data);
  } catch (error: any) {
    console.error('Erro ao desconectar:', error);
    res.status(503).json({ code: 503, message: 'Serviço indisponível' });
  }
});

/**
 * POST /api/1/connectors/test
 * Testa conexão de um connector
 *
 * Body: { connector_name: "gitlab" }
 * Response: { code: 200, data: { valid: true } }
 */
router.post('/test', async (req: any, res: Response) => {
  try {
    const token = req.token;
    if (!token) {
      return res.status(401).json({ code: 401, message: 'Token não encontrado' });
    }

    const response = await fetch(`${N8N_CONNECTORS_BASE}/test`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(req.body),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      return res.status(response.status).json(error);
    }

    const data = await response.json();
    res.json(data);
  } catch (error: any) {
    console.error('Erro ao testar conexão:', error);
    res.status(503).json({ code: 503, message: 'Serviço indisponível' });
  }
});

export default router;
