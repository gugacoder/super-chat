import {
  CheckCircle2,
  Info,
  AlertTriangle,
  XCircle,
  AlertCircle,
  Star,
  Bug
} from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { EventSeverity } from '@/types/streaming'

interface EventBlockProps {
  text: string
  severity?: EventSeverity
}

/**
 * Configuração de estilo por severity
 */
const severityConfig = {
  trace: {
    icon: Bug,
    bg: 'bg-gray-50 dark:bg-gray-950/30',
    border: 'border-gray-400 dark:border-gray-600',
    iconColor: 'text-gray-600 dark:text-gray-400',
    textColor: 'prose-p:text-gray-800 dark:prose-p:text-gray-200',
    strongColor: 'prose-strong:text-gray-900 dark:prose-strong:text-gray-100',
    codeColor: 'prose-code:text-gray-900 dark:prose-code:text-gray-100 prose-code:bg-gray-100 dark:prose-code:bg-gray-900/50'
  },
  default: {
    icon: Info,
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    border: 'border-blue-500 dark:border-blue-600',
    iconColor: 'text-blue-600 dark:text-blue-400',
    textColor: 'prose-p:text-blue-800 dark:prose-p:text-blue-200',
    strongColor: 'prose-strong:text-blue-900 dark:prose-strong:text-blue-100',
    codeColor: 'prose-code:text-blue-900 dark:prose-code:text-blue-100 prose-code:bg-blue-100 dark:prose-code:bg-blue-900/50'
  },
  information: {
    icon: Info,
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    border: 'border-blue-500 dark:border-blue-600',
    iconColor: 'text-blue-600 dark:text-blue-400',
    textColor: 'prose-p:text-blue-800 dark:prose-p:text-blue-200',
    strongColor: 'prose-strong:text-blue-900 dark:prose-strong:text-blue-100',
    codeColor: 'prose-code:text-blue-900 dark:prose-code:text-blue-100 prose-code:bg-blue-100 dark:prose-code:bg-blue-900/50'
  },
  highlight: {
    icon: Star,
    bg: 'bg-purple-50 dark:bg-purple-950/30',
    border: 'border-purple-500 dark:border-purple-600',
    iconColor: 'text-purple-600 dark:text-purple-400',
    textColor: 'prose-p:text-purple-800 dark:prose-p:text-purple-200',
    strongColor: 'prose-strong:text-purple-900 dark:prose-strong:text-purple-100',
    codeColor: 'prose-code:text-purple-900 dark:prose-code:text-purple-100 prose-code:bg-purple-100 dark:prose-code:bg-purple-900/50'
  },
  success: {
    icon: CheckCircle2,
    bg: 'bg-green-50 dark:bg-green-950/30',
    border: 'border-green-500 dark:border-green-600',
    iconColor: 'text-green-600 dark:text-green-400',
    textColor: 'prose-p:text-green-800 dark:prose-p:text-green-200',
    strongColor: 'prose-strong:text-green-900 dark:prose-strong:text-green-100',
    codeColor: 'prose-code:text-green-900 dark:prose-code:text-green-100 prose-code:bg-green-100 dark:prose-code:bg-green-900/50'
  },
  warning: {
    icon: AlertTriangle,
    bg: 'bg-yellow-50 dark:bg-yellow-950/30',
    border: 'border-yellow-500 dark:border-yellow-600',
    iconColor: 'text-yellow-600 dark:text-yellow-400',
    textColor: 'prose-p:text-yellow-900 dark:prose-p:text-yellow-200',
    strongColor: 'prose-strong:text-yellow-950 dark:prose-strong:text-yellow-100',
    codeColor: 'prose-code:text-yellow-950 dark:prose-code:text-yellow-100 prose-code:bg-yellow-100 dark:prose-code:bg-yellow-900/50'
  },
  error: {
    icon: XCircle,
    bg: 'bg-red-50 dark:bg-red-950/30',
    border: 'border-red-500 dark:border-red-600',
    iconColor: 'text-red-600 dark:text-red-400',
    textColor: 'prose-p:text-red-800 dark:prose-p:text-red-200',
    strongColor: 'prose-strong:text-red-900 dark:prose-strong:text-red-100',
    codeColor: 'prose-code:text-red-900 dark:prose-code:text-red-100 prose-code:bg-red-100 dark:prose-code:bg-red-900/50'
  },
  critical: {
    icon: AlertCircle,
    bg: 'bg-red-100 dark:bg-red-950/50',
    border: 'border-red-600 dark:border-red-500',
    iconColor: 'text-red-700 dark:text-red-300',
    textColor: 'prose-p:text-red-900 dark:prose-p:text-red-100',
    strongColor: 'prose-strong:text-red-950 dark:prose-strong:text-red-50',
    codeColor: 'prose-code:text-red-950 dark:prose-code:text-red-50 prose-code:bg-red-200 dark:prose-code:bg-red-900/70'
  }
} as const

export function EventBlock({ text, severity = 'default' }: EventBlockProps) {
  const config = severityConfig[severity]
  const Icon = config.icon

  return (
    <div className="my-3 animate-in fade-in slide-in-from-left-2 duration-300">
      <div className={`flex items-start gap-3 px-4 py-3 ${config.bg} border-l-4 ${config.border} rounded-r-lg shadow-sm`}>
        {/* Ícone baseado em severity */}
        <div className="flex-shrink-0 mt-0.5">
          <Icon className={`w-5 h-5 ${config.iconColor}`} />
        </div>

        {/* Conteúdo markdown */}
        <div className="flex-1 min-w-0">
          <ReactMarkdown
            className={`prose prose-sm dark:prose-invert max-w-none
                       prose-p:my-0 ${config.textColor}
                       ${config.strongColor}
                       ${config.codeColor}`}
            remarkPlugins={[remarkGfm]}
          >
            {text}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  )
}
