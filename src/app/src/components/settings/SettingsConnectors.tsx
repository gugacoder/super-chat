import { useState, useEffect, useCallback } from 'react'
import {
  Plug,
  ExternalLink,
  Check,
  X,
  RefreshCw,
  Trash2,
  Loader2,
  AlertCircle,
  Eye,
  EyeOff,
} from 'lucide-react'
import { useToast } from '@/components/ui/Toast'
import { AlertDialog } from '@/components/ui/AlertDialog'
import { Modal } from '@/components/ui/Modal'
import {
  listConnectors,
  connectConnector,
  disconnectConnector,
  testConnector,
} from '@/services/connectorsService'
import type { Connector, ConnectorTestResult } from '@/types/connectors'

// ============================================
// Connector Icons
// ============================================

const GitLabIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0 1 18.6 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.51L23 13.45a.84.84 0 0 1-.35.94z" />
  </svg>
)

const GitHubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const GenericIcon = ({ className }: { className?: string }) => (
  <Plug className={className} />
)

function ConnectorIcon({
  icon,
  className,
}: {
  icon: Connector['icon']
  className?: string
}) {
  switch (icon) {
    case 'gitlab':
      return <GitLabIcon className={className} />
    case 'github':
      return <GitHubIcon className={className} />
    default:
      return <GenericIcon className={className} />
  }
}

// ============================================
// Connector Card Component
// ============================================

interface ConnectorCardProps {
  connector: Connector
  onConnect: () => void
  onTest: () => void
  onDisconnect: () => void
  testing?: boolean
}

