import { useEffect, useState } from 'react'
import { Brain } from 'lucide-react'

interface ThinkingWidgetProps {
  text: string
  isActive?: boolean
}

export function ThinkingWidget({ text, isActive = true }: ThinkingWidgetProps) {
  const [displayText, setDisplayText] = useState(text)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Efeito de transição suave quando o texto muda
  useEffect(() => {
    if (text !== displayText) {
      setIsTransitioning(true)

      // Fade out → troca texto → fade in
      const timer = setTimeout(() => {
        setDisplayText(text)
        setIsTransitioning(false)
      }, 150) // Duração da transição

      return () => clearTimeout(timer)
    }
  }, [text, displayText])

  if (!text && !isActive) {
    return null
  }

  return (
    <div
      className="mb-3 animate-in fade-in slide-in-from-top-2 duration-300"
    >
      <div className="flex items-start gap-2 px-4 py-2.5 bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg">
        {/* Ícone animado */}
        <div className="flex-shrink-0 mt-0.5">
          <Brain
            className={`w-4 h-4 text-purple-600 dark:text-purple-400 ${
              isActive ? 'animate-pulse' : ''
            }`}
          />
        </div>

        {/* Texto com transição */}
        <div className="flex-1 min-w-0">
          <p
            className={`text-sm text-purple-700 dark:text-purple-300 transition-opacity duration-150 ${
              isTransitioning ? 'opacity-50' : 'opacity-100'
            }`}
          >
            {displayText || 'Pensando...'}
          </p>
        </div>

        {/* Indicador de "typing" animado (apenas quando ativo) */}
        {isActive && (
          <div className="flex items-center gap-1 flex-shrink-0">
            <span className="w-1.5 h-1.5 bg-purple-400 dark:bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-1.5 h-1.5 bg-purple-400 dark:bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-1.5 h-1.5 bg-purple-400 dark:bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        )}
      </div>
    </div>
  )
}
