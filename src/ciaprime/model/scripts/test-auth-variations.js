#!/usr/bin/env node
/**
 * Testar variações de autenticação na porta 27017
 */

const { MongoClient } = require('mongodb');

const CONFIGS = [
  {
    name: '1. authSource=admin (do .env)',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=admin'
  },
  {
    name: '2. authSource=sandbox (database atual)',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=sandbox'
  },
  {
    name: '3. Sem authSource (padrão)',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?tls=true&tlsAllowInvalidCertificates=true'
  },
  {
    name: '4. authMechanism=SCRAM-SHA-256',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=admin&authMechanism=SCRAM-SHA-256'
  },
  {
    name: '5. authMechanism=SCRAM-SHA-1',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=admin&authMechanism=SCRAM-SHA-1'
  },
  {
    name: '6. Sem senha URL encoded (tentar raw)',
    uri: 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=admin'
  }
];

async function test() {
  console.log('🔍 Testando variações de autenticação\n');
  console.log('Host: mongo.codrstudio.dev:27017 (TLS)');
  console.log('User: sandbox');
  console.log('Database: sandbox\n');

  for (let i = 0; i < CONFIGS.length; i++) {
    const config = CONFIGS[i];
    console.log('═'.repeat(70));
    console.log(`[${i + 1}/${CONFIGS.length}] ${config.name}`);
    console.log('═'.repeat(70));

    const client = new MongoClient(config.uri, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
    });

    try {
      console.log('⏳ Conectando...');
      const startTime = Date.now();

      await client.connect();
      const connectTime = Date.now() - startTime;

      console.log(`✅ CONECTADO! (${connectTime}ms)`);

      const db = client.db('sandbox');

      console.log('⏳ Testando ping...');
      await db.admin().ping();
      console.log('✅ PING OK!');

      console.log('⏳ Listando collections...');
      const collections = await db.listCollections().toArray();
      console.log(`✅ Collections: ${collections.length}\n`);

      if (collections.length > 0) {
        console.log('📊 DADOS ENCONTRADOS:\n');

        let total = 0;
        for (const coll of collections) {
          const count = await db.collection(coll.name).countDocuments();
          total += count;

          if (count > 0) {
            console.log(`   ✓ ${coll.name.padEnd(35)} ${String(count).padStart(8)} docs`);

            const sample = await db.collection(coll.name).findOne();
            if (sample && sample._id) {
              console.log(`     Exemplo: ${sample._id}`);
            }
          }
        }

        console.log('\n' + '─'.repeat(70));
        console.log(`   TOTAL: ${total} documentos`);
        console.log('─'.repeat(70));

        if (total > 0) {
          console.log('\n🎉🎉🎉 SUCESSO! DADOS FORAM MIGRADOS! 🎉🎉🎉\n');
        } else {
          console.log('\n⚠️  Collections criadas mas vazias\n');
        }
      } else {
        console.log('\n⚠️  Database vazio - execute: node seed-mock-data.js\n');
      }

      console.log('✅ URI CORRETA:');
      console.log(`   ${config.uri}\n`);

      await client.close();

      // Retornar para atualizar .env
      return { success: true, uri: config.uri, config: config.name };

    } catch (error) {
      const errorMsg = error.message.split('\n')[0];
      console.error(`❌ FALHOU: ${errorMsg}`);

      if (error.code) {
        console.error(`   Código: ${error.code}`);

        if (error.code === 18) {
          console.error('   💡 Erro de autenticação - credenciais ou authSource incorretos');
        }
      }

      console.log('');
      try { await client.close(); } catch {}
    }
  }

  console.log('═'.repeat(70));
  console.log('❌ Nenhuma configuração de autenticação funcionou\n');
  return { success: false };
}

test()
  .then(result => {
    if (result.success) {
      console.log('💾 Configuração encontrada!');
      console.log(`   Nome: ${result.config}`);
      console.log(`   URI: ${result.uri}\n`);
      process.exit(0);
    } else {
      console.log('💡 Possíveis soluções:');
      console.log('   1. Verificar credenciais (sandbox:!oca1iza)');
      console.log('   2. Verificar se usuário existe no MongoDB');
      console.log('   3. Verificar permissões do usuário');
      console.log('   4. Verificar authSource correto\n');
      process.exit(1);
    }
  });