function ConnectorCard({
  connector,
  onConnect,
  onTest,
  onDisconnect,
  testing,
}: ConnectorCardProps) {
  const { connected, tokenSuffix, displayName, icon, description } = connector

  // Cores baseadas no tipo de connector (apenas para ícone/fundo, botão usa cor primária)
  const colors = {
    gitlab: {
      bg: connected ? 'bg-orange-100 dark:bg-orange-900/30' : 'bg-gray-100 dark:bg-surface-muted',
      icon: connected ? 'text-orange-600 dark:text-orange-400' : 'text-gray-400 dark:text-slate-500',
    },
    github: {
      bg: connected ? 'bg-gray-800 dark:bg-gray-700' : 'bg-gray-100 dark:bg-surface-muted',
      icon: connected ? 'text-white' : 'text-gray-400 dark:text-slate-500',
    },
    generic: {
      bg: connected ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-gray-100 dark:bg-surface-muted',
      icon: connected ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-slate-500',
    },
  }

  const color = colors[icon] || colors.generic

  return (
    <div className="bg-surface-elevated rounded-xl shadow-lg overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between">
          {/* Info */}
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color.bg}`}>
              <ConnectorIcon icon={icon} className={`w-7 h-7 ${color.icon}`} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100">
                  {displayName}
                </h3>
                {connected && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                    <Check className="w-3 h-3" />
                    Conectado
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
                {connected ? `Integração ativa com ${displayName}` : description}
              </p>
              {connected && tokenSuffix && (
                <p className="text-xs text-gray-400 dark:text-slate-500 mt-2 font-mono">
                  Token: {tokenSuffix}
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {connected ? (
              <>
                <button
                  onClick={onTest}
                  disabled={testing}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-slate-300 bg-gray-100 dark:bg-surface-muted hover:bg-interactive-hover rounded-lg transition-colors disabled:opacity-50"
                >
                  {testing ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <RefreshCw className="w-4 h-4" />
                  )}
                  Testar
                </button>
                <button
                  onClick={onConnect}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-slate-300 bg-gray-100 dark:bg-surface-muted hover:bg-interactive-hover rounded-lg transition-colors"
                >
                  Atualizar Token
                </button>
                <button
                  onClick={onDisconnect}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Desconectar
                </button>
              </>
            ) : (
              <button
                onClick={onConnect}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-lg transition-colors"
              >
                Conectar
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ============================================
// Main Component
// ============================================

/**
 * Componente de gestão de Conectores
 * Integração com serviços externos (GitLab, GitHub, etc.)
 */
export function SettingsConnectors() {
  const { showToast } = useToast()
  const [loading, setLoading] = useState(true)
  const [connectors, setConnectors] = useState<Connector[]>([])
  const [error, setError] = useState<string | null>(null)

  // Estados de ação (por connector)
  const [actionInProgress, setActionInProgress] = useState<{
    connector: string
    action: 'connecting' | 'testing' | 'disconnecting'
  } | null>(null)

  // Modal de conexão
  const [connectModal, setConnectModal] = useState<{
    isOpen: boolean
    connector: Connector | null
  }>({ isOpen: false, connector: null })
  const [token, setToken] = useState('')
  const [showToken, setShowToken] = useState(false)

  // Modal de resultado do teste
  const [testResult, setTestResult] = useState<{
    isOpen: boolean
    connector: Connector | null
    result: ConnectorTestResult | null
  }>({ isOpen: false, connector: null, result: null })

  // Confirmação de desconexão
  const [disconnectConfirm, setDisconnectConfirm] = useState<{
    isOpen: boolean
    connector: Connector | null
  }>({ isOpen: false, connector: null })

  // ============================================
  // Data Loading
  // ============================================

  const loadConnectors = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await listConnectors()
      console.log('[Connectors] Loaded:', data)
      setConnectors(data)
    } catch (err: any) {
      console.error('[Connectors] Error loading:', err)
      setError(err.message || 'Erro ao carregar conectores')
      showToast('error', err.message || 'Erro ao carregar conectores')
    } finally {
      setLoading(false)
    }
  }, [showToast])

  useEffect(() => {
    loadConnectors()
  }, [loadConnectors])

  // ============================================
  // Actions
  // ============================================

  const handleConnect = async () => {
    const connector = connectModal.connector
    if (!connector || !token.trim()) {
      showToast('error', 'Informe o Personal Access Token')
      return
    }

    try {
      setActionInProgress({ connector: connector.name, action: 'connecting' })
      await connectConnector(connector.name, token.trim())
      showToast('success', `${connector.displayName} conectado com sucesso`)
      setConnectModal({ isOpen: false, connector: null })
      setToken('')
      await loadConnectors()
    } catch (err: any) {
      showToast('error', err.message || `Erro ao conectar ${connector.displayName}`)
    } finally {
      setActionInProgress(null)
    }
  }

  const handleTest = async (connector: Connector) => {
    try {
      setActionInProgress({ connector: connector.name, action: 'testing' })
      const result = await testConnector(connector.name)
      setTestResult({ isOpen: true, connector, result })

      if (result.valid) {
        showToast('success', `Conexão válida: @${result.user || result.name}`)
      } else {
        showToast('warning', result.reason || 'Token inválido')
      }
    } catch (err: any) {
      showToast('error', err.message || `Erro ao testar conexão ${connector.displayName}`)
    } finally {
      setActionInProgress(null)
    }
  }

  const handleDisconnect = async () => {
    const connector = disconnectConfirm.connector
    if (!connector) return

    try {
      setActionInProgress({ connector: connector.name, action: 'disconnecting' })
      await disconnectConnector(connector.name)
      showToast('success', `${connector.displayName} desconectado`)
      setDisconnectConfirm({ isOpen: false, connector: null })
      await loadConnectors()
    } catch (err: any) {
      showToast('error', err.message || `Erro ao desconectar ${connector.displayName}`)
    } finally {
      setActionInProgress(null)
    }
  }

  // ============================================
  // Render
  // ============================================

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-indigo-600 dark:bg-indigo-700 flex items-center justify-center">
          <Plug className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-slate-100">Conectores</h2>
          <p className="text-sm text-gray-500 dark:text-slate-400">
            Integre com serviços externos
          </p>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="bg-surface-elevated rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-center gap-3 text-gray-500 dark:text-slate-400">
            <Loader2 className="w-5 h-5 animate-spin" />
            Carregando conectores...
          </div>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="bg-surface-elevated rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 text-red-600 dark:text-red-400">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
            <button
              onClick={loadConnectors}
              className="ml-auto text-sm text-primary hover:underline"
            >
              Tentar novamente
            </button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && connectors.length === 0 && (
        <div className="bg-surface-elevated rounded-xl shadow-lg p-8 text-center">
          <Plug className="w-12 h-12 mx-auto text-gray-400 dark:text-slate-500 mb-4" />
          <p className="text-gray-500 dark:text-slate-400">
            Nenhum conector disponível no momento.
          </p>
        </div>
      )}

      {/* Connectors List */}
      {!loading &&
        !error &&
        connectors.map((connector) => (
          <ConnectorCard
            key={connector.name}
            connector={connector}
            onConnect={() => setConnectModal({ isOpen: true, connector })}
            onTest={() => handleTest(connector)}
            onDisconnect={() => setDisconnectConfirm({ isOpen: true, connector })}
            testing={
              actionInProgress?.connector === connector.name &&
              actionInProgress?.action === 'testing'
            }
          />
        ))}

      {/* Connect Modal */}
      <Modal
        isOpen={connectModal.isOpen}
        onClose={() => {
          setConnectModal({ isOpen: false, connector: null })
          setToken('')
          setShowToken(false)
        }}
        title={
          connectModal.connector?.connected
            ? `Atualizar Token ${connectModal.connector?.displayName}`
            : `Conectar ${connectModal.connector?.displayName}`
        }
        size="md"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-slate-400">
            {connectModal.connector?.connected
              ? 'Insira o novo Personal Access Token para atualizar a conexão.'
              : `Insira seu Personal Access Token do ${connectModal.connector?.displayName} para conectar.`}
          </p>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">
              Personal Access Token
            </label>
            <div className="relative">
              <input
                type={showToken ? 'text' : 'password'}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder={
                  connectModal.connector?.name === 'gitlab'
                    ? 'glpat-xxxxxxxxxxxxxxxxxxxx'
                    : connectModal.connector?.name === 'github'
                      ? 'ghp_xxxxxxxxxxxxxxxxxxxx'
                      : 'Token de acesso'
                }
                className="w-full px-3 py-2 pr-10 border border-surface-border rounded-lg bg-white dark:bg-surface-muted text-gray-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent"
                autoFocus
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300 transition-colors"
                onMouseDown={() => setShowToken(true)}
                onMouseUp={() => setShowToken(false)}
                onMouseLeave={() => setShowToken(false)}
                onTouchStart={() => setShowToken(true)}
                onTouchEnd={() => setShowToken(false)}
                tabIndex={-1}
                title="Segurar para revelar"
              >
                {showToken ? (
                  <Eye className="w-5 h-5" />
                ) : (
                  <EyeOff className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {connectModal.connector?.helpUrl && (
            <a
              href={connectModal.connector.helpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Criar token no {connectModal.connector.displayName}
            </a>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-surface-border">
            <button
              onClick={() => {
                setConnectModal({ isOpen: false, connector: null })
                setToken('')
                setShowToken(false)
              }}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-slate-300 hover:bg-interactive-hover rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleConnect}
              disabled={
                (actionInProgress?.connector === connectModal.connector?.name &&
                  actionInProgress?.action === 'connecting') ||
                !token.trim()
              }
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-lg transition-colors disabled:opacity-50"
            >
              {actionInProgress?.connector === connectModal.connector?.name &&
                actionInProgress?.action === 'connecting' && (
                  <Loader2 className="w-4 h-4 animate-spin" />
                )}
              {connectModal.connector?.connected ? 'Atualizar' : 'Conectar'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Test Result Modal */}
      <Modal
        isOpen={testResult.isOpen}
        onClose={() => setTestResult({ isOpen: false, connector: null, result: null })}
        title="Resultado do Teste"
        size="sm"
      >
        {testResult.result && (
          <div className="space-y-4">
            {testResult.result.valid ? (
              <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
                <div>
                  <p className="font-medium text-green-800 dark:text-green-300">Conexão válida</p>
                  <p className="text-sm text-green-600 dark:text-green-400">
                    @{testResult.result.user || testResult.result.name}
                    {testResult.result.name &&
                      testResult.result.user &&
                      ` (${testResult.result.name})`}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <X className="w-8 h-8 text-red-600 dark:text-red-400" />
                <div>
                  <p className="font-medium text-red-800 dark:text-red-300">Token inválido</p>
                  <p className="text-sm text-red-600 dark:text-red-400">
                    {testResult.result.reason ||
                      'Verifique se o token está correto e não expirou.'}
                  </p>
                </div>
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setTestResult({ isOpen: false, connector: null, result: null })}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-slate-300 hover:bg-interactive-hover rounded-lg transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Disconnect Confirmation */}
      <AlertDialog
        isOpen={disconnectConfirm.isOpen}
        onClose={() => setDisconnectConfirm({ isOpen: false, connector: null })}
        title={`Desconectar ${disconnectConfirm.connector?.displayName}`}
        message={`Tem certeza que deseja desconectar o ${disconnectConfirm.connector?.displayName}? Você precisará reconectar para usar a integração novamente.`}
        variant="warning"
        confirmLabel={
          actionInProgress?.connector === disconnectConfirm.connector?.name &&
          actionInProgress?.action === 'disconnecting'
            ? 'Desconectando...'
            : 'Desconectar'
        }
        onConfirm={handleDisconnect}
      />
    </div>
  )
}
