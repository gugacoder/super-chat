/**
 * Comparar como candidatos funciona vs como contratos está
 */

const API_BASE = 'http://localhost:5000';

async function compare() {
  console.log('\n🔍 COMPARANDO CANDIDATOS (funciona) vs CONTRATOS (não funciona)\n');
  console.log('='.repeat(70));

  // ========================================================================
  // 1. TESTAR CANDIDATOS
  // ========================================================================
  console.log('\n1️⃣  CANDIDATOS (collection que FUNCIONA)');
  console.log('-'.repeat(70));

  try {
    const res = await fetch(`${API_BASE}/api/collections/candidatos`);
    console.log(`Status: ${res.status} ${res.statusText}`);

    if (res.ok) {
      const data = await res.json();
      console.log(`✅ Retornou ${data.data.length} candidatos`);
      console.log(`Total no banco: ${data.pagination.total}`);

      if (data.data.length > 0) {
        console.log('\n📋 Estrutura do primeiro candidato:');
        const primeiro = data.data[0];
        console.log(JSON.stringify(primeiro, null, 2));
        console.log('\n📋 Campos disponíveis:', Object.keys(primeiro));
      }
    } else {
      console.log('❌ Erro:', await res.text());
    }
  } catch (error) {
    console.log('❌ ERRO:', error.message);
  }

  // ========================================================================
  // 2. TESTAR CONTRATOS
  // ========================================================================
  console.log('\n2️⃣  CONTRATOS (collection que NÃO funciona)');
  console.log('-'.repeat(70));

  try {
    const res = await fetch(`${API_BASE}/api/collections/contratos`);
    console.log(`Status: ${res.status} ${res.statusText}`);

    if (res.ok) {
      const data = await res.json();
      console.log(`Retornou ${data.data.length} contratos`);
      console.log(`Total no banco: ${data.pagination.total}`);

      if (data.data.length > 0) {
        console.log('\n📋 Estrutura do primeiro contrato:');
        const primeiro = data.data[0];
        console.log(JSON.stringify(primeiro, null, 2));
        console.log('\n📋 Campos disponíveis:', Object.keys(primeiro));
      } else {
        console.log('\n⚠️  BANCO VAZIO - Collection existe mas não tem dados');
      }
    } else {
      console.log('❌ Erro:', await res.text());
    }
  } catch (error) {
    console.log('❌ ERRO:', error.message);
  }

  // ========================================================================
  // 3. LISTAR TODAS AS COLLECTIONS
  // ========================================================================
  console.log('\n3️⃣  VERIFICAR TODAS AS COLLECTIONS NO BANCO');
  console.log('-'.repeat(70));

  const collections = [
    'candidatos',
    'entrevistas',
    'funcionarios',
    'assistidos',
    'contratos',
    'recebimentos',
    'pagamentos',
    'cancelamentos',
    'alertas_financeiros',
    'oportunidades'
  ];

  for (const col of collections) {
    try {
      const res = await fetch(`${API_BASE}/api/collections/${col}?limit=1`);
      if (res.ok) {
        const data = await res.json();
        const status = data.pagination.total > 0 ? '✅' : '⚠️ ';
        console.log(`${status} ${col.padEnd(25)}: ${data.pagination.total.toString().padStart(4)} registros`);
      } else {
        console.log(`❌ ${col.padEnd(25)}: Erro ${res.status}`);
      }
    } catch (error) {
      console.log(`❌ ${col.padEnd(25)}: ${error.message}`);
    }
  }

  // ========================================================================
  // 4. COMPARAÇÃO FINAL
  // ========================================================================
  console.log('\n' + '='.repeat(70));
  console.log('📊 DIAGNÓSTICO');
  console.log('='.repeat(70));

  console.log('\nSe candidatos tem dados e contratos não tem:');
  console.log('  → Collections financeiras estão configuradas corretamente');
  console.log('  → Mas o MongoDB está VAZIO');
  console.log('  → Solução: Popular o banco com dados');

  console.log('\nSe candidatos tem dados E contratos também tem:');
  console.log('  → Problema está no frontend (CollectionPage.tsx)');
  console.log('  → Precisa ajustar como os dados são exibidos');

  console.log('\nSe ambos estão vazios:');
  console.log('  → MongoDB conectado mas sem dados');
  console.log('  → Precisa popular com mock-database.json');

  console.log('\n' + '='.repeat(70) + '\n');
}

compare().catch(console.error);
