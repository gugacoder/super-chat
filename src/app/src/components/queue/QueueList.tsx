// src/components/queue/QueueList.tsx

import { QueueItem } from '@/types/queue'
import { QueueItemCard } from './QueueItemCard'
import { Inbox } from 'lucide-react'

interface QueueListProps {
  items: QueueItem[]
  onPreview: (item: QueueItem) => void
}

/**
 * Lista de itens da fila
 */
export function QueueList({ items, onPreview }: QueueListProps) {
  if (items.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-12 text-center">
        <Inbox className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-slate-600" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
          Nenhum item na fila
        </h3>
        <p className="text-gray-600 dark:text-slate-400">
          Todos os itens foram processados ou não há itens que correspondam aos filtros.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <QueueItemCard key={item.id} item={item} onPreview={onPreview} />
      ))}
    </div>
  )
}
