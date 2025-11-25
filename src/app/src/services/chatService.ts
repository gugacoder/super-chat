/**
 * Chat Service - Consultas reais ao MongoDB e IA
 * Substitui mockChatAI.ts com dados reais
 */

import { Message, Conversation, ProactiveInsight } from '@/types/chat'
import {
  getRecruitmentMetrics,
  getReportsMetrics,
  getOperationMetrics,
  getExpectativasMetrics,
  getFinanceMetrics
} from './dashboardService'

const API_BASE = '/api'

/**
 * Executa query no MongoDB através do proxy /api/query
 */
async function executeQuery<T = any>(collection: string, command: any): Promise<T> {
  const response = await fetch(`${API_BASE}/query`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include', // Envia cookies automaticamente (incluindo token de auth)
    body: JSON.stringify({
      collection,
      command
    })
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || `Failed to query ${collection}`)
  }

  const result = await response.json()
  return result.data
}

/**
 * Carregar conversa do MongoDB ou localStorage
 */
export async function loadConversation(conversationId?: string): Promise<Message[]> {
  if (conversationId) {
    // Buscar conversa específica do MongoDB
    const conversa = await executeQuery<any>('conversas_chat', {
      findOne: { _id: conversationId }
    })

    if (conversa && conversa.messages) {
      return conversa.messages.map((m: any) => ({
        id: m.id,
        role: m.role,
        content: m.content,
        timestamp: new Date(m.timestamp),
        modelId: m.modelId // Carregar modelId se existir
      }))
    }
  }

  // Fallback: buscar do localStorage
  const stored = localStorage.getItem('chat_messages')
  if (stored) {
    const parsed = JSON.parse(stored)
    return parsed.map((m: any) => ({
      ...m,
      timestamp: new Date(m.timestamp),
      modelId: m.modelId // Carregar modelId se existir
    }))
  }

  return []
}

/**
 * Salvar conversa no MongoDB
 */
export async function saveConversation(messages: Message[]): Promise<string> {
  const conversation = {
    messages: messages.map(m => ({
      id: m.id,
      role: m.role,
      content: m.content,
      timestamp: m.timestamp.toISOString(),
      modelId: m.modelId // Salvar modelId se existir
    })),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }

  const result = await executeQuery<any>('conversas_chat', {
    insertOne: conversation
  })

  // Também salvar no localStorage como backup
  localStorage.setItem('chat_messages', JSON.stringify(messages))

  return result._id
}

/**
 * Atualizar conversa existente
 */
export async function updateConversation(conversationId: string, messages: Message[]): Promise<void> {
  await executeQuery('conversas_chat', {
    updateOne: {
      filter: { _id: conversationId },
      update: {
        $set: {
          messages: messages.map(m => ({
            id: m.id,
            role: m.role,
            content: m.content,
            timestamp: m.timestamp.toISOString(),
            modelId: m.modelId // Salvar modelId se existir
          })),
          updatedAt: new Date().toISOString()
        }
      }
    }
  })

  // Também atualizar localStorage
  localStorage.setItem('chat_messages', JSON.stringify(messages))
}

/**
 * Limpar histórico de mensagens
 */
export function clearHistory(): void {
  localStorage.removeItem('chat_messages')
}

/**
 * Gerar resposta da IA baseada em dados reais
 */
