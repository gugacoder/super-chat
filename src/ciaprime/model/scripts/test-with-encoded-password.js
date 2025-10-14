#!/usr/bin/env node
/**
 * Teste com senha URL-encoded
 */

const { MongoClient } = require('mongodb');

// Senha URL-encoded (! vira %21)
const URIS = [
  {
    name: 'Senha com ! (não encoded)',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:443/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=admin'
  },
  {
    name: 'Senha com %21 (URL encoded)',
    uri: 'mongodb://sandbox:%21oca1iza@mongo.codrstudio.dev:443/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=admin'
  }
];

async function test() {
  for (const opt of URIS) {
    console.log(`\n🔍 Testando: ${opt.name}`);
    console.log('='.repeat(60));

    const client = new MongoClient(opt.uri, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
    });

    try {
      console.log('⏳ Conectando...');
      await client.connect();
      console.log('✅ SUCESSO! Conexão estabelecida!');

      const db = client.db('sandbox');
      const collections = await db.listCollections().toArray();
      console.log(`📦 Collections: ${collections.length}`);

      let total = 0;
      for (const c of collections) {
        const count = await db.collection(c.name).countDocuments();
        total += count;
        if (count > 0) console.log(`   ✓ ${c.name}: ${count}`);
      }

      console.log(`\n✅ Total: ${total} documentos`);
      console.log('\n🎉 DADOS MIGRADOS!');

      await client.close();
      process.exit(0);

    } catch (error) {
      console.error(`❌ Falhou: ${error.message}`);
      try { await client.close(); } catch {}
    }
  }

  console.log('\n❌ Nenhuma opção funcionou\n');
  process.exit(1);
}

test();
