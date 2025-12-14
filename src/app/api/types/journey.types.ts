/**
 * Journey Types - Tipos para o sistema de jornada de onboarding
 */

/**
 * Configuração de um step no journey.json
 */
export interface JourneyStepConfig {
  id: string        // ID único (ex: "dashboard", "chat")
  path: string      // Rota (ex: "/dashboard/chat")
  label: string     // Label amigável para exibição
  weight: number    // Peso em % (soma de todos deve ser 100)
}

/**
 * Estrutura do journey.json
 */
export interface JourneyConfig {
  version: string
  steps: JourneyStepConfig[]
}

/**
 * Step enriquecido com arquivos derivados
 */
export interface JourneyStep extends JourneyStepConfig {
  docFile: string   // Derivado: `${id}.md`
  cardFile: string  // Derivado: `${id}.card.md`
}

/**
 * Resposta da API de configuração
 */
export interface JourneyConfigResponse {
  enabled: boolean
  basePath: string
  config: JourneyConfig | null
  steps: JourneyStep[]
}

/**
 * Resposta da API de documento
 */
export interface JourneyDocResponse {
  id: string
  filename: string
  content: string
}
