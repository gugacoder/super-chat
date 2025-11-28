/**
 * ChatHistory - Lista de mensagens com auto-scroll inteligente
 * Exibe histórico de conversas, loading indicator e botão scroll to bottom
 */

import { Message } from '@/types/chat'
import { MessageContent } from '@/types/streaming'
import { ChatMessage } from './ChatMessage'
import { useAutoScroll } from '@/hooks/useAutoScroll'
import { ArrowDown, AlertTriangle } from 'lucide-react'
import { useMemo } from 'react'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'

interface ChatHistoryProps {
  messages: Message[]
  isLoading: boolean
  compact?: boolean // Modo compacto para chat flutuante
  onOpenArtifact?: (artifactId: string) => void // Callback para abrir artifact no painel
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

export function ChatHistory({ messages, isLoading, compact = false, onOpenArtifact }: ChatHistoryProps) {
  // Dependência que muda durante o streaming (conteúdo da última mensagem)
  const scrollDependency = useMemo(() => {
    const lastMessage = messages[messages.length - 1]
    const contentSize = getContentSize(lastMessage?.content)
    return `${messages.length}-${contentSize}-${isLoading ? 1 : 0}`
  }, [messages, isLoading])

  const { ref: scrollRef, isAtBottom, scrollToBottom } = useAutoScroll(scrollDependency)

  return (
    <div className="relative p-6 space-y-2 min-h-full bg-gradient-to-b from-gray-50 to-white dark:from-slate-900 dark:to-slate-800">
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
            />
          </ErrorBoundary>
        )
      })}

      {isLoading && (
        <div className="flex gap-3 mb-4">
          <div className="flex-shrink-0 w-10 h-10 bg-gray-200 dark:bg-slate-700 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-gray-700 dark:text-slate-300" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
            </svg>
          </div>
          <div className="bg-gray-100 dark:bg-slate-800 rounded-2xl px-4 py-3 rounded-tl-sm">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 bg-gray-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-2 h-2 bg-gray-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-2 h-2 bg-gray-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          </div>
        </div>
      )}

      {/* Scroll anchor */}
      <div ref={scrollRef} />

      {/* Scroll to Bottom Button */}
      {!isAtBottom && messages.length > 0 && (
        <button
          onClick={scrollToBottom}
          aria-label="Rolar para o final"
          className="            absolute bottom-4 right-4
            p-2.5 rounded-full
            bg-primary dark:bg-primary-light text-white
            shadow-lg hover:shadow-xl
            transition-all duration-200
            hover:scale-110
            z-10
            animate-in fade-in slide-in-from-bottom-2
          "
        >
          <ArrowDown className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
