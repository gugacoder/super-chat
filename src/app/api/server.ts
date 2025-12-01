import express, { Express } from 'express';
import cookieParser from 'cookie-parser';
import { getMockDatabase, closeMockDatabase } from './config/mockDatabase.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import collectionsRouter from './routes/collections.js';
import queryRouter from './routes/query.js';
import authRouter from './routes/auth.routes.js';
import { extractAuthToken } from './middleware/auth.middleware.js';
import { joinUrl } from './utils/url.js';
import { readFileSync } from 'fs';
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

// Log de debug para confirmar carregamento
console.log('='.repeat(50));
console.log('🔧 ENV Configuration');
console.log('='.repeat(50));
console.log(`📁 Loading .env from: ${envPath}`);
console.log(`🌍 NODE_ENV: ${process.env.NODE_ENV || 'not set'}`);
console.log(`🚪 API_PORT: ${process.env.API_PORT || 'not set (using default 5005)'}`);
console.log(`🗄️  MONGO_URI: ${process.env.MONGO_URI ? '***configured***' : 'not set'}`);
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
  '/api/schema',
  '/api/1/auth/login',
  '/api/1/auth/refresh',
  '/api/1/auth/logout',
  '/api/1/auth/logout-all',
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
      return res.status(401).json({ error: 'Token de autenticação não encontrado' });
    }

    const response = await fetch(N8N_SESSIONS_BASE, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      return res.status(response.status).json({
        error: 'Erro ao buscar sessões',
        status: response.status
      });
    }

    const data = await response.json();
    res.json(data);
  } catch (error: any) {
    console.error('Erro ao conectar com n8n sessions endpoint:', error);
    res.status(503).json({ error: 'Serviço temporariamente indisponível', message: error.message });
  }
});

// GET /api/1/sessions/info - Informações de uma sessão
app.get('/api/1/sessions/info', async (req: any, res) => {
  try {
    const token = req.token;
    const { sessionId } = req.query;

    if (!token) {
      return res.status(401).json({ error: 'Token de autenticação não encontrado' });
    }
    if (!sessionId) {
      return res.status(400).json({ error: 'sessionId é obrigatório' });
    }

    const response = await fetch(`${N8N_SESSIONS_BASE}/info?sessionId=${sessionId}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      return res.status(response.status).json({
        error: 'Erro ao buscar informações da sessão',
        status: response.status
      });
    }

    const data = await response.json();
    res.json(data);
  } catch (error: any) {
    console.error('Erro ao conectar com n8n sessions/info endpoint:', error);
    res.status(503).json({ error: 'Serviço temporariamente indisponível', message: error.message });
  }
});

// GET /api/1/sessions/history - Histórico de uma sessão
app.get('/api/1/sessions/history', async (req: any, res) => {
  try {
    const token = req.token;
    const { sessionId } = req.query;

    if (!token) {
      return res.status(401).json({ error: 'Token de autenticação não encontrado' });
    }
    if (!sessionId) {
      return res.status(400).json({ error: 'sessionId é obrigatório' });
    }

    const response = await fetch(`${N8N_SESSIONS_BASE}/history?sessionId=${sessionId}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      return res.status(response.status).json({
        error: 'Erro ao buscar histórico da sessão',
        status: response.status
      });
    }

    const data = await response.json();
    res.json(data);
  } catch (error: any) {
    console.error('Erro ao conectar com n8n sessions/history endpoint:', error);
    res.status(503).json({ error: 'Serviço temporariamente indisponível', message: error.message });
  }
});

// PATCH /api/1/sessions/update - Atualizar título da sessão
app.patch('/api/1/sessions/update', async (req: any, res) => {
  try {
    const token = req.token;
    const { sessionId, title } = req.body;

    if (!token) {
      return res.status(401).json({ error: 'Token de autenticação não encontrado' });
    }
    if (!sessionId || !title) {
      return res.status(400).json({ error: 'sessionId e title são obrigatórios' });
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
      return res.status(response.status).json({
        error: 'Erro ao atualizar sessão',
        status: response.status
      });
    }

    const data = await response.json();
    res.json(data);
  } catch (error: any) {
    console.error('Erro ao conectar com n8n sessions/update endpoint:', error);
    res.status(503).json({ error: 'Serviço temporariamente indisponível', message: error.message });
  }
});

// GET /api/1/sessions/search - Pesquisar sessões
app.get('/api/1/sessions/search', async (req: any, res) => {
  try {
    const token = req.token;
    const { q, limit, offset } = req.query;

    if (!token) {
      return res.status(401).json({ error: 'Token de autenticação não encontrado' });
    }
    if (!q) {
      return res.status(400).json({ error: 'Parâmetro q (query) é obrigatório' });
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
      return res.status(response.status).json({
        error: 'Erro ao pesquisar sessões',
        status: response.status
      });
    }

    const data = await response.json();

    // Normaliza resposta para formato esperado pelo frontend
    // n8n retorna: { matches: [...] }
    // Frontend espera: { code: 200, data: { searchQuery, match, matches } }
    // IMPORTANTE: Filtra matches sem sessionId (dados incompletos da API)
    const validMatches = (data.matches || []).filter((m: any) => m.sessionId);

    const normalizedData = {
      code: 200,
      data: {
        searchQuery: q,
        match: validMatches.length > 0,
        matches: validMatches
      }
    };

    res.json(normalizedData);
  } catch (error: any) {
    console.error('Erro ao conectar com n8n sessions/search endpoint:', error);
    res.status(503).json({ error: 'Serviço temporariamente indisponível', message: error.message });
  }
});

