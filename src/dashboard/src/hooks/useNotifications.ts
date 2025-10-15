// src/hooks/useNotifications.ts

import { useContext } from 'react'
import { NotificationContext } from '@/contexts/NotificationContext'

/**
 * Hook para acessar o contexto de notificações
 * @throws Error se usado fora do NotificationProvider
 */
export function useNotifications() {
  const context = useContext(NotificationContext)

  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider')
  }

  return context
}
