import { useState, useEffect } from 'react'
import { Settings, AlertCircle, CheckCircle } from 'lucide-react'
import actionsData from '@/model/actions.json'

/**
 * Página de Configurações - Gerenciamento de Permissões
 * Exibe tabela de permissões CRUD por coleção
 * Salva automaticamente a cada clique (optimistic update)
 */

interface Permission {
  collection: string
  action: 'create' | 'read' | 'update' | 'delete'
  enabled: boolean
}

interface SaveStatus {
  type: 'idle' | 'saving' | 'success' | 'error'
  message?: string
}

export function SettingsPage() {
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [saveStatus, setSaveStatus] = useState<SaveStatus>({ type: 'idle' })

  // Carregar permissões do JSON
  useEffect(() => {
    setPermissions(actionsData.permissions as Permission[])
  }, [])

  // Salvar permissão individual (optimistic update)
  const handleTogglePermission = async (collection: string, action: string) => {
    // Update otimista (UI responde imediatamente)
    setPermissions(prev =>
      prev.map(p =>
        p.collection === collection && p.action === action
          ? { ...p, enabled: !p.enabled }
          : p
      )
    )

    // Indicador de salvamento
    setSaveStatus({ type: 'saving', message: 'Salvando...' })

    try {
      // Simular chamada API (substituir por chamada real)
      await savePermissionToAPI(collection, action)

      // Sucesso
      setSaveStatus({ type: 'success', message: 'Salvo com sucesso!' })
      setTimeout(() => setSaveStatus({ type: 'idle' }), 2000)
    } catch (error) {
      // Erro: reverter mudança
      setPermissions(prev =>
        prev.map(p =>
          p.collection === collection && p.action === action
            ? { ...p, enabled: !p.enabled }
            : p
        )
      )
      setSaveStatus({ type: 'error', message: 'Erro ao salvar. Tente novamente.' })
      setTimeout(() => setSaveStatus({ type: 'idle' }), 3000)
    }
  }

  // Agrupar permissões por coleção
  const groupedPermissions = permissions.reduce((acc, perm) => {
    if (!acc[perm.collection]) {
      acc[perm.collection] = []
    }
    acc[perm.collection].push(perm)
    return acc
  }, {} as Record<string, Permission[]>)

  // Ordenar coleções alfabeticamente
  const sortedCollections = Object.keys(groupedPermissions).sort()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-purple-600 dark:bg-purple-700 flex items-center justify-center shadow-md">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100">
                Configurações
              </h1>
              <p className="text-gray-600 dark:text-slate-400">
                Gerenciamento de permissões de acesso
              </p>
            </div>
          </div>
        </div>

        {/* Save Status */}
        {saveStatus.type !== 'idle' && (
          <div
            className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
              saveStatus.type === 'saving'
                ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                : saveStatus.type === 'success'
                ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
            }`}
          >
            {saveStatus.type === 'saving' && (
              <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            )}
            {saveStatus.type === 'success' && <CheckCircle className="w-5 h-5" />}
            {saveStatus.type === 'error' && <AlertCircle className="w-5 h-5" />}
            <span className="font-medium">{saveStatus.message}</span>
          </div>
        )}

        {/* Permissions Table */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 dark:bg-slate-700 border-b border-gray-200 dark:border-slate-600">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-slate-100">
                    Coleção
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900 dark:text-slate-100">
                    Criar
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900 dark:text-slate-100">
                    Ler
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900 dark:text-slate-100">
                    Editar
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900 dark:text-slate-100">
                    Deletar
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedCollections.map((collection, idx) => {
                  const perms = groupedPermissions[collection]
                  const createPerm = perms.find(p => p.action === 'create')
                  const readPerm = perms.find(p => p.action === 'read')
                  const updatePerm = perms.find(p => p.action === 'update')
                  const deletePerm = perms.find(p => p.action === 'delete')

                  return (
                    <tr
                      key={collection}
                      className={`border-b border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors ${
                        idx % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-gray-50/50 dark:bg-slate-800/50'
                      }`}
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-slate-100 capitalize">
                        {collection.replace(/_/g, ' ')}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <input
                          type="checkbox"
                          checked={createPerm?.enabled ?? false}
                          onChange={() => handleTogglePermission(collection, 'create')}
                          className="w-5 h-5 rounded border-gray-300 dark:border-slate-600 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                        />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <input
                          type="checkbox"
                          checked={readPerm?.enabled ?? false}
                          onChange={() => handleTogglePermission(collection, 'read')}
                          className="w-5 h-5 rounded border-gray-300 dark:border-slate-600 text-green-600 focus:ring-2 focus:ring-green-500 cursor-pointer"
                        />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <input
                          type="checkbox"
                          checked={updatePerm?.enabled ?? false}
                          onChange={() => handleTogglePermission(collection, 'update')}
                          className="w-5 h-5 rounded border-gray-300 dark:border-slate-600 text-yellow-600 focus:ring-2 focus:ring-yellow-500 cursor-pointer"
                        />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <input
                          type="checkbox"
                          checked={deletePerm?.enabled ?? false}
                          onChange={() => handleTogglePermission(collection, 'delete')}
                          className="w-5 h-5 rounded border-gray-300 dark:border-slate-600 text-red-600 focus:ring-2 focus:ring-red-500 cursor-pointer"
                        />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info */}
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-blue-700 dark:text-blue-300">
              <p className="font-semibold mb-1">ℹ️ Salvamento Automático</p>
              <p>
                As permissões são salvas automaticamente ao clicar em cada checkbox.
                Em caso de erro, a alteração será revertida automaticamente.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// API Helper (substituir por chamada real)
async function savePermissionToAPI(collection: string, action: string): Promise<void> {
  // Simular delay de rede
  await new Promise(resolve => setTimeout(resolve, 500))

  // Simular erro aleatório (5% de chance)
  if (Math.random() < 0.05) {
    throw new Error('Network error')
  }

  // Aqui você faria:
  // await api.updatePermission(collection, action, enabled)
  console.log(`Permissão atualizada: ${collection}.${action}`)
}
