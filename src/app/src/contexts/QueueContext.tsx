// src/contexts/QueueContext.tsx

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { QueueItem, QueueAction, QueueItemStatus } from '@/types/queue'
import * as queueService from '@/services/queueService'
import { useToast } from '@/components/admin/Toast'
import { useAuth } from '@/hooks/useAuth'

interface QueueContextType {
  items: QueueItem[]
  history: QueueAction[]
  approveItem: (itemId: string, comment?: string) => void
  rejectItem: (itemId: string, comment: string) => void
  editItem: (itemId: string, newContent: string) => void
  retryItem: (itemId: string) => void
  delegateItem: (itemId: string, toUser: string, comment: string) => void
  refreshItems: () => Promise<void>
  updateItemStatus: (itemId: string, newStatus: QueueItemStatus) => Promise<void>
}

const QueueContext = createContext<QueueContextType | null>(null)

/**
 * Hook para acessar QueueContext
 */
export function useQueue() {
  const context = useContext(QueueContext)
  if (!context) {
    throw new Error('useQueue must be used within QueueProvider')
  }
  return context
}

/**
 * Provider do contexto de Fila de Aprovações
 */
export function QueueProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QueueItem[]>([])
  const [history, setHistory] = useState<QueueAction[]>([])
  const [loading, setLoading] = useState(true)
  const { showToast } = useToast()
  const { isAuthenticated } = useAuth()

  // Carregar dados do MongoDB
  const loadItems = async () => {
    // Verificar se está autenticado antes de fazer requisições
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    try {
      const data = await queueService.getQueueItems()
      setItems(data)
    } catch (error) {
      console.error('Erro ao carregar itens da fila:', error)
      // showToast('error', 'Erro ao carregar fila de aprovações')
    } finally {
      setLoading(false)
    }
  }

  // Carregar dados iniciais
  useEffect(() => {
    // Só carregar se estiver autenticado
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    // TODO: Descomentar quando /api/query estiver pronto
    // loadItems()
    setLoading(false) // Temporário: não trava em loading infinito
    setHistory(queueService.getQueueHistory())

    // TODO: Descomentar quando /api/query estiver pronto
    // Verificar timeouts periodicamente
    // const timeoutInterval = setInterval(() => {
    //   if (isAuthenticated) {
    //     queueService.checkTimeouts()
    //       .then(() => loadItems())
    //       .catch(error => console.error('Erro ao verificar timeouts:', error))
    //   }
    // }, 60 * 1000) // A cada 1 minuto

    // TODO: Descomentar quando /api/query estiver pronto
    // Recarregar itens periodicamente
    // const reloadInterval = setInterval(() => {
    //   if (isAuthenticated) {
    //     loadItems()
    //   }
    // }, 30 * 1000) // A cada 30 segundos

    return () => {
      // clearInterval(timeoutInterval)
      // clearInterval(reloadInterval)
    }
  }, [isAuthenticated]) // Adicionar isAuthenticated como dependência

  // Salvar histórico no localStorage sempre que mudar
  useEffect(() => {
    if (history.length > 0) {
      queueService.saveQueueHistory(history)
    }
  }, [history])

  /**
   * Registra uma ação no histórico
   */
  const recordAction = useCallback(
    (itemId: string, action: QueueItemStatus, comment?: string) => {
      const newAction: QueueAction = {
        id: Math.random().toString(36).substr(2, 9),
        itemId,
        action,
        timestamp: new Date(),
        userId: '(Não atribuído)', // Mock - em produção, viria do auth
        comment,
      }

      setHistory(prev => [...prev, newAction])
    },
    []
  )

  /**
   * Aprovar item
   */
  const approveItem = useCallback(
    async (itemId: string, comment?: string) => {
      const item = items.find(i => i.id === itemId)
      if (!item) return

      try {
        await queueService.approveItem(itemId, '(Não atribuído)', comment)
        recordAction(itemId, 'approved', comment)
        await loadItems()
        showToast('success', `✅ Item aprovado: ${item.title}`)
      } catch (error) {
        console.error('Erro ao aprovar item:', error)
        showToast('error', 'Erro ao aprovar item')
      }
    },
    [items, recordAction, showToast]
  )

  /**
   * Rejeitar item
   */
  const rejectItem = useCallback(
    async (itemId: string, comment: string) => {
      const item = items.find(i => i.id === itemId)
      if (!item) return

      try {
        await queueService.rejectItem(itemId, '(Não atribuído)', comment)
        recordAction(itemId, 'rejected', comment)
        await loadItems()
        showToast('error', `❌ Item rejeitado: ${item.title}`)
      } catch (error) {
        console.error('Erro ao rejeitar item:', error)
        showToast('error', 'Erro ao rejeitar item')
      }
    },
    [items, recordAction, showToast]
  )

  /**
   * Editar conteúdo proposto (silencioso - sem toast para não poluir UX)
   */
  const editItem = useCallback(
    async (itemId: string, newContent: string) => {
      try {
        await queueService.editItem(itemId, newContent, '(Não atribuído)')
        setItems(prev =>
          prev.map(item =>
            item.id === itemId
              ? { ...item, proposedContent: newContent }
              : item
          )
        )
        // Toast removido - indicador visual "Salvando..." no DiffViewer é suficiente
      } catch (error) {
        console.error('Erro ao editar item:', error)
        showToast('error', 'Erro ao editar item')
      }
    },
    [showToast]
  )

  /**
   * Reenviar para IA (retry)
   */
  const retryItem = useCallback(
    async (itemId: string) => {
      const item = items.find(i => i.id === itemId)
      if (!item) return

      try {
        await queueService.retryItem(itemId, '(Não atribuído)')
        await loadItems()
        showToast('info', '🔄 Item reenviado para IA')
      } catch (error) {
        console.error('Erro ao reenviar item:', error)
        showToast('error', 'Erro ao reenviar item')
      }
    },
    [items, showToast]
  )

  /**
   * Delegar item para outro usuário
   */
  const delegateItem = useCallback(
    async (itemId: string, toUser: string, comment: string) => {
      const item = items.find(i => i.id === itemId)
      if (!item) return

      try {
        await queueService.delegateItem(itemId, toUser, '(Não atribuído)', comment)
        recordAction(itemId, 'delegated', comment)
        await loadItems()
        showToast('success', `➡️ Item delegado para ${toUser}`)
      } catch (error) {
        console.error('Erro ao delegar item:', error)
        showToast('error', 'Erro ao delegar item')
      }
    },
    [items, recordAction, showToast]
  )

  /**
   * Atualizar lista de itens manualmente
   */
  const refreshItems = useCallback(async () => {
    await loadItems()
  }, [])

  /**
   * Atualizar status de um item (para Kanban drag-and-drop)
   */
  const updateItemStatus = useCallback(
    async (itemId: string, newStatus: QueueItemStatus) => {
      const item = items.find(i => i.id === itemId)
      if (!item) return

      try {
        await queueService.updateItemStatus(itemId, newStatus, '(Não atribuído)')

        // Atualizar localmente (optimistic update)
        setItems(prev =>
          prev.map(i => (i.id === itemId ? { ...i, status: newStatus } : i))
        )

        // Registrar no histórico
        recordAction(itemId, newStatus, `Status alterado para ${newStatus}`)

        await loadItems() // Recarregar para garantir consistência
      } catch (error) {
        console.error('Erro ao atualizar status:', error)
        throw error
      }
    },
    [items, recordAction]
  )

  return (
    <QueueContext.Provider
      value={{
        items,
        history,
        approveItem,
        rejectItem,
        editItem,
        retryItem,
        delegateItem,
        refreshItems,
        updateItemStatus,
      }}
    >
      {children}
    </QueueContext.Provider>
  )
}