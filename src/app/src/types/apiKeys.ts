/**
 * Tipos para gestão de API Keys
 */

/** API Key retornada na listagem (chave mascarada) */
export interface ApiKey {
  id: number
  username: string
  name: string
  api_key_suffix: string  // "...últimos 12 chars"
  expiration_date: string
  revoked: boolean
  is_expired: boolean
  createdAt: string
  updatedAt: string
}

/** API Key com chave completa (retornada no create/regenerate) */
export interface ApiKeyWithSecret {
  id: number
  username: string
  name: string
  api_key: string  // Chave completa - só exibida uma vez
  expiration_date: string
  revoked: boolean
  message?: string
}

/** Request para criar nova API Key */
export interface CreateApiKeyRequest {
  name: string
  expiration_date?: string
}

/** Request para atualizar API Key */
export interface UpdateApiKeyRequest {
  id: number
  name?: string
  expiration_date?: string
}

/** Response padrão da API */
export interface ApiKeysResponse {
  code: number
  data: ApiKey[]
}

/** Response de criação/regeneração */
export interface ApiKeySecretResponse {
  code: number
  data: ApiKeyWithSecret
}

/** Response de operação simples */
export interface ApiKeyOperationResponse {
  code: number
  data: {
    message: string
  }
}
