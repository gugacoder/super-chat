/**
 * ChatContext - Gerenciamento de estado global do chat
 * Implementa Context API para mensagens, loading state, streaming e ações
 * Suporta streaming SSE via n8n e sessões isoladas por sessionId
 * Atualização: blocos separados sem concatenação automática
 */

import { createContext, useState, useEffect, ReactNode, useRef } from 'react'
import { Message, ChatContextType, MessageRole } from '@/types/chat'
import { MessageContent, StreamChunk } from '@/types/streaming'
import * as chatService from '@/services/chatService'
import * as n8nChatService from '@/services/n8nChatService'
import { useToast } from '@/components/admin/Toast'
import { normalizeMessageContent, normalizeStreamChunk, normalizeArtifactMetadata } from '@/utils/normalizeData'
import { isValidStreamChunk } from '@/utils/typeGuards'
import { logWarning } from '@/utils/errorLogger'

export const ChatContext = createContext<ChatContextType | undefined>(undefined)

const LAST_READ_KEY = 'chatLastRead'

/**
 * Helper para criar MessageContent vazio
 */
function createEmptyMessageContent(): MessageContent {
  return {
    thinking: null,
    blocks: []
  }
}

/**
 * Helper para converter string para MessageContent (migração de mensagens antigas)
 */
function migrateStringToMessageContent(content: string): MessageContent {
  return {
    thinking: null,
    blocks: [{ type: 'block', text: content }]
  }
}

/**
 * Helper para processar StreamChunk e atualizar MessageContent
 * Chunks do tipo 'block' são CONCATENADOS no último bloco existente (streaming de texto)
 * Outros tipos (event, embed, artifact) são adicionados como blocos separados
 */
