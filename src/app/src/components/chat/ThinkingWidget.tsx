import { useEffect, useState, useRef } from 'react'
import { ChevronUp } from 'lucide-react'
import { ModelIcon } from '@/components/ui/ModelIcon'

interface ThinkingWidgetProps {
  text: string
  isActive?: boolean
  iconArray?: string[] // Ícones do modelo (metadata.icon)
}

export function ThinkingWidget({ text, isActive = true, iconArray }: ThinkingWidgetProps) {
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
                      rounded-full
                     hover:bg-purple-200 dark:hover:bg-purple-900/50
                     transition-all duration-200
                     text-purple-700 dark:text-purple-300
                     shadow-sm hover:shadow-md"
        >
          <ModelIcon
            iconArray={iconArray}
            size={14}
            className={`${isActive ? 'animate-pulse' : ''}`}
          />
          <span className={`text-xs font-medium ${isActive ? 'animate-pulse' : ''}`}>Organizando ideias...</span>
        </button>
      </div>
    )
  }

  // Estado expandido: card completo (todo clicável)
  return (
    <div className="mb-3 animate-in fade-in slide-in-from-top-2 duration-300">
      <button
        onClick={handleToggle}
        className="w-full flex items-center gap-2 px-2 py-1.5
                   rounded-lg
                   hover:bg-purple-50/50 dark:hover:bg-purple-950/20
                   transition-colors duration-200
                   cursor-pointer"
        title="Colapsar pensamento"
      >
        {/* Ícone animado */}
        <div className="flex-shrink-0">
          <ModelIcon
            iconArray={iconArray}
            size={16}
            className={`text-purple-600 dark:text-purple-400 ${
              isActive ? 'animate-pulse' : ''
            }`}
          />
        </div>

        {/* Texto com transição */}
        <div className="flex-1 min-w-0 text-left">
          <p
            className={`text-xs text-purple-700 dark:text-purple-300 transition-opacity duration-150 ${
              isTransitioning ? 'opacity-50' : 'opacity-100'
            } ${isActive ? 'animate-pulse' : ''}`}
          >
            {displayText || 'Organizando ideias...'}
          </p>
        </div>

        {/* Ícone chevron */}
        <div className="flex-shrink-0">
          <ChevronUp className="w-4 h-4 text-purple-600 dark:text-purple-400" />
        </div>
      </button>
    </div>
  )
}
