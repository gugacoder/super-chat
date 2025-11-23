import express, { Express } from 'express';
import cookieParser from 'cookie-parser';
import { getMockDatabase, closeMockDatabase } from './config/mockDatabase.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import collectionsRouter from './routes/collections.js';
import queryRouter from './routes/query.js';
import authRouter from './routes/auth.routes.js';
import { generalRateLimiter } from './middleware/rateLimit.middleware.js';
import { extractAuthToken } from './middleware/auth.middleware.js';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join, resolve } from 'path';
import { config } from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Carrega .env da raiz do projeto (3 níveis acima: api/ -> app/ -> src/ -> raiz)
const envPath = resolve(__dirname, '../../../.env');
config({ path: envPath });

// Log de debug para confirmar carregamento
console.log('='.repeat(50));
console.log('🔧 ENV Configuration');
console.log('='.repeat(50));
console.log(`📁 Loading .env from: ${envPath}`);
console.log(`🌍 NODE_ENV: ${process.env.NODE_ENV || 'not set'}`);
console.log(`🚪 API_PORT: ${process.env.API_PORT || 'not set (using default 5005)'}`);
console.log(`🗄️  MONGO_URI: ${process.env.MONGO_URI ? '***configured***' : 'not set'}`);
console.log(`🤖 N8N_CHAT_URL: ${process.env.N8N_CHAT_URL ? '***configured***' : 'not set'}`);
console.log('='.repeat(50) + '\n');

const app: Express = express();
const PORT = process.env.API_PORT || 5005;
const N8N_CHAT_URL = process.env.N8N_CHAT_URL || 'https://n8n.codrstudio.dev/webhook/ciacuidadores.com.br/v1/chat/completions';

// Middleware básico
app.use(cookieParser()); // Parse cookies from requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(generalRateLimiter);

// Global authentication middleware - protects all routes except public ones
const publicPaths = [
  '/api/health',
  '/api/schema',
  '/api/1/auth/login',
  '/api/1/auth/refresh',
  '/api/1/auth/logout',
  '/api/1/auth/logout-all',
];

app.use((req: any, res, next) => {
  // Skip authentication for public paths
  if (publicPaths.some(path => req.path.startsWith(path))) {
    return next();
  }

  // Apply authentication to all protected routes
  return extractAuthToken(req, res, next);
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

// Authentication routes (n8n Backbone proxy)
app.use('/api/1/auth', authRouter);

// Collections CRUD routes
app.use('/api/collections', collectionsRouter);

// MongoDB Query Proxy with permissions validation
app.use('/api/query', queryRouter);

// Chat Streaming Proxy - relay n8n streaming to frontend
// Authentication is handled by global middleware
app.post('/api/chat/stream', async (req: any, res) => {
  const { sessionId, chatInput } = req.body;
  const token = req.token; // Extracted by extractAuthToken middleware

  // Validação
  if (!sessionId || !chatInput) {
    return res.status(400).json({ error: 'sessionId e chatInput são obrigatórios' });
  }

  try {
    // Faz fetch para n8n (IMPORTANTE: incluir action: 'sendMessage')
    // Repassa token de autenticação para n8n
    const n8nResponse = await fetch(N8N_CHAT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`, // Repassa token para n8n
      },
      body: JSON.stringify({
        sessionId,
        action: 'sendMessage',  // OBRIGATÓRIO para n8n
        chatInput
      })
    });

    if (!n8nResponse.ok) {
      return res.status(n8nResponse.status).json({
        error: 'Erro ao conectar com n8n',
        status: n8nResponse.status
      });
    }

    // Configura headers para streaming
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no'); // Disable nginx buffering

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
        res.end();
      } catch (streamError) {
        console.error('Stream relay error:', streamError);
        res.end();
      }
    } else {
      res.status(500).json({ error: 'n8n response body is not readable' });
    }

    // Cleanup ao fechar conexão
    req.on('close', () => {
      console.log('Client disconnected from stream');
    });
  } catch (error: any) {
    console.error('Erro no streaming:', error);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Erro interno no streaming', message: error.message });
    }
  }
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
