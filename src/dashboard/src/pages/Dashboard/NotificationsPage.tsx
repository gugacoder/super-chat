// src/pages/Dashboard/NotificationsPage.tsx

import { useState, useMemo } from 'react'
import { useNotifications } from '@/hooks/useNotifications'
import { NotificationList } from '@/components/notifications/NotificationList'
import { NotificationFilters } from '@/components/notifications/NotificationFilters'
import { Bell, CheckCheck } from 'lucide-react'
import { NotificationPriority, NotificationSource } from '@/types/notifications'

export function NotificationsPage() {
  const { notifications, unreadCount, markAllAsRead } = useNotifications()

  // Estado dos filtros
  const [showUnreadOnly, setShowUnreadOnly] = useState(false)
  const [selectedPriority, setSelectedPriority] = useState<NotificationPriority | 'all'>('all')
  const [selectedSource, setSelectedSource] = useState<NotificationSource | 'all'>('all')

  // Aplicar filtros e ordenação
  const filteredNotifications = useMemo(() => {
    let filtered = [...notifications]

    // Filtro: apenas não lidas
    if (showUnreadOnly) {
      filtered = filtered.filter(n => !n.read)
    }

    // Filtro: prioridade
    if (selectedPriority !== 'all') {
      filtered = filtered.filter(n => n.priority === selectedPriority)
    }

    // Filtro: origem
    if (selectedSource !== 'all') {
      filtered = filtered.filter(n => n.source === selectedSource)
    }

    // Ordenação: prioridade (crítica > média > baixa) e depois por timestamp (mais recente primeiro)
    const priorityOrder = { critica: 0, media: 1, baixa: 2 }

    filtered.sort((a, b) => {
      // Primeiro por prioridade
      const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority]
      if (priorityDiff !== 0) return priorityDiff

      // Depois por timestamp (mais recente primeiro)
      return b.timestamp.getTime() - a.timestamp.getTime()
    })

    return filtered
  }, [notifications, showUnreadOnly, selectedPriority, selectedSource])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header da página */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <Bell className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Notificações
              </h1>
            </div>

            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors flex items-center gap-2 text-sm font-medium"
              >
                <CheckCheck className="w-4 h-4" />
                Marcar todas como lidas
              </button>
            )}
          </div>

          <p className="text-gray-600 dark:text-slate-400">
            {unreadCount > 0 ? (
              <span className="font-medium text-blue-600 dark:text-blue-400">
                {unreadCount} {unreadCount === 1 ? 'notificação não lida' : 'notificações não lidas'}
              </span>
            ) : (
              'Todas as notificações foram lidas'
            )}
          </p>
        </div>

        {/* Filtros */}
        <NotificationFilters
          showUnreadOnly={showUnreadOnly}
          onShowUnreadOnlyChange={setShowUnreadOnly}
          selectedPriority={selectedPriority}
          onPriorityChange={setSelectedPriority}
          selectedSource={selectedSource}
          onSourceChange={setSelectedSource}
        />

        {/* Lista de notificações */}
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 md:p-6 border border-gray-200 dark:border-slate-700">
          <NotificationList
            notifications={filteredNotifications}
            emptyMessage={
              showUnreadOnly
                ? 'Nenhuma notificação não lida'
                : selectedPriority !== 'all' || selectedSource !== 'all'
                ? 'Nenhuma notificação com esses filtros'
                : 'Nenhuma notificação'
            }
          />
        </div>
      </div>
    </div>
  )
}
