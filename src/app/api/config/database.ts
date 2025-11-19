import { MongoClient, Db } from 'mongodb';

let client: MongoClient | null = null;
let db: Db | null = null;

const MONGO_URI = process.env.MONGO_URI;
const MONGO_DATABASE = process.env.MONGO_DATABASE || 'sandbox';

if (!MONGO_URI) {
  throw new Error('MONGO_URI not found in environment variables');
}

/**
 * Get MongoDB connection singleton
 */
export async function getDatabase(): Promise<Db> {
  if (db) {
    return db;
  }

  try {
    client = new MongoClient(MONGO_URI, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000,
      socketTimeoutMS: 15000,
    });

    await client.connect();
    db = client.db(MONGO_DATABASE);

    console.log(`✅ MongoDB conectado ao database "${MONGO_DATABASE}"`);

    return db;
  } catch (error) {
    console.error('❌ Erro ao conectar ao MongoDB:', error);
    throw error;
  }
}

/**
 * Close MongoDB connection
 */
export async function closeDatabase(): Promise<void> {
  if (client) {
    await client.close();
    client = null;
    db = null;
    console.log('MongoDB connection closed');
  }
}

/**
 * Get list of valid collection names from schema
 */
export const VALID_COLLECTIONS = [
  // Core collections
  'candidatos',
  'entrevistas',
  'interacoes_whatsapp',
  'funcionarios',
  'assistidos',
  'relatorios',

  // Operations collections
  'expectativas',
  'registros_expectativas',
  'comportamento_guardiao',
  'analises_matching',

  // Financial collections
  'contratos',
  'recebimentos',
  'pagamentos',
  'cancelamentos',
  'alertas_financeiros',
  'oportunidades',

  // System collections
  'metricas_dashboard',
  'insights_ia',
  'conversas_chat',
  'notificacoes',
  'fila_aprovacoes',
  'audit_logs',
  'usuarios'
];

/**
 * Validate if collection name is allowed
 */
export function isValidCollection(name: string): boolean {
  return VALID_COLLECTIONS.includes(name);
}
