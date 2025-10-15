// src/contexts/NotificationContext.tsx

import { createContext, useState, useEffect, ReactNode } from 'react'
import { Notification, NotificationContextType } from '@/types/notifications'
import { getNotifications, generateRandomNotification } from '@/services/mockNotifications'
import { useToast } from '@/components/admin/Toast'

export const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

interface Props {
  children: ReactNode
}

export function NotificationProvider({ children }: Props) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const { showToast } = useToast()

  useEffect(() => {
    // Carregar notificações iniciais
    setNotifications(getNotifications())

    // DEMO: Simular notificação aleatória a cada 60s
    // Comentar esta parte em produção
    const interval = setInterval(() => {
      const newNotif = generateRandomNotification()
      addNotification(newNotif)
    }, 60000) // 60s

    return () => clearInterval(interval)
  }, [])

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: Notification = {
      ...notification,
      id: `notif-${Date.now()}`,
      timestamp: new Date(),
      read: false
    }

    setNotifications(prev => [newNotif, ...prev]) // Adiciona no início

    // Se crítica, exibir toast
    if (newNotif.priority === 'critica') {
      showToast('error', `🔴 ${newNotif.title}: ${newNotif.message}`)
    } else if (newNotif.priority === 'media') {
      showToast('info', `🟡 ${newNotif.title}`)
    }
  }

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      markAsRead,
      markAllAsRead,
      deleteNotification,
      addNotification
    }}>
      {children}
    </NotificationContext.Provider>
  )
}
