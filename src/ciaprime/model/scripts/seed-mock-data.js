#!/usr/bin/env node
/**
 * Script para popular o banco com dados mock do schema
 *
 * Uso:
 *   node seed-mock-data.js [mongodb_uri] [database_name] [--clean]
 *
 * Exemplos:
 *   node seed-mock-data.js
 *   node seed-mock-data.js mongodb://localhost:27017 ciaprime_demo
 *   node seed-mock-data.js --clean  # Limpa antes de inserir
 */

const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');

// Configuração
let MONGODB_URI = process.argv[2] || 'mongodb://localhost:27017';
let DATABASE_NAME = process.argv[3] || 'ciaprime_demo';
const CLEAN_FIRST = process.argv.includes('--clean');

// Ajustar se --clean for o primeiro argumento
if (MONGODB_URI === '--clean') {
  MONGODB_URI = 'mongodb://localhost:27017';
  DATABASE_NAME = 'ciaprime_demo';
}

const SCHEMA_PATH = path.join(__dirname, '../schema.json');

// Cores para output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
  dim: '\x1b[2m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function seedMockData() {
  log('\n🌱 CiaPrime Mock Data Seeder\n', 'cyan');
  log(`MongoDB URI: ${MONGODB_URI}`, 'dim');
  log(`Database: ${DATABASE_NAME}`, 'dim');
  if (CLEAN_FIRST) {
    log(`Mode: CLEAN FIRST (⚠️  todos os dados serão apagados)`, 'yellow');
  }
  log('');

  let client;

  try {
    // 1. Carregar schema
    log('📄 Carregando schema...', 'yellow');
    const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
    const collections = Object.keys(schema.collections);
    log(`   Encontradas ${collections.length} collections\n`, 'green');

    // 2. Conectar ao MongoDB
    log('🔌 Conectando ao MongoDB...', 'yellow');
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    log('   Conectado com sucesso!\n', 'green');

    const db = client.db(DATABASE_NAME);

    let totalInserted = 0;
    let totalDeleted = 0;

    // 3. Popular cada collection
    log('🌱 Populando collections...\n', 'yellow');

    for (const collectionName of collections) {
      const collectionDef = schema.collections[collectionName];
      const collection = db.collection(collectionName);

      if (!collectionDef.sample_documents || collectionDef.sample_documents.length === 0) {
        log(`   ○ ${collectionName} (sem dados mock)`, 'dim');
        continue;
      }

      // Limpar se solicitado
      if (CLEAN_FIRST) {
        const deleteResult = await collection.deleteMany({});
        totalDeleted += deleteResult.deletedCount;
        if (deleteResult.deletedCount > 0) {
          log(`   🗑️  ${collectionName}: removidos ${deleteResult.deletedCount} docs`, 'yellow');
        }
      }

      // Inserir documentos mock
      const docs = collectionDef.sample_documents;

      try {
        // Verificar se documentos já existem (por _id)
        const existingIds = await collection
          .find({ _id: { $in: docs.map(d => d._id) } })
          .project({ _id: 1 })
          .toArray();

        const existingIdSet = new Set(existingIds.map(d => d._id));
        const docsToInsert = docs.filter(d => !existingIdSet.has(d._id));

        if (docsToInsert.length > 0) {
          await collection.insertMany(docsToInsert);
          totalInserted += docsToInsert.length;
          log(`   ✓ ${collectionName}: ${docsToInsert.length} docs`, 'green');
        } else {
          log(`   ○ ${collectionName}: 0 docs (já existem)`, 'dim');
        }

        if (existingIdSet.size > 0 && !CLEAN_FIRST) {
          log(`     (${existingIdSet.size} docs já existentes pulados)`, 'dim');
        }

      } catch (error) {
        // Pode falhar por duplicate key se --clean não foi usado
        if (error.code === 11000) {
          log(`   ⚠️  ${collectionName}: alguns docs já existem`, 'yellow');
        } else {
          throw error;
        }
      }
    }

    log('\n✨ Dados mock inseridos com sucesso!\n', 'green');
    log('📊 Resumo:', 'cyan');
    if (CLEAN_FIRST) {
      log(`   Removidos: ${totalDeleted} documentos`, 'dim');
    }
    log(`   Inseridos: ${totalInserted} documentos`, 'dim');
    log(`   Database: ${DATABASE_NAME}\n`, 'dim');

    // Estatísticas finais
    log('📈 Collections populadas:', 'cyan');
    for (const collectionName of collections) {
      const collection = db.collection(collectionName);
      const count = await collection.countDocuments();
      if (count > 0) {
        log(`   ${collectionName}: ${count} docs`, 'dim');
      }
    }

    log('\n💡 Próximo passo:', 'yellow');
    log('   Conecte sua aplicação ao banco:', 'dim');
    log(`   mongodb://${MONGODB_URI.replace('mongodb://', '')}/${DATABASE_NAME}\n`, 'dim');

  } catch (error) {
    log('\n❌ Erro ao popular dados:', 'red');
    console.error(error);
    process.exit(1);
  } finally {
    if (client) {
      await client.close();
      log('🔌 Conexão fechada.', 'dim');
    }
  }
}

// Executar
seedMockData();
