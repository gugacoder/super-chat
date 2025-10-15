// src/pages/Dashboard/QueuePage.tsx

import { useState, useMemo } from 'react'
import { useQueue } from '@/contexts/QueueContext'
import { QueueItem, Priority, QueueItemType } from '@/types/queue'
import { QueueFilters } from '@/components/queue/QueueFilters'
import { QueueMetrics } from '@/components/queue/QueueMetrics'
import { QueueList } from '@/components/queue/QueueList'
import { PreviewModal } from '@/components/queue/PreviewModal'
import { calculateMetrics } from '@/services/mockQueueData'
import { ListChecks } from 'lucide-react'

/**
 * Página da Fila de Aprovações
 */
export function QueuePage() {
  const {
    items,
    history,
    approveItem,
    rejectItem,
    editItem,
    retryItem,
    delegateItem,
  } = useQueue()

  const [selectedPriority, setSelectedPriority] = useState<Priority | 'all'>('all')
  const [selectedType, setSelectedType] = useState<QueueItemType | 'all'>('all')
  const [previewItem, setPreviewItem] = useState<QueueItem | null>(null)

  // Filtrar itens
  const filteredItems = useMemo(() => {
    let filtered = [...items]

    if (selectedPriority !== 'all') {
      filtered = filtered.filter((item) => item.priority === selectedPriority)
    }

    if (selectedType !== 'all') {
      filtered = filtered.filter((item) => item.type === selectedType)
    }

    // Ordenar por prioridade (crítica > média > baixa) e depois por deadline
    const priorityOrder: Record<Priority, number> = {
      critical: 1,
      medium: 2,
      low: 3,
    }

    filtered.sort((a, b) => {
      const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority]
      if (priorityDiff !== 0) return priorityDiff

      return a.deadline.getTime() - b.deadline.getTime()
    })

    return filtered
  }, [items, selectedPriority, selectedType])

  // Calcular métricas
  const metrics = useMemo(() => {
    return calculateMetrics(items, history)
  }, [items, history])

  const handlePreview = (item: QueueItem) => {
    setPreviewItem(item)
  }

  const handleClosePreview = () => {
    setPreviewItem(null)
  }

  const handleApprove = (itemId: string, comment?: string) => {
    approveItem(itemId, comment)
    handleClosePreview()
  }

  const handleReject = (itemId: string, comment: string) => {
    rejectItem(itemId, comment)
    handleClosePreview()
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <ListChecks className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100">
              Fila de Aprovações
            </h1>
          </div>
          <p className="text-gray-600 dark:text-slate-400">
            Revise e aprove conteúdos gerados pela IA que requerem validação humana
          </p>
        </div>

        {/* Metrics */}
        <div className="mb-6">
          <QueueMetrics metrics={metrics} />
        </div>

        {/* Filters */}
        <div className="mb-6">
          <QueueFilters
            selectedPriority={selectedPriority}
            selectedType={selectedType}
            onPriorityChange={setSelectedPriority}
            onTypeChange={setSelectedType}
          />
        </div>

        {/* Lista de itens */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
              Itens Pendentes ({filteredItems.length})
            </h2>
          </div>

          <QueueList items={filteredItems} onPreview={handlePreview} />
        </div>

        {/* Preview Modal */}
        <PreviewModal
          isOpen={previewItem !== null}
          onClose={handleClosePreview}
          item={previewItem}
          onApprove={handleApprove}
          onReject={handleReject}
          onEdit={editItem}
          onRetry={retryItem}
          onDelegate={delegateItem}
        />
      </div>
    </div>
  )
}
