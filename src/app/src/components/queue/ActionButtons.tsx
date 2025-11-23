// src/components/queue/ActionButtons.tsx

import { useState } from 'react'
import { CheckCircle, XCircle, RefreshCw, UserPlus } from 'lucide-react'
import { DelegateModal } from './DelegateModal'
import { AlertDialog } from '@/components/ui/AlertDialog'

interface ActionButtonsProps {
  itemId: string
  onApprove: (itemId: string, comment?: string) => void
  onReject: (itemId: string, comment: string) => void
  onRetry: (itemId: string) => void
  onDelegate: (itemId: string, toUser: string, comment: string) => void
}

/**
 * Botões de ação para aprovação/rejeição/delegação
 */
export function ActionButtons({
  itemId,
  onApprove,
  onReject,
  onRetry,
  onDelegate,
}: ActionButtonsProps) {
  const [showRejectInput, setShowRejectInput] = useState(false)
  const [rejectComment, setRejectComment] = useState('')
  const [showDelegateModal, setShowDelegateModal] = useState(false)
  const [showAlert, setShowAlert] = useState(false)

  const handleApprove = () => {
    onApprove(itemId)
  }

  const handleReject = () => {
    if (!rejectComment.trim()) {
      setShowAlert(true)
      return
    }
    onReject(itemId, rejectComment)
    setRejectComment('')
    setShowRejectInput(false)
  }

  const handleRetry = () => {
    onRetry(itemId)
  }

  const handleDelegate = (toUser: string, comment: string) => {
    onDelegate(itemId, toUser, comment)
    setShowDelegateModal(false)
  }

  return (
    <>
      <AlertDialog
        isOpen={showAlert}
        onClose={() => setShowAlert(false)}
        message="Por favor, informe o motivo da rejeição"
        variant="error"
      />

      <div className="space-y-3">
      {/* Botões principais */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={handleApprove}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
        >
          <CheckCircle className="w-4 h-4" />
          Aprovar
        </button>

        <button
          onClick={() => setShowRejectInput(!showRejectInput)}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
        >
          <XCircle className="w-4 h-4" />
          Rejeitar
        </button>

        <button
          onClick={handleRetry}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Reenviar para IA
        </button>

        <button
          onClick={() => setShowDelegateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
        >
          <UserPlus className="w-4 h-4" />
          Delegar
        </button>
      </div>

      {/* Input de motivo da rejeição */}
      {showRejectInput && (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg space-y-3">
          <div>
            <label className="block text-sm font-medium text-red-900 dark:text-red-300 mb-2">
              Motivo da Rejeição *
            </label>
            <textarea
              className="w-full px-3 py-2 border border-red-300 dark:border-red-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100"
              rows={3}
              value={rejectComment}
              onChange={(e) => setRejectComment(e.target.value)}
              placeholder="Descreva o motivo da rejeição..."
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleReject}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
            >
              Confirmar Rejeição
            </button>
            <button
              onClick={() => {
                setShowRejectInput(false)
                setRejectComment('')
              }}
              className="px-4 py-2 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-700 dark:text-slate-300 rounded-lg font-medium transition-colors"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Modal de delegação */}
      <DelegateModal
        isOpen={showDelegateModal}
        onClose={() => setShowDelegateModal(false)}
        onDelegate={handleDelegate}
      />
      </div>
    </>
  )
}
