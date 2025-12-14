import { useState, useEffect, useCallback } from 'react'
import { Key, Plus, Copy, Check, RefreshCw, Ban, Trash2, Edit2, MoreVertical } from 'lucide-react'
import { Menu } from '@headlessui/react'
import { useToast } from '@/components/ui/Toast'
import { AlertDialog } from '@/components/ui/AlertDialog'
import { ApiKeyCreateEditModal, ApiKeyRevealModal } from './ApiKeyModal'
import {
  listApiKeys,
  createApiKey,
  updateApiKey,
  deleteApiKey,
  revokeApiKey,
  regenerateApiKey,
  formatDate,
  getKeyStatus
} from '@/services/apiKeysService'
import type { ApiKey, ApiKeyWithSecret, CreateApiKeyRequest, UpdateApiKeyRequest } from '@/types/apiKeys'

/**
 * Componente de gestão de API Keys
 * Seguindo padrões TailAdmin
 */
export function SettingsApiKeys() {
  const { showToast } = useToast()
  const [keys, setKeys] = useState<ApiKey[]>([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)

  // Modais
  const [showCreateEdit, setShowCreateEdit] = useState(false)
  const [editKey, setEditKey] = useState<ApiKey | null>(null)
  const [showReveal, setShowReveal] = useState(false)
  const [revealedKey, setRevealedKey] = useState<ApiKeyWithSecret | null>(null)

  // Confirmações
  const [confirmDelete, setConfirmDelete] = useState<ApiKey | null>(null)
  const [confirmRevoke, setConfirmRevoke] = useState<ApiKey | null>(null)
  const [confirmRegenerate, setConfirmRegenerate] = useState<ApiKey | null>(null)

  // Copiar sufixo
  const [copiedId, setCopiedId] = useState<number | null>(null)

  // Carregar chaves
  const loadKeys = useCallback(async () => {
    try {
      setLoading(true)
      const data = await listApiKeys()
      setKeys(data)
    } catch (error: any) {
      showToast('error', error.message || 'Erro ao carregar API keys')
    } finally {
      setLoading(false)
    }
  }, [showToast])

  useEffect(() => {
    loadKeys()
  }, [loadKeys])

  // Copiar sufixo
  const handleCopySuffix = async (key: ApiKey) => {
    try {
      await navigator.clipboard.writeText(key.api_key_suffix)
      setCopiedId(key.id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      showToast('error', 'Falha ao copiar')
    }
  }

  // Criar/Editar
  const handleCreateEdit = async (data: CreateApiKeyRequest | UpdateApiKeyRequest) => {
    try {
      setActionLoading(true)
      if ('id' in data) {
        await updateApiKey(data)
        showToast('success', 'API Key atualizada')
      } else {
        const newKey = await createApiKey(data)
        setRevealedKey(newKey)
        setShowReveal(true)
        showToast('success', 'API Key criada')
      }
      setShowCreateEdit(false)
      setEditKey(null)
      loadKeys()
    } catch (error: any) {
      showToast('error', error.message || 'Erro ao salvar API key')
    } finally {
      setActionLoading(false)
    }
  }

  // Excluir
  const handleDelete = async () => {
    if (!confirmDelete) return
    try {
      setActionLoading(true)
      await deleteApiKey(confirmDelete.id)
      showToast('success', 'API Key excluída')
      setConfirmDelete(null)
      loadKeys()
    } catch (error: any) {
      showToast('error', error.message || 'Erro ao excluir')
    } finally {
      setActionLoading(false)
    }
  }

  // Revogar
  const handleRevoke = async () => {
    if (!confirmRevoke) return
    try {
      setActionLoading(true)
      await revokeApiKey(confirmRevoke.id)
      showToast('success', 'API Key revogada')
      setConfirmRevoke(null)
      loadKeys()
    } catch (error: any) {
      showToast('error', error.message || 'Erro ao revogar')
    } finally {
      setActionLoading(false)
    }
  }

  // Regenerar
  const handleRegenerate = async () => {
    if (!confirmRegenerate) return
    try {
      setActionLoading(true)
      const newKey = await regenerateApiKey(confirmRegenerate.id)
      setRevealedKey(newKey)
      setShowReveal(true)
      showToast('success', 'API Key regenerada')
      setConfirmRegenerate(null)
      loadKeys()
    } catch (error: any) {
      showToast('error', error.message || 'Erro ao regenerar')
    } finally {
      setActionLoading(false)
    }
  }

  // Status badge
  const StatusBadge = ({ status }: { status: 'active' | 'expired' | 'revoked' }) => {
    const config = {
      active: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', label: 'Ativa' },
      expired: { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-400', label: 'Expirada' },
      revoked: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-600 dark:text-gray-400', label: 'Revogada' }
    }
    const c = config[status]
    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${c.bg} ${c.text}`}>
        {c.label}
      </span>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-orange-600 dark:bg-orange-700 flex items-center justify-center">
            <Key className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
              API Keys
            </h2>
            <p className="text-sm text-gray-500 dark:text-slate-400">
              Gerencie suas chaves de acesso à API
            </p>
          </div>
        </div>
        <button
          onClick={() => { setEditKey(null); setShowCreateEdit(true) }}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Adicionar Chave
        </button>
      </div>

      {/* Tabela */}
      <div className="bg-surface-elevated rounded-xl shadow-lg overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500 dark:text-slate-400">
            Carregando...
          </div>
        ) : keys.length === 0 ? (
          <div className="p-8 text-center">
            <Key className="w-12 h-12 mx-auto text-gray-300 dark:text-slate-600 mb-3" />
            <p className="text-gray-500 dark:text-slate-400">
              Nenhuma API key encontrada
            </p>
            <button
              onClick={() => { setEditKey(null); setShowCreateEdit(true) }}
              className="mt-4 text-sm text-primary hover:underline"
            >
              Criar sua primeira chave
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface-border">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Nome
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Criada
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Expira
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-surface-border">
                {keys.map((key) => {
                  const status = getKeyStatus(key)
                  return (
                    <tr key={key.id} className="hover:bg-primary/5 dark:hover:bg-primary/10">
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-slate-100">
                            {key.name}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-slate-500 font-mono flex items-center gap-1">
                            {key.api_key_suffix}
                            <button
                              onClick={() => handleCopySuffix(key)}
                              className="p-0.5 hover:bg-interactive-hover rounded transition-colors"
                              title="Copiar sufixo"
                            >
                              {copiedId === key.id ? (
                                <Check className="w-3 h-3 text-green-500" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </button>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={status} />
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-slate-400">
                        {formatDate(key.createdAt)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-slate-400">
                        {formatDate(key.expiration_date)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Menu as="div" className="relative inline-block text-left">
                          <Menu.Button className="p-2 hover:bg-interactive-hover rounded-lg transition-colors">
                            <MoreVertical className="w-4 h-4 text-gray-500 dark:text-slate-400" />
                          </Menu.Button>
                          <Menu.Items
                            anchor={{ to: 'bottom end', gap: 4 }}
                            className="w-48 bg-surface-elevated rounded-lg shadow-lg ring-1 ring-black/5 dark:ring-white/10 focus:outline-none z-50"
                          >
                            <div className="py-1">
                              <Menu.Item>
                                {({ active }) => (
                                  <button
                                    onClick={() => { setEditKey(key); setShowCreateEdit(true) }}
                                    className={`${active ? 'bg-interactive-hover' : ''} w-full px-4 py-2 text-sm text-gray-700 dark:text-slate-300 flex items-center gap-2`}
                                  >
                                    <Edit2 className="w-4 h-4" />
                                    Editar
                                  </button>
                                )}
                              </Menu.Item>
                              <Menu.Item>
                                {({ active }) => (
                                  <button
                                    onClick={() => setConfirmRegenerate(key)}
                                    className={`${active ? 'bg-interactive-hover' : ''} w-full px-4 py-2 text-sm text-gray-700 dark:text-slate-300 flex items-center gap-2`}
                                  >
                                    <RefreshCw className="w-4 h-4" />
                                    Regenerar
                                  </button>
                                )}
                              </Menu.Item>
                              {!key.revoked && (
                                <Menu.Item>
                                  {({ active }) => (
                                    <button
                                      onClick={() => setConfirmRevoke(key)}
                                      className={`${active ? 'bg-interactive-hover' : ''} w-full px-4 py-2 text-sm text-amber-600 dark:text-amber-400 flex items-center gap-2`}
                                    >
                                      <Ban className="w-4 h-4" />
                                      Revogar
                                    </button>
                                  )}
                                </Menu.Item>
                              )}
                              <Menu.Item>
                                {({ active }) => (
                                  <button
                                    onClick={() => setConfirmDelete(key)}
                                    className={`${active ? 'bg-interactive-hover' : ''} w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 flex items-center gap-2`}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                    Excluir
                                  </button>
                                )}
                              </Menu.Item>
                            </div>
                          </Menu.Items>
                        </Menu>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modais */}
      <ApiKeyCreateEditModal
        isOpen={showCreateEdit}
        onClose={() => { setShowCreateEdit(false); setEditKey(null) }}
        onSubmit={handleCreateEdit}
        editKey={editKey}
        isLoading={actionLoading}
      />

      <ApiKeyRevealModal
        isOpen={showReveal}
        onClose={() => { setShowReveal(false); setRevealedKey(null) }}
        apiKey={revealedKey}
      />

      {/* Confirmações */}
      <AlertDialog
        isOpen={!!confirmDelete}
        onClose={() => setConfirmDelete(null)}
        title="Excluir API Key"
        message={`Tem certeza que deseja excluir a chave "${confirmDelete?.name}"? Esta ação não pode ser desfeita.`}
        variant="error"
        confirmLabel="Excluir"
        onConfirm={handleDelete}
      />

      <AlertDialog
        isOpen={!!confirmRevoke}
        onClose={() => setConfirmRevoke(null)}
        title="Revogar API Key"
        message={`Tem certeza que deseja revogar a chave "${confirmRevoke?.name}"? Ela não poderá mais ser usada para autenticação.`}
        variant="warning"
        confirmLabel="Revogar"
        onConfirm={handleRevoke}
      />

      <AlertDialog
        isOpen={!!confirmRegenerate}
        onClose={() => setConfirmRegenerate(null)}
        title="Regenerar API Key"
        message={`Regenerar criará uma nova chave para "${confirmRegenerate?.name}". A chave atual deixará de funcionar.`}
        variant="warning"
        confirmLabel="Regenerar"
        onConfirm={handleRegenerate}
      />
    </div>
  )
}
