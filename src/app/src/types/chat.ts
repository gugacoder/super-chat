/**
 * Tipos TypeScript para o módulo Chat com IA
 */

import { MessageContent } from './streaming'

export type MessageRole = 'user' | 'assistant'

export interface Message {
  id: string
  role: MessageRole
  content: MessageContent | string // Suporta ambos (novo e legacy)
  timestamp: Date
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
  selectedModel: string
  setSelectedModel: (model: string) => void
  sendMessage: (content: string) => Promise<void>
  cancelMessage: () => void
  startNewChat: () => void
  clearHistory: () => void
  loadHistory: () => void
  unreadInsightsCount: number
  markInsightsAsRead: () => void
}

export interface ProactiveInsight {
  message: string
  suggestedQuestion?: string
}
