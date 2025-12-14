/**
 * Tipos para modelos de IA disponíveis
 */

export interface ModelMetadata {
  icon?: string[]
  title?: string
  description?: string
}

export interface Model {
  id: string
  name: string
  description: string
  provider?: string
  capabilities?: string[]
  metadata?: ModelMetadata
}
