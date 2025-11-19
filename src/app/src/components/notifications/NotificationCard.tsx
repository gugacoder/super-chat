// src/components/notifications/NotificationCard.tsx

import { Notification } from '@/types/notifications'
import { AlertCircle, AlertTriangle, Info, Check, Trash2, ExternalLink } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useNotifications } from '@/hooks/useNotifications'

interface Props {
  notification: Notification
}

export function NotificationCard({ notification }: Props) {
  const { markAsRead, deleteNotification } = useNotifications()
  const navigate = useNavigate()

  const priorityConfig = {
    critica: {
      icon: AlertCircle,
      color: 'text-red-600 dark:text-red-400',
      bg: 'bg-red-50 dark:bg-red-900/20',
      border: 'border-red-300 dark:border-red-700'
    },
    media: {
      icon: AlertTriangle,
      color: 'text-yellow-600 dark:text-yellow-400',
      bg: 'bg-yellow-50 dark:bg-yellow-900/20',
      border: 'border-yellow-300 dark:border-yellow-700'
    },
    baixa: {
      icon: Info,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      border: 'border-blue-300 dark:border-blue-700'
    }
  }

  const config = priorityConfig[notification.priority]
  const Icon = config.icon

  const handleAction = () => {
    if (notification.actionUrl) {
      markAsRead(notification.id)
      navigate(notification.actionUrl)
    }
  }

  const handleDelete = () => {
    if (confirm('Deletar esta notificação?')) {
      deleteNotification(notification.id)
    }
  }

  const timeAgo = getTimeAgo(notification.timestamp)

  return (
    <div
      className={`${config.bg} ${config.border} border-l-4 rounded-lg p-4 mb-3 transition-opacity ${
        notification.read ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 ${config.color} flex-shrink-0 mt-0.5`} />

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1 gap-2">
            <h3 className={`font-semibold ${config.color} text-sm md:text-base`}>
              {notification.title}
            </h3>
            <span className="text-xs text-gray-500 dark:text-slate-400 whitespace-nowrap">
              {timeAgo}
            </span>
          </div>

          <p className="text-sm text-gray-700 dark:text-slate-300 mb-3">
            {notification.message}
          </p>

          {/* Source badge */}
          <div className="mb-3">
            <span className="text-xs px-2 py-1 rounded-md bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-400">
              {notification.source}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {!notification.read && (
              <button
                onClick={() => markAsRead(notification.id)}
                className="text-xs px-3 py-1 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-600 flex items-center gap-1 transition-colors"
              >
                <Check className="w-3 h-3" />
                Marcar como lida
              </button>
            )}

            {notification.actionLabel && (
              <button
                onClick={handleAction}
                className={`text-xs px-3 py-1 ${config.color} bg-white dark:bg-slate-700 border ${config.border} rounded-lg hover:opacity-80 font-semibold flex items-center gap-1 transition-opacity`}
              >
                <ExternalLink className="w-3 h-3" />
                {notification.actionLabel}
              </button>
            )}

            <button
              onClick={handleDelete}
              className="text-xs px-2 py-1 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              aria-label="Deletar notificação"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Retorna tempo relativo desde a data fornecida
 */
function getTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)

  if (seconds < 60) return 'Agora'

  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}min atrás`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h atrás`

  const days = Math.floor(hours / 24)
  return `${days}d atrás`
}
