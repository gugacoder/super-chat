/**
 * ChatPage - Página principal do Chat Analítico com IA
 * Interface conversacional para análise de dados em linguagem natural
 */

import { Trash2, MessageSquare } from 'lucide-react'
import { useChat } from '@/hooks/useChat'
import { ChatHistory } from '@/components/chat/ChatHistory'
import { ChatInput } from '@/components/chat/ChatInput'
import { SuggestedQuestions } from '@/components/chat/SuggestedQuestions'
import { SUGGESTED_QUESTIONS } from '@/services/chatService'

export function ChatPage() {
  const { messages, isLoading, sendMessage, cancelMessage, clearHistory } = useChat()

  const handleClearHistory = () => {
    if (confirm('Tem certeza que deseja limpar todo o histórico de conversas? Esta ação não pode ser desfeita.')) {
      clearHistory()
    }
  }

  const handleSuggestedQuestion = (question: string) => {
    sendMessage(question)
  }

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header - Fixo no topo */}
      <header className="flex-shrink-0 px-4 py-4 border-b border-gray-200 dark:border-slate-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 dark:from-primary-light dark:to-primary-light/80 rounded-xl flex items-center justify-center shadow-lg">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
                Chat Analítico com IA
              </h1>
              <p className="text-sm text-gray-600 dark:text-slate-400">
                Faça perguntas sobre métricas e obtenha insights instantâneos
              </p>
            </div>
          </div>

          <button
            onClick={handleClearHistory}
            className="px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20
                       rounded-lg border border-red-200 dark:border-red-800 transition-colors
                       flex items-center gap-2 font-medium"
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">Limpar Conversa</span>
          </button>
        </div>
      </header>

      {/* Main - Ocupa todo espaço restante */}
      <main className="flex-1 overflow-hidden flex gap-4 p-4">
        {/* Chat Area (2/3 em desktop) - Scroll interno */}
        <div className="flex-1 lg:w-2/3 flex flex-col bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
          {/* Messages - Área com scroll */}
          <div className="flex-1 overflow-y-auto">
            <ChatHistory messages={messages} isLoading={isLoading} />
          </div>

          {/* Input - Fixo na base */}
          <div className="flex-shrink-0 border-t border-gray-200 dark:border-slate-700">
            <ChatInput onSend={sendMessage} onCancel={cancelMessage} isDisabled={isLoading} />
          </div>
        </div>

        {/* Sugestões (1/3 em desktop, hidden em mobile) */}
        <aside className="hidden lg:block lg:w-1/3 overflow-y-auto">
          <SuggestedQuestions
            questions={SUGGESTED_QUESTIONS}
            onSelect={handleSuggestedQuestion}
            isDisabled={isLoading}
          />
        </aside>
      </main>
    </div>
  )
}