function processStreamChunk(currentContent: MessageContent, chunk: StreamChunk): MessageContent {
  // Validar e normalizar chunk antes de processar
  if (!isValidStreamChunk(chunk)) {
    logWarning('StreamChunk inválido recebido, normalizando', {
      context: 'processStreamChunk',
      additionalData: { chunk }
    })
    chunk = normalizeStreamChunk(chunk)
  }

  // Garantir que currentContent seja válido
  const safeContent = currentContent.blocks ? currentContent : createEmptyMessageContent()
  const newContent = { ...safeContent }

  if (chunk.type === 'thinking') {
    newContent.thinking = {
      text: chunk.text,
      severity: chunk.severity
    }
  } else if (chunk.type === 'block') {
    // CONCATENAR texto no último bloco do tipo 'block' (streaming contínuo)
    const lastBlock = newContent.blocks[newContent.blocks.length - 1]

    if (lastBlock && lastBlock.type === 'block') {
      // Concatenar no bloco existente
      newContent.blocks = [
        ...newContent.blocks.slice(0, -1),
        {
          ...lastBlock,
          text: lastBlock.text + (chunk.text || '')
        }
      ]
    } else {
      // Primeiro bloco ou último não é 'block' - criar novo
      newContent.blocks = [
        ...newContent.blocks,
        {
          type: 'block',
          text: chunk.text || ''
        }
      ]
    }
  } else {
    // Tipos especiais (event, embed, artifact) - adicionar como bloco separado
    let metadata = chunk.metadata

    if (chunk.type === 'artifact') {
      if (!metadata) {
        const titleMatch = chunk.text.match(/^#\s+(.+?)(?:\n|$)/)
        const title = titleMatch ? titleMatch[1].trim() : 'Artifact sem título'

        metadata = {
          id: `artifact-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          title,
          filename: `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`,
          mimetype: 'text/plain',
          createdAt: new Date().toISOString()
        }
      } else {
        // Normalizar metadata existente para garantir campos obrigatórios
        metadata = normalizeArtifactMetadata(metadata)

        if (!metadata.id) {
          const generatedId = `artifact-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
          console.log('🔧 Gerando ID para artifact:', { title: metadata.title, id: generatedId })
          metadata = {
            ...metadata,
            id: generatedId
          }
        } else {
          console.log('✅ Artifact já tem ID:', { title: metadata.title, id: metadata.id })
        }
      }
    }

    newContent.blocks = [
      ...newContent.blocks,
      {
        type: chunk.type,
        text: chunk.text || '',
        ...(chunk.severity && { severity: chunk.severity }),
        ...(chunk.href && { href: chunk.href }),
        ...(metadata && { metadata })
      }
    ]
  }

  return newContent
}

interface ChatProviderProps {
  children: ReactNode
}

/**
 * Gera um sessionId único (UUID v4)
 */
function generateSessionId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

export function ChatProvider({ children }: ChatProviderProps) {
  const { showToast } = useToast()
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [conversationId, setConversationId] = useState<string | undefined>()
  const [sessionId, setSessionId] = useState<string>(() => generateSessionId())
  const [selectedModel, setSelectedModel] = useState<string>('assistente') // Default model
  const abortControllerRef = useRef<AbortController | null>(null)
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
        // Migrar mensagens antigas (string → MessageContent) e adicionar modelId se ausente
        const migratedHistory = history.map(msg => ({
          ...msg,
          content: typeof msg.content === 'string'
            ? migrateStringToMessageContent(msg.content)
            : msg.content,
          // Para mensagens antigas sem modelId, usar um padrão
          ...(msg.role === 'assistant' && !msg.modelId && { modelId: 'assistente' })
        }))
        setMessages(migratedHistory)
      }
      // Chat inicia vazio - usuário pode perguntar ou clicar em sugestões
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

  /**
   * Inicia um novo chat: gera novo sessionId e limpa histórico
   */
  const startNewChat = () => {
    // Abortar streaming atual se houver
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    // Gerar novo sessionId
    const newSessionId = generateSessionId()
    setSessionId(newSessionId)

    // Limpar histórico
    setMessages([])
    setConversationId(undefined)
    setIsLoading(false)
    chatService.clearHistory()
    // Chat inicia vazio - usuário pode perguntar ou clicar em sugestões
  }

  /**
   * Cancela a mensagem em streaming atual
   */
  const cancelMessage = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
      setIsLoading(false)
    }
  }

  const clearHistory = async () => {
    setMessages([])
    setConversationId(undefined)
    chatService.clearHistory()
    // Chat inicia vazio - usuário pode perguntar ou clicar em sugestões
  }

  /**
   * Retorna apenas as mensagens do usuário
   */
  const getUserMessages = (): Message[] => {
    return messages.filter(msg => msg.role === 'user')
  }

  const addMessage = (role: MessageRole, content: string | MessageContent, modelId?: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      role,
      content: typeof content === 'string' ? migrateStringToMessageContent(content) : content,
      timestamp: new Date(),
      ...(modelId && { modelId }) // Adiciona modelId se fornecido
    }
    setMessages(prev => [...prev, newMessage])
  }

  const sendMessage = async (content: string) => {
    if (!content.trim()) return

    // Verificar se já está processando
    if (isLoading) {
      showToast('warning', 'Chat ocupado. Aguarde a resposta ou cancele')
      return
    }

    // Abortar streaming anterior se houver
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }
    abortControllerRef.current = new AbortController()

    // Adicionar mensagem do usuário (sem modelId, pois usuário não está associado a um modelo)
    addMessage('user', content)
    setIsLoading(true)

    // Criar mensagem assistant vazia para streaming incremental
    const assistantMsgId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const tempMessage: Message = {
      id: assistantMsgId,
      role: 'assistant',
      content: createEmptyMessageContent(),
      timestamp: new Date(),
      modelId: selectedModel // Associar ao modelo selecionado atual
    }
    setMessages(prev => [...prev, tempMessage])

    try {
      // TODAS as mensagens vão para o n8n streaming
      for await (const event of n8nChatService.streamChatCompletion(
        sessionId,
        content,
        selectedModel,
        abortControllerRef.current.signal
      )) {
        // Processar apenas eventos 'item' com conteúdo válido
        if (event.type === 'item' && n8nChatService.isValidContent(event.content)) {
          // Extrair StreamChunk do content (JSON aninhado)
          const chunk = n8nChatService.extractStreamChunk(event.content!)

          // Processar chunk (thinking, block, event, embed)
          setMessages(prev =>
            prev.map(msg => {
              if (msg.id === assistantMsgId) {
                const currentContent = msg.content as MessageContent
                return {
                  ...msg,
                  content: processStreamChunk(currentContent, chunk)
                }
              }
              return msg
            })
          )
        }
      }
    } catch (error: any) {
      console.error('Error generating AI response:', error)

      // Se não foi abortado pelo usuário, mostrar erro
      if (error.name !== 'AbortError') {
        setMessages(prev =>
          prev.map(msg => {
            if (msg.id === assistantMsgId) {
              const currentContent = msg.content as MessageContent
              return {
                ...msg,
                content: {
                  ...currentContent,
                  blocks: [
                    ...currentContent.blocks,
                    {
                      type: 'block',
                      text: '\n\n⚠️ Erro ao receber resposta. Por favor, tente novamente.'
                    }
                  ]
                }
              }
            }
            return msg
          })
        )
      }
    }

    setIsLoading(false)
  }

  // Cleanup: abortar streaming ao desmontar
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [])

  return (
    <ChatContext.Provider value={{
      messages,
      isLoading,
      sessionId,
      selectedModel,
      setSelectedModel,
      sendMessage,
      cancelMessage,
      startNewChat,
      clearHistory,
      loadHistory,
      unreadInsightsCount,
      markInsightsAsRead,
      getUserMessages
    }}>
      {children}
    </ChatContext.Provider>
  )
}
