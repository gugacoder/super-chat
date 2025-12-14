/**
 * Connectors Service - Gerenciamento de integrações externas
 *
 * API Endpoints (via Express proxy to n8n):
 * - GET    /api/1/connectors      - Lista connectors disponíveis
 * - PATCH  /api/1/connectors      - Conecta/atualiza (body: { connector_name, access_token })
 * - DELETE /api/1/connectors      - Desconecta (body: { connector_name })
 * - POST   /api/1/connectors/test - Testa conexão (body: { connector_name })
 */

import type {
  Connector,
  ConnectorItem,
  ListConnectorsResponse,
  ConnectResponse,
  DisconnectResponse,
  TestConnectorResponse,
  ConnectorTestResult,
  GitLabTestResult,
} from '@/types/connectors'

// Usa proxy local para evitar problemas de CORS
const API_BASE = '/api/1/connectors'

/**
 * Metadata dos connectors conhecidos
 * Usado para enriquecer a resposta da API com informações de UI
 */
const CONNECTOR_METADATA: Record<string, Omit<Connector, 'name' | 'connected' | 'tokenSuffix'>> = {
  gitlab: {
    displayName: 'GitLab',
    icon: 'gitlab',
    description: 'Acesse repositórios e projetos GitLab',
    helpUrl: 'https://gitlab.com/-/user_settings/personal_access_tokens',
  },
  github: {
    displayName: 'GitHub',
    icon: 'github',
    description: 'Acesse repositórios e projetos GitHub',
    helpUrl: 'https://github.com/settings/tokens',
  },
}

/**
 * Converte item da API para formato de UI
 */
function toConnector(item: ConnectorItem): Connector {
  const metadata = CONNECTOR_METADATA[item.name] || {
    displayName: item.name.charAt(0).toUpperCase() + item.name.slice(1),
    icon: 'generic' as const,
    description: `Integração com ${item.name}`,
  }

  return {
    name: item.name,
    connected: !!item.access_token,
    tokenSuffix: item.access_token,
    ...metadata,
    // API-provided URL takes precedence over static metadata
    helpUrl: item.access_token_issuer_url || metadata.helpUrl,
  }
}

/**
 * Lista todos os connectors disponíveis com status de conexão
 * GET /api/1/connectors
 *
 * @returns Array de connectors processados para UI
 */
export async function listConnectors(): Promise<Connector[]> {
  const response = await fetch(API_BASE, {
    credentials: 'include',
  })

  if (!response.ok) {
    throw new Error(`Falha ao listar conectores: ${response.status}`)
  }

  const result = (await response.json()) as ListConnectorsResponse
  console.log('[Connectors] listConnectors response:', result)

  // API retorna array: [{ name: "gitlab", access_token: "...xxx" }]
  const items = result.data || []
  return items.map(toConnector).sort((a, b) => a.displayName.localeCompare(b.displayName))
}

/**
 * Conecta/atualiza token de um connector
 * PATCH /api/1/connectors
 *
 * @param connectorName Nome do connector (ex: 'gitlab')
 * @param accessToken Token de acesso
 * @returns Mensagem de sucesso
 */
export async function connectConnector(
  connectorName: string,
  accessToken: string
): Promise<string> {
  const response = await fetch(API_BASE, {
    method: 'PATCH',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      connector_name: connectorName,
      access_token: accessToken,
    }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `Falha ao conectar ${connectorName}: ${response.status}`)
  }

  const result = (await response.json()) as ConnectResponse
  return result.message || `${connectorName} conectado com sucesso`
}

/**
 * Desconecta um connector (remove token)
 * DELETE /api/1/connectors
 *
 * @param connectorName Nome do connector (ex: 'gitlab')
 * @returns Mensagem de sucesso
 */
export async function disconnectConnector(connectorName: string): Promise<string> {
  const response = await fetch(API_BASE, {
    method: 'DELETE',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      connector_name: connectorName,
    }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `Falha ao desconectar ${connectorName}: ${response.status}`)
  }

  const result = (await response.json()) as DisconnectResponse
  return result.message || `${connectorName} desconectado`
}

/**
 * Testa conexão de um connector
 * POST /api/1/connectors/test
 *
 * @param connectorName Nome do connector (ex: 'gitlab')
 * @returns Resultado do teste com informações do usuário se válido
 */
export async function testConnector(connectorName: string): Promise<ConnectorTestResult> {
  const response = await fetch(`${API_BASE}/test`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      connector_name: connectorName,
    }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `Falha ao testar conexão ${connectorName}: ${response.status}`)
  }

  const result = (await response.json()) as TestConnectorResponse
  return result.data
}

// ============================================
// Legacy functions (deprecated - for backward compat)
// ============================================

/** @deprecated Use connectConnector('gitlab', token) instead */
export async function connectGitLab(accessToken: string): Promise<string> {
  return connectConnector('gitlab', accessToken)
}

/** @deprecated Use disconnectConnector('gitlab') instead */
export async function disconnectGitLab(): Promise<string> {
  return disconnectConnector('gitlab')
}

/** @deprecated Use testConnector('gitlab') instead */
export async function testGitLab(): Promise<GitLabTestResult> {
  const result = await testConnector('gitlab')
  // Map generic result to GitLab-specific format
  return {
    valid: result.valid,
    gitlab_user: result.user,
    gitlab_name: result.name,
    gitlab_id: typeof result.id === 'number' ? result.id : undefined,
    reason: result.reason,
  }
}
