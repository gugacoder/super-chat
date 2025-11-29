/**
 * InlineThinkingWidget - Widget de pensamentos inline no fluxo de mensagens
 *
 * 3 Estados visuais:
 * 1. Ativo + Colapsado: Mostra só o último pensamento com pulse
 * 2. Ativo + Expandido: Lista todos os pensamentos com pulse no último
 * 3. Inativo + Colapsado: Barrinha minimalista (12px), clicável para expandir
 */

import { useState, useEffect, useRef } from 'react'
import { ChevronDown, ChevronUp, Brain } from 'lucide-react'
import { EventSeverity } from '@/types/streaming'

interface InlineThinkingWidgetProps {
  thoughts: string[]
  isActive: boolean
  severity?: EventSeverity
}

/**
 * Retorna classes de cor baseadas na severity
 */
function getSeverityColors(severity?: EventSeverity): {
  bg: string
  bgHover: string
  bgBar: string
  text: string
  icon: string
} {
  switch (severity) {
    case 'trace':
      return {
        bg: 'bg-gray-100 dark:bg-gray-800/30',
        bgHover: 'hover:bg-gray-200 dark:hover:bg-gray-800/50',
        bgBar: 'bg-gray-200/50 dark:bg-gray-700/30',
        text: 'text-gray-600 dark:text-gray-400',
        icon: 'text-gray-500 dark:text-gray-400'
      }
    case 'information':
      return {
        bg: 'bg-blue-100 dark:bg-blue-900/30',
        bgHover: 'hover:bg-blue-200 dark:hover:bg-blue-900/50',
        bgBar: 'bg-blue-200/50 dark:bg-blue-800/30',
        text: 'text-blue-700 dark:text-blue-300',
        icon: 'text-blue-600 dark:text-blue-400'
      }
    case 'highlight':
      return {
        bg: 'bg-yellow-100 dark:bg-yellow-900/30',
        bgHover: 'hover:bg-yellow-200 dark:hover:bg-yellow-900/50',
        bgBar: 'bg-yellow-200/50 dark:bg-yellow-800/30',
        text: 'text-yellow-700 dark:text-yellow-300',
        icon: 'text-yellow-600 dark:text-yellow-400'
      }
    case 'success':
      return {
        bg: 'bg-green-100 dark:bg-green-900/30',
        bgHover: 'hover:bg-green-200 dark:hover:bg-green-900/50',
        bgBar: 'bg-green-200/50 dark:bg-green-800/30',
        text: 'text-green-700 dark:text-green-300',
        icon: 'text-green-600 dark:text-green-400'
      }
    case 'warning':
      return {
        bg: 'bg-orange-100 dark:bg-orange-900/30',
        bgHover: 'hover:bg-orange-200 dark:hover:bg-orange-900/50',
        bgBar: 'bg-orange-200/50 dark:bg-orange-800/30',
        text: 'text-orange-700 dark:text-orange-300',
        icon: 'text-orange-600 dark:text-orange-400'
      }
    case 'error':
      return {
        bg: 'bg-red-100 dark:bg-red-900/30',
        bgHover: 'hover:bg-red-200 dark:hover:bg-red-900/50',
        bgBar: 'bg-red-200/50 dark:bg-red-800/30',
        text: 'text-red-700 dark:text-red-300',
        icon: 'text-red-600 dark:text-red-400'
      }
    case 'critical':
      return {
        bg: 'bg-red-200 dark:bg-red-900/50',
        bgHover: 'hover:bg-red-300 dark:hover:bg-red-900/70',
        bgBar: 'bg-red-300/50 dark:bg-red-800/50',
        text: 'text-red-800 dark:text-red-200',
        icon: 'text-red-700 dark:text-red-300'
      }
    case 'default':
    default:
      // Roxo padrão
      return {
        bg: 'bg-purple-100 dark:bg-purple-900/30',
        bgHover: 'hover:bg-purple-200 dark:hover:bg-purple-900/50',
        bgBar: 'bg-purple-200/50 dark:bg-purple-800/30',
        text: 'text-purple-700 dark:text-purple-300',
        icon: 'text-purple-600 dark:text-purple-400'
      }
  }
}

