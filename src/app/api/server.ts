import express, { Express } from 'express';
import cookieParser from 'cookie-parser';
import { getMockDatabase, closeMockDatabase } from './config/mockDatabase.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import queryRouter from './routes/query.js';
import authRouter from './routes/auth.routes.js';
import docsRouter from './routes/docs.routes.js';
import journeyRouter from './routes/journey.routes.js';
import connectorsRouter from './routes/connectors.routes.js';
import { extractAuthToken } from './middleware/auth.middleware.js';
import { joinUrl } from './utils/url.js';
import { readFileSync, existsSync, mkdirSync, appendFileSync } from 'fs';
import { docsIndexService } from './services/docs-index.service.js';
import { docsSyncService } from './services/docs-sync.service.js';
import { fileURLToPath } from 'url';
import { dirname, join, resolve } from 'path';
import { config } from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Carrega .env da raiz do projeto (3 níveis acima: api/ -> app/ -> src/ -> raiz)
const envPath = resolve(__dirname, '../../../.env');
config({ path: envPath });

// Configuração do Backbone (n8n)
// BACKBONE_N8N_PREFIX inclui versão da API, ex: https://host.com/webhook/api/v1
const BACKBONE_PREFIX = process.env.BACKBONE_N8N_PREFIX || 'https://host.com/webhook/api/v1';
const N8N_CHAT_URL = joinUrl(BACKBONE_PREFIX, '/chat/completions');
const N8N_MODELS_URL = joinUrl(BACKBONE_PREFIX, '/models');
const N8N_SESSIONS_BASE = joinUrl(BACKBONE_PREFIX, '/sessions');
const N8N_SUGGESTIONS_URL = joinUrl(BACKBONE_PREFIX, '/suggestions');
const N8N_APIKEYS_BASE = joinUrl(BACKBONE_PREFIX, '/api-keys');

// Chat logging configuration
const LOG_CHAT_MESSAGES = process.env.LOG_CHAT_MESSAGES === 'true';
const LOG_CHAT_MESSAGES_FOLDER = process.env.LOG_CHAT_MESSAGES_FOLDER || './chatlogs';

// Debug: show chat logging config at startup
console.log(`📝 Chat Logging: ${LOG_CHAT_MESSAGES ? 'ENABLED' : 'DISABLED'}`);
console.log(`   Folder: ${LOG_CHAT_MESSAGES_FOLDER}`);
console.log(`   Resolved: ${resolve(__dirname, '../../../', LOG_CHAT_MESSAGES_FOLDER)}`);

/**
 * Append chat message to session log file
 * Format: === {actor}\n{content}\n\n
 */
function appendChatLog(sessionId: string, actor: 'human' | 'ai', content: string): void {
  console.log(`[ChatLog] appendChatLog called: enabled=${LOG_CHAT_MESSAGES}, actor=${actor}, sessionId=${sessionId}`);
  if (!LOG_CHAT_MESSAGES) return;

  try {
    const logDir = resolve(__dirname, '../../../', LOG_CHAT_MESSAGES_FOLDER);
    console.log(`[ChatLog] Writing to: ${logDir}/${sessionId}.log`);
    if (!existsSync(logDir)) {
      console.log(`[ChatLog] Creating directory: ${logDir}`);
      mkdirSync(logDir, { recursive: true });
    }

    const logFile = resolve(logDir, `${sessionId}.log`);
    const entry = `=== ${actor}\n${content}\n\n`;
    appendFileSync(logFile, entry, 'utf8');
    console.log(`[ChatLog] Written ${entry.length} bytes`);
  } catch (error) {
    console.error('[ChatLog] Erro ao gravar log:', error);
  }
}

// Log de debug para confirmar carregamento
console.log('='.repeat(50));
console.log('🔧 ENV Configuration');
console.log('='.repeat(50));
console.log(`📁 Loading .env from: ${envPath}`);
console.log(`🌍 NODE_ENV: ${process.env.NODE_ENV || 'not set'}`);
console.log(`🚪 API_PORT: ${process.env.API_PORT || 'not set (using default 5005)'}`);
console.log(`🤖 BACKBONE_PREFIX: ${BACKBONE_PREFIX}`);
console.log(`   ├─ Chat: ${N8N_CHAT_URL}`);
console.log(`   ├─ Models: ${N8N_MODELS_URL}`);
console.log(`   ├─ Sessions: ${N8N_SESSIONS_BASE}`);
console.log(`   └─ Suggestions: ${N8N_SUGGESTIONS_URL}`);
console.log('='.repeat(50) + '\n');

