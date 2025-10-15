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

export type PeriodFilter = 'hoje' | 'semana' | 'mes'

export type SolutionFilter = 'todas' | 'recrutamento' | 'relatorios' | 'expectativas' | 'matching' | 'entrevista' | 'dashboard' | 'chat'
