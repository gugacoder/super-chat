/**
 * DocsRightPanel - Painel direito com TOC, Links e Pesquisa
 */

import { useState } from 'react'
import { useDocs } from '@/hooks/useDocs'
import { DocsTOC } from './DocsTOC'
import { DocsConnections } from './DocsConnections'
import { DocsSearchPanel } from './DocsSearchPanel'
import { List, Link2, Search } from 'lucide-react'

type TabType = 'toc' | 'connections' | 'search'

export function DocsRightPanel() {
  const { outboundLinks, backlinks } = useDocs()
  const [activeTab, setActiveTab] = useState<TabType>('toc')

  const connectionsCount = outboundLinks.length + backlinks.length

  return (
    <div className="h-full flex flex-col bg-white dark:bg-surface-base">
      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-slate-700">
        <button
          onClick={() => setActiveTab('toc')}
          className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-2.5 text-sm font-medium transition-colors relative ${
            activeTab === 'toc'
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-300'
          }`}
          title="Indice"
        >
          <List size={16} />
          <span className="hidden xl:inline">Indice</span>
          {activeTab === 'toc' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('connections')}
          className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-2.5 text-sm font-medium transition-colors relative ${
            activeTab === 'connections'
              ? 'text-blue-600 dark:text-blue-400'
              : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-300'
          }`}
          title="Links"
        >
          <Link2 size={16} />
          <span className="hidden xl:inline">Links</span>
          {connectionsCount > 0 && (
            <span className="text-xs bg-gray-100 dark:bg-slate-800 px-1 py-0.5 rounded-full ml-1">
              {connectionsCount}
            </span>
          )}
          {activeTab === 'connections' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('search')}
          className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-2.5 text-sm font-medium transition-colors relative ${
            activeTab === 'search'
              ? 'text-purple-600 dark:text-purple-400'
              : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-300'
          }`}
          title="Buscar"
        >
          <Search size={16} />
          <span className="hidden xl:inline">Buscar</span>
          {activeTab === 'search' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {activeTab === 'toc' ? (
          <DocsTOC />
        ) : activeTab === 'connections' ? (
          <DocsConnections />
        ) : (
          <DocsSearchPanel />
        )}
      </div>
    </div>
  )
}
