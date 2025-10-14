#!/usr/bin/env node
/**
 * Teste específico porta 27017
 */

const { MongoClient } = require('mongodb');

const CONFIGS = [
  {
    name: 'Porta 27017 com TLS',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=admin'
  },
  {
    name: 'Porta 27017 sem TLS',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?authSource=admin'
  },
  {
    name: 'Porta 27017 com directConnection',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?authSource=admin&directConnection=true'
  }
];

async function test() {
  console.log('🔍 Testando MongoDB na porta 27017\n');
  console.log('Host: mongo.codrstudio.dev:27017');
  console.log('Database: sandbox\n');

  for (const config of CONFIGS) {
    console.log('═'.repeat(70));
    console.log(`Testando: ${config.name}`);
    console.log('═'.repeat(70));

    const client = new MongoClient(config.uri, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000,
    });

    try {
      console.log('⏳ Conectando...');
      await client.connect();
      console.log('✅ CONECTADO!');

      const db = client.db('sandbox');
      await db.admin().ping();
      console.log('✅ PING OK!');

      const collections = await db.listCollections().toArray();
      console.log(`✅ Collections: ${collections.length}\n`);

      if (collections.length > 0) {
        console.log('📊 DADOS MIGRADOS:\n');

        let total = 0;
        for (const coll of collections) {
          const count = await db.collection(coll.name).countDocuments();
          total += count;

          if (count > 0) {
            console.log(`   ✓ ${coll.name.padEnd(35)} ${String(count).padStart(8)} docs`);

            // Exemplo de documento
            const sample = await db.collection(coll.name).findOne();
            if (sample && sample._id) {
              console.log(`     ID: ${sample._id}`);
            }
          }
        }

        console.log('\n' + '─'.repeat(70));
        console.log(`   TOTAL: ${total} documentos`);
        console.log('─'.repeat(70));

        console.log('\n🎉🎉🎉 SUCESSO! DADOS FORAM MIGRADOS! 🎉🎉🎉\n');
      } else {
        console.log('\n⚠️  Database vazio (sem collections)');
        console.log('💡 Execute: node seed-mock-data.js\n');
      }

      console.log('✅ URI que funcionou:');
      console.log(`   ${config.uri}\n`);

      await client.close();
      return { success: true, uri: config.uri };

    } catch (error) {
      console.error(`❌ FALHOU: ${error.message.split('\n')[0]}`);
      if (error.code) console.error(`   Código: ${error.code}`);
      console.log('');

      try { await client.close(); } catch {}
    }
  }

  console.log('═'.repeat(70));
  console.log('❌ Porta 27017 também não funcionou\n');
  return { success: false };
}

test()
  .then(result => {
    if (result.success) {
      console.log('💡 Atualizando .env com a URI correta...\n');
      process.exit(0);
    } else {
      process.exit(1);
    }
  });
