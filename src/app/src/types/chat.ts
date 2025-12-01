/**
 * Tipos TypeScript para o módulo Chat com IA
 */

import { MessageContent } from './streaming'
import { Model } from '@/hooks/useModels'

export type MessageRole = 'user' | 'assistant'

export interface Message {
  id: string
  role: MessageRole
  content: MessageContent | string // Suporta ambos (novo e legacy)
  timestamp: Date
  modelId?: string // ID do modelo que gerou a mensagem (opcional para compatibilidade)
}

export interface Conversation {
  id: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

export interface ChatContextType {
  messages: Message[]
  isLoading: boolean
  sessionId: string
  // Modelo selecionado (único ponto de verdade)
  selectedModel: Model | null
  setSelectedModel: (model: Model) => void
  models: Model[]
  modelsLoading: boolean
  modelsError: string | null
  // Enviar mensagem (usa selectedModel automaticamente)
  sendMessage: (content: string) => Promise<void>
  cancelMessage: () => void
  startNewChat: () => void
  clearHistory: () => void
  loadHistory: () => void
  unreadInsightsCount: number
  markInsightsAsRead: () => void
  getUserMessages: () => Message[]
  // Novas funções para integração com sessões
  setSessionMessages: (messages: Message[], newSessionId: string, hasMore?: boolean) => void
  setSessionId: (sessionId: string) => void
  // Paginação do histórico
  historyState: HistoryPaginationState
  loadMoreHistoryMessages: () => Promise<void>
}

export interface ProactiveInsight {
  message: string
  suggestedQuestion?: string
}

/**
 * Estado de paginação do histórico de mensagens
 */
export interface HistoryPaginationState {
  totalLoaded: number
  hasMore: boolean
  isLoadingMore: boolean
}
