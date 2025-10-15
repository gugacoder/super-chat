/**
 * ChatPage - Página principal do Chat Analítico com IA
 * Interface conversacional para análise de dados em linguagem natural
 */

import { Trash2, MessageSquare } from 'lucide-react'
import { useChat } from '@/hooks/useChat'
import { ChatHistory } from '@/components/chat/ChatHistory'
import { ChatInput } from '@/components/chat/ChatInput'
import { SuggestedQuestions } from '@/components/chat/SuggestedQuestions'
import { SUGGESTED_QUESTIONS } from '@/services/mockChatAI'

export function ChatPage() {
  const { messages, isLoading, sendMessage, clearHistory } = useChat()

  const handleClearHistory = () => {
    if (confirm('Tem certeza que deseja limpar todo o histórico de conversas? Esta ação não pode ser desfeita.')) {
      clearHistory()
    }
  }

  const handleSuggestedQuestion = (question: string) => {
    sendMessage(question)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 dark:from-primary-light dark:to-primary-light/80 rounded-xl flex items-center justify-center shadow-lg">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100">
                  Chat Analítico com IA
                </h1>
                <p className="text-gray-600 dark:text-slate-400">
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
        </div>

        {/* Chat Layout - 2 colunas em desktop, 1 coluna em mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-220px)]">
          {/* Chat Area (2/3 em desktop) */}
          <div className="lg:col-span-2 flex flex-col bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
            <ChatHistory messages={messages} isLoading={isLoading} />
            <ChatInput onSend={sendMessage} isDisabled={isLoading} />
          </div>

          {/* Sugestões (1/3 em desktop, abaixo em mobile) */}
          <div className="lg:col-span-1">
            <SuggestedQuestions
              questions={SUGGESTED_QUESTIONS}
              onSelect={handleSuggestedQuestion}
              isDisabled={isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