export async function generateAIResponse(question: string): Promise<string> {
  const normalizedQuestion = question.toLowerCase().trim()

  // Padrões de perguntas e suas respostas baseadas em dados reais
  try {
    // Recrutamento
    if (/quantos? candidatos?|currículos?|inscrições?/i.test(normalizedQuestion)) {
      const data = await getRecruitmentMetrics('semana')
      return `Foram **${data.curriculosHoje} candidatos** que se inscreveram esta semana.\n\n📊 **Detalhes:**\n- Curríulos recebidos: ${data.curriculosHoje}\n- Taxa de conversão: ${data.taxaConversao}%\n- Entrevistas agendadas: ${data.entrevistasAgendadas}`
    }

    // Relatórios
    if (/relatórios?.*enviados?|quantos? relatórios?/i.test(normalizedQuestion)) {
      const data = await getReportsMetrics('hoje')
      return `Hoje foram enviados **${data.enviadosHoje} de ${data.totalEsperados} relatórios** esperados.\n\n✅ **Métricas:**\n- Taxa de aprovação automática: **${data.aprovacaoAutomatica}%**\n- Aguardando revisão humana: ${data.aguardandoRevisao} relatórios`
    }

    // Guardiões
    if (/guardiões?.*ativos?|quantos? guardiões?/i.test(normalizedQuestion)) {
      const data = await getOperationMetrics()
      return `No momento temos **${data.guardioesAtivos} guardiões ativos** cuidando de **${data.assistidosAtivos} assistidos**.\n\n📅 **Hoje:**\n- Escalas programadas: ${data.escalasHoje}\n- Em risco de perder prêmio: ${data.emRisco} guardiões`
    }

    // Taxa de conversão
    if (/taxa.*conversão|conversão/i.test(normalizedQuestion)) {
      const data = await getRecruitmentMetrics('semana')
      return `A taxa de conversão está em **${data.taxaConversao}%** esta semana.\n\nIsso significa que de cada 100 candidatos que se inscrevem, ${data.taxaConversao} chegam até a entrevista. 📈`
    }

    // Guardiões em risco
    if (/em risco|perder prêmio|prêmio/i.test(normalizedQuestion)) {
      const data = await getOperationMetrics()
      return `Atualmente **${data.emRisco} guardiões** estão em risco de perder o prêmio mensal por não baterem o ponto no horário.\n\n⚠️ A maioria está no nível vermelho (falhas recorrentes). É importante tomar ação preventiva.`
    }

    // Expectativas
    if (/expectativas?|assistente.*expectativas?/i.test(normalizedQuestion)) {
      const data = await getExpectativasMetrics('semana')
      return `O Assistente de Expectativas está monitorando **${data.registrosEsperados} registros** esta semana.\n\n📋 **Resultados:**\n- Registros realizados: ${data.registrosRealizados}\n- Taxa de adesão: ${data.adesaoPct}%\n- Em risco: ${data.emRisco} guardiões\n- Notificações enviadas: ${data.notificacoesEnviadas}\n- Taxa de resposta: ${data.taxaRespostaNotificacoes}%`
    }

    // Financeiro
    if (/faturamento|receita|financeiro/i.test(normalizedQuestion)) {
      const data = await getFinanceMetrics('mes')
      return `📊 **Métricas Financeiras do Mês:**\n\n- Faturamento: **R$ ${(data.faturamentoMensal / 1000).toFixed(0)}k** (Meta: R$ ${(data.metaFaturamento / 1000).toFixed(0)}k)\n- Margem líquida: **${data.margemLiquida}%**\n- Inadimplência: ${data.inadimplenciaPct}% (R$ ${(data.inadimplenciaValor / 1000).toFixed(0)}k)\n- Taxa de churn: ${data.taxaChurn}%\n- Clientes em risco: ${data.clientesEmRisco}`
    }

    // Fluxo de caixa
    if (/fluxo.*caixa|caixa/i.test(normalizedQuestion)) {
      const data = await getFinanceMetrics('mes')
      const saldo = data.fluxoCaixaLiquido >= 0 ? 'positivo' : 'negativo'
      const emoji = data.fluxoCaixaLiquido >= 0 ? '✅' : '⚠️'
      return `${emoji} **Fluxo de Caixa (próximos 30 dias):**\n\n- Recebimentos previstos: R$ ${(data.recebimentosPrevistos / 1000).toFixed(0)}k\n- Pagamentos previstos: R$ ${(data.pagamentosPrevistos / 1000).toFixed(0)}k\n- Saldo líquido: **R$ ${(data.fluxoCaixaLiquido / 1000).toFixed(0)}k** (${saldo})`
    }

    // No-show
    if (/no-show|não compareceram|faltaram|ausências/i.test(normalizedQuestion)) {
      const entrevistas = await executeQuery<any[]>('entrevistas', {
        find: {
          status: 'no_show',
          data_agendamento: {
            $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
          }
        }
      })

      const total = await executeQuery<any[]>('entrevistas', {
        find: {
          data_agendamento: {
            $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
          }
        }
      })

      const taxaNoShow = total.length > 0 ? Math.round((entrevistas.length / total.length) * 100) : 0

      return `A taxa de no-show está em **${taxaNoShow}%** esta semana (${entrevistas.length} de ${total.length} entrevistas).\n\n💡 **Recomendação:** ${taxaNoShow > 25 ? 'Taxa acima do normal. Aumentar frequência de lembretes.' : 'Taxa dentro do esperado.'}`
    }

    // Melhor/Top
    if (/melhor|top|destaque/i.test(normalizedQuestion)) {
      const funcionarios = await executeQuery<any[]>('funcionarios', {
        find: { status: 'ativo', tipo: 'guardiao' },
        sort: { nps: -1 },
        limit: 1
      })

      if (funcionarios && funcionarios.length > 0) {
        const melhor = funcionarios[0]
        return `🏆 **Destaque do Mês:**\n\n**${melhor.nome}**\n- NPS: ${melhor.nps || 'N/A'}/10\n- Status: Ativo\n- Performance excepcional!`
      }

      return `🏆 **Destaques do Mês:**\n\nDados de performance em carregamento...`
    }

    // Fallback: resposta genérica
    return "Desculpe, ainda não tenho essa informação disponível. 🤔\n\nPosso ajudar com dados sobre:\n- 📋 Candidatos e recrutamento\n- 📝 Relatórios e aprovações\n- 👥 Guardiões e operação\n- 📊 Métricas e indicadores\n- 💰 Financeiro e fluxo de caixa\n- 💬 Expectativas e satisfação\n\nTente uma das sugestões ao lado!"

  } catch (error) {
    console.error('Erro ao gerar resposta da IA:', error)
    return "Desculpe, ocorreu um erro ao buscar os dados. Por favor, tente novamente."
  }
}

