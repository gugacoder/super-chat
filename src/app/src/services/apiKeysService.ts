/**
 * API Keys Service - Gerenciamento de chaves de API
 */

import type {
  ApiKey,
  ApiKeyWithSecret,
  CreateApiKeyRequest,
  UpdateApiKeyRequest,
  ApiKeysResponse,
  ApiKeySecretResponse,
  ApiKeyOperationResponse
} from '@/types/apiKeys'

// Usa proxy local para evitar problemas de CORS
const API_BASE = '/api/1/api-keys'

/**
 * Lista todas as API keys do usuário autenticado
 * GET /api/1/api-keys
 */
export async function listApiKeys(): Promise<ApiKey[]> {
  const response = await fetch(API_BASE, {
    credentials: 'include'
  })

  if (!response.ok) {
    throw new Error(`Falha ao listar API keys: ${response.status}`)
  }

  const result = await response.json() as ApiKeysResponse
  return result.data || []
}

/**
 * Cria uma nova API key
 * POST /api/1/api-keys
 * Retorna a chave completa (única vez que é exibida)
 */
export async function createApiKey(data: CreateApiKeyRequest): Promise<ApiKeyWithSecret> {
  const response = await fetch(API_BASE, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `Falha ao criar API key: ${response.status}`)
  }

  const result = await response.json() as ApiKeySecretResponse
  return result.data
}

/**
 * Atualiza uma API key (nome e/ou data de expiração)
 * PATCH /api/1/api-keys
 */
export async function updateApiKey(data: UpdateApiKeyRequest): Promise<ApiKey> {
  const response = await fetch(API_BASE, {
    method: 'PATCH',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `Falha ao atualizar API key: ${response.status}`)
  }

  const result = await response.json()
  return result.data
}

/**
 * Exclui uma API key permanentemente
 * DELETE /api/1/api-keys
 */
export async function deleteApiKey(id: number): Promise<void> {
  const response = await fetch(API_BASE, {
    method: 'DELETE',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ id })
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `Falha ao excluir API key: ${response.status}`)
  }
}

/**
 * Revoga uma API key (marca como inválida, mas mantém no histórico)
 * POST /api/1/api-keys/revoke
 */
export async function revokeApiKey(id: number): Promise<void> {
  const response = await fetch(`${API_BASE}/revoke`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ id })
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `Falha ao revogar API key: ${response.status}`)
  }
}

/**
 * Regenera uma API key (gera nova chave, remove flag de revogada)
 * POST /api/1/api-keys/regenerate
 * Retorna a nova chave completa (única vez que é exibida)
 */
export async function regenerateApiKey(id: number): Promise<ApiKeyWithSecret> {
  const response = await fetch(`${API_BASE}/regenerate`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ id })
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `Falha ao regenerar API key: ${response.status}`)
  }

  const result = await response.json() as ApiKeySecretResponse
  return result.data
}

/**
 * Formata data para exibição (DD/MM/YYYY)
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('pt-BR')
}

/**
 * Verifica se a chave está expirada
 */
export function isExpired(expirationDate: string): boolean {
  return new Date(expirationDate) < new Date()
}

/**
 * Retorna status da chave
 */
export function getKeyStatus(key: ApiKey): 'active' | 'expired' | 'revoked' {
  if (key.revoked) return 'revoked'
  if (key.is_expired || isExpired(key.expiration_date)) return 'expired'
  return 'active'
}