const app: Express = express();
const PORT = process.env.API_PORT || 5005;

// Middleware básico
app.use(cookieParser()); // Parse cookies from requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Global authentication middleware - protects all routes except public ones
const publicPaths = [
  '/api/health',
  '/api/version',
  '/api/1/auth/login',
  '/api/1/auth/refresh',
  '/api/1/auth/logout',
  '/api/1/auth/logout-all',
  '/api/1/journey', // Journey routes are public (onboarding docs)
];

app.use((req: any, res, next) => {
  // Skip authentication for non-API routes (static files)
  if (!req.path.startsWith('/api')) {
    return next();
  }

  // Skip authentication for public API paths
  if (publicPaths.some(path => req.path.startsWith(path))) {
    return next();
  }

  // Apply authentication to all protected routes
  return extractAuthToken(req, res, next);
});

// Version endpoint - para auto-update do client
app.get('/api/version', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const buildInfoPath = join(distPath, 'build-info.json');
    const buildInfo = JSON.parse(readFileSync(buildInfoPath, 'utf-8'));
    res.json({ buildTime: buildInfo.buildTime });
  } catch {
    // Em dev mode, o arquivo não existe
    res.json({ buildTime: '__DEV__' });
  }
});

// Session Manager endpoints - proxy para n8n Backbone
// GET /api/1/sessions - Listar sessões
app.get('/api/1/sessions', async (req: any, res) => {
  try {
    const token = req.token;
    if (!token) {
      return res.json({ code: 200, data: [] });
    }

    const response = await fetch(N8N_SESSIONS_BASE, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      // Retorna lista vazia silenciosamente
      return res.json({ code: 200, data: [] });
    }

    const data = await response.json();
    res.json(data);
  } catch {
    // Retorna lista vazia silenciosamente
    res.json({ code: 200, data: [] });
  }
});

// GET /api/1/sessions/info - Informações de uma sessão
app.get('/api/1/sessions/info', async (req: any, res) => {
  try {
    const token = req.token;
    const { sessionId } = req.query;

    if (!token || !sessionId) {
      return res.json({ code: 200, data: null });
    }

    const response = await fetch(`${N8N_SESSIONS_BASE}/info?sessionId=${sessionId}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      // Retorna null silenciosamente
      return res.json({ code: 200, data: null });
    }

    const data = await response.json();
    res.json(data);
  } catch {
    // Retorna null silenciosamente
    res.json({ code: 200, data: null });
  }
});

// GET /api/1/sessions/history - Histórico de uma sessão
app.get('/api/1/sessions/history', async (req: any, res) => {
  try {
    const token = req.token;
    const { sessionId } = req.query;

    if (!token || !sessionId) {
      return res.json({ code: 200, data: { history: [] } });
    }

    const response = await fetch(`${N8N_SESSIONS_BASE}/history?sessionId=${sessionId}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      // Retorna histórico vazio silenciosamente
      return res.json({ code: 200, data: { history: [] } });
    }

    const data = await response.json();
    res.json(data);
  } catch {
    // Retorna histórico vazio silenciosamente
    res.json({ code: 200, data: { history: [] } });
  }
});

// PATCH /api/1/sessions/update - Atualizar título da sessão
app.patch('/api/1/sessions/update', async (req: any, res) => {
  try {
    const token = req.token;
    const { sessionId, title } = req.body;

    if (!token || !sessionId || !title) {
      return res.json({ code: 200, success: false });
    }

    const response = await fetch(`${N8N_SESSIONS_BASE}/update`, {
      method: 'PATCH',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ sessionId, title }),
    });

    if (!response.ok) {
      return res.json({ code: 200, success: false });
    }

    const data = await response.json();
    res.json(data);
  } catch {
    res.json({ code: 200, success: false });
  }
});

