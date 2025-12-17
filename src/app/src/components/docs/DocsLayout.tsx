/**
 * DocsLayout - Layout principal de 3 colunas para documentacao
 *
 * [Sidebar 280px] [Content flex-1] [RightPanel 280px]
 */

import { useDocs } from '@/hooks/useDocs'
import { DocsExplorer } from './DocsExplorer'
import { DocsContent } from './DocsContent'
import { DocsRightPanel } from './DocsRightPanel'
import { DocsBreadcrumb } from './DocsBreadcrumb'
import { DocsLibrarySelector } from './DocsLibrarySelector'
import { DocsDisambiguation } from './DocsDisambiguation'
import {
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

export function DocsLayout() {
  const {
    sidebarOpen,
    rightPanelOpen,
    toggleSidebar,
    toggleRightPanel,
    canGoBack,
    canGoForward,
    navigateBack,
    navigateForward,
    disambiguation,
    isLoadingTree,
  } = useDocs()

  return (
    <div className="flex h-screen lg:h-screen bg-white dark:bg-surface-base">
      {/* Sidebar */}
      <aside
        className={`
          ${sidebarOpen ? 'w-72' : 'w-0'}
          flex-shrink-0 transition-all duration-300 ease-in-out
          border-r border-gray-200 dark:border-slate-700
          overflow-hidden
        `}
      >
        <div className="w-72 h-full flex flex-col">
          {/* Library Selector */}
          <div className="p-3 border-b border-gray-200 dark:border-slate-700">
            <DocsLibrarySelector />
          </div>

          {/* Explorer */}
          <div className="flex-1 overflow-hidden">
            <DocsExplorer />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header Bar */}
        <header className="flex items-center gap-2 px-4 py-2 border-b border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-surface-subtle">
          {/* Sidebar Toggle */}
          <button
            onClick={toggleSidebar}
            className="p-1.5 rounded-md hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-500 dark:text-slate-400"
            title={sidebarOpen ? 'Fechar sidebar' : 'Abrir sidebar'}
          >
            {sidebarOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
          </button>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={navigateBack}
              disabled={!canGoBack}
              className="p-1.5 rounded-md hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-500 dark:text-slate-400 disabled:opacity-30 disabled:cursor-not-allowed"
              title="Voltar (Alt+Left)"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={navigateForward}
              disabled={!canGoForward}
              className="p-1.5 rounded-md hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-500 dark:text-slate-400 disabled:opacity-30 disabled:cursor-not-allowed"
              title="Avancar (Alt+Right)"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Breadcrumb */}
          <div className="flex-1 min-w-0">
            <DocsBreadcrumb />
          </div>

          {/* Right Panel Toggle */}
          <button
            onClick={toggleRightPanel}
            className="p-1.5 rounded-md hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-500 dark:text-slate-400"
            title={rightPanelOpen ? 'Fechar painel' : 'Abrir painel'}
          >
            {rightPanelOpen ? <PanelRightClose size={18} /> : <PanelRightOpen size={18} />}
          </button>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          {isLoadingTree ? (
            <div className="flex items-center justify-center h-full">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500" />
            </div>
          ) : (
            <DocsContent />
          )}
        </div>
      </main>

      {/* Right Panel */}
      <aside
        className={`
          ${rightPanelOpen ? 'w-72' : 'w-0'}
          flex-shrink-0 transition-all duration-300 ease-in-out
          border-l border-gray-200 dark:border-slate-700
          overflow-hidden
        `}
      >
        <div className="w-72 h-full">
          <DocsRightPanel />
        </div>
      </aside>

      {/* Disambiguation Modal */}
      {disambiguation && <DocsDisambiguation />}
    </div>
  )
}
