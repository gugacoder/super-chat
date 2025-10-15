/**
 * ChatAccessCard - Card de acesso rápido ao Chat Analítico
 * Exibe contador de mensagens e insights não lidos
 */

import { Link } from 'react-router-dom'
import { MessageSquare, ArrowRight, Sparkles, MessageCircle } from 'lucide-react'
import { useChat } from '@/hooks/useChat'

export function ChatAccessCard() {
  const { messages, unreadInsightsCount } = useChat()

  const totalMessages = messages.length
  const conversationActive = totalMessages > 0

  return (
    <Link
      to="/dashboard/chat"
      className="block group hover:scale-[1.02] transition-all duration-300"
    >
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-6 border-2 border-blue-200 dark:border-blue-800 shadow-lg hover:shadow-xl transition-all">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-500 dark:bg-blue-600 flex items-center justify-center shadow-md">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100">
                Chat Analítico
              </h3>
              <p className="text-sm text-gray-600 dark:text-slate-400">
                Assistente IA de Métricas
              </p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors group-hover:translate-x-1" />
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white/60 dark:bg-slate-800/40 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <MessageCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-medium text-gray-600 dark:text-slate-400">
                Mensagens
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-slate-100">
              {totalMessages}
            </p>
          </div>

          <div className="bg-white/60 dark:bg-slate-800/40 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span className="text-xs font-medium text-gray-600 dark:text-slate-400">
                Insights Novos
              </span>
            </div>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {unreadInsightsCount}
            </p>
          </div>
        </div>

        {/* Status */}
        {conversationActive ? (
          unreadInsightsCount > 0 ? (
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-gray-700 dark:text-slate-300 font-medium">
                {unreadInsightsCount} {unreadInsightsCount === 1 ? 'novo insight' : 'novos insights'}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-gray-700 dark:text-slate-300">
                Conversa ativa
              </span>
            </div>
          )
        ) : (
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 rounded-full bg-gray-400" />
            <span className="text-gray-700 dark:text-slate-300">
              Inicie uma conversa
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}
