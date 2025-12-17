/**
 * DocsLayout - Layout principal do explorador de documentação
 * Conteúdo à esquerda, RightPanel à direita (como no Chat)
 */

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { DocsRightPanel } from './DocsRightPanel'
import { DocsContent } from './DocsContent'
import { DocsDisambiguationInline } from './DocsDisambiguationInline'
import { useDocs } from '@/hooks/useDocs'

export function DocsLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { disambiguation, selectDisambiguation } = useDocs()

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-gray-50 dark:bg-surface-subtle">
      {/* Main content - à esquerda */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <div className="lg:hidden flex items-center gap-2 p-4 border-b border-surface-border bg-surface-base">
          <span className="font-medium text-gray-900 dark:text-slate-100 flex-1">
            Documentação
          </span>
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-lg hover:bg-interactive-hover transition-colors"
          >
            <Menu className="w-5 h-5 text-gray-600 dark:text-slate-400" />
          </button>
        </div>

        {/* Content area */}
        <div className="flex-1 min-h-0 bg-surface-base overflow-auto">
          {/* Se há desambiguação, mostra inline em vez do conteúdo */}
          {disambiguation ? (
            <DocsDisambiguationInline
              target={disambiguation.target}
              options={disambiguation.options}
              onSelect={selectDisambiguation}
            />
          ) : (
            <DocsContent />
          )}
        </div>
      </main>

      {/* Right Panel - Desktop */}
      <div className="hidden lg:flex">
        <DocsRightPanel />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-50 w-80 lg:hidden">
            <div className="h-full bg-surface-base shadow-xl">
              <div className="flex items-center justify-between p-4 border-b border-surface-border">
                <span className="font-semibold text-gray-900 dark:text-slate-100">
                  Navegação
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-interactive-hover transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600 dark:text-slate-400" />
                </button>
              </div>
              <DocsRightPanel />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
