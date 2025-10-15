/**
 * Service de dados mockados para o Dashboard
 * Fornece dados realistas para demonstração das métricas
 */

import { RecruitmentMetrics, ReportsMetrics, OperationMetrics, ExpectativasMetrics, FinanceMetrics, SmartAlert, ContractRentability, PeriodFilter } from '@/types/dashboard'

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

/**
 * Retorna métricas de expectativas baseado no período selecionado
 */
export function getExpectativasMetrics(period: PeriodFilter): ExpectativasMetrics {
  const data: Record<PeriodFilter, ExpectativasMetrics> = {
    hoje: {
      registrosEsperados: 668,  // 167 guardiões × 4 momentos
      registrosRealizados: 652,
      adesaoPct: 98,
      emRisco: 8,
      distribuicaoNiveis: {
        verde: 112,   // 0-10% falha
        amarelo: 47,  // 11-50% falha
        vermelho: 8   // 51-100% falha
      },
      notificacoesEnviadas: 45,
      taxaRespostaNotificacoes: 87
    },
    semana: {
      registrosEsperados: 4676,  // 167 × 4 × 7
      registrosRealizados: 4520,
      adesaoPct: 97,
      emRisco: 12,
      distribuicaoNiveis: {
        verde: 108,
        amarelo: 47,
        vermelho: 12
      },
      notificacoesEnviadas: 285,
      taxaRespostaNotificacoes: 84
    },
    mes: {
      registrosEsperados: 20040,  // 167 × 4 × 30
      registrosRealizados: 19238,
      adesaoPct: 96,
      emRisco: 18,
      distribuicaoNiveis: {
        verde: 102,
        amarelo: 47,
        vermelho: 18
      },
      notificacoesEnviadas: 1150,
      taxaRespostaNotificacoes: 82
    }
  }
  return data[period]
}

/**
 * Retorna dados para gráfico de adesão por momento do dia
 */
export function getAdesaoPorMomento() {
  return [
    { name: 'Entrada', adesao: 98, total: 167 },
    { name: 'Almoço', adesao: 96, total: 167 },
    { name: 'Retorno', adesao: 97, total: 167 },
    { name: 'Saída', adesao: 99, total: 167 }
  ]
}

/**
 * Retorna dados para evolução semanal de adesão
 */
export function getEvolucaoAdesao() {
  return [
    { name: 'Seg', adesao: 97, emRisco: 10 },
    { name: 'Ter', adesao: 98, emRisco: 8 },
    { name: 'Qua', adesao: 96, emRisco: 12 },
    { name: 'Qui', adesao: 98, emRisco: 7 },
    { name: 'Sex', adesao: 99, emRisco: 6 },
    { name: 'Sáb', adesao: 97, emRisco: 9 },
    { name: 'Dom', adesao: 98, emRisco: 8 }
  ]
}

/**
 * Retorna métricas financeiras baseado no período selecionado
 */
export function getFinanceMetrics(period: PeriodFilter): FinanceMetrics {
  const data: Record<PeriodFilter, FinanceMetrics> = {
    hoje: {
      faturamentoMensal: 487000,
      metaFaturamento: 520000,
      inadimplenciaPct: 12,
      inadimplenciaValor: 58400,
      taxaChurn: 8,
      clientesEmRisco: 8,
      custoOperacional: 398000,
      margemLiquida: 18.3,
      recebimentosPrevistos: 180000,
      pagamentosPrevistos: 232000,
      fluxoCaixaLiquido: -52000
    },
    semana: {
      faturamentoMensal: 512000,
      metaFaturamento: 520000,
      inadimplenciaPct: 10,
      inadimplenciaValor: 51200,
      taxaChurn: 7,
      clientesEmRisco: 6,
      custoOperacional: 415000,
      margemLiquida: 19.0,
      recebimentosPrevistos: 385000,
      pagamentosPrevistos: 420000,
      fluxoCaixaLiquido: -35000
    },
    mes: {
      faturamentoMensal: 495000,
      metaFaturamento: 520000,
      inadimplenciaPct: 11,
      inadimplenciaValor: 54450,
      taxaChurn: 7.5,
      clientesEmRisco: 7,
      custoOperacional: 405000,
      margemLiquida: 18.2,
      recebimentosPrevistos: 495000,
      pagamentosPrevistos: 580000,
      fluxoCaixaLiquido: -85000
    }
  }
  return data[period]
}

/**
 * Retorna alertas inteligentes financeiros ordenados por prioridade
 */
