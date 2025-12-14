/**
 * InlineThinkingWidget - Widget de pensamentos inline no fluxo de mensagens
 *
 * Estados visuais:
 * 1. Ativo + Colapsado: Mostra só o último pensamento com pulse
 * 2. Ativo + Expandido: Lista todos os pensamentos com pulse no último
 * 3. Inativo + Streaming + Colapsado: Último pensamento sem pulse (aguardando fim)
 * 4. Inativo + Finalizado + Colapsado: Barrinha minimalista (12px), clicável para expandir
 */

import { useState, useEffect, useRef } from 'react'
import { ChevronDown, ChevronUp, Brain } from 'lucide-react'
import { EventSeverity } from '@/types/streaming'

// Preferência global de expansão - novos widgets herdam este valor
let globalExpandedPreference = false

interface InlineThinkingWidgetProps {
  thoughts: string[]
  isActive: boolean
  isStreaming?: boolean  // Se a mensagem ainda está em streaming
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
        bg: 'bg-gray-100 dark:bg-surface-elevated/30',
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
      // Cor primary do tema
      return {
        bg: 'bg-primary/10 dark:bg-primary-light/20',
        bgHover: 'hover:bg-primary/20 dark:hover:bg-primary-light/30',
        bgBar: 'bg-primary/20 dark:bg-primary-light/20',
        text: 'text-primary dark:text-primary-light',
        icon: 'text-primary dark:text-primary-light'
      }
  }
}

export function InlineThinkingWidget({ thoughts, isActive, isStreaming, severity }: InlineThinkingWidgetProps) {
  // Usa a preferência global como valor inicial
  const [isExpanded, setIsExpanded] = useState(globalExpandedPreference)
  const [displayText, setDisplayText] = useState('')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const prevThoughtsLengthRef = useRef(thoughts.length)
  const colors = getSeverityColors(severity)

  const latestThought = thoughts[thoughts.length - 1] || ''

  // Atualiza estado local E preferência global
  const toggleExpanded = (value: boolean) => {
    globalExpandedPreference = value
    setIsExpanded(value)
  }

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

  // max-width: calc(100vw - 700px) considera sidebar + right panel expandidos + margens
  const maxWidthStyle = { maxWidth: 'calc(100vw - 700px)' }

  // ESTADO 3: Inativo + Colapsado + Mensagem finalizada = Barrinha minimalista
  // Só colapsa para barrinha quando a mensagem terminou completamente
  if (!isActive && !isExpanded && !isStreaming) {
    return (
      <div className="my-2 animate-in fade-in duration-200" style={maxWidthStyle}>
        <button
          onClick={() => toggleExpanded(true)}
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
      <div className="my-2 animate-in fade-in slide-in-from-top-1 duration-200" style={maxWidthStyle}>
        <div className={`rounded-lg ${colors.bg} overflow-hidden`}>
          {/* Header clicável para colapsar */}
          <button
            onClick={() => toggleExpanded(false)}
            className={`w-full flex items-center gap-2 px-3 py-2
                       ${colors.bgHover} transition-colors cursor-pointer`}
          >
            <Brain size={14} className={`flex-shrink-0 ${colors.icon} ${isActive ? 'animate-pulse' : ''}`} />
            <span className={`text-xs font-medium ${colors.text}`}>
              {thoughts.length} pensamento{thoughts.length > 1 ? 's' : ''}
            </span>
            <ChevronUp size={14} className={`ml-auto flex-shrink-0 ${colors.icon}`} />
          </button>

          {/* Lista de pensamentos */}
          <div className="px-3 pb-2 space-y-1 overflow-hidden">
            {thoughts.map((thought, index) => {
              const isLast = index === thoughts.length - 1
              return (
                <div
                  key={index}
                  className={`flex items-start gap-2 text-xs ${colors.text}
                             ${isLast && isActive ? 'animate-pulse' : ''}`}
                >
                  <span className={`${colors.icon} opacity-50 select-none mt-0.5 flex-shrink-0`}>
                    {index === thoughts.length - 1 ? '└' : '├'}
                  </span>
                  <span className="flex-1 min-w-0 break-words">{thought}</span>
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
    <div className="my-2 animate-in fade-in duration-200" style={maxWidthStyle}>
      <button
        onClick={() => toggleExpanded(true)}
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

        {/* Container que não cresce com o texto */}
        <div className="flex-1 min-w-0 overflow-hidden">
          <span
            className={`block text-left text-xs ${colors.text} truncate
                       transition-opacity duration-150
                       ${isTransitioning ? 'opacity-50' : 'opacity-100'}
                       ${isActive ? 'animate-pulse' : ''}`}
          >
            {displayText || 'Organizando ideias...'}
          </span>
        </div>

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
