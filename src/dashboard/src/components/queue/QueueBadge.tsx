// src/components/queue/QueueBadge.tsx

import { useQueue } from '@/contexts/QueueContext'

/**
 * Badge contador de itens pendentes na fila
 * Exibe número de itens aguardando aprovação
 * Cor amarela para indicar atenção necessária
 */
export function QueueBadge() {
  const { items } = useQueue()

  const pendingCount = items.length

  if (pendingCount === 0) return null

  // Badge amarelo/laranja para fila (diferente do vermelho de notificações)
  return (
    <span
      className="absolute -top-1 -right-1 bg-yellow-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse"
      aria-label={`${pendingCount} itens aguardando aprovação`}
    >
      {pendingCount > 9 ? '9+' : pendingCount}
    </span>
  )
}
