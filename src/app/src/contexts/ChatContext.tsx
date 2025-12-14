/**
 * ChatContext - Gerenciamento de estado global do chat
 * Implementa Context API para mensagens, loading state, streaming e ações
 * Suporta streaming SSE via n8n e sessões isoladas por sessionId
 * Atualização: blocos separados sem concatenação automática
 */

import { createContext, useState, useEffect, ReactNode, useRef, useCallback } from 'react'
import { Message, ChatContextType, MessageRole, HistoryPaginationState } from '@/types/chat'
import {
  MessageContent,
  StreamChunk,
  ThinkingBlock,
  parseDetailsBlock,
  parseThinkingTag,
  hasThinkingStart,
  hasThinkingEnd,
  endsWithPartialDetailsTag,
  generateThinkingBlockId,
  parseContentWithDetails
} from '@/types/streaming'
import * as chatService from '@/services/chatService'
import * as n8nChatService from '@/services/n8nChatService'
import * as sessionService from '@/services/sessionService'
import { useSession } from '@/hooks/useSession'
import { useModels } from '@/hooks/useModels'
import { useToast } from '@/components/ui/Toast'
import { normalizeStreamChunk, normalizeArtifactMetadata } from '@/utils/normalizeData'
import { isValidStreamChunk } from '@/utils/typeGuards'
import { logWarning } from '@/utils/errorLogger'
import { registerLogoutCleanup, unregisterLogoutCleanup } from '@/lib/logoutCleanup'

export const ChatContext = createContext<ChatContextType | undefined>(undefined)

const LAST_READ_KEY = 'chatLastRead'

/**
 * Estado do buffer de thinking (para acumular fragments)
 */
interface ThinkingBufferState {
  buffer: string
  isBuffering: boolean
}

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
 * Helper para criar ThinkingBufferState vazio
 */
function createEmptyThinkingBuffer(): ThinkingBufferState {
  return {
    buffer: '',
    isBuffering: false
  }
}

/**
 * Helper para converter string para MessageContent (migração de mensagens antigas)
 * Processa <details> para criar ThinkingBlocks apropriados
 */
function migrateStringToMessageContent(content: string): MessageContent {
  return {
    thinking: null,
    blocks: parseContentWithDetails(content)
  }
}

/**
 * Processa texto acumulado do buffer de thinking e adiciona ao MessageContent
 * Roteia para ThinkingBlock ou EventBlock baseado na classe do <details>
 * Também suporta tag <thinking> inválida enviada pelo servidor
 */
function processThinkingBuffer(
  currentContent: MessageContent,
  bufferText: string
): MessageContent {
  // Tentar parsear como <details> primeiro, depois como <thinking>
  const parsed = parseDetailsBlock(bufferText) || parseThinkingTag(bufferText)
  if (!parsed) {
    // Não é um <details> nem <thinking> válido, trata como texto normal
    return processTextContent(currentContent, bufferText)
  }

  const newContent = { ...currentContent }
  const lastBlock = newContent.blocks[newContent.blocks.length - 1]

  // ROTEAMENTO baseado em parsed.type
  if (parsed.type === 'thinking') {
    // === THINKINGBLOCK ===
    // Se o último bloco é um thinking ativo, ACUMULAR nele
    if (lastBlock?.type === 'thinking' &&
        lastBlock.thinkingBlock?.isActive) {
      newContent.blocks = [
        ...newContent.blocks.slice(0, -1),
        {
          ...lastBlock,
          thinkingBlock: {
            ...lastBlock.thinkingBlock,
            thoughts: [...lastBlock.thinkingBlock.thoughts, parsed.text]
          }
        }
      ]
    } else {
      // Fechar thinking anterior se existir (não ativo)
      if (lastBlock?.type === 'thinking' && lastBlock.thinkingBlock) {
        newContent.blocks = [
          ...newContent.blocks.slice(0, -1),
          {
            ...lastBlock,
            thinkingBlock: { ...lastBlock.thinkingBlock, isActive: false }
          }
        ]
      }
      // Criar novo ThinkingBlock
      newContent.blocks = [
        ...newContent.blocks,
        {
          type: 'thinking',
          text: '',
          thinkingBlock: {
            id: generateThinkingBlockId(),
            thoughts: [parsed.text],
            isActive: true,
            severity: parsed.severity === 'default' ? undefined : parsed.severity
          }
        }
      ]
    }
  } else {
    // === EVENTBLOCK ===
    // Fechar thinking anterior se existir
    if (lastBlock?.type === 'thinking' && lastBlock.thinkingBlock?.isActive) {
      newContent.blocks = [
        ...newContent.blocks.slice(0, -1),
        {
          ...lastBlock,
          thinkingBlock: { ...lastBlock.thinkingBlock, isActive: false }
        }
      ]
    }
    // Criar EventBlock com summary se existir
    const eventText = parsed.summary
      ? `**${parsed.summary}**\n\n${parsed.text}`
      : parsed.text
    newContent.blocks = [
      ...newContent.blocks,
      {
        type: 'event',
        text: eventText,
        severity: parsed.severity
      }
    ]
  }

  // Processar texto restante
  if (parsed.remainingText) {
    // Verificar se tem outro <details> no restante
    if (hasThinkingStart(parsed.remainingText)) {
      return processThinkingBuffer(newContent, parsed.remainingText)
    }
    return processTextContent(newContent, parsed.remainingText)
  }

  return newContent
}

