import { useState, useEffect } from 'react'
import { Settings, AlertCircle } from 'lucide-react'
// import { Map } from 'lucide-react'
import { useToast } from '@/components/admin/Toast'
// import { useJourneyProgress } from '@/hooks/useJourneyProgress'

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

export function SettingsPage() {
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [loading, setLoading] = useState(true)
  const { showToast } = useToast()
  // Sistema de jornada desativado temporariamente
  // const journeyProgress = useJourneyProgress()

  // Carregar permissões da API
  useEffect(() => {
    loadPermissions()
  }, [])

  const loadPermissions = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/query/permissions/all')
      const result = await response.json()

      if (!response.ok) {
        throw new Error('Falha ao carregar permissões')
      }

      // Transformar formato do backend para Permission[]
      const transformed: Permission[] = result.data.map((action: any) => ({
        collection: action.collection,
        action: action.method.toLowerCase() as 'create' | 'read' | 'update' | 'delete',
        enabled: action.granted
      }))

      setPermissions(transformed)
    } catch (error: any) {
      showToast('error', `Erro ao carregar permissões: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  // Salvar permissão individual (optimistic update)
  const handleTogglePermission = async (collection: string, action: string) => {
    // Obter valor atual
    const currentPerm = permissions.find(
      p => p.collection === collection && p.action === action
    )
    const newValue = !currentPerm?.enabled

    // Update otimista (UI responde imediatamente)
    setPermissions(prev =>
      prev.map(p =>
        p.collection === collection && p.action === action
          ? { ...p, enabled: newValue }
          : p
      )
    )

    try {
      // Salvar no backend
      await savePermissionToAPI(collection, action, newValue)

      // Sucesso
      showToast('success', 'Salvo com sucesso!')
    } catch (error: any) {
      // Erro: reverter mudança
      setPermissions(prev =>
        prev.map(p =>
          p.collection === collection && p.action === action
            ? { ...p, enabled: !newValue }
            : p
        )
      )
      showToast('error', `Erro ao salvar: ${error.message}`)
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-gray-600 dark:text-slate-400">Carregando permissões...</div>
      </div>
    )
  }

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

        {/* Seção Jornada de Descoberta - DESATIVADA TEMPORARIAMENTE */}
        {/* <div className="mt-8 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-blue-600 dark:bg-blue-700 flex items-center justify-center">
              <Map className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100">
                🗺️ Jornada de Descoberta
              </h2>
              <p className="text-sm text-gray-600 dark:text-slate-400">
                Acompanhe seu progresso na jornada de exploração
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-slate-400 mb-2">
                Progresso Atual
              </p>
              <div className="flex items-center gap-4">
                <div className="flex-1 h-2 bg-gray-200 dark:bg-slate-600 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: `${journeyProgress.completionPercentage}%` }}
                  />
                </div>
                <span className="text-lg font-bold text-primary">
                  {journeyProgress.completionPercentage}%
                </span>
              </div>
              <p className="text-xs text-gray-500 dark:text-slate-500 mt-2">
                {journeyProgress.progress.visitedPages.length} de 18 páginas visitadas
              </p>
            </div>

            <label className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-slate-700/50 rounded-lg cursor-pointer transition-colors">
              <span className="text-gray-700 dark:text-slate-300">Mostrar barra de progresso</span>
              <input
                type="checkbox"
                checked={journeyProgress.settings.showProgressBar}
                onChange={(e) => journeyProgress.updateSettings({ showProgressBar: e.target.checked })}
                className="w-5 h-5 rounded border-gray-300 dark:border-slate-600 text-primary focus:ring-2 focus:ring-primary cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-slate-700/50 rounded-lg cursor-pointer transition-colors">
              <span className="text-gray-700 dark:text-slate-300">Mostrar sugestões de próxima etapa</span>
              <input
                type="checkbox"
                checked={journeyProgress.settings.showNextStepWidget}
                onChange={(e) => journeyProgress.updateSettings({ showNextStepWidget: e.target.checked })}
                className="w-5 h-5 rounded border-gray-300 dark:border-slate-600 text-primary focus:ring-2 focus:ring-primary cursor-pointer"
              />
            </label>

            <button
              onClick={() => {
                if (confirm('Tem certeza que deseja reiniciar sua jornada? Todo o progresso será perdido.')) {
                  journeyProgress.resetJourney()
                  showToast('success', 'Jornada reiniciada com sucesso!')
                }
              }}
              className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              🔄 Reiniciar Jornada
            </button>
          </div>
        </div> */}
      </div>
    </div>
  )
}

/**
 * Salva permissão no backend via API
 */
async function savePermissionToAPI(collection: string, action: string, granted: boolean): Promise<void> {
  const response = await fetch('/api/query/permissions/update', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      collection,
      method: action.toUpperCase(),
      granted
    })
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || 'Falha ao salvar permissão')
  }

  console.log(`✅ Permissão salva: ${collection}.${action.toUpperCase()} = ${granted}`)
}
