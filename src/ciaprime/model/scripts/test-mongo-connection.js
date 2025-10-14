#!/usr/bin/env node
/**
 * Teste de conexão MongoDB usando .env
 */

const { MongoClient } = require('mongodb');
require('dotenv').config({ path: '../../../.env' });

// Ler do .env
const MONGO_URI = process.env.MONGO_URI;
const DATABASE_NAME = process.env.MONGO_DATABASE || 'sandbox';

console.log('🔍 Testando conexão MongoDB\n');
console.log('URI:', MONGO_URI.replace(/:[^:@]+@/, ':****@')); // Ocultar senha
console.log('Database:', DATABASE_NAME);
console.log('');

async function testConnection() {
  const client = new MongoClient(MONGO_URI, {
    serverSelectionTimeoutMS: 15000,
    connectTimeoutMS: 15000,
    socketTimeoutMS: 15000,
  });

  try {
    console.log('⏳ Conectando...');
    await client.connect();
    console.log('✅ Conexão estabelecida!\n');

    const db = client.db(DATABASE_NAME);

    // Listar collections
    const collections = await db.listCollections().toArray();
    console.log(`📦 Collections: ${collections.length}\n`);

    if (collections.length === 0) {
      console.log('⚠️  Nenhuma collection encontrada');
      console.log('💡 Execute: node seed-mock-data.js\n');
      return false;
    }

    // Resumo
    console.log('📊 Dados encontrados:\n');
    let hasData = false;

    for (const coll of collections) {
      const collection = db.collection(coll.name);
      const count = await collection.countDocuments();

      if (count > 0) {
        console.log(`   ✓ ${coll.name}: ${count} docs`);
        hasData = true;

        // Mostrar primeiro documento
        const sample = await collection.findOne();
        if (sample._id) {
          console.log(`     ID exemplo: ${sample._id}`);
        }
      }
    }

    console.log('');

    if (hasData) {
      console.log('✅ DADOS MIGRADOS COM SUCESSO!\n');
      return true;
    } else {
      console.log('⚠️  Collections existem mas estão vazias\n');
      return false;
    }

  } catch (error) {
    console.error('\n❌ Erro:', error.message);
    console.error('\nDetalhes:', error.code || 'N/A');
    return false;
  } finally {
    await client.close();
    console.log('🔌 Conexão fechada');
  }
}

testConnection()
  .then(success => process.exit(success ? 0 : 1))
  .catch(err => {
    console.error('Fatal:', err);
    process.exit(1);
  });
