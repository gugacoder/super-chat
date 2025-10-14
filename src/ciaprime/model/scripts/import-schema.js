#!/usr/bin/env node
/**
 * Script para criar collections e indexes no MongoDB
 *
 * Uso:
 *   node import-schema.js [mongodb_uri] [database_name]
 *
 * Exemplos:
 *   node import-schema.js
 *   node import-schema.js mongodb://localhost:27017 ciaprime_demo
 *   node import-schema.js mongodb+srv://user:pass@cluster.mongodb.net ciaprime_prod
 */

const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');

// Configuração
const MONGODB_URI = process.argv[2] || 'mongodb://localhost:27017';
const DATABASE_NAME = process.argv[3] || 'ciaprime_demo';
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

async function importSchema() {
  log('\n🚀 CiaPrime Schema Importer\n', 'cyan');
  log(`MongoDB URI: ${MONGODB_URI}`, 'dim');
  log(`Database: ${DATABASE_NAME}\n`, 'dim');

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

    // 3. Verificar collections existentes
    const existingCollections = await db.listCollections().toArray();
    const existingNames = existingCollections.map(c => c.name);

    // 4. Criar collections
    log('📦 Criando collections...\n', 'yellow');

    for (const collectionName of collections) {
      const collectionDef = schema.collections[collectionName];

      // Criar collection se não existir
      if (!existingNames.includes(collectionName)) {
        await db.createCollection(collectionName);
        log(`   ✓ ${collectionName}`, 'green');
      } else {
        log(`   ○ ${collectionName} (já existe)`, 'dim');
      }

      // Criar indexes
      if (collectionDef.indexes && collectionDef.indexes.length > 0) {
        const collection = db.collection(collectionName);

        for (const indexDef of collectionDef.indexes) {
          const indexSpec = {};
          const options = {};

          if (typeof indexDef.field === 'string') {
            indexSpec[indexDef.field] = 1;
          } else {
            // Multiple fields
            indexSpec = indexDef.field;
          }

          if (indexDef.unique) {
            options.unique = true;
          }

          try {
            await collection.createIndex(indexSpec, options);
            const indexName = Object.keys(indexSpec).join('_');
            log(`     → Index: ${indexName}${indexDef.unique ? ' (unique)' : ''}`, 'dim');
          } catch (error) {
            // Índice já existe, ignora
            if (error.code !== 85) {
              throw error;
            }
          }
        }
      }
    }

    log('\n✨ Schema importado com sucesso!\n', 'green');
    log('📊 Resumo:', 'cyan');
    log(`   Collections: ${collections.length}`, 'dim');
    log(`   Database: ${DATABASE_NAME}`, 'dim');

    // Estatísticas
    const stats = await db.stats();
    log(`   Tamanho: ${(stats.dataSize / 1024).toFixed(2)} KB\n`, 'dim');

    log('💡 Próximo passo:', 'yellow');
    log('   node seed-mock-data.js    # Popular com dados de exemplo\n', 'dim');

  } catch (error) {
    log('\n❌ Erro ao importar schema:', 'red');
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
importSchema();
