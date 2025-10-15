// src/contexts/QueueContext.tsx

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { QueueItem, QueueAction, QueueItemStatus } from '@/types/queue'
import { getQueueItems, getQueueHistory, saveQueueHistory } from '@/services/mockQueueData'
import { useToast } from '@/components/admin/Toast'

interface QueueContextType {
  items: QueueItem[]
  history: QueueAction[]
  approveItem: (itemId: string, comment?: string) => void
  rejectItem: (itemId: string, comment: string) => void
  editItem: (itemId: string, newContent: string) => void
  retryItem: (itemId: string) => void
  delegateItem: (itemId: string, toUser: string, comment: string) => void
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
  const { showToast } = useToast()

  // Carregar dados iniciais
  useEffect(() => {
    setItems(getQueueItems())
    setHistory(getQueueHistory())
  }, [])

  // Salvar histórico no localStorage sempre que mudar
  useEffect(() => {
    if (history.length > 0) {
      saveQueueHistory(history)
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
        userId: 'Rachel Christine', // Mock - em produção, viria do auth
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
    (itemId: string, comment?: string) => {
      const item = items.find(i => i.id === itemId)
      if (!item) return

      recordAction(itemId, 'approved', comment)
      setItems(prev => prev.filter(i => i.id !== itemId))

      showToast('success', `✅ Item aprovado: ${item.title}`)
    },
    [items, recordAction, showToast]
  )

  /**
   * Rejeitar item
   */
  const rejectItem = useCallback(
    (itemId: string, comment: string) => {
      const item = items.find(i => i.id === itemId)
      if (!item) return

      recordAction(itemId, 'rejected', comment)
      setItems(prev => prev.filter(i => i.id !== itemId))

      showToast('error', `❌ Item rejeitado: ${item.title}`)
    },
    [items, recordAction, showToast]
  )

  /**
   * Editar conteúdo proposto
   */
  const editItem = useCallback(
    (itemId: string, newContent: string) => {
      setItems(prev =>
        prev.map(item =>
          item.id === itemId
            ? { ...item, proposedContent: newContent }
            : item
        )
      )

      showToast('info', '✏️ Conteúdo editado')
    },
    [showToast]
  )

  /**
   * Reenviar para IA (retry)
   */
  const retryItem = useCallback(
    (itemId: string) => {
      const item = items.find(i => i.id === itemId)
      if (!item) return

      // Simular reenvio para IA
      setItems(prev =>
        prev.map(i =>
          i.id === itemId
            ? {
                ...i,
                metadata: {
                  ...i.metadata,
                  tentativasIA: (i.metadata.tentativasIA || 0) + 1,
                },
              }
            : i
        )
      )

      showToast('info', '🔄 Item reenviado para IA')
    },
    [items, showToast]
  )

  /**
   * Delegar item para outro usuário
   */
  const delegateItem = useCallback(
    (itemId: string, toUser: string, comment: string) => {
      const item = items.find(i => i.id === itemId)
      if (!item) return

      recordAction(itemId, 'delegated', comment)

      setItems(prev =>
        prev.map(i =>
          i.id === itemId
            ? {
                ...i,
                assignedTo: toUser,
                delegatedBy: 'Rachel Christine', // Mock
                delegationComment: comment,
              }
            : i
        )
      )

      showToast('success', `➡️ Item delegado para ${toUser}`)
    },
    [items, recordAction, showToast]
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
      }}
    >
      {children}
    </QueueContext.Provider>
  )
}