/**
 * Processa texto normal (não-thinking) e adiciona ao MessageContent
 * Também fecha qualquer ThinkingBlock ativo
 */
function processTextContent(
  currentContent: MessageContent,
  text: string
): MessageContent {
  if (text === '') return currentContent

  const newContent = { ...currentContent }
  const lastBlock = newContent.blocks[newContent.blocks.length - 1]

  // Se o último bloco é um thinking ativo, fechar antes de adicionar texto
  if (lastBlock?.type === 'thinking' && lastBlock.thinkingBlock?.isActive) {
    newContent.blocks = [
      ...newContent.blocks.slice(0, -1),
      {
        ...lastBlock,
        thinkingBlock: {
          ...lastBlock.thinkingBlock,
          isActive: false
        }
      }
    ]
  }

  // Concatenar com último bloco de texto ou criar novo
  const updatedLastBlock = newContent.blocks[newContent.blocks.length - 1]
  if (updatedLastBlock?.type === 'block') {
    newContent.blocks = [
      ...newContent.blocks.slice(0, -1),
      {
        ...updatedLastBlock,
        text: updatedLastBlock.text + text
      }
    ]
  } else {
    newContent.blocks = [
      ...newContent.blocks,
      { type: 'block', text }
    ]
  }

  return newContent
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
  const { getSessionInfo, addSessionToList, setCurrentSessionId, refreshCurrentSessionInfo, sessions } = useSession()
  // Integrar useModels diretamente - única fonte de verdade para modelos
  const { models, selectedModel, setSelectedModel, isLoading: modelsLoading, error: modelsError } = useModels()
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [conversationId, setConversationId] = useState<string | undefined>()

  // === SESSÃO: FONTE ÚNICA DE VERDADE ===
  // useRef garante sincronicidade (sem race conditions de useState)
  const sessionIdRef = useRef<string>(generateSessionId())
  // Versão para trigger de re-render quando sessionId muda
  const [sessionIdVersion, setSessionIdVersion] = useState(0)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  void sessionIdVersion // Usado para trigger de re-render
  // Derivar sessionId do ref (re-calcula em cada render quando sessionIdVersion muda)
  const sessionId = sessionIdRef.current

  // Setter síncrono com logging de transições
  const setSessionIdSync = useCallback((newSessionId: string, reason: string) => {
    sessionIdRef.current = newSessionId
    setSessionIdVersion(v => v + 1)
    setCurrentSessionId(newSessionId)
  }, [setCurrentSessionId])

  // Gerar novo sessionId para nova conversa
  const generateNewSession = useCallback((reason: string) => {
    const newId = generateSessionId()
    setSessionIdSync(newId, reason)
    return newId
  }, [setSessionIdSync])

  const abortControllerRef = useRef<AbortController | null>(null)
  const thinkingBufferRef = useRef<ThinkingBufferState>(createEmptyThinkingBuffer())
  // Flag para detectar se é a primeira mensagem da sessão
  const isFirstMessageRef = useRef<boolean>(true)
  const [lastReadTimestamp, setLastReadTimestamp] = useState<Date>(() => {
    try {
      const saved = localStorage.getItem(LAST_READ_KEY)
      return saved ? new Date(saved) : new Date()
    } catch {
      return new Date()
    }
  })

  // Estado de paginação do histórico
  const HISTORY_BATCH_SIZE = 30
  const [historyState, setHistoryState] = useState<HistoryPaginationState>({
    totalLoaded: 0,
    hasMore: false,
    isLoadingMore: false
  })

  // Carregar histórico ao montar
  useEffect(() => {
    loadHistory()
  }, [])

  // Registrar cleanup para logout
  useEffect(() => {
    const cleanup = () => {
      setMessages([])
      generateNewSession('logout')
      setConversationId(undefined)
      setIsLoading(false)
      isFirstMessageRef.current = true
      thinkingBufferRef.current = createEmptyThinkingBuffer()
    }

    registerLogoutCleanup(cleanup)

    return () => {
      unregisterLogoutCleanup(cleanup)
    }
  }, [generateNewSession])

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
  const startNewChat = useCallback(() => {
    // Abortar streaming atual se houver
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    // Gerar novo sessionId (síncrono + log)
    generateNewSession('startNewChat')

    // Resetar flag de primeira mensagem
    isFirstMessageRef.current = true

    // Limpar histórico
    setMessages([])
    setConversationId(undefined)
    setIsLoading(false)
    chatService.clearHistory()
    // Chat inicia vazio - usuário pode perguntar ou clicar em sugestões
  }, [generateNewSession])

  /**
   * Cancela a mensagem em streaming atual
   */
  const cancelMessage = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
      setIsLoading(false)
    }
  }

  const clearHistory = useCallback(async () => {
    // Abortar streaming atual se houver
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    // Gerar novo sessionId para nova conversa (síncrono + log)
    generateNewSession('clearHistory')

    // Resetar flag de primeira mensagem
    isFirstMessageRef.current = true

    // Limpar histórico
    setMessages([])
    setConversationId(undefined)
    setIsLoading(false)
    chatService.clearHistory()
    // Chat inicia vazio - usuário pode perguntar ou clicar em sugestões
  }, [generateNewSession])

  /**
   * Retorna apenas as mensagens do usuário
   */
  const getUserMessages = (): Message[] => {
    return messages.filter(msg => msg.role === 'user')
  }

  /**
   * Define mensagens de uma sessão carregada do histórico
   * Usado pelo RightPanel ao selecionar uma sessão do histórico
   * @param hasMore - Se há mais mensagens antigas para carregar (paginação)
   */
  const setSessionMessages = useCallback((loadedMessages: Message[], newSessionId: string, hasMore = false) => {
    // Abortar streaming atual se houver
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    // Migrar mensagens (caso venham do backend com formato antigo)
    const migratedMessages = loadedMessages.map(msg => ({
      ...msg,
      content: typeof msg.content === 'string'
        ? migrateStringToMessageContent(msg.content)
        : msg.content,
      ...(msg.role === 'assistant' && !msg.modelId && { modelId: 'assistente' })
    }))

    setMessages(migratedMessages)
    setSessionIdSync(newSessionId, 'loadFromHistory')
    setConversationId(undefined) // Limpar conversationId local
    setIsLoading(false)

    // Inicializar estado de paginação
    setHistoryState({
      totalLoaded: migratedMessages.length,
      hasMore,
      isLoadingMore: false
    })

    // Sessão carregada do histórico não é "primeira mensagem"
    isFirstMessageRef.current = false
  }, [setSessionIdSync])

  /**
   * Define apenas o sessionId (sem alterar mensagens)
   * Usado para sincronizar com SessionContext
   */
  const handleSetSessionId = useCallback((newSessionId: string) => {
    setSessionIdSync(newSessionId, 'manualSet')
  }, [setSessionIdSync])

  /**
   * Carrega mais mensagens antigas (paginação)
   * Chamado quando usuário clica em "Carregar mais"
   */
  const loadMoreHistoryMessages = useCallback(async () => {
    const currentSessionId = sessionIdRef.current
    // Validações
    if (!currentSessionId || historyState.isLoadingMore || !historyState.hasMore) {
      return
    }

    setHistoryState(prev => ({ ...prev, isLoadingMore: true }))

    try {
      // Buscar próximo batch de mensagens
      const olderMessages = await sessionService.getSessionHistory(
        currentSessionId,
        HISTORY_BATCH_SIZE,
        historyState.totalLoaded // offset = já carregadas
      )

      if (olderMessages.length === 0) {
        // Sem mais mensagens
        setHistoryState(prev => ({
          ...prev,
          hasMore: false,
          isLoadingMore: false
        }))
        return
      }

      // Migrar mensagens (caso venham com formato antigo)
      const migratedOlder = olderMessages.map(msg => ({
        ...msg,
        content: typeof msg.content === 'string'
          ? migrateStringToMessageContent(msg.content)
          : msg.content,
        ...(msg.role === 'assistant' && !msg.modelId && { modelId: 'assistente' })
      }))

      // Prepend mensagens antigas (já vêm em ordem cronológica do mapHistoryToMessages)
      setMessages(prev => {
        // Deduplicar por ID para segurança
        const existingIds = new Set(prev.map(m => m.id))
        const uniqueOlder = migratedOlder.filter(m => !existingIds.has(m.id))
        return [...uniqueOlder, ...prev]
      })

      // Atualizar estado de paginação
      const newTotal = historyState.totalLoaded + olderMessages.length
      const hasMore = olderMessages.length === HISTORY_BATCH_SIZE
      setHistoryState({
        totalLoaded: newTotal,
        hasMore,
        isLoadingMore: false
      })
    } catch (error) {
      console.error('Error loading more history:', error)
      setHistoryState(prev => ({ ...prev, isLoadingMore: false }))
      showToast('error', 'Erro ao carregar mensagens anteriores')
    }
  }, [historyState, showToast])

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

    // Capturar sessionId NO INÍCIO (fonte única de verdade via ref)
    const currentSessionId = sessionIdRef.current
    if (!currentSessionId) {
      console.error('[Chat] Tentando enviar mensagem sem sessionId!')
      showToast('error', 'Erro interno: sessão não inicializada')
      return
    }

    // Verificar se já está processando
    if (isLoading) {
      showToast('warning', 'Chat ocupado. Aguarde a resposta ou cancele')
      return
    }

    // Usar modelo selecionado do contexto (única fonte de verdade)
    const effectiveModel = selectedModel?.id
    if (!effectiveModel) {
      showToast('error', 'Nenhum modelo selecionado. Aguarde o carregamento.')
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
      modelId: effectiveModel // Associar ao modelo efetivo (passado ou do contexto)
    }
    setMessages(prev => [...prev, tempMessage])

    // Resetar buffer de thinking
    thinkingBufferRef.current = createEmptyThinkingBuffer()

    try {
      // TODAS as mensagens vão para o n8n streaming
      // Usa currentSessionId capturado no início (garantia de consistência)
      for await (const event of n8nChatService.streamChatCompletion(
        currentSessionId,
        content,
        effectiveModel,
        abortControllerRef.current.signal
      )) {
        // Processar apenas eventos 'item' com conteúdo válido
        if (event.type === 'item' && n8nChatService.isValidContent(event.content)) {
          // Extrair StreamChunk do content (JSON aninhado)
          // Nota: extractStreamChunk já lida com o bug {"content":"..."} do servidor
          const chunk = n8nChatService.extractStreamChunk(event.content!)
          const chunkText = chunk.text || ''

          // Verificar se é um bloco de texto que pode conter thinking
          if (chunk.type === 'block') {
            const buffer = thinkingBufferRef.current

            // Caso 1: Já está bufferizando - continuar acumulando
            // Caso 2: Encontrou <details completo - iniciar buffer
            // Caso 3: Texto termina com prefixo parcial de <details (ex: "<" ou "<d")
            const shouldBuffer = buffer.isBuffering ||
                                 hasThinkingStart(chunkText) ||
                                 endsWithPartialDetailsTag(chunkText)

            if (shouldBuffer) {
              // Acumular no buffer
              buffer.buffer += chunkText
              buffer.isBuffering = true

              // Após acumular, verificar se agora temos <details completo
              // Se não, mas também não é prefixo válido, pode ser falso positivo
              if (!hasThinkingStart(buffer.buffer) && buffer.buffer.length > 20) {
                // Buffer cresceu sem formar <details - provavelmente não é tag
                // Verificar se ainda termina com prefixo parcial
                if (!endsWithPartialDetailsTag(buffer.buffer)) {
                  // Não é mais candidato a <details - processar como texto
                  setMessages(prev =>
                    prev.map(msg => {
                      if (msg.id === assistantMsgId) {
                        const currentContent = msg.content as MessageContent
                        return {
                          ...msg,
                          content: processTextContent(currentContent, buffer.buffer)
                        }
                      }
                      return msg
                    })
                  )
                  buffer.buffer = ''
                  buffer.isBuffering = false
                  continue
                }
              }

              // Verificar se fechou </details>
              if (hasThinkingEnd(buffer.buffer)) {
                // Buffer completo - processar thinking
                setMessages(prev =>
                  prev.map(msg => {
                    if (msg.id === assistantMsgId) {
                      const currentContent = msg.content as MessageContent
                      return {
                        ...msg,
                        content: processThinkingBuffer(currentContent, buffer.buffer)
                      }
                    }
                    return msg
                  })
                )

                // Limpar buffer
                buffer.buffer = ''
                buffer.isBuffering = false
              }
              // Se não fechou, continua bufferizando (não faz nada)
              continue
            }

            // Não é thinking - processar como texto normal
            setMessages(prev =>
              prev.map(msg => {
                if (msg.id === assistantMsgId) {
                  const currentContent = msg.content as MessageContent
                  return {
                    ...msg,
                    content: processTextContent(currentContent, chunkText)
                  }
                }
                return msg
              })
            )
          } else {
            // Outros tipos de chunk (event, embed, artifact) - processar normalmente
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
      }

      // Processar buffer pendente ao final do streaming
      // Se o streaming terminou com conteúdo no buffer (ex: Fault Event incompleto)
      const finalBuffer = thinkingBufferRef.current
      if (finalBuffer.isBuffering && finalBuffer.buffer) {
        // Processar o buffer mesmo sem </details> - pode ser malformado
        setMessages(prev =>
          prev.map(msg => {
            if (msg.id === assistantMsgId) {
              const currentContent = msg.content as MessageContent
              // Se tem </details>, processar normalmente
              if (hasThinkingEnd(finalBuffer.buffer)) {
                return {
                  ...msg,
                  content: processThinkingBuffer(currentContent, finalBuffer.buffer)
                }
              }
              // Se não tem </details>, tratar como texto normal (malformado)
              return {
                ...msg,
                content: processTextContent(currentContent, finalBuffer.buffer)
              }
            }
            return msg
          })
        )
        // Limpar buffer
        finalBuffer.buffer = ''
        finalBuffer.isBuffering = false
      }

      // Ao terminar o streaming, marcar todos os ThinkingBlocks como inativos
      setMessages(prev =>
        prev.map(msg => {
          if (msg.id === assistantMsgId) {
            const currentContent = msg.content as MessageContent
            return {
              ...msg,
              content: {
                ...currentContent,
                blocks: currentContent.blocks.map(block => {
                  if (block.type === 'thinking' && block.thinkingBlock?.isActive) {
                    return {
                      ...block,
                      thinkingBlock: {
                        ...block.thinkingBlock,
                        isActive: false
                      }
                    }
                  }
                  return block
                })
              }
            }
          }
          return msg
        })
      )

      // Auto-detecção: após primeira resposta, buscar info da sessão e adicionar à lista
      if (isFirstMessageRef.current) {
        isFirstMessageRef.current = false

        // Função para buscar info com retry (usa currentSessionId capturado no início de sendMessage)
        const fetchSessionInfoWithRetry = async (retries = 3, delay = 1500) => {
          for (let i = 0; i < retries; i++) {
            // Aguardar antes de cada tentativa (backend precisa processar)
            await new Promise(resolve => setTimeout(resolve, delay))

            try {
              const info = await getSessionInfo(currentSessionId)
              if (info) {
                // Usar timestamps do backend se disponíveis
                const createdAt = info.createdAt
                  ? (typeof info.createdAt === 'string' ? parseInt(info.createdAt) : info.createdAt)
                  : Date.now()
                const updatedAt = info.updatedAt
                  ? (typeof info.updatedAt === 'string' ? parseInt(info.updatedAt) : info.updatedAt)
                  : Date.now()

                addSessionToList({
                  id: currentSessionId,
                  title: info.title || 'Nova conversa',
                  createdAt,
                  updatedAt
                })
                setCurrentSessionId(currentSessionId)
                console.log('[Chat] Sessão adicionada ao histórico:', { sessionId: currentSessionId, title: info.title })
                return // Sucesso, sair do retry
              }
            } catch {
              // Silencioso - última tentativa usa fallback
              if (i === retries - 1) {
                const now = Date.now()
                addSessionToList({
                  id: currentSessionId,
                  title: 'Nova conversa',
                  createdAt: now,
                  updatedAt: now
                })
                setCurrentSessionId(currentSessionId)
              }
            }
          }
        }

        // Executar em background (não bloqueia o fluxo)
        fetchSessionInfoWithRetry()
      } else {
        // Não é primeira mensagem - verificar se título ainda é "Nova conversa"
        // O backend pode ter gerado um título real após a resposta
        const currentSession = sessions.find(s => s.id === currentSessionId)
        if (currentSession?.title === 'Nova conversa') {
          // Aguardar um pouco e atualizar info da sessão
          setTimeout(() => {
            refreshCurrentSessionInfo()
          }, 1500)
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
      // Modelos (única fonte de verdade)
      selectedModel,
      setSelectedModel,
      models,
      modelsLoading,
      modelsError,
      // Ações
      sendMessage,
      cancelMessage,
      startNewChat,
      clearHistory,
      loadHistory,
      unreadInsightsCount,
      markInsightsAsRead,
      getUserMessages,
      // Novas funções para integração com sessões
      setSessionMessages,
      setSessionId: handleSetSessionId,
      // Paginação do histórico
      historyState,
      loadMoreHistoryMessages
    }}>
      {children}
    </ChatContext.Provider>
  )
}
