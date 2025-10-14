#!/usr/bin/env node
/**
 * Teste final com timeout longo e múltiplas tentativas
 */

const { MongoClient } = require('mongodb');

const CONFIGS = [
  {
    name: 'Config 1: TLS + tlsAllowInvalidCertificates (do .env)',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:443/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=admin',
    options: { serverSelectionTimeoutMS: 30000 }
  },
  {
    name: 'Config 2: Sem TLS, porta 443',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:443/sandbox?authSource=admin',
    options: { serverSelectionTimeoutMS: 30000 }
  },
  {
    name: 'Config 3: TLS + directConnection=true',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:443/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=admin&directConnection=true',
    options: { serverSelectionTimeoutMS: 30000 }
  }
];

async function testConfig(config, index) {
  console.log(`\n${'═'.repeat(70)}`);
  console.log(`[${index + 1}/${CONFIGS.length}] ${config.name}`);
  console.log('═'.repeat(70));

  const client = new MongoClient(config.uri, config.options);

  try {
    console.log('⏳ Conectando (timeout: 30s)...');

    const startTime = Date.now();
    await client.connect();
    const connectTime = Date.now() - startTime;

    console.log(`✅ CONECTADO! (${connectTime}ms)`);

    const db = client.db('sandbox');

    console.log('⏳ Testando ping...');
    await db.admin().ping();
    console.log('✅ Ping OK!');

    console.log('⏳ Listando collections...');
    const collections = await db.listCollections().toArray();
    console.log(`✅ Collections: ${collections.length}`);

    if (collections.length > 0) {
      console.log('\n📊 DADOS ENCONTRADOS:\n');

      let totalDocs = 0;
      for (const coll of collections) {
        const collection = db.collection(coll.name);
        const count = await collection.countDocuments();
        totalDocs += count;

        if (count > 0) {
          console.log(`   ✓ ${coll.name.padEnd(35)} ${String(count).padStart(8)} docs`);

          // Pegar um documento de exemplo
          const sample = await collection.findOne();
          if (sample && sample._id) {
            console.log(`     ID exemplo: ${sample._id}`);
          }
        }
      }

      console.log('\n' + '─'.repeat(70));
      console.log(`   TOTAL: ${totalDocs} documentos migrados`);
      console.log('─'.repeat(70));

      if (totalDocs > 0) {
        console.log('\n🎉🎉🎉 SUCESSO! DADOS FORAM MIGRADOS! 🎉🎉🎉\n');
      }
    } else {
      console.log('\n⚠️  Database existe mas está vazio (sem collections)');
      console.log('💡 Execute: node seed-mock-data.js\n');
    }

    await client.close();
    console.log('🔌 Conexão fechada');

    return true;

  } catch (error) {
    const errorMsg = error.message.split('\n')[0];
    console.error(`❌ FALHOU: ${errorMsg}`);

    if (error.code) {
      console.error(`   Código: ${error.code}`);
    }

    try { await client.close(); } catch {}
    return false;
  }
}

async function main() {
  console.log('\n🔍 TESTE COMPLETO DE CONEXÃO MONGODB');
  console.log('    Host: mongo.codrstudio.dev:443');
  console.log('    Database: sandbox');
  console.log('    User: sandbox\n');

  let successCount = 0;

  for (let i = 0; i < CONFIGS.length; i++) {
    const success = await testConfig(CONFIGS[i], i);
    if (success) {
      successCount++;
      console.log('\n✅ Encontrei uma configuração que funciona!');
      console.log('   Parando testes...\n');
      break;
    }

    // Aguardar um pouco entre tentativas
    if (i < CONFIGS.length - 1) {
      console.log('⏳ Aguardando 2s antes da próxima tentativa...');
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }

  console.log('\n' + '═'.repeat(70));
  if (successCount > 0) {
    console.log('✅✅✅ CONEXÃO ESTABELECIDA COM SUCESSO! ✅✅✅');
  } else {
    console.log('❌ NENHUMA CONFIGURAÇÃO FUNCIONOU');
    console.log('\n💡 O MongoDB não está respondendo em nenhuma configuração.');
    console.log('   Possíveis causas:');
    console.log('   1. MongoDB não está rodando no servidor');
    console.log('   2. Porta 443 não tem MongoDB escutando (tem servidor HTTP)');
    console.log('   3. Necessário túnel SSH ou VPN');
    console.log('   4. IP não está na whitelist do firewall');
  }
  console.log('═'.repeat(70) + '\n');

  process.exit(successCount > 0 ? 0 : 1);
}

main();
