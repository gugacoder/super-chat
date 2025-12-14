/**
 * Session Service - Gerenciamento de sessões de chat via API
 * Endpoints documentados em docs/session-manager/ENDPOINTS.md
 */

import { Message } from '@/types/chat'
import { MessageContent } from '@/types/streaming'
import {
  SessionListItem,
  SessionInfo,
  BackendHistoryMessage,
  SessionListResponse,
  SessionInfoResponse,
  SessionHistoryResponse,
  SearchSessionsData,
  SearchSessionsResponse
} from '@/types/session'

// Usa proxy local para evitar problemas de CORS
const API_BASE = '/api/1'
const CACHE_KEY = 'superchat:sessions:cache'
const CACHE_TTL = 5 * 60 * 1000 // 5 minutos

// === Helpers ===

/**
 * Extrai UUID simples do sessionId (remove prefixo users:xxx:sessions: se existir)
 * Retorna string vazia se fullId for undefined/null para evitar crashes
 */
export function extractSessionUUID(fullId: string | undefined | null): string {
  if (!fullId) return ''
  const match = fullId.match(/sessions:([a-f0-9-]+)$/i)
  return match ? match[1] : fullId
}

/**
 * Converte BackendHistoryMessage para Message do frontend
 */
function convertBackendMessage(msg: BackendHistoryMessage, index: number): Message {
  // Limpar user_context das mensagens humanas
  let content = msg.data.content || ''
  if (msg.type === 'human') {
    // Remove tag <user_context>...</user_context>
    content = content.replace(/<user_context>[\s\S]*?<\/user_context>/g, '').trim()
  }

  const messageContent: MessageContent = {
    thinking: null,
    blocks: [{ type: 'block', text: content }]
  }

  return {
    id: `hist-${index}-${Date.now()}`,
    role: msg.type === 'human' ? 'user' : 'assistant',
    content: messageContent,
    timestamp: new Date()
  }
}

/**
 * Mapeia array de BackendHistoryMessage para Message[]
 * O backend retorna em ordem reversa, então precisamos inverter
 */
export function mapHistoryToMessages(history: BackendHistoryMessage[]): Message[] {
  if (!history || !Array.isArray(history)) return []

  return history
    .slice() // Cópia para não mutar original
    .reverse() // Inverter para ordem cronológica
    .map((msg, index) => convertBackendMessage(msg, index))
}

// === API Calls ===

/**
 * Lista todas as sessões do usuário autenticado
 * GET /api/v1/sessions
 */
export async function listSessions(): Promise<SessionListItem[]> {
  const response = await fetch(`${API_BASE}/sessions`, {
    credentials: 'include'
  })

  if (!response.ok) {
    throw new Error(`Failed to list sessions: ${response.status}`)
  }

  const result = await response.json() as SessionListResponse

  // API retorna objeto { code, data: [...] }
  const data = result.data || []

  return data.map(s => ({
    id: extractSessionUUID(s.sessionId),
    title: s.title || 'Nova Conversa',
    createdAt: typeof s.createdAt === 'number' ? s.createdAt : parseInt(s.createdAt as any) || Date.now(),
    updatedAt: typeof s.updateAt === 'number' ? s.updateAt : parseInt(s.updateAt as any) || Date.now()
  })).sort((a, b) => b.updatedAt - a.updatedAt) // Mais recentes primeiro
}

/**
 * Obtém informações de uma sessão específica
 * GET /api/v1/sessions/info?sessionId=xxx
 */
export async function getSessionInfo(sessionId: string): Promise<SessionInfo> {
  const uuid = extractSessionUUID(sessionId)
  const response = await fetch(`${API_BASE}/sessions/info?sessionId=${uuid}`, {
    credentials: 'include'
  })

  if (!response.ok) {
    throw new Error(`Failed to get session info: ${response.status}`)
  }

  const result = await response.json() as SessionInfoResponse

  // API retorna objeto { code, data }
  const data = result?.data

  if (!data) {
    throw new Error('Invalid session info response')
  }

  return {
    sessionId: extractSessionUUID(data.sessionId),
    title: data.title || 'Nova Conversa',
    createdAt: data.createdAt,
    updatedAt: data.updatedAt
  }
}

/**
 * Obtém histórico de mensagens de uma sessão
 * GET /api/v1/sessions/history?sessionId=xxx&limit=N&offset=N
 */
export async function getSessionHistory(
  sessionId: string,
  limit?: number,
  offset?: number
): Promise<Message[]> {
  const uuid = extractSessionUUID(sessionId)
  const params = new URLSearchParams({ sessionId: uuid })

  if (limit !== undefined) params.append('limit', limit.toString())
  if (offset !== undefined) params.append('offset', offset.toString())

  const response = await fetch(`${API_BASE}/sessions/history?${params}`, {
    credentials: 'include'
  })

  if (!response.ok) {
    throw new Error(`Failed to get session history: ${response.status}`)
  }

  const result = await response.json() as SessionHistoryResponse

  const history = result.data?.history || []
  return mapHistoryToMessages(history)
}

/**
 * Atualiza título de uma sessão
 * PATCH /api/v1/sessions/update
 */
export async function updateSessionTitle(sessionId: string, title: string): Promise<void> {
  const uuid = extractSessionUUID(sessionId)
  const response = await fetch(`${API_BASE}/sessions/update`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ sessionId: uuid, title })
  })

  if (!response.ok) {
    throw new Error(`Failed to update session: ${response.status}`)
  }
}

/**
 * Deleta uma sessão permanentemente
 * DELETE /api/v1/sessions/remove
 */
export async function deleteSession(sessionId: string): Promise<void> {
  const uuid = extractSessionUUID(sessionId)
  const response = await fetch(`${API_BASE}/sessions/remove`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ sessionId: uuid })
  })

  if (!response.ok) {
    throw new Error(`Failed to delete session: ${response.status}`)
  }
}

/**
 * Pesquisa sessões por termo em títulos e conteúdo das mensagens
 * GET /api/v1/sessions/search?q=termo&limit=20&offset=0
 */
export async function searchSessions(query: string, limit = 20, offset = 0): Promise<SearchSessionsData> {
  const params = new URLSearchParams({
    q: query,
    limit: String(limit),
    offset: String(offset)
  })

  const response = await fetch(`${API_BASE}/sessions/search?${params}`, {
    credentials: 'include'
  })

  if (!response.ok) {
    throw new Error(`Failed to search sessions: ${response.status}`)
  }

  const result = await response.json() as SearchSessionsResponse

  return result.data
}

// === Cache Management ===

interface SessionsCache {
  sessions: SessionListItem[]
  timestamp: number
}

/**
 * Carrega sessões do cache local
 */
export function loadSessionsCache(): SessionsCache | null {
  try {
    const cached = localStorage.getItem(CACHE_KEY)
    if (!cached) return null

    const data: SessionsCache = JSON.parse(cached)

    // Verificar TTL
    if (Date.now() - data.timestamp > CACHE_TTL) {
      localStorage.removeItem(CACHE_KEY)
      return null
    }

    return data
  } catch {
    return null
  }
}

/**
 * Salva sessões no cache local
 */
export function saveSessionsCache(sessions: SessionListItem[]): void {
  try {
    const data: SessionsCache = {
      sessions,
      timestamp: Date.now()
    }
    localStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch (err) {
    console.error('Error saving sessions cache:', err)
  }
}

/**
 * Invalida cache de sessões
 */
export function invalidateSessionsCache(): void {
  try {
    localStorage.removeItem(CACHE_KEY)
  } catch {
    // ignore
  }
}
