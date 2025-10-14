#!/usr/bin/env node
/**
 * Script simples para testar conexão MongoDB e verificar se dados foram migrados
 */

const { MongoClient } = require('mongodb');

const MONGODB_URI = process.argv[2] || 'mongodb://localhost:27017';
const DATABASE_NAME = process.argv[3] || 'ciaprime_demo';

async function testMongo() {
  console.log('🔍 Testando conexão MongoDB...\n');
  console.log(`Database: ${DATABASE_NAME}\n`);

  let client;

  try {
    // Tentar conectar
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    console.log('✅ Conexão estabelecida com sucesso!\n');

    const db = client.db(DATABASE_NAME);

    // Listar todas as collections
    const collections = await db.listCollections().toArray();
    console.log(`📦 Collections encontradas: ${collections.length}\n`);

    if (collections.length === 0) {
      console.log('❌ Nenhuma collection encontrada. Dados não foram migrados ainda.\n');
      return;
    }

    // Mostrar collections e contagem de documentos
    console.log('📊 Resumo das collections:\n');
    for (const coll of collections) {
      const collection = db.collection(coll.name);
      const count = await collection.countDocuments();
      console.log(`   ${coll.name}: ${count} documentos`);

      // Se houver documentos, mostrar um exemplo
      if (count > 0) {
        const sample = await collection.findOne();
        const preview = JSON.stringify(sample).substring(0, 100);
        console.log(`      Exemplo: ${preview}...`);
      }
    }

    console.log('\n✅ Dados foram migrados com sucesso!\n');

  } catch (error) {
    console.error('\n❌ Erro ao conectar ao MongoDB:');
    console.error(error.message);
    console.error('\n💡 Verifique se:');
    console.error('   - MongoDB está acessível');
    console.error('   - Credenciais estão corretas');
    console.error('   - Porta está liberada\n');
    process.exit(1);
  } finally {
    if (client) {
      await client.close();
      console.log('🔌 Conexão fechada.');
    }
  }
}

testMongo();
