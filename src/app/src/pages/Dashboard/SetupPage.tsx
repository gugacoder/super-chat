import { useState } from 'react'
import { Wrench, FolderSync, Server, Shield } from 'lucide-react'
import { SetupDocsSync } from '@/components/setup/SetupDocsSync'

type SetupSection = 'docs-sync'

/**
 * Pagina de Setup do Sistema
 * Acesso restrito via SETUP_ADMIN_EMAILS
 */
export function SetupPage() {
  const [activeSection, setActiveSection] = useState<SetupSection>('docs-sync')

  const menuItems: { id: SetupSection; label: string; icon: typeof FolderSync }[] = [
    { id: 'docs-sync', label: 'Docs Sync', icon: FolderSync },
  ]

  return (
    <div className="min-h-screen bg-surface-subtle">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-orange-600 dark:bg-orange-700 flex items-center justify-center shadow-md">
              <Wrench className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100">
                Setup do Sistema
              </h1>
              <p className="text-gray-600 dark:text-slate-400">
                Configuracoes administrativas do sistema
              </p>
            </div>
          </div>

          {/* Admin Badge */}
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 rounded-full text-sm">
            <Shield className="w-4 h-4" />
            Acesso restrito a administradores
          </div>
        </div>

        {/* Layout com Sidebar */}
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="w-56 flex-shrink-0">
            <nav className="bg-surface-elevated rounded-xl shadow-lg p-2 sticky top-24">
              {menuItems.map((item) => {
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
            {activeSection === 'docs-sync' && <SetupDocsSync />}
          </main>
        </div>
      </div>
    </div>
  )
}
