// types/journey.ts
/**
 * Sistema de Jornada de Descoberta - Definições de Tipos
 *
 * Define todas as interfaces e tipos TypeScript para o sistema de onboarding
 * que guia usuários através das funcionalidades da aplicação.
 *
 * A jornada é configurada via docs/journey/journey.json
 */

// ==================== CONFIGURAÇÃO (journey.json) ====================

/**
 * Estrutura de um step no journey.json
 */
export interface JourneyStepConfig {
  /** ID único do step (ex: "dashboard", "chat") */
  id: string

  /** Caminho da rota (ex: "/dashboard", "/dashboard/chat") */
  path: string

  /** Label amigável exibido ao usuário */
  label: string

  /** Peso em porcentagem (soma total deve ser 100) */
  weight: number
}

/**
 * Estrutura do journey.json
 */
export interface JourneyConfig {
  version: string
  steps: JourneyStepConfig[]
}

/**
 * Step enriquecido com arquivos derivados (calculados automaticamente)
 */
export interface JourneyStep extends JourneyStepConfig {
  /** Arquivo de documentação completa: `${id}.md` */
  docFile: string

  /** Arquivo do card (resumo): `${id}.card.md` */
  cardFile: string
}

/**
 * Resposta da API /api/1/journey/config
 */
export interface JourneyConfigResponse {
  enabled: boolean
  basePath: string
  config: JourneyConfig | null
  steps: JourneyStep[]
}

/**
 * Resposta da API /api/1/journey/doc/:filename
 */
export interface JourneyDocResponse {
  id: string
  filename: string
  content: string
}

// ==================== FASES (calculadas dinamicamente) ====================

/**
 * Fases da jornada calculadas com base no progresso
 */
export type JourneyPhase = 'inicio' | 'em_progresso' | 'completo'

/**
 * Estado completo do progresso da jornada
 *
 * ARQUITETURA:
 * - `visitedPages` e flags são persistidos no localStorage
 * - `completionPercentage` e `currentPhase` são SEMPRE calculados dinamicamente
 */
export interface JourneyProgress {
  /** IDs das páginas visitadas (filtradas pelos steps atuais) */
  visitedPages: string[]

  /** ID da última página visitada */
  lastVisited: string

  /** Porcentagem de conclusão (0-100) - CALCULADO, não armazenado */
  completionPercentage: number

  /** Timestamp da última atualização (Date.now()) */
  timestamp: number

  /** Fase atual baseada no progresso - CALCULADO, não armazenado */
  currentPhase: JourneyPhase

  /** Se já mostrou o modal de conquista 100% */
  achievementShown: boolean

  /** Se usuário dispensou globalmente o widget de próxima etapa */
  widgetDismissed: boolean

  /** Se já mostrou a mensagem de boas-vindas do widget */
  welcomeShown: boolean

  /** Se usuário finalizou a jornada (clicou em "Concluir" e viu confetes) */
  journeyFinalized: boolean
}

/**
 * Interface do Context Provider
 * Define todas as funções disponíveis para consumo via hook
 */
export interface JourneyProgressContextType {
  /** Se a jornada está habilitada (VITE_JOURNEY_ENABLED=true) */
  isEnabled: boolean

  /** Se a configuração foi carregada */
  isLoaded: boolean

  /** Steps carregados do journey.json */
  steps: JourneyStep[]

  /** Estado completo do progresso */
  progress: JourneyProgress

  /** Retorna o step da página atual baseado no pathname */
  getCurrentStep: (pathname: string) => JourneyStep | null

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

  /** Finaliza a jornada (usuário clicou em "Concluir" e viu confetes) */
  finalizeJourney: () => void

  /** Verifica se jornada está 100% completa */
  isJourneyComplete: () => boolean

  /** Porcentagem de conclusão (atalho para progress.completionPercentage) */
  completionPercentage: number

  /** Fase atual (atalho para progress.currentPhase) */
  currentPhase: JourneyPhase
}
