/**
 * Service de dados mockados para o Dashboard
 * Fornece dados realistas para demonstração das métricas
 */

import { RecruitmentMetrics, ReportsMetrics, OperationMetrics, PeriodFilter } from '@/types/dashboard'

/**
 * Retorna métricas de recrutamento baseado no período selecionado
 */
export function getRecruitmentMetrics(period: PeriodFilter): RecruitmentMetrics {
  const data: Record<PeriodFilter, RecruitmentMetrics> = {
    hoje: {
      curriculosHoje: 38,
      entrevistasAgendadas: 12,
      taxaConversao: 87
    },
    semana: {
      curriculosHoje: 142,
      entrevistasAgendadas: 45,
      taxaConversao: 82
    },
    mes: {
      curriculosHoje: 580,
      entrevistasAgendadas: 198,
      taxaConversao: 85
    }
  }
  return data[period]
}

/**
 * Retorna métricas de relatórios baseado no período selecionado
 */
export function getReportsMetrics(period: PeriodFilter): ReportsMetrics {
  const data: Record<PeriodFilter, ReportsMetrics> = {
    hoje: {
      enviadosHoje: 285,
      totalEsperados: 300,
      aprovacaoAutomatica: 94,
      aguardandoRevisao: 3
    },
    semana: {
      enviadosHoje: 1420,
      totalEsperados: 1500,
      aprovacaoAutomatica: 92,
      aguardandoRevisao: 12
    },
    mes: {
      enviadosHoje: 6200,
      totalEsperados: 6500,
      aprovacaoAutomatica: 93,
      aguardandoRevisao: 35
    }
  }
  return data[period]
}

/**
 * Retorna métricas operacionais (em tempo real, não variam por período)
 */
export function getOperationMetrics(): OperationMetrics {
  return {
    guardioesAtivos: 167,
    assistidosAtivos: 81,
    escalasHoje: 145,
    emRisco: 8
  }
}

/**
 * Retorna dados para gráfico de currículos por dia da semana
 */
export function getCurriculosPorDia() {
  return [
    { name: 'Seg', curriculos: 32, entrevistas: 8 },
    { name: 'Ter', curriculos: 45, entrevistas: 12 },
    { name: 'Qua', curriculos: 38, entrevistas: 10 },
    { name: 'Qui', curriculos: 52, entrevistas: 15 },
    { name: 'Sex', curriculos: 41, entrevistas: 11 },
    { name: 'Sáb', curriculos: 18, entrevistas: 4 },
    { name: 'Dom', curriculos: 12, entrevistas: 2 }
  ]
}

/**
 * Retorna dados para gráfico de relatórios por semana
 */
export function getRelatoriosPorSemana() {
  return [
    { name: 'Sem 1', enviados: 1420, esperados: 1500 },
    { name: 'Sem 2', enviados: 1380, esperados: 1500 },
    { name: 'Sem 3', enviados: 1450, esperados: 1500 },
    { name: 'Sem 4', enviados: 1490, esperados: 1500 }
  ]
}
