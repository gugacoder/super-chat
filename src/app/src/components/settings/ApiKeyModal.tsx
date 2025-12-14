import { useState, useEffect } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Copy, Check, AlertTriangle } from 'lucide-react'
import type { ApiKey, ApiKeyWithSecret, CreateApiKeyRequest, UpdateApiKeyRequest } from '@/types/apiKeys'

interface CreateEditModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: CreateApiKeyRequest | UpdateApiKeyRequest) => Promise<void>
  editKey?: ApiKey | null
  isLoading?: boolean
}

/**
 * Modal para criar ou editar API Key
 */
export function ApiKeyCreateEditModal({
  isOpen,
  onClose,
  onSubmit,
  editKey,
  isLoading
}: CreateEditModalProps) {
  const [name, setName] = useState('')
  const [expirationDate, setExpirationDate] = useState('')

  // Preenche form quando editando
  useEffect(() => {
    if (editKey) {
      setName(editKey.name)
      setExpirationDate(editKey.expiration_date.split('T')[0])
    } else {
      setName('')
      // Default: 1 ano a partir de hoje
      const defaultDate = new Date()
      defaultDate.setFullYear(defaultDate.getFullYear() + 1)
      setExpirationDate(defaultDate.toISOString().split('T')[0])
    }
  }, [editKey, isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    const data = editKey
      ? { id: editKey.id, name: name.trim(), expiration_date: expirationDate }
      : { name: name.trim(), expiration_date: expirationDate }

    await onSubmit(data)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editKey ? 'Editar API Key' : 'Nova API Key'}
      size="sm"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1"
          >
            Nome *
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Production API"
            className="w-full px-3 py-2 rounded-lg border border-surface-border bg-white dark:bg-surface-muted text-gray-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
            autoFocus
          />
        </div>

        <div>
          <label
            htmlFor="expiration"
            className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1"
          >
            Data de Expiração
          </label>
          <input
            type="date"
            id="expiration"
            value={expirationDate}
            onChange={(e) => setExpirationDate(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-surface-border bg-white dark:bg-surface-muted text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-slate-300 hover:bg-interactive-hover rounded-lg transition-colors"
            disabled={isLoading}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isLoading || !name.trim()}
          >
            {isLoading ? 'Salvando...' : editKey ? 'Salvar' : 'Criar'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

interface RevealModalProps {
  isOpen: boolean
  onClose: () => void
  apiKey: ApiKeyWithSecret | null
}

/**
 * Modal para exibir a chave gerada (uma única vez)
 */
export function ApiKeyRevealModal({ isOpen, onClose, apiKey }: RevealModalProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!apiKey?.api_key) return
    try {
      await navigator.clipboard.writeText(apiKey.api_key)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Falha ao copiar:', err)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Chave Criada!"
      size="md"
    >
      <div className="space-y-4">
        {/* Aviso */}
        <div className="flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
          <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-amber-800 dark:text-amber-200">
            <p className="font-medium">Guarde esta chave com segurança</p>
            <p className="text-amber-600 dark:text-amber-300">
              Ela não será exibida novamente.
            </p>
          </div>
        </div>

        {/* Chave */}
        <div className="relative">
          <div className="flex items-center gap-2 p-3 bg-gray-100 dark:bg-surface-muted rounded-lg font-mono text-sm break-all">
            <span className="flex-1 text-gray-900 dark:text-slate-100">
              {apiKey?.api_key}
            </span>
            <button
              onClick={handleCopy}
              className="p-2 hover:bg-interactive-hover rounded-lg transition-colors flex-shrink-0"
              title={copied ? 'Copiado!' : 'Copiar'}
            >
              {copied ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <Copy className="w-4 h-4 text-gray-500 dark:text-slate-400" />
              )}
            </button>
          </div>
        </div>

        {/* Botão fechar */}
        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-lg transition-colors"
          >
            Entendi
          </button>
        </div>
      </div>
    </Modal>
  )
}
