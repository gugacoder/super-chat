import { useState, useEffect, useCallback } from 'react'
import {
  RefreshCw,
  CheckCircle2,
  XCircle,
  Clock,
  CloudOff,
  Loader2,
  Database,
  FolderSync,
  AlertCircle,
} from 'lucide-react'
import { useToast } from '@/components/ui/Toast'

interface SyncStatus {
  version: string
  lastSync: string | null
  syncStatus: 'synced' | 'pending' | 'failed' | 'never' | 'offline'
  generatedAt: string
  fileCount: number
  tagCount: number
}

interface SyncProgress {
  phase: 'idle' | 'checking' | 'downloading' | 'applying' | 'indexing' | 'done' | 'error'
  current: number
  total: number
  currentFile: string
  message: string
}

/**
 * Componente de configuracao de sincronizacao de docs
 * Mostra status atual, permite sync manual, exibe progresso
 */
export function SetupDocsSync() {
  const { showToast } = useToast()
  const [status, setStatus] = useState<SyncStatus | null>(null)
  const [progress, setProgress] = useState<SyncProgress | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSyncing, setIsSyncing] = useState(false)
  const [syncEnabled, setSyncEnabled] = useState(false)

  // Busca status inicial
  const fetchStatus = useCallback(async () => {
    try {
      const [statusRes, indexRes] = await Promise.all([
        fetch('/api/1/docs/sync/status', { credentials: 'include' }),
        fetch('/api/1/docs/index/status', { credentials: 'include' }),
      ])

      if (statusRes.ok) {
        const statusData = await statusRes.json()
        setSyncEnabled(statusData.data?.enabled ?? false)
      }

      if (indexRes.ok) {
        const indexData = await indexRes.json()
        setStatus(indexData.data)
      }
    } catch (error) {
      console.error('Failed to fetch sync status:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Polling de progresso durante sync
  const fetchProgress = useCallback(async () => {
    try {
      const res = await fetch('/api/1/docs/sync/progress', { credentials: 'include' })
      if (res.ok) {
        const data = await res.json()
        setProgress(data.data)
        return data.data
      }
    } catch (error) {
      console.error('Failed to fetch sync progress:', error)
    }
    return null
  }, [])

  // Inicia sincronizacao
  const handleSync = async (force = false) => {
    try {
      setIsSyncing(true)
      setProgress({
        phase: 'checking',
        current: 0,
        total: 0,
        currentFile: '',
        message: 'Iniciando sincronizacao...',
      })

      const res = await fetch('/api/1/docs/sync/trigger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ force }),
      })

      const data = await res.json()

      if (data.data?.status === 'not_needed') {
        showToast('info', 'Documentacao ja esta atualizada')
        setProgress(null)
        setIsSyncing(false)
        return
      }

      if (data.data?.status === 'already_running') {
        showToast('info', 'Sincronizacao ja esta em andamento')
      }

      // Poll progress
      const pollInterval = setInterval(async () => {
        const prog = await fetchProgress()
        if (prog?.phase === 'done' || prog?.phase === 'error' || prog?.phase === 'idle') {
          clearInterval(pollInterval)
          setIsSyncing(false)
          await fetchStatus()

          if (prog?.phase === 'done') {
            showToast('success', 'Sincronizacao concluida com sucesso!')
          } else if (prog?.phase === 'error') {
            showToast('error', prog.message || 'Erro durante sincronizacao')
          }
        }
      }, 1000)
    } catch (error) {
      console.error('Failed to trigger sync:', error)
      showToast('error', 'Falha ao iniciar sincronizacao')
      setIsSyncing(false)
      setProgress(null)
    }
  }

  // Reconstroi indice local
  const handleRebuildIndex = async () => {
    try {
      setIsLoading(true)
      const res = await fetch('/api/1/docs/index/rebuild', {
        method: 'POST',
        credentials: 'include',
      })

      if (res.ok) {
        const data = await res.json()
        showToast(
          'success',
          `Indice reconstruido: ${data.data?.filesIndexed} arquivos em ${data.data?.duration}ms`
        )
        await fetchStatus()
      } else {
        showToast('error', 'Falha ao reconstruir indice')
      }
    } catch (error) {
      console.error('Failed to rebuild index:', error)
      showToast('error', 'Erro ao reconstruir indice')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchStatus()
  }, [fetchStatus])

  // Status icon component
  const StatusIcon = ({ syncStatus }: { syncStatus: string }) => {
    switch (syncStatus) {
      case 'synced':
        return <CheckCircle2 className="w-5 h-5 text-semantic-success" />
      case 'pending':
        return <Clock className="w-5 h-5 text-semantic-warning" />
      case 'failed':
        return <XCircle className="w-5 h-5 text-semantic-error" />
      case 'offline':
        return <CloudOff className="w-5 h-5 text-gray-400" />
      default:
        return <AlertCircle className="w-5 h-5 text-gray-400" />
    }
  }

  const statusLabel: Record<string, string> = {
    synced: 'Sincronizado',
    pending: 'Pendente',
    failed: 'Falhou',
    offline: 'Offline',
    never: 'Nunca sincronizado',
  }

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return 'Nunca'
    return new Date(dateStr).toLocaleString('pt-BR')
  }

  if (isLoading) {
    return (
      <div className="bg-surface-elevated rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface-elevated rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-surface-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-600 dark:bg-blue-700 flex items-center justify-center">
            <FolderSync className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
              Sincronizacao de Documentacao
            </h2>
            <p className="text-sm text-gray-500 dark:text-slate-400">
              Gerenciar sincronizacao com repositorio remoto
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Status Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Status */}
          <div className="p-4 bg-gray-50 dark:bg-surface-muted/50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <StatusIcon syncStatus={status?.syncStatus || 'never'} />
              <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                Status
              </span>
            </div>
            <p className="text-lg font-semibold text-gray-900 dark:text-slate-100">
              {statusLabel[status?.syncStatus || 'never']}
            </p>
          </div>

          {/* Last Sync */}
          <div className="p-4 bg-gray-50 dark:bg-surface-muted/50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                Ultima Sincronizacao
              </span>
            </div>
            <p className="text-lg font-semibold text-gray-900 dark:text-slate-100">
              {formatDate(status?.lastSync ?? null)}
            </p>
          </div>

          {/* Files Count */}
          <div className="p-4 bg-gray-50 dark:bg-surface-muted/50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-5 h-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                Arquivos Indexados
              </span>
            </div>
            <p className="text-lg font-semibold text-gray-900 dark:text-slate-100">
              {status?.fileCount ?? 0} arquivos
            </p>
            <p className="text-xs text-gray-500 dark:text-slate-500">
              {status?.tagCount ?? 0} tags
            </p>
          </div>
        </div>

        {/* Version Info */}
        {status?.version && (
          <div className="text-sm text-gray-500 dark:text-slate-400">
            Versao: <code className="bg-gray-100 dark:bg-surface-muted px-1.5 py-0.5 rounded text-xs">
              {status.version.substring(0, 12)}
            </code>
          </div>
        )}

        {/* Progress Bar */}
        {isSyncing && progress && (
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-2 mb-2">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                {progress.message || 'Sincronizando...'}
              </span>
            </div>
            {progress.total > 0 && (
              <>
                <div className="h-2 bg-blue-200 dark:bg-blue-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-300"
                    style={{ width: `${(progress.current / progress.total) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1 text-xs text-blue-600 dark:text-blue-400">
                  <span>{progress.currentFile}</span>
                  <span>{progress.current}/{progress.total}</span>
                </div>
              </>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-3 pt-4 border-t border-surface-border">
          {syncEnabled ? (
            <>
              <button
                onClick={() => handleSync(false)}
                disabled={isSyncing}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg text-sm font-medium transition-colors"
              >
                {isSyncing ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <RefreshCw className="w-4 h-4" />
                )}
                {isSyncing ? 'Sincronizando...' : 'Sincronizar Agora'}
              </button>

              <button
                onClick={() => handleSync(true)}
                disabled={isSyncing}
                className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 disabled:bg-amber-400 text-white rounded-lg text-sm font-medium transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Forcar Sync Completo
              </button>
            </>
          ) : (
            <div className="text-sm text-gray-500 dark:text-slate-400 flex items-center gap-2">
              <CloudOff className="w-4 h-4" />
              Sincronizacao com backbone desabilitada (DOCS_SYNC_ENABLED=false)
            </div>
          )}

          <button
            onClick={handleRebuildIndex}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-surface-muted hover:bg-gray-200 dark:hover:bg-surface-elevated text-gray-700 dark:text-slate-300 rounded-lg text-sm font-medium transition-colors"
          >
            <Database className="w-4 h-4" />
            Reconstruir Indice Local
          </button>
        </div>
      </div>
    </div>
  )
}
