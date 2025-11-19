/**
 * Tipos TypeScript para o módulo Dashboard
 */

export interface MetricData {
  label: string
  value: number | string
  change?: number          // Percentual de mudança
  trend?: 'up' | 'down'    // Direção da mudança
  icon?: string            // Nome do ícone lucide-react
}

export interface RecruitmentMetrics {
  curriculosHoje: number
  entrevistasAgendadas: number
  taxaConversao: number    // Percentual
}

export interface ReportsMetrics {
  enviadosHoje: number
  totalEsperados: number
  aprovacaoAutomatica: number  // Percentual
  aguardandoRevisao: number
}

export interface OperationMetrics {
  guardioesAtivos: number
  assistidosAtivos: number
  escalasHoje: number
  emRisco: number          // Guardiões em risco de perder prêmio
}

export interface ExpectativasMetrics {
  registrosEsperados: number
  registrosRealizados: number
  adesaoPct: number        // Percentual de adesão
  emRisco: number          // Guardiões em risco de perder prêmio
  distribuicaoNiveis: {
    verde: number          // 0-10% falha
    amarelo: number        // 11-50% falha
    vermelho: number       // 51-100% falha
  }
  notificacoesEnviadas: number
  taxaRespostaNotificacoes: number  // Percentual
}

export interface FinanceMetrics {
  faturamentoMensal: number        // Faturamento total do mês
  metaFaturamento: number          // Meta de faturamento
  inadimplenciaPct: number         // Percentual de inadimplência
  inadimplenciaValor: number       // Valor em atraso
  taxaChurn: number                // Taxa de cancelamento (%)
  clientesEmRisco: number          // Clientes com risco de churn
  custoOperacional: number         // Custo total operacional
  margemLiquida: number            // Margem líquida (%)
  recebimentosPrevistos: number    // Total a receber nos próximos 30 dias
  pagamentosPrevistos: number      // Total a pagar nos próximos 30 dias
  fluxoCaixaLiquido: number        // Diferença entre recebimentos e pagamentos
}

export interface SmartAlert {
  id: string
  type: 'critical' | 'warning' | 'opportunity'
  category: string
  title: string
  description: string
  impact: number          // Impacto financeiro
  action: string          // Ação sugerida
  priority: number        // 1-5 (5 = mais urgente)
}

export interface ContractRentability {
  id: string
  clientName: string
  revenue: number
  cost: number
  margin: number
  marginPct: number
  status: 'healthy' | 'warning' | 'critical'
}

export type PeriodFilter = 'hoje' | 'semana' | 'mes'

export type DashboardFilter = 'todos' | 'recrutamento' | 'relatorios' | 'expectativas' | 'financeiro'
