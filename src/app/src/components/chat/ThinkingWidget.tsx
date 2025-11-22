import { useEffect, useState, useRef } from 'react'
import { Brain, ChevronUp } from 'lucide-react'

interface ThinkingWidgetProps {
  text: string
  isActive?: boolean
}

export function ThinkingWidget({ text, isActive = true }: ThinkingWidgetProps) {
  const [displayText, setDisplayText] = useState(text)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [shouldHide, setShouldHide] = useState(false)
  const prevIsActiveRef = useRef(isActive)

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

  // Auto-hide: quando isActive muda de true → false (streaming terminou)
  useEffect(() => {
    if (prevIsActiveRef.current === true && isActive === false) {
      // Streaming terminou, oculta automaticamente após 500ms
      const timer = setTimeout(() => {
        setShouldHide(true)
      }, 500)

      return () => clearTimeout(timer)
    }
    prevIsActiveRef.current = isActive
  }, [isActive])

  // Toggle entre expandido e colapsado
  const handleToggle = () => {
    setIsCollapsed(prev => !prev)
  }

  // Ocultar completamente quando shouldHide=true (após streaming terminar)
  if (shouldHide) {
    return null
  }

  if (!text && !isActive) {
    return null
  }

  // Estado colapsado: badge pequeno
  if (isCollapsed) {
    return (
      <div className="mb-2 animate-in fade-in duration-200">
        <button
          onClick={handleToggle}
          className="inline-flex items-center gap-1.5 px-2.5 py-1
                     bg-purple-100 dark:bg-purple-900/30
                     border border-purple-300 dark:border-purple-700
                     rounded-full
                     hover:bg-purple-200 dark:hover:bg-purple-900/50
                     transition-all duration-200
                     text-purple-700 dark:text-purple-300
                     shadow-sm hover:shadow-md"
        >
          <Brain className="w-3.5 h-3.5" />
          <span className="text-xs font-medium">Pensamento</span>
        </button>
      </div>
    )
  }

  // Estado expandido: card completo (todo clicável)
  return (
    <div className="mb-3 animate-in fade-in slide-in-from-top-2 duration-300">
      <button
        onClick={handleToggle}
        className="w-full flex items-start gap-2 px-4 py-2.5
                   bg-purple-50 dark:bg-purple-950/30
                   border border-purple-200 dark:border-purple-800
                   rounded-lg shadow-sm
                   hover:bg-purple-100 dark:hover:bg-purple-900/40
                   transition-colors duration-200
                   cursor-pointer"
        title="Colapsar pensamento"
      >
        {/* Ícone animado */}
        <div className="flex-shrink-0 mt-0.5">
          <Brain
            className={`w-4 h-4 text-purple-600 dark:text-purple-400 ${
              isActive ? 'animate-pulse' : ''
            }`}
          />
        </div>

        {/* Texto com transição */}
        <div className="flex-1 min-w-0 text-left">
          <p
            className={`text-sm text-purple-700 dark:text-purple-300 transition-opacity duration-150 ${
              isTransitioning ? 'opacity-50' : 'opacity-100'
            }`}
          >
            {displayText || 'Pensando...'}
          </p>
        </div>

        {/* Ícone chevron */}
        <div className="flex-shrink-0">
          <ChevronUp className="w-4 h-4 text-purple-600 dark:text-purple-400" />
        </div>

        {/* Indicador de "typing" animado (apenas quando ativo) */}
        {isActive && (
          <div className="flex items-center gap-1 flex-shrink-0">
            <span className="w-1.5 h-1.5 bg-purple-400 dark:bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-1.5 h-1.5 bg-purple-400 dark:bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-1.5 h-1.5 bg-purple-400 dark:bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        )}
      </button>
    </div>
  )
}
