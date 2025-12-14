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
      className: 'bg-semantic-warning-bg text-semantic-warning-text',
    },
    approved: {
      label: 'Aprovado',
      className: 'bg-semantic-success-bg text-semantic-success-text',
    },
    rejected: {
      label: 'Rejeitado',
      className: 'bg-semantic-error-bg text-semantic-error-text',
    },
    delegated: {
      label: 'Delegado',
      className: 'bg-semantic-info-bg text-semantic-info-text',
    },
    timeout: {
      label: 'Expirado',
      className: 'bg-interactive-disabled text-interactive-disabled-text',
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
