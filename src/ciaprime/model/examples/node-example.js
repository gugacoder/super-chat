/**
 * Exemplos de uso do modelo MongoDB CiaPrime em Node.js
 *
 * Instalar dependências:
 *   npm install mongodb
 *
 * Executar:
 *   node node-example.js
 */

const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb://localhost:27017';
const DATABASE_NAME = 'ciaprime_demo';

async function exemplos() {
  const client = new MongoClient(MONGODB_URI);

  try {
    await client.connect();
    console.log('✅ Conectado ao MongoDB\n');

    const db = client.db(DATABASE_NAME);

    // ========================================
    // 1. RECRUTAMENTO AUTOMATIZADO
    // ========================================
    console.log('📋 1. Buscar candidatos aprovados para convocar\n');

    const candidatosParaConvocar = await db.collection('candidatos').find({
      status: 'aprovado',
      convocado: false,
      score_confianca: { $gte: 80 }
    }).toArray();

    console.log(`   Encontrados ${candidatosParaConvocar.length} candidatos`);
    candidatosParaConvocar.forEach(c => {
      console.log(`   - ${c.nome} (score: ${c.score_confianca}%)`);
    });
    console.log('');

    // ========================================
    // 2. MATCHING INTELIGENTE
    // ========================================
    console.log('🎯 2. Buscar candidatos para assistido com Alzheimer no Centro\n');

    const candidatosMatch = await db.collection('candidatos').find({
      status: 'aprovado',
      'experiencia.areas': 'Alzheimer',
      'endereco.bairro': 'Centro',
      'disponibilidade.inicio_imediato': true
    }).toArray();

    console.log(`   Encontrados ${candidatosMatch.length} candidatos elegíveis`);
    candidatosMatch.forEach(c => {
      console.log(`   - ${c.nome} (${c.experiencia.anos_total} anos exp.)`);
    });
    console.log('');

    // ========================================
    // 3. HUMANIZAÇÃO DE RELATÓRIOS
    // ========================================
    console.log('📝 3. Relatórios aguardando revisão humana\n');

    const relatoriosPendentes = await db.collection('relatorios').find({
      status: 'aguardando_revisao',
      'validacao.tentativa': { $gte: 2 }
    }).toArray();

    console.log(`   ${relatoriosPendentes.length} relatórios precisam de atenção`);
    relatoriosPendentes.forEach(r => {
      console.log(`   - Assistido: ${r.assistido_id} (${r.validacao.tentativa} tentativas)`);
    });
    console.log('');

    // ========================================
    // 4. ASSISTENTE DE EXPECTATIVAS
    // ========================================
    console.log('⚠️  4. Guardiões em risco de perder prêmio\n');

    const guardioesRisco = await db.collection('comportamento_guardiao').find({
      nivel: 'vermelho',
      pct_falha: { $gte: 50 }
    }).toArray();

    console.log(`   ${guardioesRisco.length} guardiões em nível vermelho`);

    for (const comp of guardioesRisco) {
      const funcionario = await db.collection('funcionarios')
        .findOne({ _id: comp.funcionario_id });

      const expectativa = await db.collection('expectativas')
        .findOne({ _id: comp.expectativa_id });

      console.log(`   - ${funcionario?.nome || comp.funcionario_id}: ${comp.pct_falha}% falha em "${expectativa?.nome}"`);
    }
    console.log('');

    // ========================================
    // 5. DASHBOARD ANALÍTICO
    // ========================================
    console.log('📊 5. Métricas da última semana\n');

    const metricas = await db.collection('metricas_dashboard').aggregate([
      {
        $match: {
          data: {
            $gte: new Date(new Date().setDate(new Date().getDate() - 7))
          },
          periodo: 'dia'
        }
      },
      {
        $group: {
          _id: null,
          curriculos_total: { $sum: '$recrutamento.curriculos_cadastrados' },
          entrevistas_total: { $sum: '$recrutamento.entrevistas_realizadas' },
          taxa_no_show_media: { $avg: '$recrutamento.taxa_no_show' },
          adesao_ponto_media: { $avg: '$ponto.adesao_pct' }
        }
      }
    ]).toArray();

    if (metricas.length > 0) {
      const m = metricas[0];
      console.log(`   Currículos: ${m.curriculos_total}`);
      console.log(`   Entrevistas: ${m.entrevistas_total}`);
      console.log(`   Taxa no-show média: ${(m.taxa_no_show_media * 100).toFixed(1)}%`);
      console.log(`   Adesão ponto média: ${(m.adesao_ponto_media * 100).toFixed(1)}%`);
    } else {
      console.log('   Sem métricas disponíveis para a última semana');
    }
    console.log('');

    // ========================================
    // 6. INSIGHTS PROATIVOS
    // ========================================
    console.log('💡 6. Insights não visualizados\n');

    const insights = await db.collection('insights_ia').find({
      visualizado: false
    }).sort({ severidade: -1, data_geracao: -1 }).toArray();

    console.log(`   ${insights.length} insights pendentes`);
    insights.forEach(i => {
      const emoji = i.severidade === 'critica' ? '🔴' : i.severidade === 'media' ? '🟡' : '🔵';
      console.log(`   ${emoji} ${i.titulo}`);
    });
    console.log('');

    // ========================================
    // 7. FILA DE APROVAÇÕES
    // ========================================
    console.log('✅ 7. Itens na fila de aprovações\n');

    const filaItens = await db.collection('fila_aprovacoes').find({
      status: 'pendente'
    }).sort({ severidade: -1, prazo_timeout: 1 }).toArray();

    console.log(`   ${filaItens.length} itens aguardando ação`);
    filaItens.forEach(item => {
      const minutos = Math.floor(
        (new Date(item.prazo_timeout) - new Date()) / 1000 / 60
      );
      const emoji = item.severidade === 'critica' ? '🔴' : item.severidade === 'media' ? '🟡' : '🟢';
      console.log(`   ${emoji} ${item.tipo}: ${item.titulo} (${minutos} min restantes)`);
    });
    console.log('');

    // ========================================
    // 8. ANÁLISE HISTÓRICA
    // ========================================
    console.log('📈 8. Histórico de entrevistas por resultado\n');

    const historicoEntrevistas = await db.collection('entrevistas').aggregate([
      {
        $group: {
          _id: '$resultado',
          total: { $sum: 1 },
          duracao_media: { $avg: '$duracao_minutos' }
        }
      },
      { $sort: { total: -1 } }
    ]).toArray();

    historicoEntrevistas.forEach(h => {
      console.log(`   ${h._id || 'Sem resultado'}: ${h.total} entrevistas (média ${h.duracao_media?.toFixed(1)}min)`);
    });
    console.log('');

  } catch (error) {
    console.error('❌ Erro:', error);
  } finally {
    await client.close();
    console.log('🔌 Conexão fechada');
  }
}

// Executar exemplos
exemplos();
