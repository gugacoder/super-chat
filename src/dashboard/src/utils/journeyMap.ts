// utils/journeyMap.ts
/**
 * Mapa da Jornada de Descoberta - 18 Etapas
 *
 * Define a sequência completa de páginas que compõem a jornada do usuário,
 * com distribuição de pesos que soma exatamente 100%.
 *
 * Estrutura:
 * - Fundação: 4 steps × 6.25% = 25%
 * - Soluções: 8 steps × 3.125% = 25%
 * - Roadmap: 2 steps × 12.5% = 25%
 * - PoC: 4 steps × 6.25% = 25%
 * Total: 100%
 */

import { JourneyStep, JourneyPhase } from '@/types/journey'

/**
 * Mapa completo da jornada com 18 etapas
 */
export const JOURNEY_MAP: JourneyStep[] = [
  // ==================== FUNDAÇÃO (25%) ====================
  {
    id: 'fundacao-proposta',
    path: '/',
    section: 'proposta',
    label: 'Fundação em 3 Camadas',
    phase: 'fundacao',
    weight: 6.25
  },
  {
    id: 'fundacao-orquestracao',
    path: '/',
    section: 'orquestracao',
    label: 'Orquestração de Agentes',
    phase: 'fundacao',
    weight: 6.25
  },
  {
    id: 'fundacao-plataforma',
    path: '/',
    section: 'plataforma',
    label: 'Plataforma de Trabalho',
    phase: 'fundacao',
    weight: 6.25
  },
  {
    id: 'fundacao-api',
    path: '/',
    section: 'api',
    label: 'PrimeCare API',
    phase: 'fundacao',
    weight: 6.25
  },

  // ==================== SOLUÇÕES (25%) ====================
  {
    id: 'solucao-recrutamento',
    path: '/recrutamento-automatizado',
    label: 'Recrutamento Automatizado',
    phase: 'solucoes',
    weight: 3.125
  },
  {
    id: 'solucao-humanizacao',
    path: '/humanizacao-de-relatorios',
    label: 'Humanização de Relatórios',
    phase: 'solucoes',
    weight: 3.125
  },
  {
    id: 'solucao-dashboard',
    path: '/dashboard-analitico',
    label: 'Dashboard Analítico',
    phase: 'solucoes',
    weight: 3.125
  },
  {
    id: 'solucao-memoria',
    path: '/memoria-de-entrevista',
    label: 'Memória de Entrevista',
    phase: 'solucoes',
    weight: 3.125
  },
  {
    id: 'solucao-chat',
    path: '/chat-analitico-com-ia',
    label: 'Chat Analítico com IA',
    phase: 'solucoes',
    weight: 3.125
  },
  {
    id: 'solucao-expectativas',
    path: '/assistente-de-expectativas-inteligente',
    label: 'Assistente de Expectativas',
    phase: 'solucoes',
    weight: 3.125
  },
  {
    id: 'solucao-matching',
    path: '/matching-inteligente-candidato-assistido',
    label: 'Matching Inteligente',
    phase: 'solucoes',
    weight: 3.125
  },
  {
    id: 'solucao-plataforma',
    path: '/plataforma-de-gestao-para-o-ciaprime',
    label: 'Plataforma de Gestão',
    phase: 'solucoes',
    weight: 3.125
  },

  // ==================== ROADMAP (25%) ====================
  {
    id: 'roadmap-jornada',
    path: '/',
    section: 'roadmap',
    label: 'Jornada de Transformação',
    phase: 'roadmap',
    weight: 12.5
  },
  {
    id: 'roadmap-inventario',
    path: '/inventario',
    label: 'Setup: Mapa de Recursos',
    phase: 'roadmap',
    weight: 12.5
  },

  // ==================== PROVA DE CONCEITO (25%) ====================
  {
    id: 'poc-dashboard',
    path: '/dashboard',
    label: 'Dashboard Analítico',
    phase: 'poc',
    weight: 6.25
  },
  {
    id: 'poc-queue',
    path: '/dashboard/queue',
    label: 'Tarefas de Aprovação',
    phase: 'poc',
    weight: 6.25
  },
  {
    id: 'poc-chat',
    path: '/dashboard/chat',
    label: 'Chat Analítico Multi-Tarefa',
    phase: 'poc',
    weight: 6.25
  },
  {
    id: 'poc-analise',
    path: '/analise-de-entrevista',
    label: 'Análise de Entrevista por Transcrição',
    phase: 'poc',
    weight: 6.25
  }
]

