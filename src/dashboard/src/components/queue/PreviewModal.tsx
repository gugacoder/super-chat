// src/components/queue/PreviewModal.tsx

import { useState, useCallback, useRef, useEffect } from 'react'
import { QueueItem } from '@/types/queue'
import { Modal } from '@/components/admin/Modal'
import { DiffViewer } from './DiffViewer'
import { TimerBadge } from './TimerBadge'
import { ActionButtons } from './ActionButtons'
import { AlertCircle, Tag, User, Calendar } from 'lucide-react'

interface PreviewModalProps {
  isOpen: boolean
  onClose: () => void
  item: QueueItem | null
  onApprove: (itemId: string, comment?: string) => void
  onReject: (itemId: string, comment: string) => void
  onEdit: (itemId: string, newContent: string) => void
  onRetry: (itemId: string) => void
  onDelegate: (itemId: string, toUser: string, comment: string) => void
}

/**
 * Modal de preview/aprovação com diff viewer
 */
export function PreviewModal({
  isOpen,
  onClose,
  item,
  onApprove,
  onReject,
  onEdit,
  onRetry,
  onDelegate,
}: PreviewModalProps) {
  const [editedContent, setEditedContent] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null)

  if (!item) return null

  // Debounced save com 1 segundo de delay
  const handleEdit = useCallback((newContent: string) => {
    setEditedContent(newContent)
    setIsSaving(true)

    // Limpar timer anterior
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }

    // Criar novo timer para salvar após 1s de inatividade
    debounceTimerRef.current = setTimeout(() => {
      onEdit(item.id, newContent)
      setIsSaving(false)
    }, 1000) // 1 segundo de delay
  }, [item.id, onEdit])

  // Cleanup do timer ao desmontar
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [])

  const priorityConfig = {
    critical: { label: 'Crítica', color: 'text-red-600 dark:text-red-400' },
    medium: { label: 'Média', color: 'text-yellow-600 dark:text-yellow-400' },
    low: { label: 'Baixa', color: 'text-blue-600 dark:text-blue-400' },
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={item.title} size="xl">
      <div className="space-y-6">
        {/* Metadata */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 dark:bg-slate-900/50 rounded-lg">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 mt-0.5 text-gray-500 dark:text-slate-400" />
            <div>
              <div className="text-xs text-gray-500 dark:text-slate-400">Prioridade</div>
              <div className={`text-sm font-medium ${priorityConfig[item.priority].color}`}>
                {priorityConfig[item.priority].label}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Tag className="w-4 h-4 mt-0.5 text-gray-500 dark:text-slate-400" />
            <div>
              <div className="text-xs text-gray-500 dark:text-slate-400">Tipo</div>
              <div className="text-sm font-medium text-gray-900 dark:text-slate-100 capitalize">
                {item.type}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <User className="w-4 h-4 mt-0.5 text-gray-500 dark:text-slate-400" />
            <div>
              <div className="text-xs text-gray-500 dark:text-slate-400">Responsável</div>
              <div className="text-sm font-medium text-gray-900 dark:text-slate-100">
                {item.assignedTo}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Calendar className="w-4 h-4 mt-0.5 text-gray-500 dark:text-slate-400" />
            <div>
              <div className="text-xs text-gray-500 dark:text-slate-400">Prazo</div>
              <TimerBadge deadline={item.deadline} showIcon={false} />
            </div>
          </div>
        </div>

        {/* Reason */}
        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <div className="text-sm font-medium text-yellow-800 dark:text-yellow-300 mb-1">
            Motivo da Revisão
          </div>
          <div className="text-sm text-yellow-700 dark:text-yellow-400">{item.reason}</div>
        </div>

        {/* Diff Viewer */}
        <DiffViewer
          originalContent={item.originalContent}
          proposedContent={editedContent || item.proposedContent}
          onEdit={handleEdit}
          isSaving={isSaving}
        />

        {/* Metadata adicional */}
        {item.metadata && (
          <div className="grid grid-cols-2 gap-4 p-4 border border-gray-200 dark:border-slate-700 rounded-lg">
            {item.metadata.guardiao && (
              <div>
                <div className="text-xs text-gray-500 dark:text-slate-400">Guardião</div>
                <div className="text-sm text-gray-900 dark:text-slate-100">{item.metadata.guardiao}</div>
              </div>
            )}
            {item.metadata.assistido && (
              <div>
                <div className="text-xs text-gray-500 dark:text-slate-400">Assistido</div>
                <div className="text-sm text-gray-900 dark:text-slate-100">{item.metadata.assistido}</div>
              </div>
            )}
            {item.metadata.tentativasIA !== undefined && (
              <div>
                <div className="text-xs text-gray-500 dark:text-slate-400">Tentativas IA</div>
                <div className="text-sm text-gray-900 dark:text-slate-100">{item.metadata.tentativasIA}</div>
              </div>
            )}
            {item.metadata.scoreIA !== undefined && (
              <div>
                <div className="text-xs text-gray-500 dark:text-slate-400">Score IA</div>
                <div className="text-sm text-gray-900 dark:text-slate-100">{item.metadata.scoreIA}%</div>
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
          <ActionButtons
            itemId={item.id}
            onApprove={onApprove}
            onReject={onReject}
            onRetry={onRetry}
            onDelegate={onDelegate}
          />
        </div>
      </div>
    </Modal>
  )
}