// GET /api/1/sessions/search - Pesquisar sessões
app.get('/api/1/sessions/search', async (req: any, res) => {
  try {
    const token = req.token;
    const { q, limit, offset } = req.query;

    if (!token || !q) {
      return res.json({ code: 200, data: { searchQuery: q || '', match: false, matches: [] } });
    }

    const params = new URLSearchParams({ q: q as string });
    if (limit) params.append('limit', limit as string);
    if (offset) params.append('offset', offset as string);

    const response = await fetch(`${N8N_SESSIONS_BASE}/search?${params}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      return res.json({ code: 200, data: { searchQuery: q, match: false, matches: [] } });
    }

    const data = await response.json();

    // Normaliza resposta para formato esperado pelo frontend
    const rawMatches = data.data?.matches || data.matches || [];
    const validMatches = rawMatches.filter((m: any) => m.sessionId);

    res.json({
      code: 200,
      data: {
        searchQuery: q,
        match: validMatches.length > 0,
        matches: validMatches
      }
    });
  } catch {
    res.json({ code: 200, data: { searchQuery: '', match: false, matches: [] } });
  }
});

// DELETE /api/1/sessions/remove - Deletar sessão
app.delete('/api/1/sessions/remove', async (req: any, res) => {
  try {
    const token = req.token;
    const { sessionId } = req.body;

    if (!token || !sessionId) {
      return res.json({ code: 200, success: false });
    }

    const response = await fetch(`${N8N_SESSIONS_BASE}/remove`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ sessionId }),
    });

    if (!response.ok) {
      return res.json({ code: 200, success: false });
    }

    const data = await response.json();
    res.json(data);
  } catch {
    res.json({ code: 200, success: false });
  }
});

// =============================================================================
// API Keys Management - proxy para n8n Backbone
// =============================================================================

// GET /api/1/api-keys - Listar chaves do usuário
app.get('/api/1/api-keys', async (req: any, res) => {
  try {
    const token = req.token;
    if (!token) {
      return res.status(401).json({ code: 401, message: 'Token não encontrado' });
    }

    const response = await fetch(N8N_APIKEYS_BASE, {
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
    console.error('Erro ao listar API keys:', error);
    res.status(503).json({ code: 503, message: 'Serviço indisponível' });
  }
});

// POST /api/1/api-keys - Criar nova chave
app.post('/api/1/api-keys', async (req: any, res) => {
  try {
    const token = req.token;
    if (!token) {
      return res.status(401).json({ code: 401, message: 'Token não encontrado' });
    }

    const response = await fetch(N8N_APIKEYS_BASE, {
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
    res.status(201).json(data);
  } catch (error: any) {
    console.error('Erro ao criar API key:', error);
    res.status(503).json({ code: 503, message: 'Serviço indisponível' });
  }
});

// PATCH /api/1/api-keys - Atualizar chave
app.patch('/api/1/api-keys', async (req: any, res) => {
  try {
    const token = req.token;
    if (!token) {
      return res.status(401).json({ code: 401, message: 'Token não encontrado' });
    }

    const response = await fetch(N8N_APIKEYS_BASE, {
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
    console.error('Erro ao atualizar API key:', error);
    res.status(503).json({ code: 503, message: 'Serviço indisponível' });
  }
});

// DELETE /api/1/api-keys - Excluir chave
app.delete('/api/1/api-keys', async (req: any, res) => {
  try {
    const token = req.token;
    if (!token) {
      return res.status(401).json({ code: 401, message: 'Token não encontrado' });
    }

    const response = await fetch(N8N_APIKEYS_BASE, {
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
    console.error('Erro ao excluir API key:', error);
    res.status(503).json({ code: 503, message: 'Serviço indisponível' });
  }
});

// POST /api/1/api-keys/revoke - Revogar chave
app.post('/api/1/api-keys/revoke', async (req: any, res) => {
  try {
    const token = req.token;
    if (!token) {
      return res.status(401).json({ code: 401, message: 'Token não encontrado' });
    }

    const response = await fetch(`${N8N_APIKEYS_BASE}/revoke`, {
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
    console.error('Erro ao revogar API key:', error);
    res.status(503).json({ code: 503, message: 'Serviço indisponível' });
  }
});

// POST /api/1/api-keys/regenerate - Regenerar chave
app.post('/api/1/api-keys/regenerate', async (req: any, res) => {
  try {
    const token = req.token;
    if (!token) {
      return res.status(401).json({ code: 401, message: 'Token não encontrado' });
    }

    const response = await fetch(`${N8N_APIKEYS_BASE}/regenerate`, {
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
    console.error('Erro ao regenerar API key:', error);
    res.status(503).json({ code: 503, message: 'Serviço indisponível' });
  }
});

// Chat suggestions endpoint - proxy para n8n Backbone
app.get('/api/1/chat/suggestions', async (req: any, res) => {
  try {
    const token = req.token;

    const response = await fetch(N8N_SUGGESTIONS_URL, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
      },
    });

    if (!response.ok) {
      return res.status(response.status).json({
        error: 'Erro ao buscar sugestões do Backbone',
        status: response.status
      });
    }

    const data = await response.json();
    res.json(data);
  } catch (error: any) {
    console.error('Erro ao conectar com n8n suggestions endpoint:', error);
    res.status(503).json({
      error: 'Serviço temporariamente indisponível',
      message: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    const db = await getMockDatabase();
    // Simple ping to test connection
    await db.command({ ping: 1 });

    res.json({
      status: 'ok',
      database: 'mock_database (desenvolvimento sem MongoDB)',
      mode: 'mock',
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Interface para modelos configurados via env
interface EnvModel {
  id: string;
  object: string;
  created: number;
  owned_by: string;
  name: string;
  description: string;
  provider: string;
  metadata: {
    icon: string[];
    title: string;
    description: string;
  };
}

/**
 * Parse modelos de chat configurados via variáveis de ambiente
 *
 * Padrão: CHAT_MODEL_{ID}_{FIELD}
 * Onde {ID} é um identificador em MAIÚSCULAS (ex: FLEXIVEL, CUSTOM)
 *
 * Campos suportados:
 *   _ENABLED=true|false    - Ativa/desativa o modelo
 *   _ID=string             - ID real do modelo (default: {ID} em minúsculas)
 *   _TITLE=string          - Nome exibido no UI
 *   _DESCRIPTION=string    - Descrição do modelo
 *   _CREATED=timestamp     - Unix timestamp de criação
 *   _OWNED_BY=string       - Organização dona do modelo
 *   _METADATA_ICON=string  - Ícones separados por vírgula
 */
function parseEnvModels(): EnvModel[] {
  const envModels: Record<string, Record<string, string>> = {};

  // Agrupar variáveis por ID do modelo
  for (const [key, value] of Object.entries(process.env)) {
    const match = key.match(/^CHAT_MODEL_([A-Z0-9_]+)_(.+)$/);
    if (match && value) {
      const [, modelKey, field] = match;
      envModels[modelKey] ??= {};
      envModels[modelKey][field] = value;
    }
  }

  // Converter para EnvModel[] (apenas os habilitados)
  return Object.entries(envModels)
    .filter(([, fields]) => fields.ENABLED === 'true')
    .map(([key, fields]) => {
      const id = fields.ID || key.toLowerCase();
      const title = fields.TITLE || key.charAt(0) + key.slice(1).toLowerCase();
      const description = fields.DESCRIPTION?.replace(/^"|"$/g, '') || `Modelo ${id}`;
      const iconArray = fields.METADATA_ICON?.split(',').map(s => s.trim()) || [];

      return {
        id,
        object: 'model',
        created: parseInt(fields.CREATED) || Math.floor(Date.now() / 1000),
        owned_by: fields.OWNED_BY || 'env-config',
        name: title,
        description,
        provider: fields.OWNED_BY || 'env-config',
        metadata: {
          icon: iconArray,
          title,
          description
        }
      };
    });
}

// Models endpoint - proxy para n8n Backbone (autenticado)
app.get('/api/1/models', async (req: any, res) => {
  try {
    const token = req.token; // Extraído pelo middleware extractAuthToken

    if (!token) {
      return res.status(401).json({
        error: 'Token de autenticação não encontrado'
      });
    }

    const response = await fetch(N8N_MODELS_URL, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      return res.status(response.status).json({
        error: 'Erro ao buscar modelos do Backbone',
        status: response.status
      });
    }

    const data = await response.json();

    // Adapta formato n8n para formato esperado pelo frontend
    // n8n pode retornar: { object: "list", data: [{id, object, created, owned_by, metadata?}] }
    // Frontend espera: { models: [{id, name, description, metadata?}], default: "id" }

    // Fallback padrão para models sem metadata (seguindo padrão CODR Studio)
    const defaultMetadata: Record<string, { icon: string[]; title: string; description: string }> = {
      'chat': {
        icon: ['message-circle', 'fa-comment', 'mdi-message', 'luc-message-circle', 'emoji-message', '💬'],
        title: 'Chat',
        description: 'Conversa livre e interação direta com o assistente de IA.'
      },
      'assistente': {
        icon: ['sparkles', 'fa-magic', 'mdi-creation', 'luc-sparkles', 'emoji-sparkles', '✨'],
        title: 'Assistente',
        description: 'Assistente virtual para atendimento e suporte geral ao usuário.'
      },
      'analista': {
        icon: ['chart-bar', 'fa-chart-bar', 'mdi-chart-bar', 'luc-chart-bar', 'emoji-chart', '📊'],
        title: 'Analista de Dados',
        description: 'Especialista em consultas, métricas e análise de dados operacionais.'
      },
      'simulador': {
        icon: ['flask', 'fa-flask', 'mdi-flask', 'luc-flask-conical', 'emoji-flask', '🧪'],
        title: 'Simulador',
        description: 'Ferramenta para simulação de cenários e projeções operacionais.'
      },
    };

    const apiModels = (data.data || []).map((model: any) => {
      // Usa metadata do n8n se disponível, senão usa fallback padrão
      const metadata = model.metadata || defaultMetadata[model.id] || {
        icon: ['help-circle', 'fa-question-circle', 'mdi-help-circle', 'luc-help-circle', 'emoji-question', '❓'],
        title: model.id.charAt(0).toUpperCase() + model.id.slice(1),
        description: `Modelo ${model.id}`
      };

      return {
        id: model.id,
        name: metadata.title || model.id.charAt(0).toUpperCase() + model.id.slice(1),
        description: metadata.description || `Modelo ${model.id}`,
        provider: model.owned_by || 'codrstudio.dev',
        created: model.created,
        metadata: {
          icon: metadata.icon,
          title: metadata.title,
          description: metadata.description
        }
      };
    });

    // Mesclar modelos do env com modelos da API
    // Modelos do env têm prioridade (sobrescrevem se mesmo ID)
    const envModels = parseEnvModels();
    const envModelIds = new Set(envModels.map(m => m.id));
    const models = [
      ...envModels,
      ...apiModels.filter((m: any) => !envModelIds.has(m.id))
    ];

    res.json({
      models,
      default: models[0]?.id || 'assistente'
    });
  } catch (error: any) {
    console.error('Erro ao conectar com n8n models endpoint:', error);
    res.status(503).json({
      error: 'Serviço temporariamente indisponível',
      message: error.message
    });
  }
});

// Authentication routes (n8n Backbone proxy)
app.use('/api/1/auth', authRouter);

// Documentation Explorer routes (LYT)
// Condicionalmente habilitado via DOCS_ENABLED=true
if (process.env.DOCS_ENABLED === 'true') {
  app.use('/api/1/docs', docsRouter);
  console.log('📚 Docs routes enabled at /api/1/docs');
}

// Journey Onboarding routes
// Condicionalmente habilitado via VITE_JOURNEY_ENABLED=true
if (process.env.VITE_JOURNEY_ENABLED === 'true') {
  app.use('/api/1/journey', journeyRouter);
  console.log('🗺️  Journey routes enabled at /api/1/journey');
}

// Connectors Management routes (GitLab, etc.)
// Condicionalmente habilitado via CONNECTORS_ENABLED=true
if (process.env.CONNECTORS_ENABLED === 'true') {
  app.use('/api/1/connectors', connectorsRouter);
  console.log('🔌 Connectors routes enabled at /api/1/connectors');
}

// MongoDB Query Proxy with permissions validation
app.use('/api/query', queryRouter);

// Chat Streaming Proxy - relay n8n streaming to frontend
// Authentication is handled by global middleware
app.post('/api/chat/stream', async (req: any, res) => {
  const { sessionId, chatInput, model } = req.body;
  const token = req.token; // Extracted by extractAuthToken middleware

  // Helper para enviar erro em formato SSE como evento de chat
  const sendSSEError = (summary: string, details: string) => {
    const message = `<details>\n<summary>${summary}</summary>\n${details}\n</details>`;
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.write(`data: ${JSON.stringify({
      type: 'item',
      content: JSON.stringify({ type: 'block', text: message })
    })}\n\n`);
    res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
    res.end();
  };

  // Validação
  if (!sessionId || !chatInput) {
    return sendSSEError('Dados incompletos', 'Por favor, escreva uma mensagem para continuar.');
  }

  // Log human message (raw input)
  appendChatLog(sessionId, 'human', chatInput);

  try {
    // Log detalhado antes do fetch
    console.log('[Chat Stream] Iniciando request para n8n:', {
      url: N8N_CHAT_URL,
      sessionId,
      model,
      hasToken: !!token,
      tokenPreview: token ? `${token.substring(0, 20)}...` : 'null'
    });

    // Faz fetch para n8n
    // Repassa token de autenticação para n8n
    const n8nResponse = await fetch(N8N_CHAT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`, // Repassa token para n8n
      },
      body: JSON.stringify({
        sessionId,
        chatInput,
        ...(model && { model })  // Inclui o model se foi fornecido
      })
    });

    if (!n8nResponse.ok) {
      // Log interno para debug (não exposto ao usuário)
      console.error('[Chat Stream] Erro do backbone:', { status: n8nResponse.status });

      // Mensagens user-friendly por código de status
      if (n8nResponse.status === 401) {
        return sendSSEError('Sessão expirada', 'Faça login novamente para continuar.');
      } else if (n8nResponse.status === 429) {
        return sendSSEError('Muitas solicitações', 'Aguarde alguns segundos e tente novamente.');
      } else {
        return sendSSEError('Serviço indisponível', 'Não foi possível conectar ao assistente. Tente novamente em instantes.');
      }
    }

    console.log('[Chat Stream] Conexão com n8n estabelecida, iniciando streaming...');

    // Configura headers para streaming
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no'); // Disable nginx buffering

    // Emite "pensando" imediatamente para feedback ao usuário
    const thinkingPhrases = [
      'Analisando sua mensagem...',
      'Processando sua solicitação...',
      'Preparando resposta...',
      'Consultando informações...',
      'Organizando os dados...',
      'Verificando detalhes...',
      'Buscando a melhor resposta...',
      'Trabalhando nisso...',
      'Um momento...',
      'Elaborando resposta...'
    ];
    const thinkingMsg = thinkingPhrases[Math.floor(Math.random() * thinkingPhrases.length)];
    res.write(`data: ${JSON.stringify({
      type: 'item',
      content: JSON.stringify({ type: 'block', text: `<details open class="thinking">\n${thinkingMsg}\n</details>` })
    })}\n\n`);

    // Heartbeat: mantém conexão viva enquanto aguarda n8n (pode demorar horas)
    const heartbeatInterval = setInterval(() => {
      if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify({ type: 'ping', timestamp: Date.now() })}\n\n`);
      }
    }, 30000); // 30 segundos

    // Cleanup ao fechar conexão
    req.on('close', () => {
      clearInterval(heartbeatInterval);
      console.log('Client disconnected from stream');
    });

    // Faz relay do stream do n8n para o frontend
    if (n8nResponse.body) {
      const reader = n8nResponse.body.getReader();
      const decoder = new TextDecoder();
      let rawResponseAccumulator = ''; // Accumulate raw chunks for logging

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          rawResponseAccumulator += chunk; // Accumulate for logging
          res.write(chunk);

          // Nota: NÃO detectar "type":"end" pois cada nó do n8n envia seu próprio
          // "type":"end" quando termina. O stream termina quando done=true ou "type":"done".
          if (chunk.includes('"type":"done"')) {
            console.log('[ChatLog] Stream end detected via done event');
            break;
          }
        }

        // Log AI response (raw chunks exactly as received)
        appendChatLog(sessionId, 'ai', rawResponseAccumulator);

        clearInterval(heartbeatInterval);
        // SEMPRE enviar done antes de fechar, mesmo que n8n tenha fechado abruptamente
        res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
        res.end();
      } catch (streamError) {
        console.error('Stream relay error:', streamError);
        clearInterval(heartbeatInterval);
        if (!res.writableEnded) {
          const errorMsg = `<details>\n<summary>Erro na comunicação</summary>\nOcorreu um problema durante a conversa. Tente enviar sua mensagem novamente.\n</details>`;
          res.write(`data: ${JSON.stringify({
            type: 'item',
            content: JSON.stringify({ type: 'block', text: errorMsg })
          })}\n\n`);
          res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
          res.end();
        }
      }
    } else {
      clearInterval(heartbeatInterval);
      sendSSEError('Problema no processamento', 'Houve um problema ao processar sua mensagem. Tente novamente.');
    }
  } catch (error: any) {
    console.error('Erro no streaming:', error);
    if (!res.headersSent) {
      sendSSEError('Serviço indisponível', 'O serviço está temporariamente fora do ar. Tente novamente em instantes.');
    }
  }
});

// Serve static files from dist (Production)
const distPath = join(__dirname, '../dist');
app.use(express.static(distPath));

// Handle SPA routing - return index.html for all non-API routes
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    return res.sendFile(join(distPath, 'index.html'));
  }
  next();
});

// Error handlers (must be last)
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
async function startServer() {
  try {
    // Test database connection first
    await getMockDatabase();

    app.listen(PORT, () => {
      console.log(`\n🚀 API Server rodando em http://localhost:${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
      console.log(`🔐 Auth: http://localhost:${PORT}/api/1/auth/login`);
      console.log(`🔍 Mock Database Query Proxy: http://localhost:${PORT}/api/query`);
      console.log(`⚠️  MODO MOCK: Usando dados fictícios (sem MongoDB)\n`);

      // Initialize docs index and auto-sync after server starts
      initializeDocsSystem();
    });
  } catch (error) {
    console.error('❌ Falha ao iniciar servidor:', error);
    process.exit(1);
  }
}

