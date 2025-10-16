// src/components/queue/KanbanColumn.tsx

import { Droppable, Draggable } from '@hello-pangea/dnd'
import { QueueItem } from '@/types/queue'
import { QueueItemCard } from './QueueItemCard'

interface KanbanColumnProps {
  id: string
  title: string
  items: QueueItem[]
  onPreview: (item: QueueItem) => void
}

/**
 * Coluna individual do Kanban Board com área dropável
 */
export function KanbanColumn({ id, title, items, onPreview }: KanbanColumnProps) {
  // Cores por coluna
  const columnColors = {
    pending: 'border-blue-300 dark:border-blue-700 bg-blue-50 dark:bg-blue-900/10',
    approved: 'border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/10',
    rejected: 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/10',
  }

  const badgeColors = {
    pending: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    approved: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    rejected: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  }

  return (
    <div className={`flex flex-col border-2 rounded-lg p-4 ${columnColors[id as keyof typeof columnColors]}`}>
      {/* Header da coluna */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">{title}</h3>
        <span
          className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
            badgeColors[id as keyof typeof badgeColors]
          }`}
        >
          {items.length}
        </span>
      </div>

      {/* Área dropável */}
      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 min-h-[200px] space-y-3 ${
              snapshot.isDraggingOver ? 'border-2 border-dashed border-blue-500 bg-blue-100/50 dark:bg-blue-900/20 rounded-lg' : ''
            }`}
          >
            {items.length === 0 ? (
              <div className="flex items-center justify-center h-32 text-gray-500 dark:text-slate-500 text-sm">
                Nenhum item {title.toLowerCase()}
              </div>
            ) : (
              items.map((item, index) => (
                <Draggable key={item.id} draggableId={item.id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`${snapshot.isDragging ? 'opacity-50 rotate-2 shadow-2xl' : ''}`}
                    >
                      <QueueItemCard item={item} onPreview={onPreview} />
                    </div>
                  )}
                </Draggable>
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}
