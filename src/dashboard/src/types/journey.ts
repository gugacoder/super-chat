// types/journey.ts
/**
 * Sistema de Jornada de Descoberta - Definições de Tipos
 *
 * Define todas as interfaces e tipos TypeScript para o sistema de gamificação
 * profissional que guia usuários através da jornada de descoberta das soluções.
 */

/**
 * Fases da jornada de descoberta
 * - fundacao: 4 steps (25%)
 * - solucoes: 8 steps (25%)
 * - roadmap: 2 steps (25%)
 * - poc: 4 steps (25%)
 * - completo: 100% atingido
 */
export type JourneyPhase = 'fundacao' | 'solucoes' | 'roadmap' | 'poc' | 'completo'

/**
 * Representa um passo individual na jornada
 */
export interface JourneyStep {
  /** ID único do step (ex: "fundacao-proposta", "solucao-recrutamento") */
  id: string

  /** Caminho da rota (ex: "/", "/recrutamento-automatizado") */
  path: string

  /** Section hash opcional para páginas com âncoras (ex: "proposta" para "/#proposta") */
  section?: string

  /** Label amigável exibido ao usuário */
  label: string

  /** Fase à qual este step pertence */
  phase: JourneyPhase

  /** Peso em porcentagem (soma total deve ser 100) */
  weight: number
}

/**
 * Estado completo do progresso da jornada
 * Armazenado em localStorage com chave 'cia-cuidadores-journey-progress'
 */
export interface JourneyProgress {
  /** IDs das páginas visitadas */
  visitedPages: string[]

  /** ID da última página visitada */
  lastVisited: string

  /** Porcentagem de conclusão (0-100) */
  completionPercentage: number

  /** Timestamp da última atualização (Date.now()) */
  timestamp: number

  /** Fase atual baseada no progresso */
  currentPhase: JourneyPhase

  /** Se já mostrou o modal de conquista 100% */
  achievementShown: boolean

  /** Se usuário dispensou globalmente o widget de próxima etapa */
  widgetDismissed: boolean

  /** Se já mostrou a mensagem de boas-vindas do widget */
  welcomeShown: boolean

  /** Configurações de exibição do usuário */
  settings: {
    /** Mostrar barra de progresso no header */
    showProgressBar: boolean

    /** Mostrar widget flutuante de próxima etapa */
    showNextStepWidget: boolean
  }
}

/**
 * Interface do Context Provider
 * Define todas as funções disponíveis para consumo via hook
 */
export interface JourneyProgressContextType {
  /** Estado completo do progresso */
  progress: JourneyProgress

  /** Marca uma página como visitada pelo ID */
  markPageVisited: (pageId: string) => void

  /** Verifica se uma página foi visitada */
  isPageVisited: (pageId: string) => boolean

  /** Retorna próxima etapa recomendada (null se jornada completa) */
  getNextRecommendedStep: () => JourneyStep | null

  /** Reinicia a jornada completamente (limpa localStorage) */
  resetJourney: () => void

  /** Dispensa globalmente o widget de próxima etapa */
  dismissWidget: () => void

  /** Reabre o widget após ter sido dispensado */
  undismissWidget: () => void

  /** Marca que a mensagem de boas-vindas foi exibida */
  markWelcomeShown: () => void

  /** Marca que o modal de conquista já foi exibido */
  markAchievementShown: () => void

  /** Atualiza configurações de exibição */
  updateSettings: (settings: Partial<JourneyProgress['settings']>) => void

  /** Verifica se jornada está 100% completa */
  isJourneyComplete: () => boolean

  /** Porcentagem de conclusão (atalho para progress.completionPercentage) */
  completionPercentage: number

  /** Fase atual (atalho para progress.currentPhase) */
  currentPhase: JourneyPhase

  /** Settings (atalho para progress.settings) */
  settings: JourneyProgress['settings']
}
