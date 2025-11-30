// src/contexts/NotificationContext.tsx

import { createContext, useState, useEffect, useRef, ReactNode } from 'react'
import { Notification, NotificationContextType } from '@/types/notifications'
import * as notificationService from '@/services/notificationService'
import { useToast } from '@/components/admin/Toast'
import { useAuth } from '@/hooks/useAuth'

// Feature flag para desativar sistema de notificações (código legado)
const NOTIFICATIONS_ENABLED = import.meta.env.VITE_NOTIFICATIONS_ENABLED === 'true'

export const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

interface Props {
  children: ReactNode
}

export function NotificationProvider({ children }: Props) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(!NOTIFICATIONS_ENABLED) // Já carregado se desativado
  const { showToast } = useToast()
  const { isAuthenticated } = useAuth()
  const hasLoggedDisabled = useRef(false)

  // Função para carregar notificações
  const loadNotifications = async () => {
    // Verificar se está autenticado antes de fazer requisições
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    try {
      const data = await notificationService.getNotifications()
      setNotifications(data)
    } catch (error) {
      console.error('Erro ao carregar notificações:', error)
      // showToast('error', 'Erro ao carregar notificações')
    } finally {
      setLoading(false)
    }
  }

  // Carregar notificações do MongoDB
  useEffect(() => {
    // Feature flag: sistema de notificações desativado
    if (!NOTIFICATIONS_ENABLED) {
      if (!hasLoggedDisabled.current) {
        console.log('[Notifications] Sistema desativado via VITE_NOTIFICATIONS_ENABLED=false')
        hasLoggedDisabled.current = true
      }
      return
    }

    // Só carregar e criar intervalos se estiver autenticado
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    loadNotifications()

    // Criar notificações automáticas baseadas em eventos do sistema
    const autoNotificationInterval = setInterval(() => {
      if (isAuthenticated) {
        notificationService.createAutomaticNotifications()
          .then(() => loadNotifications())
          .catch(error => console.error('Erro ao criar notificações automáticas:', error))
      }
    }, 5 * 60 * 1000) // A cada 5 minutos

    // Recarregar notificações periodicamente
    const reloadInterval = setInterval(() => {
      if (isAuthenticated) {
        loadNotifications()
      }
    }, 30 * 1000) // A cada 30 segundos

    return () => {
      clearInterval(autoNotificationInterval)
      clearInterval(reloadInterval)
    }
  }, [isAuthenticated]) // Adicionar isAuthenticated como dependência

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = async (id: string) => {
    try {
      await notificationService.markAsRead(id)
      setNotifications(prev =>
        prev.map(n => n.id === id ? { ...n, read: true } : n)
      )
    } catch (error) {
      console.error('Erro ao marcar como lida:', error)
      showToast('error', 'Erro ao marcar notificação')
    }
  }

  const markAllAsRead = async () => {
    try {
      await notificationService.markAllAsRead()
      setNotifications(prev => prev.map(n => ({ ...n, read: true })))
      showToast('success', 'Todas as notificações marcadas como lidas')
    } catch (error) {
      console.error('Erro ao marcar todas como lidas:', error)
      showToast('error', 'Erro ao marcar notificações')
    }
  }

  const deleteNotification = async (id: string) => {
    try {
      await notificationService.deleteNotification(id)
      setNotifications(prev => prev.filter(n => n.id !== id))
      showToast('success', 'Notificação removida')
    } catch (error) {
      console.error('Erro ao deletar notificação:', error)
      showToast('error', 'Erro ao remover notificação')
    }
  }

  const addNotification = async (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    try {
      const newNotif = await notificationService.addNotification(notification)
      setNotifications(prev => [newNotif, ...prev])

      // Se crítica, exibir toast
      if (newNotif.priority === 'critica') {
        showToast('error', `🔴 ${newNotif.title}: ${newNotif.message}`)
      } else if (newNotif.priority === 'media') {
        showToast('info', `🟡 ${newNotif.title}`)
      }
    } catch (error) {
      console.error('Erro ao adicionar notificação:', error)
      showToast('error', 'Erro ao criar notificação')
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