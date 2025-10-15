// src/components/notifications/NotificationList.tsx

import { Notification } from '@/types/notifications'
import { NotificationCard } from './NotificationCard'
import { Bell } from 'lucide-react'

interface Props {
  notifications: Notification[]
  emptyMessage?: string
}

export function NotificationList({ notifications, emptyMessage = 'Nenhuma notificação' }: Props) {
  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <Bell className="w-16 h-16 text-gray-300 dark:text-slate-600 mb-4" />
        <p className="text-gray-500 dark:text-slate-400 text-lg font-medium">
          {emptyMessage}
        </p>
        <p className="text-gray-400 dark:text-slate-500 text-sm mt-2">
          Quando houver notificações, elas aparecerão aqui
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-0">
      {notifications.map(notification => (
        <NotificationCard key={notification.id} notification={notification} />
      ))}
    </div>
  )
}
