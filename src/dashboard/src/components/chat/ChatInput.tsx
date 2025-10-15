/**
 * ChatInput - Input de mensagens com textarea expansível
 * Suporta Enter para enviar e Shift+Enter para quebra de linha
 */

import { useState, KeyboardEvent } from 'react'
import { Send } from 'lucide-react'

interface ChatInputProps {
  onSend: (message: string) => void
  isDisabled: boolean
}

export function ChatInput({ onSend, isDisabled }: ChatInputProps) {
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (input.trim() && !isDisabled) {
      onSend(input)
      setInput('')
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="border-t border-gray-200 dark:border-slate-700 p-4 bg-white dark:bg-slate-900">
      <div className="flex gap-3">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Digite sua pergunta... (Enter para enviar, Shift+Enter para nova linha)"
          disabled={isDisabled}
          className="flex-1 resize-none border border-gray-300 dark:border-slate-600 rounded-xl px-4 py-3
                     focus:ring-2 focus:ring-primary dark:focus:ring-primary-light focus:border-primary dark:focus:border-primary-light
                     bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100
                     placeholder:text-gray-400 dark:placeholder:text-slate-500
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-colors"
          rows={1}
          style={{
            minHeight: '48px',
            maxHeight: '120px',
            overflow: 'auto'
          }}
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isDisabled}
          className="px-5 py-3 bg-primary hover:bg-primary/90 dark:bg-primary-light dark:hover:bg-primary-light/90
                     text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed
                     flex items-center gap-2 font-semibold transition-all
                     shadow-sm hover:shadow-md disabled:hover:shadow-sm"
        >
          <Send className="w-5 h-5" />
          <span className="hidden sm:inline">Enviar</span>
        </button>
      </div>
      <p className="text-xs text-gray-500 dark:text-slate-400 mt-2 px-1">
        💡 <strong>Enter</strong> para enviar • <strong>Shift+Enter</strong> para nova linha
      </p>
    </div>
  )
}