/**
 * Initialize docs system: rebuild index and auto-sync if enabled
 */
async function initializeDocsSystem() {
  if (process.env.DOCS_ENABLED !== 'true') {
    return;
  }

  try {
    // Rebuild local index
    console.log('📚 Rebuilding docs index...');
    const index = await docsIndexService.rebuildIndex();
    console.log(`📚 Docs index ready: ${index.files.length} files indexed`);

    // Auto-sync if enabled
    if (process.env.DOCS_SYNC_ENABLED === 'true' && process.env.DOCS_SYNC_ON_STARTUP === 'true') {
      console.log('🔄 Checking for docs updates...');

      const versionCheck = await docsSyncService.checkVersion();

      if (versionCheck.needsSync) {
        console.log(`🔄 Docs update available: ${versionCheck.local || 'none'} -> ${versionCheck.remote}`);
        console.log('🔄 Starting background sync...');

        // Run sync in background
        docsSyncService.executeSync().then(result => {
          if (result.success) {
            console.log(`✅ Docs sync completed: ${result.downloaded} downloaded, ${result.updated} updated, ${result.deleted} deleted`);
          } else {
            console.warn(`⚠️ Docs sync completed with errors: ${result.failed} failed`);
            result.errors.forEach(err => console.warn(`   - ${err.path}: ${err.message}`));
          }
        }).catch(err => {
          console.error('❌ Docs sync failed:', err);
        });
      } else {
        console.log('✅ Docs are up to date');
      }
    }
  } catch (error) {
    // Non-fatal: docs system failure should NEVER block the app
    console.warn('⚠️ Docs system initialization failed (non-fatal):', error instanceof Error ? error.message : error);
    console.warn('   App continues running normally. Docs may be unavailable.');
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n⏳ Encerrando servidor...');
  await closeMockDatabase();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n⏳ Encerrando servidor...');
  await closeMockDatabase();
  process.exit(0);
});

startServer();
