/**
 * ChatMessage - Componente de mensagem individual do chat
 * Renderiza mensagens do usuário (direita) e assistente (esquerda)
 */

import { Message } from '@/types/chat'
import { User, Bot } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

interface ChatMessageProps {
  message: Message
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex gap-3 mb-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
        isUser
          ? 'bg-primary dark:bg-primary-light text-white'
          : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300'
      }`}>
        {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
      </div>

      {/* Message Bubble */}
      <div className={`flex-1 max-w-[75%] ${isUser ? 'text-right' : 'text-left'}`}>
        <div className={`inline-block rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-primary dark:bg-primary-light text-white rounded-tr-sm'
            : 'bg-gray-100 dark:bg-slate-800 text-gray-900 dark:text-slate-100 rounded-tl-sm'
        }`}>
          <ReactMarkdown
            className="prose prose-sm dark:prose-invert max-w-none
                       prose-p:my-1 prose-ul:my-2 prose-ol:my-2 prose-li:my-0.5
                       prose-strong:font-bold prose-headings:my-2
                       [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
            components={{
              // Customizar cores para dark mode quando é mensagem do user
              p: ({ children }) => (
                <p className={isUser ? 'text-white' : ''}>{children}</p>
              ),
              strong: ({ children }) => (
                <strong className={isUser ? 'text-white font-bold' : 'font-bold'}>{children}</strong>
              ),
              li: ({ children }) => (
                <li className={isUser ? 'text-white' : ''}>{children}</li>
              )
            }}
          >
            {message.content}
          </ReactMarkdown>
        </div>

        {/* Timestamp */}
        <p className="text-xs text-gray-500 dark:text-slate-400 mt-1 px-1">
          {formatTimestamp(message.timestamp)}
        </p>
      </div>
    </div>
  )
}

function formatTimestamp(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)

  if (minutes < 1) return 'Agora'
  if (minutes < 60) return `${minutes}min atrás`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h atrás`

  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  })
}
