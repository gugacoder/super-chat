#!/usr/bin/env node
/**
 * Migração de dados do PrimeCare API para MongoDB
 *
 * Este script busca dados reais da API PrimeCare e popula o MongoDB
 */

const { MongoClient } = require('mongodb');
const https = require('https');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../../.env') });

// Configurações
const PRIMECARE_API = 'https://ws.ciaprimecare.com.br/api';
const PRIMECARE_TOKEN = process.env.CIAPRIME_TOKEN;
const MONGO_URI = process.env.MONGO_URI;
const MONGO_DB = process.env.MONGO_DATABASE || 'sandbox';

// Mapeamento de endpoints PrimeCare -> Collections MongoDB
const ENDPOINTS = [
  {
    endpoint: '/candidato/curriculos',
    collection: 'candidatos',
    dataKey: 'data', // Resposta paginada
    transform: (data) => ({
      _id: data.id,
      nome: data.nome,
      telefone: data.telefone,
      email: data.email,
      data_nascimento: data.data_nascimento,
      cpf: data.cpf,
      formacao: data.formacao,
      tem_experiencia: data.tem_experiencia_cuidando,
      aprovado: data.aprovado,
      convocado: data.convocado,
      disponibilidade_horario: data.disponibilidade_horario,
      disponibilidade_inicio: data.disponibilidade_inicio,
      source: 'primecare',
      imported_at: new Date()
    })
  },
  {
    endpoint: '/candidato/entrevistas',
    collection: 'entrevistas',
    dataKey: null, // Array direto
    transform: (data) => ({
      _id: data.id,
      candidato_id: data.candidato_id,
      data_agendada: data.data_agendada,
      data_realizada: data.data_realizada,
      tipo: data.tipo || 'presencial',
      status: data.status,
      observacoes: data.observacoes,
      source: 'primecare',
      imported_at: new Date()
    })
  },
  {
    endpoint: '/funcionario/acessar/todos',
    collection: 'funcionarios',
    dataKey: 'data', // Resposta paginada
    transform: (data) => ({
      _id: data.id,
      nome: data.nome,
      email: data.email,
      cpf: data.cpf,
      data_nascimento: data.data_nascimento,
      matricula: data.matricula,
      funcao: data.funcao,
      escala: data.escala,
      salario: data.salario,
      ativo: data.ativo,
      source: 'primecare',
      imported_at: new Date()
    })
  },
  {
    endpoint: '/assistido/listar/todos',
    collection: 'assistidos',
    dataKey: 'data', // Resposta paginada (current_page, data)
    transform: (data) => ({
      _id: data.id,
      nome: data.nome,
      cpf: data.cpf,
      data_nascimento: data.data_nascimento,
      sexo: data.sexo,
      diagnostico: data.diagnostico,
      contratante_id: data.contratante_id,
      latitude: data.latitude,
      longitude: data.longitude,
      como_chegar: data.como_chegar,
      ativo: data.ativo,
      source: 'primecare',
      imported_at: new Date()
    })
  }
];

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

// Função para fazer requisições à API PrimeCare
function fetchPrimeCareData(endpoint) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'ws.ciaprimecare.com.br',
      path: `/api${endpoint}`,
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${PRIMECARE_TOKEN}`,
        'token': PRIMECARE_TOKEN,
        'Accept': 'application/json'
      }
    };

    log(`   Requisitando: ${endpoint}`, 'dim');

    const req = https.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        if (res.statusCode === 200) {
          try {
            const json = JSON.parse(data);
            resolve(json);
          } catch (error) {
            reject(new Error(`Erro ao parsear JSON: ${error.message}`));
          }
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${data}`));
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.setTimeout(30000, () => {
      req.destroy();
      reject(new Error('Timeout na requisição'));
    });

    req.end();
  });
}

