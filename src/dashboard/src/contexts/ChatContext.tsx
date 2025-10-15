/**
 * ChatContext - Gerenciamento de estado global do chat
 * Implementa Context API para mensagens, loading state e ações
 */

import { createContext, useState, useEffect, ReactNode } from 'react'
import { Message, ChatContextType, MessageRole } from '@/types/chat'
import { generateAIResponse, generateProactiveInsights } from '@/services/mockChatAI'

export const ChatContext = createContext<ChatContextType | undefined>(undefined)

const STORAGE_KEY = 'chatHistory'
const LAST_READ_KEY = 'chatLastRead'

interface ChatProviderProps {
  children: ReactNode
}

export function ChatProvider({ children }: ChatProviderProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [lastReadTimestamp, setLastReadTimestamp] = useState<Date>(() => {
    try {
      const saved = localStorage.getItem(LAST_READ_KEY)
      return saved ? new Date(saved) : new Date()
    } catch {
      return new Date()
    }
  })

  // Carregar histórico ao montar
  useEffect(() => {
    loadHistory()
  }, [])

  // Salvar histórico quando messages mudar
  useEffect(() => {
    if (messages.length > 0) {
      saveToLocalStorage()
    }
  }, [messages])

  // Salvar lastReadTimestamp quando mudar
  useEffect(() => {
    try {
      localStorage.setItem(LAST_READ_KEY, lastReadTimestamp.toISOString())
    } catch (error) {
      console.error('Error saving last read timestamp:', error)
    }
  }, [lastReadTimestamp])

  // Calcular insights não lidos (mensagens assistant após lastReadTimestamp)
  const unreadInsightsCount = messages.filter(
    msg => msg.role === 'assistant' && msg.timestamp > lastReadTimestamp
  ).length

  const markInsightsAsRead = () => {
    setLastReadTimestamp(new Date())
  }

  const loadHistory = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        // Converter timestamps de string para Date
        const messagesWithDates = parsed.map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp)
        }))
        setMessages(messagesWithDates)
      } else {
        // Se histórico vazio, adicionar insight proativo
        const insights = generateProactiveInsights()
        if (insights.length > 0) {
          addMessage('assistant', insights[0].message)
        }
      }
    } catch (error) {
      console.error('Error loading chat history:', error)
    }
  }

  const saveToLocalStorage = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    } catch (error) {
      console.error('Error saving chat history:', error)
      // Se localStorage cheio, limitar histórico
      if (messages.length > 100) {
        const limited = messages.slice(-100)
        setMessages(limited)
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(limited))
        } catch {
          console.error('Failed to save even limited history')
        }
      }
    }
  }

  const clearHistory = () => {
    setMessages([])
    localStorage.removeItem(STORAGE_KEY)
    // Adicionar insight proativo após limpar
    const insights = generateProactiveInsights()
    if (insights.length > 0) {
      setTimeout(() => {
        addMessage('assistant', insights[0].message)
      }, 300)
    }
  }

  const addMessage = (role: MessageRole, content: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      role,
      content,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, newMessage])
  }

  const sendMessage = async (content: string) => {
    if (!content.trim()) return

    // Adicionar mensagem do usuário
    addMessage('user', content)

    // Simular delay de "pensamento" (1-2 segundos)
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))

    // Gerar resposta da IA
    const aiResponse = generateAIResponse(content)
    addMessage('assistant', aiResponse)

    setIsLoading(false)
  }

  return (
    <ChatContext.Provider value={{
      messages,
      isLoading,
      sendMessage,
      clearHistory,
      loadHistory,
      unreadInsightsCount,
      markInsightsAsRead
    }}>
      {children}
    </ChatContext.Provider>
  )
}
