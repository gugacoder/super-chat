/**
 * ChatContext - Gerenciamento de estado global do chat
 * Implementa Context API para mensagens, loading state e ações
 */

import { createContext, useState, useEffect, ReactNode } from 'react'
import { Message, ChatContextType, MessageRole } from '@/types/chat'
import * as chatService from '@/services/chatService'

export const ChatContext = createContext<ChatContextType | undefined>(undefined)

const LAST_READ_KEY = 'chatLastRead'

interface ChatProviderProps {
  children: ReactNode
}

export function ChatProvider({ children }: ChatProviderProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [conversationId, setConversationId] = useState<string | undefined>()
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
      saveConversation()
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

  const loadHistory = async () => {
    try {
      const history = await chatService.loadConversation(conversationId)

      if (history && history.length > 0) {
        setMessages(history)
      } else {
        // Se histórico vazio, adicionar insights proativos
        const insights = await chatService.generateProactiveInsights()
        if (insights.length > 0) {
          addMessage('assistant', insights[0].message)
        }
      }
    } catch (error) {
      console.error('Error loading chat history:', error)
    }
  }

  const saveConversation = async () => {
    try {
      if (conversationId) {
        await chatService.updateConversation(conversationId, messages)
      } else {
        const newId = await chatService.saveConversation(messages)
        setConversationId(newId)
      }
    } catch (error) {
      console.error('Error saving conversation:', error)

      // Fallback: limitar histórico se muito grande
      if (messages.length > 100) {
        const limited = messages.slice(-100)
        setMessages(limited)
      }
    }
  }

  const clearHistory = async () => {
    setMessages([])
    setConversationId(undefined)
    chatService.clearHistory()

    // Adicionar insights proativos após limpar
    try {
      const insights = await chatService.generateProactiveInsights()
      if (insights.length > 0) {
        setTimeout(() => {
          addMessage('assistant', insights[0].message)
        }, 300)
      }
    } catch (error) {
      console.error('Error generating proactive insights:', error)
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

    // Delay de "pensamento" (1-2 segundos)
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))

    try {
      // Gerar resposta da IA usando dados reais do MongoDB
      const aiResponse = await chatService.generateAIResponse(content)
      addMessage('assistant', aiResponse)
    } catch (error) {
      console.error('Error generating AI response:', error)
      addMessage('assistant', 'Desculpe, ocorreu um erro ao processar sua pergunta. Por favor, tente novamente.')
    }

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