async function migrate() {
  log('\n🚀 Migração PrimeCare → MongoDB\n', 'cyan');
  log(`API: ${PRIMECARE_API}`, 'dim');
  log(`MongoDB: ${MONGO_DB}`, 'dim');
  log('');

  // Verificar token
  if (!PRIMECARE_TOKEN) {
    log('❌ CIAPRIME_TOKEN não encontrado no .env', 'red');
    process.exit(1);
  }

  if (!MONGO_URI) {
    log('❌ MONGO_URI não encontrado no .env', 'red');
    process.exit(1);
  }

  let mongoClient;

  try {
    // Conectar ao MongoDB
    log('📦 Conectando ao MongoDB...', 'yellow');
    mongoClient = new MongoClient(MONGO_URI);
    await mongoClient.connect();
    const db = mongoClient.db(MONGO_DB);
    log('   Conectado!\n', 'green');

    let totalImported = 0;
    const summary = [];

    // Migrar cada endpoint
    for (const endpoint of ENDPOINTS) {
      log(`📥 Migrando: ${endpoint.endpoint} → ${endpoint.collection}`, 'yellow');

      try {
        // Buscar dados da API
        const apiData = await fetchPrimeCareData(endpoint.endpoint);

        // Extrair records baseado no dataKey
        let records = [];
        if (endpoint.dataKey) {
          // Resposta paginada - pegar do campo especificado
          records = apiData[endpoint.dataKey] || [];
        } else if (Array.isArray(apiData)) {
          // Array direto
          records = apiData;
        } else {
          log(`   ⚠️  Estrutura de resposta desconhecida`, 'yellow');
          log(`   Resposta: ${JSON.stringify(apiData).substring(0, 200)}`, 'dim');
          continue;
        }

        if (records.length === 0) {
          log(`   ○ Nenhum registro encontrado`, 'dim');
          summary.push({ endpoint: endpoint.endpoint, imported: 0, skipped: 0 });
          continue;
        }

        // Transformar dados
        log(`   Transformando ${records.length} registros...`, 'dim');
        const transformed = records
          .map(record => {
            try {
              return endpoint.transform(record);
            } catch (error) {
              log(`   ⚠️  Erro ao transformar registro: ${error.message}`, 'yellow');
              return null;
            }
          })
          .filter(doc => doc !== null);

        // Inserir no MongoDB (usando upsert para evitar duplicatas)
        const collection = db.collection(endpoint.collection);
        let imported = 0;
        let skipped = 0;

        for (const doc of transformed) {
          try {
            const result = await collection.updateOne(
              { _id: doc._id },
              { $set: doc },
              { upsert: true }
            );

            if (result.upsertedCount > 0) {
              imported++;
            } else {
              skipped++;
            }
          } catch (error) {
            log(`   ⚠️  Erro ao inserir ${doc._id}: ${error.message}`, 'yellow');
            skipped++;
          }
        }

        totalImported += imported;
        log(`   ✓ ${imported} novos, ${skipped} atualizados`, 'green');
        summary.push({
          endpoint: endpoint.endpoint,
          collection: endpoint.collection,
          total: records.length,
          imported,
          skipped
        });

      } catch (error) {
        log(`   ❌ Erro: ${error.message}`, 'red');
        summary.push({
          endpoint: endpoint.endpoint,
          error: error.message
        });
      }

      log('');
    }

    // Resumo final
    log('✨ Migração concluída!\n', 'green');
    log('📊 Resumo:', 'cyan');
    log(`   Total importado: ${totalImported} novos documentos`, 'dim');
    log('');

    log('📋 Detalhes por collection:', 'cyan');
    for (const item of summary) {
      if (item.error) {
        log(`   ❌ ${item.endpoint}: ${item.error}`, 'red');
      } else {
        log(`   ${item.collection.padEnd(30)} ${item.imported} novos / ${item.skipped} atualizados`, 'dim');
      }
    }

    log('');

  } catch (error) {
    log('\n❌ Erro na migração:', 'red');
    console.error(error);
    process.exit(1);
  } finally {
    if (mongoClient) {
      await mongoClient.close();
      log('🔌 Conexão fechada.', 'dim');
    }
  }
}

// Executar
migrate();
