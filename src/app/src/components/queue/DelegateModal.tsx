// src/components/queue/DelegateModal.tsx

import { useState } from 'react'
import { Modal } from '@/components/admin/Modal'
import { AlertDialog } from '@/components/ui/AlertDialog'

interface DelegateModalProps {
  isOpen: boolean
  onClose: () => void
  onDelegate: (toUser: string, comment: string) => void
}

/**
 * Modal para delegar item a outro usuário
 */
export function DelegateModal({ isOpen, onClose, onDelegate }: DelegateModalProps) {
  const [selectedUser, setSelectedUser] = useState('')
  const [comment, setComment] = useState('')
  const [alertMessage, setAlertMessage] = useState('')
  const [showAlert, setShowAlert] = useState(false)

  // Mock de usuários disponíveis
  const availableUsers = [
    'Administrador',
    'Gerente Operacional',
    'Supervisor RH',
    'Coordenador de Escalas',
  ]

  const handleSubmit = () => {
    if (!selectedUser) {
      setAlertMessage('Por favor, selecione um usuário')
      setShowAlert(true)
      return
    }

    if (!comment.trim()) {
      setAlertMessage('Por favor, adicione um comentário')
      setShowAlert(true)
      return
    }

    onDelegate(selectedUser, comment)

    // Reset form
    setSelectedUser('')
    setComment('')
  }

  const handleCancel = () => {
    setSelectedUser('')
    setComment('')
    onClose()
  }

  return (
    <>
      <AlertDialog
        isOpen={showAlert}
        onClose={() => setShowAlert(false)}
        message={alertMessage}
      />

      <Modal isOpen={isOpen} onClose={handleCancel} title="Delegar Item" size="md">
        <div className="space-y-4">
        {/* Seletor de usuário */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
            Delegar para *
          </label>
          <select
            className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white dark:bg-slate-700 text-gray-900 dark:text-slate-100"
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
          >
            <option value="">Selecione um usuário...</option>
            {availableUsers.map((user) => (
              <option key={user} value={user}>
                {user}
              </option>
            ))}
          </select>
        </div>

        {/* Comentário */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
            Comentário *
          </label>
          <textarea
            className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white dark:bg-slate-700 text-gray-900 dark:text-slate-100"
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Explique o motivo da delegação..."
          />
        </div>

        {/* Botões */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            onClick={handleCancel}
            className="px-4 py-2 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-700 dark:text-slate-300 rounded-lg font-medium transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
          >
            Delegar
          </button>
        </div>
      </div>
    </Modal>
    </>
  )
}