export function getSmartAlerts(): SmartAlert[] {
  return [
    {
      id: '1',
      type: 'critical',
      category: 'Fluxo de Caixa',
      title: 'Déficit previsto em 3 dias',
      description: 'Semana 15-21/out terá déficit de R$ 52.000. FGTS vence em 3 dias.',
      impact: 52000,
      action: 'Antecipar 2 recebíveis HOJE ou negociar prazo',
      priority: 5
    },
    {
      id: '2',
      type: 'critical',
      category: 'Churn',
      title: '8 clientes em risco de cancelamento',
      description: 'Clientes identificados com 85% de probabilidade de churn. Perda potencial: R$ 30.400/mês',
      impact: 30400,
      action: 'Ligar HOJE para reunião de alinhamento',
      priority: 5
    },
    {
      id: '3',
      type: 'warning',
      category: 'Inadimplência',
      title: 'Taxa de inadimplência em 12%',
      description: 'R$ 58.400 em atraso. Meta: <8%. 15 clientes com pagamento vencido.',
      impact: 58400,
      action: 'Acionar cobrança preventiva nos próximos 2 dias',
      priority: 4
    },
    {
      id: '4',
      type: 'warning',
      category: 'Rentabilidade',
      title: '15 contratos com margem <5%',
      description: 'Contratos operando abaixo da margem mínima. Total em risco: R$ 48.000/mês',
      impact: 48000,
      action: 'Aplicar reajuste de 12% ou renegociar',
      priority: 4
    },
    {
      id: '5',
      type: 'opportunity',
      category: 'Upsell',
      title: '12 oportunidades de upsell identificadas',
      description: 'Clientes elegíveis para aumentar horas de serviço. Potencial: R$ 38.400/mês',
      impact: 38400,
      action: 'Enviar propostas personalizadas esta semana',
      priority: 3
    },
    {
      id: '6',
      type: 'opportunity',
      category: 'Otimização',
      title: '20h/semana disponíveis para matching',
      description: '5 guardiões com disponibilidade. Receita adicional: R$ 12.000/mês',
      impact: 12000,
      action: 'Fazer matching com clientes em espera',
      priority: 3
    },
    {
      id: '7',
      type: 'opportunity',
      category: 'Marketing',
      title: 'ROI Instagram 38% maior que Facebook',
      description: 'Realocar budget pode aumentar captação em 15 clientes/mês',
      impact: 22500,
      action: 'Aumentar budget Instagram em 40%',
      priority: 2
    }
  ]
}

/**
 * Retorna contratos ordenados por rentabilidade
 */
export function getContractRentability(): ContractRentability[] {
  return [
    { id: '842', clientName: 'Família Silva', revenue: 3200, cost: 3050, margin: 150, marginPct: 4.7, status: 'critical' },
    { id: '731', clientName: 'João Santos', revenue: 3800, cost: 3610, margin: 190, marginPct: 5.0, status: 'critical' },
    { id: '654', clientName: 'Maria Oliveira', revenue: 4200, cost: 3990, margin: 210, marginPct: 5.0, status: 'critical' },
    { id: '923', clientName: 'Carlos Mendes', revenue: 3600, cost: 3384, margin: 216, marginPct: 6.0, status: 'warning' },
    { id: '518', clientName: 'Ana Costa', revenue: 5200, cost: 4836, margin: 364, marginPct: 7.0, status: 'warning' },
    { id: '447', clientName: 'Pedro Lima', revenue: 4800, cost: 4320, margin: 480, marginPct: 10.0, status: 'warning' },
    { id: '281', clientName: 'Família Rocha', revenue: 6400, cost: 5440, margin: 960, marginPct: 15.0, status: 'healthy' },
    { id: '192', clientName: 'Márcia Alves', revenue: 7200, cost: 5760, margin: 1440, marginPct: 20.0, status: 'healthy' },
    { id: '105', clientName: 'Família Cardoso', revenue: 8500, cost: 6375, margin: 2125, marginPct: 25.0, status: 'healthy' },
    { id: '063', clientName: 'Roberto Ferreira', revenue: 9200, cost: 6440, margin: 2760, marginPct: 30.0, status: 'healthy' }
  ]
}

/**
 * Retorna evolução do faturamento (últimos 6 meses)
 */
export function getFaturamentoEvolucao() {
  return [
    { name: 'Mai', faturamento: 445000, meta: 520000, custo: 372000 },
    { name: 'Jun', faturamento: 468000, meta: 520000, custo: 385000 },
    { name: 'Jul', faturamento: 492000, meta: 520000, custo: 398000 },
    { name: 'Ago', faturamento: 505000, meta: 520000, custo: 410000 },
    { name: 'Set', faturamento: 518000, meta: 520000, custo: 420000 },
    { name: 'Out', faturamento: 487000, meta: 520000, custo: 398000 }
  ]
}

/**
 * Retorna previsão de fluxo de caixa (próximas 4 semanas)
 */
export function getFluxoCaixaPrevisao() {
  return [
    { name: 'Sem 1', recebimentos: 135000, pagamentos: 98000, saldo: 37000 },
    { name: 'Sem 2', recebimentos: 142000, pagamentos: 232000, saldo: -90000 },
    { name: 'Sem 3', recebimentos: 158000, pagamentos: 125000, saldo: 33000 },
    { name: 'Sem 4', recebimentos: 165000, pagamentos: 142000, saldo: 23000 }
  ]
}

/**
 * Retorna distribuição de inadimplência por faixa de atraso
 */
export function getInadimplenciaPorFaixa() {
  return [
    { name: '0-15 dias', valor: 22400, clientes: 8 },
    { name: '16-30 dias', valor: 18200, clientes: 5 },
    { name: '31-60 dias', valor: 12800, clientes: 3 },
    { name: '>60 dias', valor: 5000, clientes: 2 }
  ]
}