/**
 * Gerar insights proativos baseados em dados reais
 */
export async function generateProactiveInsights(): Promise<ProactiveInsight[]> {
  try {
    const recruitment = await getRecruitmentMetrics('hoje')
    const reports = await getReportsMetrics('hoje')
    const finance = await getFinanceMetrics('mes')
    const operation = await getOperationMetrics()

    const insights: ProactiveInsight[] = []

    // Insight principal
    insights.push({
      message: `Bom dia! 👋 **Insights de hoje:**\n\n📈 ${recruitment.curriculosHoje} novos candidatos\n📝 ${reports.enviadosHoje}/${reports.totalEsperados} relatórios enviados\n👥 ${operation.guardioesAtivos} guardiões ativos\n⚠️ ${operation.emRisco} guardiões em risco\n💰 Margem líquida: ${finance.margemLiquida}%`,
      suggestedQuestion: operation.emRisco > 0
        ? "Por que os guardiões estão em risco?"
        : "Como está o faturamento este mês?"
    })

    // Insight financeiro se houver alerta
    if (finance.fluxoCaixaLiquido < 0) {
      insights.push({
        message: `⚠️ **Alerta de Fluxo de Caixa:**\n\nPrevisão negativa de R$ ${(Math.abs(finance.fluxoCaixaLiquido) / 1000).toFixed(0)}k nos próximos 30 dias.`,
        suggestedQuestion: "O que posso fazer para melhorar o fluxo de caixa?"
      })
    }

    // Insight de inadimplência
    if (finance.inadimplenciaPct > 10) {
      insights.push({
        message: `💸 **Inadimplência em ${finance.inadimplenciaPct}%**\n\nR$ ${(finance.inadimplenciaValor / 1000).toFixed(0)}k em atraso. Meta: <8%`,
        suggestedQuestion: "Quais clientes estão inadimplentes?"
      })
    }

    return insights

  } catch (error) {
    console.error('Erro ao gerar insights proativos:', error)
    return [{
      message: "👋 Olá! Pergunte-me sobre métricas, candidatos, relatórios ou guardiões.",
      suggestedQuestion: "Quantos candidatos se inscreveram esta semana?"
    }]
  }
}

/**
 * Sugestões de perguntas
 */
export const SUGGESTED_QUESTIONS = [
  "Analise o funil de recrutamento dos últimos 30 dias e mostre um gráfico de conversão",
  "Liste os candidatos que não compareceram às entrevistas e sugira ações de reengajamento",
  "Mostre um mapa de calor dos guardiões em risco de perder prêmio e sugira intervenções prioritárias",
  "Projete a necessidade de contratação para os próximos 3 meses baseado nas escalas atuais",
  "Identifique os 3 maiores gargalos que afetam a margem líquida e proponha soluções",
  "Envie-me um email com o gráfico de evolução do faturamento vs meta dos últimos 6 meses",
  "Analise os relatórios com baixa aprovação automática e mostre padrões de erro",
  "Quais assistidos têm maior risco de churn? Sugira ações preventivas urgentes"
]

/**
 * Salvar insight como lido
 */
export async function markInsightAsRead(insightId: string): Promise<void> {
  await executeQuery('insights_ia', {
    updateOne: {
      filter: { _id: insightId },
      update: { $set: { read: true } }
    }
  })
}

/**
 * Buscar insights não lidos
 */
export async function getUnreadInsights(): Promise<number> {
  const insights = await executeQuery<any[]>('insights_ia', {
    find: { read: false }
  })

  return insights?.length || 0
}
