/**
 * ChatInput - Input de mensagens com textarea expansível
 * Suporta Enter para enviar e Shift+Enter para quebra de linha
 * Botão toggle: "Enviar" vira "Parar" durante streaming
 */

import { useState, KeyboardEvent } from 'react'
import { Send, X } from 'lucide-react'

interface ChatInputProps {
  onSend: (message: string) => void
  onCancel: () => void
  isDisabled: boolean
  compact?: boolean
}

export function ChatInput({ onSend, onCancel, isDisabled, compact = false }: ChatInputProps) {
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (input.trim() && !isDisabled) {
      onSend(input)
      setInput('')
    }
  }

  const handleCancel = () => {
    onCancel()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className={`border-t border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 ${compact ? 'p-3' : 'p-4'}`}>
      <div className={`flex ${compact ? 'gap-2' : 'gap-3'}`}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={compact ? "Digite sua pergunta..." : "Digite sua pergunta... (Enter para enviar, Shift+Enter para nova linha)"}
          disabled={isDisabled}
          className={`flex-1 resize-none border border-gray-300 dark:border-slate-600 rounded-xl
                     focus:ring-2 focus:ring-primary dark:focus:ring-primary-light focus:border-primary dark:focus:border-primary-light
                     bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100
                     placeholder:text-gray-400 dark:placeholder:text-slate-500
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-colors
                     ${compact ? 'px-3 py-2 text-sm' : 'px-4 py-3'}`}
          rows={1}
          style={{
            minHeight: compact ? '40px' : '48px',
            maxHeight: compact ? '80px' : '120px',
            overflow: 'auto'
          }}
        />
        <button
          onClick={isDisabled ? handleCancel : handleSend}
          disabled={!isDisabled && !input.trim()}
          className={`bg-primary hover:bg-primary/90 dark:bg-primary-light dark:hover:bg-primary-light/90
                     text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed
                     flex items-center gap-2 font-semibold transition-all
                     shadow-sm hover:shadow-md disabled:hover:shadow-sm
                     ${compact ? 'px-3 py-2' : 'px-5 py-3'}`}
          aria-label={isDisabled ? 'Parar resposta' : 'Enviar mensagem'}
        >
          {isDisabled ? (
            <X className={compact ? 'w-4 h-4' : 'w-5 h-5'} />
          ) : (
            <Send className={compact ? 'w-4 h-4' : 'w-5 h-5'} />
          )}
          {!compact && <span className="hidden sm:inline">{isDisabled ? 'Parar' : 'Enviar'}</span>}
        </button>
      </div>
      {!compact && (
        <p className="text-xs text-gray-500 dark:text-slate-400 mt-2 px-1">
          💡 <strong>Enter</strong> para enviar • <strong>Shift+Enter</strong> para nova linha
        </p>
      )}
    </div>
  )
}
