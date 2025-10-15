import express, { Express } from 'express';
import { getDatabase, closeDatabase } from './config/database.js';
import { corsMiddleware } from './middleware/cors.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import collectionsRouter from './routes/collections.js';
import queryRouter from './routes/query.js';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app: Express = express();
const PORT = process.env.API_PORT || 5000;

// Middleware
app.use(corsMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    const db = await getDatabase();
    // Simple ping to test connection without admin privileges
    await db.command({ ping: 1 });

    res.json({
      status: 'ok',
      mongodb: 'connected',
      database: db.databaseName,
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    res.status(503).json({
      status: 'error',
      mongodb: 'disconnected',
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

// Collections CRUD routes
app.use('/api/collections', collectionsRouter);

// MongoDB Query Proxy with permissions validation
app.use('/api/query', queryRouter);

// Error handlers (must be last)
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
async function startServer() {
  try {
    // Test database connection first
    await getDatabase();

    app.listen(PORT, () => {
      console.log(`\n🚀 API Server rodando em http://localhost:${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
      console.log(`📋 Schema: http://localhost:${PORT}/api/schema`);
      console.log(`📁 Collections: http://localhost:${PORT}/api/collections/:collection`);
      console.log(`🔍 MongoDB Query Proxy: http://localhost:${PORT}/api/query`);
      console.log(`🔐 Permissões: http://localhost:${PORT}/api/query/permissions\n`);
    });
  } catch (error) {
    console.error('❌ Falha ao iniciar servidor:', error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n⏳ Encerrando servidor...');
  await closeDatabase();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n⏳ Encerrando servidor...');
  await closeDatabase();
  process.exit(0);
});

startServer();
