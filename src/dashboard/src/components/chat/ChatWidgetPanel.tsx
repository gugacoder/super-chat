import { Bot, Minimize2, Maximize2 } from 'lucide-react'
import { ChatHistory } from './ChatHistory'
import { ChatInput } from './ChatInput'
import { Message } from '@/types/chat'

/**
 * Painel expandido do Chat Widget
 * Exibe histórico de mensagens e input em formato compacto
 */

interface ChatWidgetPanelProps {
  messages: Message[]
  isLoading: boolean
  onSend: (content: string) => Promise<void>
  onMinimize: () => void
}

export function ChatWidgetPanel({
  messages,
  isLoading,
  onSend,
  onMinimize
}: ChatWidgetPanelProps) {
  const handleOpenFullScreen = () => {
    window.location.href = '/dashboard/chat'
  }

  return (
    <div
      className="
        w-96 h-[600px]
        bg-white dark:bg-gray-800
        rounded-2xl shadow-2xl
        flex flex-col overflow-hidden
        border border-gray-200 dark:border-gray-700
        animate-in slide-in-from-bottom-4 duration-300
      "
    >
      {/* Header */}
      <div
        className="
          flex items-center justify-between
          px-4 py-3
          bg-blue-600 dark:bg-blue-700
          text-white
          border-b border-blue-700 dark:border-blue-800
        "
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">Chat Analítico</h3>
            <p className="text-xs text-blue-100">IA de Métricas</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {/* Botão para abrir em tela cheia */}
          <button
            onClick={handleOpenFullScreen}
            className="
              p-2 hover:bg-blue-700 dark:hover:bg-blue-600
              rounded transition-colors
              focus:outline-none focus:ring-2 focus:ring-white/50
            "
            title="Abrir em tela cheia"
            aria-label="Abrir chat em tela cheia"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          {/* Botão minimizar */}
          <button
            onClick={onMinimize}
            className="
              p-2 hover:bg-blue-700 dark:hover:bg-blue-600
              rounded transition-colors
              focus:outline-none focus:ring-2 focus:ring-white/50
            "
            title="Minimizar"
            aria-label="Minimizar chat"
          >
            <Minimize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Chat History (scrollável) */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-gray-900">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mb-4">
              <Bot className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Chat Analítico com IA
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Faça perguntas sobre métricas, candidatos, relatórios e operações.
            </p>
          </div>
        ) : (
          <ChatHistory messages={messages} isLoading={isLoading} />
        )}
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 dark:border-gray-700">
        <ChatInput
          onSend={onSend}
          isDisabled={isLoading}
          compact={true}
        />
      </div>
    </div>
  )
}
