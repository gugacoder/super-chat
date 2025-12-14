/**
 * Chat Service - Persistência de conversas
 * Gerencia carregamento e salvamento de conversas
 */

import { Message } from '@/types/chat'

const API_BASE = '/api'

/**
 * Executa query através do proxy /api/query
 */
async function executeQuery<T = unknown>(collection: string, command: Record<string, unknown>): Promise<T> {
  const response = await fetch(`${API_BASE}/query`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({
      collection,
      command
    })
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || `Failed to query ${collection}`)
  }

  const result = await response.json()
  return result.data
}

/**
 * Carregar conversa do localStorage (persistência local)
 */
export async function loadConversation(conversationId?: string): Promise<Message[]> {
  if (conversationId) {
    // Buscar conversa específica via API
    try {
      const conversa = await executeQuery<{ messages?: Array<{ id: string; role: string; content: string; timestamp: string; modelId?: string }> }>('conversas_chat', {
        findOne: { _id: conversationId }
      })

      if (conversa && conversa.messages) {
        return conversa.messages.map((m) => ({
          id: m.id,
          role: m.role as 'user' | 'assistant',
          content: m.content,
          timestamp: new Date(m.timestamp),
          modelId: m.modelId
        }))
      }
    } catch {
      // Fallback para localStorage se API falhar
    }
  }

  // Fallback: buscar do localStorage
  const stored = localStorage.getItem('chat_messages')
  if (stored) {
    const parsed = JSON.parse(stored)
    return parsed.map((m: { id: string; role: string; content: string; timestamp: string; modelId?: string }) => ({
      ...m,
      timestamp: new Date(m.timestamp),
      modelId: m.modelId
    }))
  }

  return []
}

/**
 * Salvar conversa
 */
export async function saveConversation(messages: Message[]): Promise<string> {
  const conversation = {
    messages: messages.map(m => ({
      id: m.id,
      role: m.role,
      content: m.content,
      timestamp: m.timestamp.toISOString(),
      modelId: m.modelId
    })),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }

  // Salvar no localStorage como backup
  localStorage.setItem('chat_messages', JSON.stringify(messages))

  try {
    const result = await executeQuery<{ _id: string }>('conversas_chat', {
      insertOne: conversation
    })
    return result._id
  } catch {
    return 'local-' + Date.now()
  }
}

/**
 * Atualizar conversa existente
 */
export async function updateConversation(conversationId: string, messages: Message[]): Promise<void> {
  // Atualizar localStorage
  localStorage.setItem('chat_messages', JSON.stringify(messages))

  try {
    await executeQuery('conversas_chat', {
      updateOne: {
        filter: { _id: conversationId },
        update: {
          $set: {
            messages: messages.map(m => ({
              id: m.id,
              role: m.role,
              content: m.content,
              timestamp: m.timestamp.toISOString(),
              modelId: m.modelId
            })),
            updatedAt: new Date().toISOString()
          }
        }
      }
    })
  } catch {
    // Silently fail - localStorage já foi atualizado
  }
}

/**
 * Limpar histórico de mensagens
 */
export function clearHistory(): void {
  localStorage.removeItem('chat_messages')
}
