// src/types/notifications.ts

export type NotificationPriority = 'critica' | 'media' | 'baixa'

export type NotificationSource =
  | 'recrutamento'
  | 'relatorios'
  | 'expectativas'
  | 'matching'
  | 'entrevista'
  | 'dashboard'
  | 'chat'

export interface Notification {
  id: string
  priority: NotificationPriority
  source: NotificationSource
  title: string
  message: string
  timestamp: Date
  read: boolean
  actionLabel?: string          // Ex: "Ver Relatório", "Ver Candidato"
  actionUrl?: string            // URL para navegar ao clicar na ação
}

export interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  deleteNotification: (id: string) => void
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void
}
