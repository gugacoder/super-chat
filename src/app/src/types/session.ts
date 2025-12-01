/**
 * Tipos TypeScript para gestão de sessões de chat
 */

import { Message } from './chat'

/**
 * Item resumido para listagem de sessões (sidebar)
 */
export interface SessionListItem {
  id: string
  title: string
  createdAt: number  // timestamp ms
  updatedAt: number  // timestamp ms
}

/**
 * Informações detalhadas de uma sessão (retorno de /sessions/info)
 */
export interface SessionInfo {
  sessionId: string
  title: string
  createdAt: string
  updatedAt: string
}

/**
 * Mensagem no formato da API (retorno de /sessions/history)
 */
export interface BackendHistoryMessage {
  type: 'human' | 'ai'
  data: {
    content: string
    tool_calls?: any[]
    additional_kwargs?: object
    response_metadata?: object
  }
}

/**
 * Resposta da API de histórico
 */
export interface SessionHistoryResponse {
  code: number
  data: {
    sessionId: string
    title: string
    createdAt: string
    updatedAt: string
    history: BackendHistoryMessage[]
  }
}

/**
 * Resposta da API de listagem de sessões
 */
export interface SessionListResponse {
  code: number
  data: Array<{
    sessionId: string
    title: string
    createdAt: number
    updateAt: number
  }>
}

/**
 * Resposta da API de info de sessão
 */
export interface SessionInfoResponse {
  code: number
  data: {
    sessionId: string
    title: string
    createdAt: string
    updatedAt: string
  }
}

// === Tipos para Pesquisa de Sessões ===

/**
 * Snippet de resultado de pesquisa
 */
export interface SearchSnippet {
  term: string
  position: number
  snippet: string
}

/**
 * Item de resultado de pesquisa
 * Nota: title, createdAt e updateAt podem vir null da API
 */
export interface SearchResultItem {
  sessionId: string
  title: string | null
  createdAt: string | null
  updateAt: string | null
  snippets: SearchSnippet[]
}

/**
 * Dados da resposta de pesquisa
 */
export interface SearchSessionsData {
  searchQuery: string
  match: boolean
  matches: SearchResultItem[]
}

/**
 * Resposta da API de pesquisa
 */
export interface SearchSessionsResponse {
  code: number
  data: SearchSessionsData
}

/**
 * Resultado de carregamento do histórico com paginação
 */
export interface LoadHistoryResult {
  messages: Message[]
  hasMore: boolean
}

/**
 * Estado e ações do SessionContext
 */
export interface SessionContextType {
  // Estado
  sessions: SessionListItem[]
  isLoadingSessions: boolean
  isLoadingHistory: boolean
  currentSessionId: string | null

  // Ações
  loadSessions: () => Promise<void>
  loadSessionHistory: (sessionId: string) => Promise<LoadHistoryResult>
  getSessionInfo: (sessionId: string) => Promise<SessionInfo>
  renameSession: (sessionId: string, title: string) => Promise<void>
  deleteSession: (sessionId: string) => Promise<void>
  setCurrentSessionId: (id: string | null) => void
  addSessionToList: (session: SessionListItem) => void
  updateSessionInList: (sessionId: string, updates: Partial<SessionListItem>) => void
  refreshCurrentSessionInfo: () => Promise<void>
}
