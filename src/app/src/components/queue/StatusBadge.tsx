// src/components/queue/StatusBadge.tsx

import { QueueItemStatus } from '@/types/queue'

interface StatusBadgeProps {
  status: QueueItemStatus
}

/**
 * Badge de status do item da fila
 */
export function StatusBadge({ status }: StatusBadgeProps) {
  const config = {
    pending: {
      label: 'Pendente',
      className: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    },
    approved: {
      label: 'Aprovado',
      className: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    },
    rejected: {
      label: 'Rejeitado',
      className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    },
    delegated: {
      label: 'Delegado',
      className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    },
    timeout: {
      label: 'Expirado',
      className: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400',
    },
  }

  const { label, className } = config[status]

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}
    >
      {label}
    </span>
  )
}
