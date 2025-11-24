/**
 * ChatInput - Input de mensagens com textarea expansível
 * Suporta Enter para enviar e Shift+Enter para quebra de linha
 * Botão toggle: "Enviar" vira "Parar" durante streaming
 */

import { useState, useRef, useEffect, KeyboardEvent } from 'react'
import { Send, X } from 'lucide-react'

interface ChatInputProps {
  onSend: (message: string) => void
  onCancel: () => void
  isDisabled: boolean
  compact?: boolean
}

export function ChatInput({ onSend, onCancel, isDisabled, compact = false }: ChatInputProps) {
  const [input, setInput] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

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

  // Auto-resize textarea baseado no conteúdo (até 11 linhas como ChatGPT)
  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return

    // Define altura mínima e máxima
    const minHeight = compact ? 40 : 48  // 1 linha
    const maxHeight = compact ? 220 : 264 // 11 linhas (~24px por linha)

    // Se não há input, usa altura mínima
    if (!input) {
      textarea.style.height = `${minHeight}px`
      return
    }

    // Reset height para calcular scrollHeight corretamente
    textarea.style.height = `${minHeight}px`
    const scrollHeight = textarea.scrollHeight

    // Aplica altura com limites
    const newHeight = Math.min(Math.max(scrollHeight, minHeight), maxHeight)
    textarea.style.height = `${newHeight}px`
  }, [input, compact])

  return (
    <div className={`border-t bg-white dark:bg-slate-900 ${compact ? 'p-3' : 'p-4'}`}>
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={compact ? "Digite sua pergunta..." : "Digite sua pergunta... (Enter para enviar, Shift+Enter para nova linha)"}
          disabled={isDisabled}
          style={{
            paddingRight: compact ? '56px' : '68px' // Espaço para botão + scrollbar
          }}
          className={`w-full resize-none rounded-3xl
                     border border-zinc-950/10 hover:border-zinc-950/20
                     dark:border-white/10 dark:hover:border-white/20
                     focus:outline-none focus:border-primary dark:focus:border-primary-light
                     focus:ring-2 focus:ring-primary/20 dark:focus:ring-primary-light/20
                     bg-transparent dark:bg-white/5
                     text-zinc-950 dark:text-white
                     placeholder:text-zinc-500 dark:placeholder:text-zinc-400
                     disabled:border-zinc-950/20 dark:disabled:border-white/15
                     disabled:bg-zinc-950/5 dark:disabled:bg-white/2.5
                     disabled:cursor-not-allowed
                     transition-all duration-200
                     overflow-auto
                     [&::-webkit-scrollbar]:hidden
                     [-ms-overflow-style:none]
                     [scrollbar-width:none]
                     ${compact ? 'pl-3 py-2 text-sm' : 'pl-5 py-2.5'}`}
        />
        <button
          onClick={isDisabled ? handleCancel : handleSend}
          disabled={!isDisabled && !input.trim()}
          className={`absolute ${compact ? 'bottom-1.5 right-1.5 w-8 h-8' : 'bottom-2.5 right-1.5 w-10 h-10'}
                     bg-primary hover:bg-primary/90 dark:bg-primary-light dark:hover:bg-primary-light/90
                     text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed
                     flex items-center justify-center transition-all
                     shadow-sm hover:shadow-md disabled:hover:shadow-sm`}
          aria-label={isDisabled ? 'Parar resposta' : 'Enviar mensagem'}
        >
          {isDisabled ? (
            <X className={compact ? 'w-4 h-4' : 'w-5 h-5'} />
          ) : (
            <Send className={compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
          )}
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
