import { useContext, useState } from 'react'
import { Settings, Moon, Sun, Map, RotateCcw, List, Key, Palette, Plug } from 'lucide-react'
import { useToast } from '@/components/ui/Toast'
import { useTheme } from '@/contexts/ThemeContext'
import { JourneyProgressContext } from '@/contexts/JourneyProgressContext'
import { AlertDialog } from '@/components/ui/AlertDialog'
import { JourneyIndexModal } from '@/components/journey/JourneyIndexModal'
import { SettingsApiKeys } from '@/components/settings/SettingsApiKeys'
import { SettingsConnectors } from '@/components/settings/SettingsConnectors'
import { JOURNEY_ENABLED } from '@/lib/featureFlags'
import type { JourneyProgressContextType } from '@/types/journey'

type SettingsSection = 'geral' | 'api-keys' | 'conectores' | 'jornada'

/**
 * Página de Configurações com sidebar de navegação
 */
export function SettingsPage() {
  const { showToast } = useToast()
  const { theme, toggleTheme } = useTheme()
  const [showResetConfirm, setShowResetConfirm] = useState(false)
  const [showIndexModal, setShowIndexModal] = useState(false)
  const [activeSection, setActiveSection] = useState<SettingsSection>('geral')

  // Sistema de jornada
  const journeyContext = useContext(JourneyProgressContext) as JourneyProgressContextType | null

  // Feature flags
  const connectorsEnabled = import.meta.env.VITE_CONNECTORS_ENABLED === 'true'

  // Menu items
  const menuItems: { id: SettingsSection; label: string; icon: typeof Settings; show?: boolean }[] = [
    { id: 'geral', label: 'Geral', icon: Palette },
    { id: 'api-keys', label: 'API Keys', icon: Key },
    { id: 'conectores', label: 'Conectores', icon: Plug, show: connectorsEnabled },
    { id: 'jornada', label: 'Jornada', icon: Map, show: JOURNEY_ENABLED },
  ]

  return (
    <div className="min-h-screen bg-surface-subtle">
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
                Gerencie as configurações do sistema
              </p>
            </div>
          </div>
        </div>

        {/* Layout com Sidebar */}
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="w-56 flex-shrink-0">
            <nav className="bg-surface-elevated rounded-xl shadow-lg p-2 sticky top-24">
              {menuItems.filter(item => item.show !== false).map((item) => {
                const Icon = item.icon
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                      isActive
                        ? 'bg-interactive-selected text-primary'
                        : 'text-gray-700 dark:text-slate-300 hover:bg-interactive-hover'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : ''}`} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                )
              })}
            </nav>
          </aside>

          {/* Content */}
          <main className="flex-1 min-w-0">
            {/* Seção Geral (Tema) */}
            {activeSection === 'geral' && (
              <div className="bg-surface-elevated rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-600 dark:bg-indigo-700 flex items-center justify-center">
                      {theme === 'dark' ? (
                        <Moon className="w-5 h-5 text-white" />
                      ) : (
                        <Sun className="w-5 h-5 text-white" />
                      )}
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
                        Aparência
                      </h2>
                      <p className="text-sm text-gray-500 dark:text-slate-400">
                        Tema {theme === 'dark' ? 'escuro' : 'claro'}
                      </p>
                    </div>
                  </div>

                  {/* Segmented Control */}
                  <div className="flex bg-gray-100 dark:bg-surface-muted p-1 rounded-lg">
                    <button
                      onClick={() => theme === 'dark' && toggleTheme()}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                        theme === 'light'
                          ? 'bg-white dark:bg-surface-elevated text-indigo-600 dark:text-indigo-400 shadow-sm'
                          : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-300'
                      }`}
                      aria-label="Tema claro"
                    >
                      <Sun className="w-4 h-4" />
                      <span className="hidden sm:inline">Claro</span>
                    </button>
                    <button
                      onClick={() => theme === 'light' && toggleTheme()}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                        theme === 'dark'
                          ? 'bg-white dark:bg-surface-elevated text-indigo-600 dark:text-indigo-400 shadow-sm'
                          : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-300'
                      }`}
                      aria-label="Tema escuro"
                    >
                      <Moon className="w-4 h-4" />
                      <span className="hidden sm:inline">Escuro</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Seção API Keys */}
            {activeSection === 'api-keys' && (
              <SettingsApiKeys />
            )}

            {/* Seção Conectores */}
            {activeSection === 'conectores' && connectorsEnabled && (
              <SettingsConnectors />
            )}

            {/* Seção Jornada */}
            {activeSection === 'jornada' && JOURNEY_ENABLED && journeyContext && (
              <div className="bg-surface-elevated rounded-xl shadow-lg overflow-hidden">
                {/* Header */}
                <div className="px-6 py-4 border-b border-surface-border">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-600 dark:bg-blue-700 flex items-center justify-center">
                      <Map className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
                        Jornada de Descoberta
                      </h2>
                      <p className="text-sm text-gray-500 dark:text-slate-400">
                        Progresso na exploração do sistema
                      </p>
                    </div>
                  </div>
                </div>

                {/* Conteúdo */}
                <div className="p-6 space-y-6">
                  {/* Card de Progresso */}
                  <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-surface-muted/50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                          Progresso
                        </span>
                        <span className="text-sm font-semibold text-semantic-info">
                          {journeyContext.completionPercentage}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 dark:bg-surface-elevated rounded-full overflow-hidden">
                        <div
                          className="h-full bg-semantic-info transition-all duration-500"
                          style={{ width: `${journeyContext.completionPercentage}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-500 dark:text-slate-500 mt-2">
                        {journeyContext.progress.visitedPages.length} de {journeyContext.steps.length} etapas
                        {journeyContext.currentPhase === 'completo' ? (
                          <span className="text-semantic-success ml-1">— Completa!</span>
                        ) : (
                          <span className="ml-1">— Em progresso</span>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Ações */}
                  <div className="pt-4 border-t border-surface-border flex items-center gap-4">
                    <button
                      onClick={() => setShowIndexModal(true)}
                      className="inline-flex items-center gap-1.5 text-sm text-semantic-info hover:text-semantic-info-hover transition-colors"
                    >
                      <List className="w-3.5 h-3.5" />
                      Ver índice da jornada
                    </button>
                    <button
                      onClick={() => setShowResetConfirm(true)}
                      className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-slate-400 hover:text-semantic-error transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reiniciar jornada
                    </button>
                  </div>
                </div>

                {/* AlertDialog para confirmação de reset */}
                <AlertDialog
                  isOpen={showResetConfirm}
                  onClose={() => setShowResetConfirm(false)}
                  title="Reiniciar Jornada"
                  message="Tem certeza que deseja reiniciar sua jornada? Todo o progresso será perdido."
                  variant="warning"
                  onConfirm={() => {
                    journeyContext.resetJourney()
                    showToast('success', 'Jornada reiniciada com sucesso!')
                    setShowResetConfirm(false)
                  }}
                />

                {/* Modal do Índice da Jornada */}
                <JourneyIndexModal
                  isOpen={showIndexModal}
                  onClose={() => setShowIndexModal(false)}
                />
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