/**
 * Valida que o mapa está corretamente configurado
 * Deve ter exatamente 18 steps e peso total de 100%
 */
export function validateJourneyMap(): void {
  const totalWeight = JOURNEY_MAP.reduce((sum, step) => sum + step.weight, 0)

  console.assert(
    JOURNEY_MAP.length === 18,
    `JOURNEY_MAP deve ter 18 steps, mas tem ${JOURNEY_MAP.length}`
  )

  console.assert(
    Math.abs(totalWeight - 100) < 0.001, // Tolerância para ponto flutuante
    `Total weight deve ser 100%, mas é ${totalWeight}%`
  )
}

/**
 * Calcula a porcentagem de progresso baseado nas páginas visitadas
 */
export function calculateProgress(visitedPages: string[]): number {
  if (visitedPages.length === 0) return 0

  const totalWeight = JOURNEY_MAP
    .filter(step => visitedPages.includes(step.id))
    .reduce((sum, step) => sum + step.weight, 0)

  // Arredondar para 2 casas decimais
  return Math.round(totalWeight * 100) / 100
}

/**
 * Retorna a próxima etapa recomendada (primeira não visitada)
 * Retorna null se todas as páginas foram visitadas
 */
export function getNextStep(visitedPages: string[]): JourneyStep | null {
  return JOURNEY_MAP.find(step => !visitedPages.includes(step.id)) || null
}

/**
 * Determina a fase atual baseada na porcentagem de progresso
 */
export function getCurrentPhase(percentage: number): JourneyPhase {
  if (percentage >= 100) return 'completo'
  if (percentage >= 75) return 'poc'
  if (percentage >= 50) return 'roadmap'
  if (percentage >= 25) return 'solucoes'
  return 'fundacao'
}

/**
 * Verifica se a jornada está 100% completa
 */
export function isJourneyComplete(visitedPages: string[]): boolean {
  return visitedPages.length === JOURNEY_MAP.length
}

/**
 * Busca um step por ID
 */
export function findStepById(id: string): JourneyStep | undefined {
  return JOURNEY_MAP.find(step => step.id === id)
}

/**
 * Identifica qual step corresponde ao path/section atual
 * Usado para tracking automático ao navegar
 */
export function identifyJourneyStep(pathname: string, hash: string): string | null {
  // Remover # do hash se presente
  const section = hash.replace('#', '')

  // Tentar match exato com path + section
  if (section) {
    const stepWithSection = JOURNEY_MAP.find(
      step => step.path === pathname && step.section === section
    )
    if (stepWithSection) return stepWithSection.id
  }

  // Tentar match apenas por path (para rotas sem section)
  const stepByPath = JOURNEY_MAP.find(
    step => step.path === pathname && !step.section
  )
  if (stepByPath) return stepByPath.id

  return null
}

/**
 * Retorna todos os steps de uma fase específica
 */
export function getStepsByPhase(phase: JourneyPhase): JourneyStep[] {
  return JOURNEY_MAP.filter(step => step.phase === phase)
}

/**
 * Calcula estatísticas do progresso
 */
export function getProgressStats(visitedPages: string[]): {
  total: number
  visited: number
  remaining: number
  percentage: number
  currentPhase: JourneyPhase
} {
  const percentage = calculateProgress(visitedPages)

  return {
    total: JOURNEY_MAP.length,
    visited: visitedPages.length,
    remaining: JOURNEY_MAP.length - visitedPages.length,
    percentage,
    currentPhase: getCurrentPhase(percentage)
  }
}

// Validar mapa ao carregar módulo (apenas em desenvolvimento)
if (import.meta.env.DEV) {
  validateJourneyMap()
}