// DELETE /api/1/sessions/remove - Deletar sessão
app.delete('/api/1/sessions/remove', async (req: any, res) => {
  try {
    const token = req.token;
    const { sessionId } = req.body;

    if (!token) {
      return res.status(401).json({ error: 'Token de autenticação não encontrado' });
    }
    if (!sessionId) {
      return res.status(400).json({ error: 'sessionId é obrigatório' });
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
      return res.status(response.status).json({
        error: 'Erro ao deletar sessão',
        status: response.status
      });
    }

    const data = await response.json();
    res.json(data);
  } catch (error: any) {
    console.error('Erro ao conectar com n8n sessions/remove endpoint:', error);
    res.status(503).json({ error: 'Serviço temporariamente indisponível', message: error.message });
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

// Schema endpoint - serve the schema.json for frontend form generation
app.get('/api/schema', (req, res) => {
  try {
    const schemaPath = join(__dirname, '../../ciaprime/model/schema.json');
    const schema = JSON.parse(readFileSync(schemaPath, 'utf-8'));
    res.json(schema);
  } catch (error: any) {
    res.status(500).json({
      error: 'Error loading schema',
      message: error.message
    });
  }
});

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

    const models = (data.data || []).map((model: any) => {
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
        provider: model.owned_by || 'ciacuidadores.com.br',
        created: model.created,
        metadata: {
          icon: metadata.icon,
          title: metadata.title,
          description: metadata.description
        }
      };
    });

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

// Collections CRUD routes
app.use('/api/collections', collectionsRouter);

// MongoDB Query Proxy with permissions validation
app.use('/api/query', queryRouter);

// Chat Streaming Proxy - relay n8n streaming to frontend
// Authentication is handled by global middleware
app.post('/api/chat/stream', async (req: any, res) => {
  const { sessionId, chatInput, model } = req.body;
  const token = req.token; // Extracted by extractAuthToken middleware

  // Helper para enviar erro em formato SSE amigável
  const sendSSEError = (message: string) => {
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
    return sendSSEError('Erro: sessionId e chatInput são obrigatórios.');
  }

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
      // Log detalhado do erro
      const errorBody = await n8nResponse.text().catch(() => 'unable to read body');
      console.error('[Chat Stream] Erro do n8n:', {
        status: n8nResponse.status,
        statusText: n8nResponse.statusText,
        body: errorBody.substring(0, 500), // Limita tamanho do body no log
        headers: Object.fromEntries(n8nResponse.headers.entries())
      });
      return sendSSEError(`Desculpe, não foi possível conectar ao assistente. (Erro ${n8nResponse.status})`);
    }

    console.log('[Chat Stream] Conexão com n8n estabelecida, iniciando streaming...');

    // Configura headers para streaming
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no'); // Disable nginx buffering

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

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          res.write(chunk);
        }
        clearInterval(heartbeatInterval);
        res.end();
      } catch (streamError) {
        console.error('Stream relay error:', streamError);
        clearInterval(heartbeatInterval);
        if (!res.writableEnded) {
          res.write(`data: ${JSON.stringify({
            type: 'item',
            content: JSON.stringify({ type: 'block', text: 'Ocorreu um erro durante a comunicação. Por favor, tente novamente.' })
          })}\n\n`);
          res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
          res.end();
        }
      }
    } else {
      clearInterval(heartbeatInterval);
      sendSSEError('Desculpe, houve um problema ao processar sua solicitação. Por favor, tente novamente.');
    }
  } catch (error: any) {
    console.error('Erro no streaming:', error);
    if (!res.headersSent) {
      sendSSEError('Desculpe, o serviço está temporariamente indisponível. Por favor, tente novamente em alguns instantes.');
    }
  }
});

// Serve static files from dist (Production)
const distPath = join(__dirname, '../dist');
app.use(express.static(distPath));

// Handle SPA routing - return index.html for all non-API routes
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
      console.log(`📋 Schema: http://localhost:${PORT}/api/schema`);
      console.log(`📁 Collections: http://localhost:${PORT}/api/collections/:collection`);
      console.log(`🔍 Mock Database Query Proxy: http://localhost:${PORT}/api/query`);
      console.log(`🔐 Permissões: http://localhost:${PORT}/api/query/permissions`);
      console.log(`⚠️  MODO MOCK: Usando dados fictícios (sem MongoDB)\n`);
    });
  } catch (error) {
    console.error('❌ Falha ao iniciar servidor:', error);
    process.exit(1);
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
