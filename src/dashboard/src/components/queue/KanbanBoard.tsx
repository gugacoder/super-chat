// src/components/queue/KanbanBoard.tsx

import { DragDropContext, DropResult } from '@hello-pangea/dnd'
import { QueueItem, QueueItemStatus } from '@/types/queue'
import { KanbanColumn } from './KanbanColumn'
import { useQueue } from '@/contexts/QueueContext'
import { useToast } from '@/components/admin/Toast'

interface KanbanBoardProps {
  items: QueueItem[]
  onPreview: (item: QueueItem) => void
}

/**
 * Kanban Board principal com drag-and-drop entre colunas
 */
export function KanbanBoard({ items, onPreview }: KanbanBoardProps) {
  const { updateItemStatus } = useQueue()
  const { showToast } = useToast()

  // Definir colunas fixas
  const columns = [
    { id: 'pending' as QueueItemStatus, title: 'Pendentes' },
    { id: 'approved' as QueueItemStatus, title: 'Aprovados' },
    { id: 'rejected' as QueueItemStatus, title: 'Rejeitados' },
  ]

  // DEBUG: Log para verificar itens recebidos
  console.log('🔍 KanbanBoard - Total de itens recebidos:', items.length)
  console.log('🔍 KanbanBoard - Itens:', items.map(i => ({ id: i.id, title: i.title, status: i.status })))

  // Agrupar itens por status
  const itemsByStatus: Record<'pending' | 'approved' | 'rejected', QueueItem[]> = {
    pending: items.filter((item) => item.status === 'pending' || item.status === 'delegated'),
    approved: items.filter((item) => item.status === 'approved'),
    rejected: items.filter((item) => item.status === 'rejected'),
  }

  console.log('🔍 KanbanBoard - Items por status:', {
    pending: itemsByStatus.pending.length,
    approved: itemsByStatus.approved.length,
    rejected: itemsByStatus.rejected.length
  })

  const handleDragEnd = async (result: DropResult) => {
    const { source, destination, draggableId } = result

    // Se soltar fora de uma área válida
    if (!destination) return

    // Se soltar na mesma coluna e posição
    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return
    }

    const sourceStatus = source.droppableId as QueueItemStatus
    const destStatus = destination.droppableId as QueueItemStatus

    // Se mover para coluna diferente, atualizar status
    if (sourceStatus !== destStatus) {
      try {
        await updateItemStatus(draggableId, destStatus)
        showToast('success', `✅ Item movido para ${columns.find(c => c.id === destStatus)?.title}`)
      } catch (error) {
        console.error('Erro ao mover item:', error)
        showToast('error', '❌ Erro ao atualizar status. Tente novamente.')
      }
    }
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map((column) => (
          <KanbanColumn
            key={column.id}
            id={column.id}
            title={column.title}
            items={itemsByStatus[column.id as keyof typeof itemsByStatus] || []}
            onPreview={onPreview}
          />
        ))}
      </div>
    </DragDropContext>
  )
}
