/**
 * ChatHistory - Lista de mensagens com auto-scroll inteligente
 * Exibe histórico de conversas, loading indicator e botão scroll to bottom
 */

import { Message } from '@/types/chat'
import { MessageContent, ContentBlock } from '@/types/streaming'
import { ChatMessage } from './ChatMessage'
import { useAutoScroll } from '@/hooks/useAutoScroll'
import { ArrowDown, ArrowUp, AlertTriangle, Loader2 } from 'lucide-react'
import { useMemo, useRef, useCallback } from 'react'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'

interface ChatHistoryProps {
  messages: Message[]
  isLoading: boolean
  compact?: boolean // Modo compacto para chat flutuante
  onOpenArtifact?: (artifactId: string) => void // Callback para abrir artifact no painel
  onCreateArtifact?: (artifact: ContentBlock) => void // Callback para criar artifact dinâmico
  onResendMessage?: (text: string) => void // Callback para reenviar mensagem do usuário
  // Paginação
  hasMoreHistory?: boolean
  isLoadingMoreHistory?: boolean
  onLoadMoreHistory?: () => Promise<void>
}

/**
 * Helper para calcular "tamanho" do conteúdo (para detectar mudanças durante streaming)
 */
function getContentSize(content: MessageContent | string | undefined): number {
  if (!content) return 0
  if (typeof content === 'string') return content.length

  // MessageContent: soma tamanho de thinking + todos os blocks
  let thinkingSize = 0
  if (content.thinking) {
    thinkingSize = content.thinking.text?.length || 0
  }

  // Validar se blocks existe e é um array antes de usar reduce
  if (!content.blocks || !Array.isArray(content.blocks)) {
    return thinkingSize
  }

  const blocksSize = content.blocks.reduce((sum, block) => {
    const textLength = block.text?.length || 0
    return sum + textLength
  }, 0)

  return thinkingSize + blocksSize
}

export function ChatHistory({
  messages,
  isLoading,
  compact = false,
  onOpenArtifact,
  onCreateArtifact,
  onResendMessage,
  hasMoreHistory = false,
  isLoadingMoreHistory = false,
  onLoadMoreHistory
}: ChatHistoryProps) {
  // Ref para o container de scroll (para preservar posição)
  const containerRef = useRef<HTMLDivElement>(null)

  // Contar mensagens do usuário para forçar scroll quando uma nova é enviada
  const userMessageCount = useMemo(() => {
    return messages.filter(m => m.role === 'user').length
  }, [messages])

  // Dependência que muda durante o streaming (conteúdo da última mensagem)
  const scrollDependency = useMemo(() => {
    const lastMessage = messages[messages.length - 1]
    const contentSize = getContentSize(lastMessage?.content)
    return `${messages.length}-${contentSize}-${isLoading ? 1 : 0}`
  }, [messages, isLoading])

  // forceScrollTrigger muda quando uma nova mensagem do usuário é adicionada
  const { ref: scrollRef, isAtBottom, scrollToBottom } = useAutoScroll(scrollDependency, {
    forceScrollTrigger: userMessageCount
  })

  // Handler para carregar mais mensagens com preservação de scroll
  const handleLoadMore = useCallback(async () => {
    if (!onLoadMoreHistory || isLoadingMoreHistory) return

    const container = containerRef.current
    const prevScrollHeight = container?.scrollHeight || 0

    await onLoadMoreHistory()

    // Após render, ajustar scroll para manter posição visual
    requestAnimationFrame(() => {
      if (container) {
        const newScrollHeight = container.scrollHeight
        container.scrollTop = newScrollHeight - prevScrollHeight
      }
    })
  }, [onLoadMoreHistory, isLoadingMoreHistory])

  return (
    <div
      ref={containerRef}
      className="relative p-6 space-y-2 min-h-full"
      style={{ background: 'linear-gradient(to bottom, var(--surface-subtle), var(--surface-base))' }}
    >
      {/* Botão "Carregar mais" no topo */}
      {hasMoreHistory && onLoadMoreHistory && (
        <div className="flex justify-center mb-4">
          <button
            onClick={handleLoadMore}
            disabled={isLoadingMoreHistory}
            className="px-4 py-2 text-sm font-medium text-primary dark:text-primary-light
                       bg-surface-elevated border border-surface-border
                       rounded-lg hover:bg-interactive-hover
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-colors flex items-center gap-2 shadow-sm"
          >
            {isLoadingMoreHistory ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Carregando...</span>
              </>
            ) : (
              <>
                <ArrowUp className="w-4 h-4" />
                <span>Carregar mensagens anteriores</span>
              </>
            )}
          </button>
        </div>
      )}

      {messages.length === 0 && !isLoading && (
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary/20 to-primary/10 dark:from-primary-light/20 dark:to-primary-light/10 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-primary dark:text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
              Bem-vindo ao Chat Analítico! 👋
            </h3>
            <p className="text-gray-600 dark:text-slate-400">
              Sobre o que você quer conversar hoje?
            </p>
          </div>
        </div>
      )}

      {messages.map((message, index) => {
        // Detectar se esta mensagem está em streaming (última mensagem + isLoading)
        const isStreaming = isLoading && index === messages.length - 1
        return (
          <ErrorBoundary
            key={message.id}
            context={`ChatMessage-${message.id}`}
            resetKeys={[message.id]}
            fallback={
              <div className="flex items-center gap-2 p-4 my-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0" />
                <div className="flex-1 text-sm">
                  <strong className="text-yellow-800 dark:text-yellow-200">
                    Erro ao renderizar mensagem
                  </strong>
                  <p className="text-yellow-700 dark:text-yellow-300 text-xs mt-1">
                    Esta mensagem não pôde ser exibida corretamente.
                  </p>
                </div>
              </div>
            }
          >
            <ChatMessage
              message={message}
              compact={compact}
              isStreaming={isStreaming}
              onOpenArtifact={onOpenArtifact}
              onCreateArtifact={onCreateArtifact}
              onResend={onResendMessage}
            />
          </ErrorBoundary>
        )
      })}


      {/* Scroll anchor */}
      <div ref={scrollRef} />

      {/* Scroll to Bottom Button */}
      {!isAtBottom && messages.length > 0 && (
        <button
          onClick={scrollToBottom}
          aria-label="Rolar para o final"
          className="
            sticky bottom-4 left-1/2 -translate-x-1/2
            p-2 rounded-full
            bg-white/40 dark:bg-surface-base backdrop-blur-sm
            text-gray-500 dark:text-slate-400
            border border-surface-border
            shadow-md hover:shadow-lg
            transition-all duration-200
            hover:text-gray-700 dark:hover:text-slate-200
            z-10
          "
        >
          <ArrowDown className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
