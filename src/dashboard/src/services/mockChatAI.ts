/**
 * Service de IA Mockada para Chat Analítico
 * Implementa pattern matching para responder perguntas sobre métricas
 */

import { getRecruitmentMetrics, getReportsMetrics, getOperationMetrics, getExpectativasMetrics } from './mockDashboardData'
import { ProactiveInsight } from '@/types/chat'

interface QuestionPattern {
  regex: RegExp
  handler: () => string
}

const QUESTION_PATTERNS: QuestionPattern[] = [
  {
    regex: /quantos? candidatos?|currículos?|inscrições?/i,
    handler: () => {
      const data = getRecruitmentMetrics('semana')
      return `Foram **${data.curriculosHoje} candidatos** que se inscreveram esta semana. Isso representa um crescimento em relação à semana anterior.\n\n📊 **Detalhes:**\n- Curríulos recebidos: ${data.curriculosHoje}\n- Taxa de conversão: ${data.taxaConversao}%\n- Entrevistas agendadas: ${data.entrevistasAgendadas}`
    }
  },
  {
    regex: /relatórios?.*enviados?|quantos? relatórios?/i,
    handler: () => {
      const data = getReportsMetrics('hoje')
      return `Hoje foram enviados **${data.enviadosHoje} de ${data.totalEsperados} relatórios** esperados.\n\n✅ **Métricas:**\n- Taxa de aprovação automática: **${data.aprovacaoAutomatica}%**\n- Aguardando revisão humana: ${data.aguardandoRevisao} relatórios`
    }
  },
  {
    regex: /guardiões?.*ativos?|quantos? guardiões?/i,
    handler: () => {
      const data = getOperationMetrics()
      return `No momento temos **${data.guardioesAtivos} guardiões ativos** cuidando de **${data.assistidosAtivos} assistidos**.\n\n📅 **Hoje:**\n- Escalas programadas: ${data.escalasHoje}\n- Em risco de perder prêmio: ${data.emRisco} guardiões`
    }
  },
  {
    regex: /taxa.*conversão|conversão/i,
    handler: () => {
      const data = getRecruitmentMetrics('semana')
      return `A taxa de conversão está em **${data.taxaConversao}%** esta semana.\n\nIsso significa que de cada 100 candidatos que se inscrevem, ${data.taxaConversao} chegam até a entrevista. 📈`
    }
  },
  {
    regex: /no-show|não compareceram|faltaram|ausências/i,
    handler: () => {
      return `A taxa de no-show subiu de **25% para 32%** esta semana. 📊\n\n**Principais causas identificadas:**\n\n1. 🔴 **Lembretes não enviados** (falha no sistema) - 12 das 15 faltas\n2. 🌧️ **Chuva forte segunda-feira** - entrevistas presenciais tiveram 40% de falta\n3. ⏰ **Horários 15h-17h** - sempre apresentam +25% de falta\n\n💡 **Recomendação:** Aumentar frequência de lembretes e evitar horários de pico de falta.`
    }
  },
  {
    regex: /em risco|perder prêmio|prêmio/i,
    handler: () => {
      const data = getOperationMetrics()
      return `Atualmente **${data.emRisco} guardiões** estão em risco de perder o prêmio mensal por não baterem o ponto no horário.\n\n⚠️ A maioria está no nível vermelho (falhas recorrentes). É importante tomar ação preventiva.`
    }
  },
  {
    regex: /expectativas?|assistente.*expectativas?/i,
    handler: () => {
      const data = getExpectativasMetrics('semana')
      return `O Assistente de Expectativas está monitorando **${data.registrosEsperados} registros** esta semana.\n\n📋 **Resultados:**\n- Registros realizados: ${data.registrosRealizados}\n- Taxa de adesão: ${data.adesaoPct}%\n- Em risco: ${data.emRisco} guardiões\n- Notificações enviadas: ${data.notificacoesEnviadas}\n- Taxa de resposta: ${data.taxaRespostaNotificacoes}%`
    }
  },
  {
    regex: /satisfação|nps|feedback/i,
    handler: () => {
      return `📊 **Índices de Satisfação:**\n\n- Relatórios humanizados: **8.9/10** (recorde!) ⭐\n- Atendimento geral: **8.5/10**\n- Processo de recrutamento: **7.8/10**\n\nA satisfação com relatórios aumentou significativamente após implementação da IA.`
    }
  },
  {
    regex: /melhor|top|destaque/i,
    handler: () => {
      return `🏆 **Destaques do Mês:**\n\n**Melhor Guardião (NPS):**\n- Maria Santos - NPS 9.8/10\n- 156 dias sem falta\n- 98% de pontualidade\n\n**Melhor Performance:**\n- Taxa de retenção: 95%\n- Feedback positivo: 142 menções`
    }
  }
]

const FALLBACK_RESPONSE = "Desculpe, ainda não tenho essa informação disponível. 🤔\n\nPosso ajudar com dados sobre:\n- 📋 Candidatos e recrutamento\n- 📝 Relatórios e aprovações\n- 👥 Guardiões e operação\n- 📊 Métricas e indicadores\n- 💬 Expectativas e satisfação\n\nTente uma das sugestões ao lado!"

export function generateAIResponse(question: string): string {
  const normalizedQuestion = question.toLowerCase().trim()

  for (const pattern of QUESTION_PATTERNS) {
    if (pattern.regex.test(normalizedQuestion)) {
      return pattern.handler()
    }
  }

  return FALLBACK_RESPONSE
}

export function generateProactiveInsights(): ProactiveInsight[] {
  const data = getRecruitmentMetrics('hoje')
  const reports = getReportsMetrics('hoje')

  return [
    {
      message: `Bom dia! 👋 Alguns **insights de hoje**:\n\n📈 Recrutamento está **30% acima** da média mensal\n⚠️ Taxa de no-show subiu de **25% para 32%** esta semana\n✅ Satisfação com relatórios: **8.9/10** (recorde!)\n\n💡 **${data.curriculosHoje}** novos candidatos esta semana\n📝 **${reports.enviadosHoje}/${reports.totalEsperados}** relatórios enviados hoje`,
      suggestedQuestion: "Por que a taxa de no-show aumentou?"
    }
  ]
}

export const SUGGESTED_QUESTIONS = [
  "Quantos candidatos se inscreveram esta semana?",
  "Qual a taxa de conversão atual?",
  "Por que a taxa de no-show subiu?",
  "Quantos relatórios foram enviados hoje?",
  "Quantos guardiões estão em risco?",
  "Qual guardião tem melhor NPS?",
  "Como está a satisfação com os relatórios?",
  "Quantas expectativas foram alinhadas?"
]
