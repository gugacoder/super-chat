import { useEffect, useState, useRef } from 'react'
import { ChevronUp, Brain } from 'lucide-react'
import { EventSeverity } from '@/types/streaming'

interface ThinkingWidgetProps {
  text: string
  severity?: EventSeverity
  isActive?: boolean
}

/**
 * Retorna classes de cor baseadas na severity
 */
function getSeverityColors(severity?: EventSeverity): {
  bg: string
  bgHover: string
  text: string
  icon: string
} {
  switch (severity) {
    case 'trace':
      return {
        bg: 'bg-gray-100 dark:bg-gray-800/30',
        bgHover: 'hover:bg-gray-200 dark:hover:bg-gray-800/50',
        text: 'text-gray-600 dark:text-gray-400',
        icon: 'text-gray-500 dark:text-gray-400'
      }
    case 'information':
      return {
        bg: 'bg-blue-100 dark:bg-blue-900/30',
        bgHover: 'hover:bg-blue-200 dark:hover:bg-blue-900/50',
        text: 'text-blue-700 dark:text-blue-300',
        icon: 'text-blue-600 dark:text-blue-400'
      }
    case 'highlight':
      return {
        bg: 'bg-yellow-100 dark:bg-yellow-900/30',
        bgHover: 'hover:bg-yellow-200 dark:hover:bg-yellow-900/50',
        text: 'text-yellow-700 dark:text-yellow-300',
        icon: 'text-yellow-600 dark:text-yellow-400'
      }
    case 'success':
      return {
        bg: 'bg-green-100 dark:bg-green-900/30',
        bgHover: 'hover:bg-green-200 dark:hover:bg-green-900/50',
        text: 'text-green-700 dark:text-green-300',
        icon: 'text-green-600 dark:text-green-400'
      }
    case 'warning':
      return {
        bg: 'bg-orange-100 dark:bg-orange-900/30',
        bgHover: 'hover:bg-orange-200 dark:hover:bg-orange-900/50',
        text: 'text-orange-700 dark:text-orange-300',
        icon: 'text-orange-600 dark:text-orange-400'
      }
    case 'error':
      return {
        bg: 'bg-red-100 dark:bg-red-900/30',
        bgHover: 'hover:bg-red-200 dark:hover:bg-red-900/50',
        text: 'text-red-700 dark:text-red-300',
        icon: 'text-red-600 dark:text-red-400'
      }
    case 'critical':
      return {
        bg: 'bg-red-200 dark:bg-red-900/50',
        bgHover: 'hover:bg-red-300 dark:hover:bg-red-900/70',
        text: 'text-red-800 dark:text-red-200',
        icon: 'text-red-700 dark:text-red-300'
      }
    case 'default':
    default:
      // Roxo padrão (comportamento original)
      return {
        bg: 'bg-purple-100 dark:bg-purple-900/30',
        bgHover: 'hover:bg-purple-200 dark:hover:bg-purple-900/50',
        text: 'text-purple-700 dark:text-purple-300',
        icon: 'text-purple-600 dark:text-purple-400'
      }
  }
}

export function ThinkingWidget({ text, severity, isActive = true }: ThinkingWidgetProps) {
  const [displayText, setDisplayText] = useState(text)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const colors = getSeverityColors(severity)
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
          className={`inline-flex items-center gap-1.5 px-2.5 py-1
                     ${colors.bg}
                     rounded-full
                     ${colors.bgHover}
                     transition-all duration-200
                     ${colors.text}
                     shadow-sm hover:shadow-md`}
        >
          <Brain
            size={14}
            className={`${colors.icon} ${isActive ? 'animate-pulse' : ''}`}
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
        className={`w-full flex items-center gap-2 px-2 py-1.5
                   rounded-lg
                   ${colors.bgHover.replace('hover:', '')}
                   transition-colors duration-200
                   cursor-pointer`}
        title="Colapsar pensamento"
      >
        {/* Ícone animado */}
        <div className="flex-shrink-0">
          <Brain
            size={16}
            className={`${colors.icon} ${
              isActive ? 'animate-pulse' : ''
            }`}
          />
        </div>

        {/* Texto com transição */}
        <div className="flex-1 min-w-0 text-left">
          <p
            className={`text-xs ${colors.text} transition-opacity duration-150 ${
              isTransitioning ? 'opacity-50' : 'opacity-100'
            } ${isActive ? 'animate-pulse' : ''}`}
          >
            {displayText || 'Organizando ideias...'}
          </p>
        </div>

        {/* Ícone chevron */}
        <div className="flex-shrink-0">
          <ChevronUp className={`w-4 h-4 ${colors.icon}`} />
        </div>
      </button>
    </div>
  )
}
