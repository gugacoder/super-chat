// src/components/notifications/NotificationBadge.tsx

import { useNotifications } from '@/hooks/useNotifications'

/**
 * Badge contador de notificações não lidas
 * Exibe número ou ponto vermelho se houver notificações não lidas
 */
export function NotificationBadge() {
  const { unreadCount } = useNotifications()

  if (unreadCount === 0) return null

  return (
    <span
      className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse"
      aria-label={`${unreadCount} notificações não lidas`}
    >
      {unreadCount > 9 ? '9+' : unreadCount}
    </span>
  )
}
