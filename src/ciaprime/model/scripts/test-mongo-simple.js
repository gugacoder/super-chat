#!/usr/bin/env node
/**
 * Teste direto de conexão MongoDB
 */

const { MongoClient } = require('mongodb');

// String de conexão do .env
const MONGO_URI = 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:443/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=admin';
const DATABASE_NAME = 'sandbox';

console.log('🔍 Testando conexão MongoDB\n');
console.log('Host: mongo.codrstudio.dev:443');
console.log('Database:', DATABASE_NAME);
console.log('User: sandbox');
console.log('TLS: true\n');

async function test() {
  const client = new MongoClient(MONGO_URI, {
    serverSelectionTimeoutMS: 20000,
    connectTimeoutMS: 20000,
    socketTimeoutMS: 20000,
  });

  try {
    console.log('⏳ Conectando (aguarde até 20s)...');
    await client.connect();
    console.log('✅ Conexão OK!\n');

    const db = client.db(DATABASE_NAME);

    // Ping
    await db.admin().ping();
    console.log('✅ Ping OK!\n');

    // Listar collections
    const collections = await db.listCollections().toArray();
    console.log(`📦 Collections encontradas: ${collections.length}\n`);

    if (collections.length === 0) {
      console.log('⚠️  Database está vazio');
      console.log('💡 Execute: node seed-mock-data.js\n');
      return false;
    }

    // Contar documentos
    console.log('📊 Resumo:\n');
    let totalDocs = 0;

    for (const coll of collections) {
      const collection = db.collection(coll.name);
      const count = await collection.countDocuments();
      totalDocs += count;

      if (count > 0) {
        console.log(`   ✓ ${coll.name.padEnd(30)} ${count} docs`);
      } else {
        console.log(`   ○ ${coll.name.padEnd(30)} vazio`);
      }
    }

    console.log('\n' + '='.repeat(50));
    console.log(`   TOTAL: ${totalDocs} documentos`);
    console.log('='.repeat(50) + '\n');

    if (totalDocs > 0) {
      console.log('✅ DADOS FORAM MIGRADOS!\n');
      return true;
    } else {
      console.log('⚠️  Collections criadas mas sem dados\n');
      return false;
    }

  } catch (error) {
    console.error('\n❌ ERRO na conexão:\n');
    console.error('Mensagem:', error.message);
    console.error('Código:', error.code || 'N/A');
    console.error('\n💡 Verifique se MongoDB está rodando no servidor\n');
    return false;
  } finally {
    await client.close();
    console.log('🔌 Conexão fechada');
  }
}

test()
  .then(success => process.exit(success ? 0 : 1))
  .catch(err => {
    console.error('\n💥 Fatal:', err.message);
    process.exit(1);
  });
