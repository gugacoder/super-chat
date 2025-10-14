#!/usr/bin/env node
/**
 * Verificar se dados do CiaPrime foram migrados
 */

const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');

const MONGO_URI = 'mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=sandbox';

// Collections esperadas do schema CiaPrime
const EXPECTED_COLLECTIONS = [
  'candidatos',
  'entrevistas',
  'interacoes_whatsapp',
  'metricas_dashboard',
  'insights_ia',
  'conversas_chat',
  'relatorios',
  'expectativas',
  'registros_expectativas',
  'comportamento_guardiao',
  'assistidos',
  'analises_matching',
  'notificacoes',
  'fila_aprovacoes',
  'audit_logs',
  'usuarios',
  'funcionarios'
];

async function check() {
  console.log('🔍 Verificando dados do CiaPrime no MongoDB\n');
  console.log('Database: sandbox');
  console.log('Host: mongo.codrstudio.dev:27017\n');

  const client = new MongoClient(MONGO_URI, {
    serverSelectionTimeoutMS: 10000,
  });

  try {
    await client.connect();
    console.log('✅ Conectado!\n');

    const db = client.db('sandbox');

    // Listar collections existentes
    const collections = await db.listCollections().toArray();
    const existingNames = collections.map(c => c.name);

    console.log('📦 Collections existentes no MongoDB:\n');

    let totalDocs = 0;
    let hasCiaPrimeData = false;

    for (const coll of collections) {
      const collection = db.collection(coll.name);
      const count = await collection.countDocuments();
      totalDocs += count;

      const isCiaPrime = EXPECTED_COLLECTIONS.includes(coll.name);
      if (isCiaPrime) hasCiaPrimeData = true;

      const marker = isCiaPrime ? '✓' : '○';
      console.log(`   ${marker} ${coll.name.padEnd(35)} ${String(count).padStart(8)} docs`);

      // Mostrar exemplo de documento
      if (count > 0) {
        const sample = await collection.findOne();
        if (sample) {
          const keys = Object.keys(sample).slice(0, 5).join(', ');
          console.log(`     Campos: ${keys}${Object.keys(sample).length > 5 ? '...' : ''}`);
        }
      }
    }

    console.log('\n' + '─'.repeat(70));
    console.log(`   TOTAL: ${totalDocs} documentos em ${collections.length} collections`);
    console.log('─'.repeat(70));

    // Verificar collections faltando
    console.log('\n📋 Status das collections do CiaPrime:\n');

    const missing = EXPECTED_COLLECTIONS.filter(name => !existingNames.includes(name));

    if (missing.length === 0) {
      console.log('✅ Todas as 17 collections do CiaPrime existem!');
    } else {
      console.log(`⚠️  Faltam ${missing.length} collections:\n`);
      missing.forEach(name => {
        console.log(`   ✗ ${name}`);
      });
    }

    // Conclusão
    console.log('\n' + '═'.repeat(70));

    if (hasCiaPrimeData && totalDocs > 0) {
      console.log('✅ DADOS DO CIAPRIME FORAM MIGRADOS!');

      if (missing.length > 0) {
        console.log('⚠️  Mas algumas collections estão faltando');
        console.log('💡 Execute: node seed-mock-data.js');
      }
    } else if (totalDocs > 0) {
      console.log('⚠️  Há dados no MongoDB, mas não são do CiaPrime');
      console.log('💡 Execute: node seed-mock-data.js');
    } else {
      console.log('❌ Database está vazio');
      console.log('💡 Execute:');
      console.log('   1. node import-schema.js     # Criar collections');
      console.log('   2. node seed-mock-data.js     # Popular dados mock');
    }

    console.log('═'.repeat(70) + '\n');

    await client.close();

  } catch (error) {
    console.error('\n❌ Erro:', error.message);
    process.exit(1);
  }
}

check();