export function InlineThinkingWidget({ thoughts, isActive, severity }: InlineThinkingWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [displayText, setDisplayText] = useState('')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const prevThoughtsLengthRef = useRef(thoughts.length)
  const colors = getSeverityColors(severity)

  const latestThought = thoughts[thoughts.length - 1] || ''

  // Efeito de transição suave quando o último pensamento muda
  useEffect(() => {
    if (latestThought !== displayText) {
      setIsTransitioning(true)
      const timer = setTimeout(() => {
        setDisplayText(latestThought)
        setIsTransitioning(false)
      }, 150)
      return () => clearTimeout(timer)
    }
  }, [latestThought, displayText])

  // Atualizar ref quando thoughts mudar
  useEffect(() => {
    prevThoughtsLengthRef.current = thoughts.length
  }, [thoughts.length])

  // Se não há pensamentos, não renderizar
  if (thoughts.length === 0) {
    return null
  }

  // ESTADO 3: Inativo + Colapsado = Barrinha minimalista
  if (!isActive && !isExpanded) {
    return (
      <div className="my-2 animate-in fade-in duration-200">
        <button
          onClick={() => setIsExpanded(true)}
          className={`w-full h-3 rounded-full ${colors.bgBar}
                     hover:opacity-80 transition-all cursor-pointer
                     flex items-center justify-center group`}
          title={`${thoughts.length} pensamento${thoughts.length > 1 ? 's' : ''} - clique para expandir`}
        >
          {/* Indicador sutil de que é clicável */}
          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            <Brain size={8} className={colors.icon} />
          </div>
        </button>
      </div>
    )
  }

  // ESTADOS 1 e 4: Expandido (ativo ou inativo)
  if (isExpanded) {
    return (
      <div className="my-2 animate-in fade-in slide-in-from-top-1 duration-200">
        <div className={`rounded-lg ${colors.bg} overflow-hidden`}>
          {/* Header clicável para colapsar */}
          <button
            onClick={() => setIsExpanded(false)}
            className={`w-full flex items-center gap-2 px-3 py-2
                       ${colors.bgHover} transition-colors cursor-pointer`}
          >
            <Brain size={14} className={`${colors.icon} ${isActive ? 'animate-pulse' : ''}`} />
            <span className={`text-xs font-medium ${colors.text}`}>
              {thoughts.length} pensamento{thoughts.length > 1 ? 's' : ''}
            </span>
            <ChevronUp size={14} className={`ml-auto ${colors.icon}`} />
          </button>

          {/* Lista de pensamentos */}
          <div className="px-3 pb-2 space-y-1">
            {thoughts.map((thought, index) => {
              const isLast = index === thoughts.length - 1
              return (
                <div
                  key={index}
                  className={`flex items-start gap-2 text-xs ${colors.text}
                             ${isLast && isActive ? 'animate-pulse' : ''}`}
                >
                  <span className="text-gray-400 dark:text-gray-600 select-none mt-0.5">
                    {index === thoughts.length - 1 ? '└' : '├'}
                  </span>
                  <span className="flex-1">{thought}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // ESTADO 2: Ativo + Colapsado = Último pensamento com pulse
  return (
    <div className="my-2 animate-in fade-in duration-200">
      <button
        onClick={() => setIsExpanded(true)}
        className={`w-full flex items-center gap-2 px-3 py-1.5
                   rounded-lg ${colors.bg} ${colors.bgHover}
                   transition-all duration-200 cursor-pointer`}
        title="Clique para ver todos os pensamentos"
      >
        {/* Ícone animado */}
        <Brain
          size={14}
          className={`flex-shrink-0 ${colors.icon} ${isActive ? 'animate-pulse' : ''}`}
        />

        {/* Texto com transição */}
        <span
          className={`flex-1 text-left text-xs ${colors.text} truncate
                     transition-opacity duration-150
                     ${isTransitioning ? 'opacity-50' : 'opacity-100'}
                     ${isActive ? 'animate-pulse' : ''}`}
        >
          {displayText || 'Organizando ideias...'}
        </span>

        {/* Contador + Chevron */}
        <div className="flex items-center gap-1 flex-shrink-0">
          {thoughts.length > 1 && (
            <span className={`text-xs ${colors.text} opacity-60`}>
              +{thoughts.length - 1}
            </span>
          )}
          <ChevronDown size={14} className={colors.icon} />
        </div>
      </button>
    </div>
  )
}
