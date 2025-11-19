/**
 * Script para testar a API diretamente
 * Simula o que o frontend faz quando você clica em criar/deletar
 */

const API_BASE = 'http://localhost:5000';

async function testAPI() {
  console.log('\n🧪 TESTANDO API DO ADMIN\n');
  console.log('='.repeat(70));

  // ========================================================================
  // 1. HEALTH CHECK
  // ========================================================================
  console.log('\n1️⃣  HEALTH CHECK - /api/health');
  console.log('-'.repeat(70));

  try {
    const healthRes = await fetch(`${API_BASE}/api/health`);
    console.log(`Status: ${healthRes.status} ${healthRes.statusText}`);

    if (healthRes.ok) {
      const data = await healthRes.json();
      console.log('✅ API está rodando!');
      console.log('Resposta:', JSON.stringify(data, null, 2));
    } else {
      console.log('❌ API retornou erro');
      console.log('Body:', await healthRes.text());
    }
  } catch (error) {
    console.log('❌ ERRO: API não está acessível');
    console.log('Erro:', error.message);
    console.log('\n⚠️  SOLUÇÃO: Inicie a API com: npm run api:dev');
    return;
  }

  // ========================================================================
  // 2. LISTAR CONTRATOS (GET)
  // ========================================================================
  console.log('\n2️⃣  LISTAR CONTRATOS - GET /api/collections/contratos');
  console.log('-'.repeat(70));

  try {
    const listRes = await fetch(`${API_BASE}/api/collections/contratos`);
    console.log(`Status: ${listRes.status} ${listRes.statusText}`);

    if (listRes.ok) {
      const data = await listRes.json();
      console.log(`✅ Retornou ${data.data.length} contratos`);
      console.log(`Total no banco: ${data.pagination.total}`);
    } else {
      console.log('❌ Erro ao listar');
      console.log('Body:', await listRes.text());
    }
  } catch (error) {
    console.log('❌ ERRO:', error.message);
  }

  // ========================================================================
  // 3. CRIAR CONTRATO (POST)
  // ========================================================================
  console.log('\n3️⃣  CRIAR CONTRATO - POST /api/collections/contratos');
  console.log('-'.repeat(70));

  const novoContrato = {
    tenant_id: 'cia_cuidadores_jf',
    assistido_id: 'asst_teste_manual',
    familia: {
      nome: 'Teste Manual API',
      telefone: '+5532999999999',
      email: 'teste@manual.com'
    },
    guardiao_id: 'func001',
    valor_mensal: 5500,
    data_inicio: '2025-10-15',
    tipo_servico: 'plantao_24h',
    status: 'ativo',
    canal_captacao: 'Teste'
  };

  console.log('Dados enviados:', JSON.stringify(novoContrato, null, 2));

  try {
    const createRes = await fetch(`${API_BASE}/api/collections/contratos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(novoContrato),
    });

    console.log(`\nStatus: ${createRes.status} ${createRes.statusText}`);

    if (createRes.status === 201) {
      const created = await createRes.json();
      console.log('✅ CONTRATO CRIADO COM SUCESSO!');
      console.log('ID gerado:', created._id);
      console.log('Resposta completa:', JSON.stringify(created, null, 2));

      // Guardar ID para deletar depois
      global.createdId = created._id;
    } else {
      console.log('❌ ERRO AO CRIAR');
      console.log('Body:', await createRes.text());
    }
  } catch (error) {
    console.log('❌ ERRO:', error.message);
  }

  // ========================================================================
  // 4. DELETAR CONTRATO (DELETE)
  // ========================================================================
  if (global.createdId) {
    console.log('\n4️⃣  DELETAR CONTRATO - DELETE /api/collections/contratos/:id');
    console.log('-'.repeat(70));
    console.log('ID para deletar:', global.createdId);

    try {
      const deleteRes = await fetch(`${API_BASE}/api/collections/contratos/${global.createdId}`, {
        method: 'DELETE',
      });

      console.log(`Status: ${deleteRes.status} ${deleteRes.statusText}`);

      if (deleteRes.status === 204) {
        console.log('✅ CONTRATO DELETADO COM SUCESSO!');
      } else {
        console.log('❌ ERRO AO DELETAR');
        console.log('Body:', await deleteRes.text());
      }
    } catch (error) {
      console.log('❌ ERRO:', error.message);
    }
  }

  // ========================================================================
  // 5. TESTAR OUTRAS COLLECTIONS FINANCEIRAS
  // ========================================================================
  console.log('\n5️⃣  TESTAR OUTRAS COLLECTIONS FINANCEIRAS');
  console.log('-'.repeat(70));

  const collections = [
    'recebimentos',
    'pagamentos',
    'cancelamentos',
    'alertas_financeiros',
    'oportunidades'
  ];

  for (const collection of collections) {
    try {
      const res = await fetch(`${API_BASE}/api/collections/${collection}?limit=1`);
      if (res.ok) {
        const data = await res.json();
        console.log(`✅ ${collection}: ${data.pagination.total} registros`);
      } else {
        console.log(`❌ ${collection}: Erro ${res.status}`);
      }
    } catch (error) {
      console.log(`❌ ${collection}: ${error.message}`);
    }
  }

  console.log('\n' + '='.repeat(70));
  console.log('🏁 TESTE CONCLUÍDO');
  console.log('='.repeat(70) + '\n');
}

// Executar
testAPI().catch(console.error);
