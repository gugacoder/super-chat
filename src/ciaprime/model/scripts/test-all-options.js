#!/usr/bin/env node
/**
 * Testa múltiplas strings de conexão MongoDB
 */

const { MongoClient } = require('mongodb');

const OPTIONS = [
  {
    name: 'Opção 1: TLS com tlsAllowInvalidCertificates',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:443/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=admin'
  },
  {
    name: 'Opção 2: Sem TLS',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:443/sandbox?authSource=admin'
  },
  {
    name: 'Opção 3: TLS + directConnection',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:443/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=admin&directConnection=true'
  },
  {
    name: 'Opção 4: Porta 27017 padrão',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?authSource=admin'
  }
];

async function testUri(option, index) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`[${index + 1}/${OPTIONS.length}] ${option.name}`);
  console.log('='.repeat(60));

  const client = new MongoClient(option.uri, {
    serverSelectionTimeoutMS: 8000,
    connectTimeoutMS: 8000,
  });

  try {
    console.log('⏳ Conectando...');
    await client.connect();
    console.log('✅ CONEXÃO OK!');

    const db = client.db('sandbox');
    await db.admin().ping();
    console.log('✅ PING OK!');

    const collections = await db.listCollections().toArray();
    console.log(`📦 Collections: ${collections.length}`);

    let totalDocs = 0;
    for (const coll of collections) {
      const count = await db.collection(coll.name).countDocuments();
      totalDocs += count;
      if (count > 0) {
        console.log(`   ✓ ${coll.name}: ${count} docs`);
      }
    }

    console.log(`\n🎉 SUCESSO! Total: ${totalDocs} documentos`);
    console.log(`\n✅ Use esta URI:\n${option.uri.substring(0, 50)}...`);

    await client.close();
    return true;

  } catch (error) {
    console.error(`❌ FALHOU: ${error.message.split('\n')[0]}`);
    try { await client.close(); } catch {}
    return false;
  }
}

async function testAll() {
  console.log('🔍 Testando todas as opções de conexão MongoDB\n');

  let successCount = 0;

  for (let i = 0; i < OPTIONS.length; i++) {
    const success = await testUri(OPTIONS[i], i);
    if (success) {
      successCount++;
      break; // Se encontrou uma que funciona, para
    }
  }

  console.log('\n' + '='.repeat(60));
  if (successCount > 0) {
    console.log('✅ Conexão estabelecida com sucesso!');
  } else {
    console.log('❌ Nenhuma opção funcionou');
    console.log('\n💡 Possíveis causas:');
    console.log('   - MongoDB não está rodando no servidor');
    console.log('   - Credenciais incorretas');
    console.log('   - Firewall bloqueando acesso');
  }
  console.log('='.repeat(60) + '\n');

  process.exit(successCount > 0 ? 0 : 1);
}

testAll();
