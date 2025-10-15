/**
 * Script para popular MongoDB com dados do mock-database.json
 * Insere os 435+ registros financeiros gerados
 */

import { MongoClient } from 'mongodb';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import dotenv from 'dotenv';

// Carregar .env do projeto raiz
dotenv.config({ path: path.join(process.cwd(), '../../.env') });

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Construir MONGO_URI a partir das variáveis de ambiente
const MONGO_HOST = process.env.MONGO_HOST || 'localhost';
const MONGO_PORT = process.env.MONGO_PORT || '27017';
const MONGO_USER = process.env.MONGO_USER;
const MONGO_PASSWORD = process.env.MONGO_PASSWORD;
const DB_NAME = process.env.MONGO_DATABASE || 'sandbox';

let MONGO_URI: string;
if (MONGO_USER && MONGO_PASSWORD) {
  MONGO_URI = `mongodb://${MONGO_USER}:${encodeURIComponent(MONGO_PASSWORD)}@${MONGO_HOST}:${MONGO_PORT}`;
} else {
  MONGO_URI = `mongodb://${MONGO_HOST}:${MONGO_PORT}`;
}

async function populate() {
  console.log('\n🚀 POPULANDO MONGODB COM DADOS FICTÍCIOS');
  console.log('='.repeat(70));

  // Carregar mock-database.json
  const mockPath = path.join(__dirname, '../../../../.tmp/mock-database.json');
  console.log('\n📂 Carregando:', mockPath);

  if (!fs.existsSync(mockPath)) {
    console.error('❌ Arquivo não encontrado:', mockPath);
    process.exit(1);
  }

  const mockData = JSON.parse(fs.readFileSync(mockPath, 'utf-8'));
  console.log('✅ Arquivo carregado');

  // Conectar ao MongoDB
  console.log(`\n📊 Conectando ao MongoDB: ${MONGO_URI}`);
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    const db = client.db(DB_NAME);
    console.log(`✅ Conectado ao database "${DB_NAME}"`);

    // Collections financeiras a popular
    const financialCollections = [
      'contratos',
      'recebimentos',
      'pagamentos',
      'cancelamentos',
      'alertas_financeiros',
      'oportunidades'
    ];

    console.log('\n📥 POPULANDO COLLECTIONS FINANCEIRAS');
    console.log('-'.repeat(70));

    for (const collectionName of financialCollections) {
      if (!mockData[collectionName]) {
        console.log(`⚠️  ${collectionName}: Não encontrada no mock data`);
        continue;
      }

      const data = mockData[collectionName];

      if (!Array.isArray(data) || data.length === 0) {
        console.log(`⚠️  ${collectionName}: Vazia, pulando...`);
        continue;
      }

      // Limpar collection antes de inserir
      const collection = db.collection(collectionName);
      await collection.deleteMany({});
      console.log(`🗑️  ${collectionName}: Limpa`);

      // Inserir documentos
      const result = await collection.insertMany(data);
      console.log(`✅ ${collectionName}: ${result.insertedCount} registros inseridos`);
    }

    // Estatísticas finais
    console.log('\n' + '='.repeat(70));
    console.log('📊 ESTATÍSTICAS FINAIS');
    console.log('='.repeat(70));

    for (const collectionName of financialCollections) {
      const count = await db.collection(collectionName).countDocuments();
      console.log(`   ${collectionName.padEnd(25)}: ${count.toString().padStart(4)} registros`);
    }

    console.log('\n' + '='.repeat(70));
    console.log('✅ POPULAÇÃO CONCLUÍDA COM SUCESSO!');
    console.log('='.repeat(70) + '\n');

  } catch (error) {
    console.error('\n❌ ERRO:', error);
    process.exit(1);
  } finally {
    await client.close();
  }
}

populate();
