/**
 * Popular MongoDB com dados financeiros via API
 * Usa a API existente ao invés de conectar direto no MongoDB
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_BASE = 'http://localhost:5000';

async function populate() {
  console.log('\n🚀 POPULANDO MONGODB VIA API');
  console.log('='.repeat(70));

  // Carregar mock-database.json
  const mockPath = path.join(__dirname, '../../.tmp/mock-database.json');
  console.log('\n📂 Carregando:', mockPath);

  if (!fs.existsSync(mockPath)) {
    console.error('❌ Arquivo não encontrado');
    process.exit(1);
  }

  const mockData = JSON.parse(fs.readFileSync(mockPath, 'utf-8'));
  console.log('✅ Arquivo carregado');

  // Collections financeiras
  const collections = [
    'contratos',
    'recebimentos',
    'pagamentos',
    'cancelamentos',
    'alertas_financeiros',
    'oportunidades'
  ];

  console.log('\n📥 INSERINDO DADOS VIA API');
  console.log('-'.repeat(70));

  for (const collectionName of collections) {
    const data = mockData[collectionName];

    if (!data || data.length === 0) {
      console.log(`⚠️  ${collectionName}: Sem dados no mock`);
      continue;
    }

    console.log(`\n📋 ${collectionName}: ${data.length} registros`);

    let inserted = 0;
    let errors = 0;

    for (const doc of data) {
      try {
        const res = await fetch(`${API_BASE}/api/collections/${collectionName}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(doc)
        });

        if (res.ok) {
          inserted++;
          process.stdout.write(`\r   Inserindo: ${inserted}/${data.length}`);
        } else {
          errors++;
          const error = await res.text();
          console.log(`\n   ❌ Erro ao inserir ${doc._id}:`, error);
        }
      } catch (error) {
        errors++;
        console.log(`\n   ❌ Erro ao inserir ${doc._id}:`, error.message);
      }
    }

    console.log(`\n   ✅ ${inserted} inseridos, ${errors} erros`);
  }

  // Verificar resultado final
  console.log('\n' + '='.repeat(70));
  console.log('📊 VERIFICANDO RESULTADO');
  console.log('='.repeat(70));

  for (const collectionName of collections) {
    try {
      const res = await fetch(`${API_BASE}/api/collections/${collectionName}?limit=1`);
      if (res.ok) {
        const data = await res.json();
        console.log(`✅ ${collectionName.padEnd(25)}: ${data.pagination.total.toString().padStart(4)} registros`);
      }
    } catch (error) {
      console.log(`❌ ${collectionName.padEnd(25)}: ${error.message}`);
    }
  }

  console.log('\n' + '='.repeat(70));
  console.log('🎉 POPULAÇÃO CONCLUÍDA!');
  console.log('='.repeat(70) + '\n');
}

populate().catch(console.error);
