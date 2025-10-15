// src/components/queue/QueueItemCard.tsx

import { QueueItem } from '@/types/queue'
import { TimerBadge } from './TimerBadge'
import { Eye, FileText, User, AlertCircle } from 'lucide-react'

interface QueueItemCardProps {
  item: QueueItem
  onPreview: (item: QueueItem) => void
}

/**
 * Card individual de item da fila
 */
export function QueueItemCard({ item, onPreview }: QueueItemCardProps) {
  const priorityConfig = {
    critical: {
      borderColor: 'border-red-500 dark:border-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/10',
      textColor: 'text-red-700 dark:text-red-400',
      emoji: '🔴',
    },
    medium: {
      borderColor: 'border-yellow-500 dark:border-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/10',
      textColor: 'text-yellow-700 dark:text-yellow-400',
      emoji: '🟡',
    },
    low: {
      borderColor: 'border-blue-500 dark:border-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/10',
      textColor: 'text-blue-700 dark:text-blue-400',
      emoji: '🟢',
    },
  }

  const config = priorityConfig[item.priority]

  const typeLabels: Record<string, string> = {
    relatorio: 'Relatório',
    candidato: 'Candidato',
    escala: 'Escala',
    conflito: 'Conflito',
    outro: 'Outro',
  }

  return (
    <div
      className={`bg-white dark:bg-slate-800 border-l-4 ${config.borderColor} rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer`}
      onClick={() => onPreview(item)}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{config.emoji}</span>
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 truncate">
              {item.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400">
            <FileText className="w-4 h-4" />
            <span>{typeLabels[item.type]}</span>
          </div>
        </div>

        <TimerBadge deadline={item.deadline} />
      </div>

      {/* Reason */}
      <div className={`${config.bgColor} rounded-lg p-3 mb-3`}>
        <div className="flex items-start gap-2">
          <AlertCircle className={`w-4 h-4 mt-0.5 ${config.textColor}`} />
          <p className={`text-sm ${config.textColor} font-medium`}>
            {item.reason}
          </p>
        </div>
      </div>

      {/* Metadata */}
      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4" />
          <span>{item.assignedTo}</span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation()
            onPreview(item)
          }}
          className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
        >
          <Eye className="w-4 h-4" />
          Visualizar
        </button>
      </div>

      {/* IA metadata badge */}
      {item.metadata?.tentativasIA !== undefined && (
        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-slate-700">
          <div className="text-xs text-gray-500 dark:text-slate-500">
            Tentativas IA: {item.metadata.tentativasIA} • Score: {item.metadata.scoreIA}%
          </div>
        </div>
      )}
    </div>
  )
}
