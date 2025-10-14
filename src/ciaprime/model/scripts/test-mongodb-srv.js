#!/usr/bin/env node
/**
 * Teste com mongodb+srv (formato Atlas)
 */

const { MongoClient } = require('mongodb');
const dns = require('dns').promises;

console.log('🔍 Verificando registros DNS SRV para MongoDB\n');

async function checkSRV() {
  try {
    const records = await dns.resolveSrv('_mongodb._tcp.mongo.codrstudio.dev');
    console.log('✅ Encontrados registros SRV:');
    records.forEach(r => {
      console.log(`   ${r.name}:${r.port} (priority: ${r.priority}, weight: ${r.weight})`);
    });
    return true;
  } catch (error) {
    console.log('❌ Sem registros SRV:', error.code);
    return false;
  }
}

async function testConnections() {
  console.log('\n🔍 Testando conexões MongoDB\n');

  const uris = [
    {
      name: 'mongodb+srv (Atlas style)',
      uri: 'mongodb+srv://sandbox:!oca1iza@mongo.codrstudio.dev/sandbox?retryWrites=true&w=majority&authSource=admin'
    },
    {
      name: 'mongodb:// com TLS (original)',
      uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:443/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=admin'
    }
  ];

  for (const { name, uri } of uris) {
    console.log(`📌 ${name}`);
    console.log('─'.repeat(60));

    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
    });

    try {
      await client.connect();
      console.log('✅ SUCESSO!');

      const db = client.db('sandbox');
      const collections = await db.listCollections().toArray();
      console.log(`📦 Collections: ${collections.length}`);

      let total = 0;
      for (const c of collections) {
        const count = await db.collection(c.name).countDocuments();
        total += count;
        if (count > 0) {
          console.log(`   ✓ ${c.name}: ${count} docs`);
        }
      }

      console.log(`\n🎉 MIGRADO! Total: ${total} documentos\n`);
      await client.close();
      return true;

    } catch (error) {
      console.log(`❌ Falhou: ${error.message.split('\n')[0]}\n`);
      try { await client.close(); } catch {}
    }
  }

  return false;
}

async function main() {
  const hasSRV = await checkSRV();
  const success = await testConnections();

  if (!success) {
    console.log('═'.repeat(60));
    console.log('❌ MongoDB não está acessível');
    console.log('\n💡 Verifique com o administrador do servidor:');
    console.log('   1. MongoDB está rodando?');
    console.log('   2. Configurado para aceitar conexões externas?');
    console.log('   3. Bindado na porta 443 ou precisa túnel SSH?');
    console.log('═'.repeat(60));
  }

  process.exit(success ? 0 : 1);
}

main();
