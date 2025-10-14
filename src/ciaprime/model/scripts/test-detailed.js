#!/usr/bin/env node
/**
 * Teste detalhado com logs de debug
 */

const { MongoClient } = require('mongodb');

const MONGO_URI = 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:443/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=admin';

console.log('🔍 Teste Detalhado de Conexão MongoDB\n');
console.log('Host: mongo.codrstudio.dev:443');
console.log('Database: sandbox');
console.log('TLS: true');
console.log('Auth: admin\n');

async function test() {
  const client = new MongoClient(MONGO_URI, {
    serverSelectionTimeoutMS: 15000,
    connectTimeoutMS: 15000,
    socketTimeoutMS: 15000,
  });

  try {
    console.log('⏳ [1/4] Iniciando conexão...');
    await client.connect();
    console.log('✅ [1/4] Socket conectado!');

    console.log('⏳ [2/4] Autenticando...');
    const db = client.db('sandbox');
    console.log('✅ [2/4] Database selecionado!');

    console.log('⏳ [3/4] Enviando ping...');
    const pingResult = await db.admin().ping();
    console.log('✅ [3/4] Ping OK:', pingResult);

    console.log('⏳ [4/4] Listando collections...');
    const collections = await db.listCollections().toArray();
    console.log(`✅ [4/4] Collections: ${collections.length}\n`);

    if (collections.length === 0) {
      console.log('⚠️  Database está vazio (sem collections)');
      console.log('💡 Execute: node seed-mock-data.js\n');
      await client.close();
      return false;
    }

    console.log('📊 DADOS ENCONTRADOS:\n');
    let totalDocs = 0;

    for (const coll of collections) {
      const collection = db.collection(coll.name);
      const count = await collection.countDocuments();
      totalDocs += count;

      if (count > 0) {
        console.log(`   ✓ ${coll.name.padEnd(32)} ${String(count).padStart(6)} docs`);

        // Mostrar um exemplo
        const sample = await collection.findOne();
        if (sample) {
          const keys = Object.keys(sample).slice(0, 5).join(', ');
          console.log(`     Campos: ${keys}...`);
        }
      }
    }

    console.log('\n' + '='.repeat(60));
    console.log(`   TOTAL: ${totalDocs} documentos`);
    console.log('='.repeat(60));

    if (totalDocs > 0) {
      console.log('\n🎉 SUCESSO! DADOS FORAM MIGRADOS!\n');
    } else {
      console.log('\n⚠️  Collections criadas mas vazias\n');
    }

    await client.close();
    console.log('🔌 Conexão fechada\n');

    return totalDocs > 0;

  } catch (error) {
    console.error('\n❌ ERRO:\n');
    console.error('Tipo:', error.name);
    console.error('Mensagem:', error.message);

    if (error.code) {
      console.error('Código:', error.code);
    }

    if (error.cause) {
      console.error('Causa:', error.cause);
    }

    console.error('\n💡 Possíveis causas:');
    console.error('   - MongoDB não está rodando');
    console.error('   - Firewall bloqueando porta 443');
    console.error('   - Credenciais incorretas');
    console.error('   - IP não está na whitelist\n');

    try { await client.close(); } catch {}
    return false;
  }
}

test()
  .then(success => {
    console.log(success ? '✅ Teste passou!' : '❌ Teste falhou!');
    process.exit(success ? 0 : 1);
  })
  .catch(err => {
    console.error('💥 Fatal:', err.message);
    process.exit(1);
  });
