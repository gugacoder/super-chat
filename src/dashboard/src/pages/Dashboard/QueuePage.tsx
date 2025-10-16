// src/pages/Dashboard/QueuePage.tsx

import { useState, useMemo, useEffect } from 'react'
import { useQueue } from '@/contexts/QueueContext'
import { QueueItem, Priority, QueueItemType, ViewMode, QueueMetrics as QueueMetricsType } from '@/types/queue'
import { ViewToggle } from '@/components/queue/ViewToggle'
import { QueueFilters } from '@/components/queue/QueueFilters'
import { QueueMetrics } from '@/components/queue/QueueMetrics'
import { QueueList } from '@/components/queue/QueueList'
import { KanbanBoard } from '@/components/queue/KanbanBoard'
import { PreviewModal } from '@/components/queue/PreviewModal'
import { calculateMetrics } from '@/services/queueService'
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

  // Estado de visualização com persistência
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    const saved = localStorage.getItem('queue-view-mode')
    return (saved as ViewMode) || 'list'
  })

  // Persiste preferência de visualização
  useEffect(() => {
    localStorage.setItem('queue-view-mode', viewMode)
  }, [viewMode])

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
  const [metrics, setMetrics] = useState<QueueMetricsType>({
    totalPending: 0,
    totalProcessedToday: 0,
    avgResolutionTime: 0,
    approvalRate: 0,
    timeoutCount: 0,
    byType: { relatorio: 0, candidato: 0, escala: 0, conflito: 0, outro: 0 },
    byPriority: { critical: 0, medium: 0, low: 0 }
  })

  useEffect(() => {
    const loadMetrics = async () => {
      const metricsData = await calculateMetrics()
      setMetrics(metricsData)
    }
    loadMetrics()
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
        {/* Header com Toggle */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <ListChecks className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100">
                Fila de Aprovações
              </h1>
            </div>
            <ViewToggle viewMode={viewMode} onChange={setViewMode} />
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

        {/* Dica sobre Drag & Drop - apenas no modo Kanban */}
        {viewMode === 'kanban' && (
          <div className="mb-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
            <p className="text-center text-gray-700 dark:text-slate-300">
              💡 <strong>Como funciona:</strong> Arraste os cards entre as colunas para mudar seu status.
              Pendente → Em Revisão → Concluído. As mudanças são salvas automaticamente.
            </p>
          </div>
        )}

        {/* Lista ou Kanban */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
              {viewMode === 'list' ? 'Itens Pendentes' : 'Board Kanban'} ({filteredItems.length})
            </h2>
          </div>

          {viewMode === 'list' ? (
            <QueueList items={filteredItems} onPreview={handlePreview} />
          ) : (
            <KanbanBoard items={filteredItems} onPreview={handlePreview} />
          )}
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
