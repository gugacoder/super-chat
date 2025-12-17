/**
 * DocsRightPanel - Sidebar direita com tabs (Explorador | Historico)
 * Layout: barra de icones colapsada, expande via hover ou click
 * Baseado no RightPanel do chat
 */

import { useState, useEffect, useRef } from 'react'
import { FolderTree, History, X, Search, Pin, Loader2 } from 'lucide-react'
import { useDocs } from '@/hooks/useDocs'
import { DocsFolderBrowser } from './DocsFolderBrowser'
import { DocsHistory } from './DocsHistory'
import { DocsLibraryTabs } from './DocsLibraryTabs'

type TabType = 'explorer' | 'history'

const DOCS_RIGHT_PANEL_OPEN_KEY = 'superchat:docsRightPanel:open'

export function DocsRightPanel() {
  const [isOpen, setIsOpen] = useState(() => {
    const saved = localStorage.getItem(DOCS_RIGHT_PANEL_OPEN_KEY)
    return saved !== null ? saved === 'true' : false
  })
  const [isHoverOpen, setIsHoverOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<TabType>('explorer')

  // Estado de pesquisa
  const [searchQuery, setSearchQuery] = useState('')
  const debounceRef = useRef<NodeJS.Timeout>()
  const searchInputRef = useRef<HTMLInputElement>(null)

  const {
    search,
    clearSearch,
    searchResults,
    isSearching,
    loadDoc,
  } = useDocs()

  // Debounce da busca
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    if (searchQuery.length >= 2) {
      debounceRef.current = setTimeout(() => {
        search(searchQuery)
      }, 300)
    } else if (searchQuery.length === 0) {
      clearSearch()
    }

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [searchQuery, search, clearSearch])

  // Persist open state to localStorage
  useEffect(() => {
    localStorage.setItem(DOCS_RIGHT_PANEL_OPEN_KEY, String(isOpen))
  }, [isOpen])

  // Handlers para click (expansao permanente)
  const handleOpenTab = (tab: TabType) => {
    setActiveTab(tab)
    setIsOpen(true)
    setIsHoverOpen(false)
  }

  // Handlers para hover (expansao temporaria)
  const handleMouseEnterCollapsed = (tab: TabType) => {
    if (!isOpen) {
      setActiveTab(tab)
      setIsHoverOpen(true)
    }
  }

  const handleMouseLeavePanel = () => {
    if (isHoverOpen && !isOpen) {
      setIsHoverOpen(false)
    }
  }

  // Fecha o painel hover ao clicar em um item
  const closeHoverPanel = () => {
    if (isHoverOpen) {
      setIsHoverOpen(false)
    }
  }

  // Handler para abrir busca
  const handleOpenSearch = () => {
    setActiveTab('explorer')
    setIsOpen(true)
    setIsHoverOpen(false)
    // Foca no input apos abrir
    setTimeout(() => {
      searchInputRef.current?.focus()
    }, 100)
  }

  // Handler para resultado da busca
  const handleSearchResultClick = (folder: string, filename: string) => {
    loadDoc(folder, filename)
    closeHoverPanel()
    setSearchQuery('')
    clearSearch()
  }

  // Determina se o painel deve estar visualmente aberto
  const isPanelExpanded = isOpen || isHoverOpen

  // Barra de icones (sempre visivel quando colapsado ou em hover mode)
  const IconBar = () => (
    <div className="flex-shrink-0 flex flex-col items-center py-4 px-2 gap-2
                    bg-surface-base border-l border-surface-border">
      {/* Search - primeiro icone quando colapsado */}
      <button
        onClick={handleOpenSearch}
        onMouseEnter={() => handleMouseEnterCollapsed('explorer')}
        className={`p-2 rounded-lg hover:bg-interactive-hover
                   transition-colors ${isHoverOpen && activeTab === 'explorer'
                     ? 'text-primary dark:text-primary-light bg-interactive-hover'
                     : 'text-gray-600 dark:text-slate-400'}`}
        title="Pesquisar documentos"
      >
        <Search className="w-5 h-5" />
      </button>
      {/* Explorer */}
      <button
        onClick={() => handleOpenTab('explorer')}
        onMouseEnter={() => handleMouseEnterCollapsed('explorer')}
        className={`p-2 rounded-lg hover:bg-interactive-hover
                   transition-colors ${isHoverOpen && activeTab === 'explorer'
                     ? 'text-emerald-600 dark:text-emerald-400 bg-interactive-hover'
                     : 'text-gray-600 dark:text-slate-400'}`}
        title="Explorador de documentos"
      >
        <FolderTree className="w-5 h-5" />
      </button>
      {/* History */}
      <button
        onClick={() => handleOpenTab('history')}
        onMouseEnter={() => handleMouseEnterCollapsed('history')}
        className={`p-2 rounded-lg hover:bg-interactive-hover
                   transition-colors ${isHoverOpen && activeTab === 'history'
                     ? 'text-blue-600 dark:text-blue-400 bg-interactive-hover'
                     : 'text-gray-600 dark:text-slate-400'}`}
        title="Historico de navegacao"
      >
        <History className="w-5 h-5" />
      </button>
    </div>
  )

  // === Estado Fechado: apenas barra de icones ===
  if (!isPanelExpanded) {
    return <IconBar />
  }

  // Conteudo do painel - JSX reutilizavel (nao usar funcao inline para evitar perda de foco)
  const panelContent = (
    <>
      {/* Header */}
      <div className="flex-shrink-0 p-3 border-b border-surface-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {activeTab === 'explorer' ? (
              <FolderTree className="w-4 h-4 text-emerald-500" />
            ) : (
              <History className="w-4 h-4 text-blue-500" />
            )}
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
              {activeTab === 'explorer' ? 'Explorador' : 'Historico'}
            </h3>
          </div>
          <div className="flex items-center gap-1">
            {isHoverOpen && !isOpen ? (
              // Modo hover: mostrar pin para fixar
              <button
                onClick={() => handleOpenTab(activeTab)}
                className="p-1.5 hover:bg-interactive-hover rounded transition-colors"
                title="Fixar painel"
              >
                <Pin className="w-4 h-4 text-gray-500 dark:text-slate-400" />
              </button>
            ) : (
              // Modo fixo: mostrar X para fechar
              <button
                onClick={() => {
                  setIsOpen(false)
                  setIsHoverOpen(false)
                }}
                className="p-1.5 hover:bg-interactive-hover rounded transition-colors"
                title="Fechar painel"
              >
                <X className="w-4 h-4 text-gray-500 dark:text-slate-400" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Library Tabs */}
      <DocsLibraryTabs />

      {/* Caixa de Pesquisa - sempre visivel quando expandido */}
      <div className="flex-shrink-0 px-3 py-2 border-b border-surface-border">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Pesquisar documentos..."
            className="w-full pl-8 pr-8 py-1.5 text-sm rounded-md
                       border border-surface-border
                       bg-surface-elevated
                       text-gray-900 dark:text-white
                       placeholder-gray-400 dark:placeholder-slate-500
                       focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
                       transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('')
                clearSearch()
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2
                         p-0.5 rounded hover:bg-interactive-hover
                         text-gray-400 hover:text-gray-600 dark:hover:text-slate-300
                         transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Resultados da busca (se houver) */}
      {searchQuery.length >= 2 && (
        <div className="flex-shrink-0 border-b border-surface-border max-h-64 overflow-y-auto">
          {isSearching ? (
            <div className="flex items-center justify-center py-4">
              <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
            </div>
          ) : searchResults.length === 0 ? (
            <div className="py-4 px-3 text-center text-sm text-gray-500 dark:text-slate-400">
              Nenhum resultado para "{searchQuery}"
            </div>
          ) : (
            <div className="py-1">
              <div className="px-3 py-1 text-xs text-gray-400 dark:text-slate-500">
                {searchResults.length} resultado{searchResults.length !== 1 ? 's' : ''}
              </div>
              {searchResults.map((result) => (
                <button
                  key={`${result.folder}/${result.filename}`}
                  onClick={() => handleSearchResultClick(result.folder, result.filename)}
                  className="w-full text-left px-3 py-2 hover:bg-interactive-hover transition-colors"
                >
                  <div className="text-sm font-medium text-gray-900 dark:text-slate-100 truncate">
                    {result.title}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                    {result.excerpt}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tabs */}
      <div className="flex-shrink-0 flex border-b border-surface-border">
        <button
          onClick={() => setActiveTab('explorer')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors relative
            ${activeTab === 'explorer'
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-300'
            }`}
        >
          <FolderTree className="w-4 h-4" />
          <span>Explorador</span>
          {activeTab === 'explorer' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors relative
            ${activeTab === 'history'
              ? 'text-blue-600 dark:text-blue-400'
              : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-300'
            }`}
        >
          <History className="w-4 h-4" />
          <span>Historico</span>
          {activeTab === 'history' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
          )}
        </button>
      </div>

      {/* Conteudo */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {activeTab === 'explorer' ? (
          // Tab Explorador - navegador de pastas
          <DocsFolderBrowser onSelectItem={closeHoverPanel} />
        ) : (
          // Tab Historico
          <div className="flex-1 overflow-y-auto">
            <DocsHistory onSelectItem={closeHoverPanel} />
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 p-3 border-t border-surface-border">
        <p className="text-xs text-gray-400 dark:text-slate-500 text-center">
          {activeTab === 'explorer'
            ? 'Navegue pela documentacao'
            : 'Documentos visitados recentemente'
          }
        </p>
      </div>
    </>
  )

  // === Estado Hover: barra de icones + painel flutuante ===
  if (isHoverOpen && !isOpen) {
    return (
      <div className="relative flex-shrink-0">
        <IconBar />
        {/* Painel flutuante */}
        <div
          className="absolute right-full top-0 h-full w-80 flex flex-col
                     bg-surface-base shadow-xl border-l border-surface-border
                     z-50"
          onMouseLeave={handleMouseLeavePanel}
        >
          {panelContent}
        </div>
      </div>
    )
  }

  // === Estado Aberto (permanente): sidebar completa ===
  return (
    <div
      className="flex-shrink-0 w-80 flex flex-col bg-surface-base border-l border-surface-border"
      onMouseLeave={handleMouseLeavePanel}
    >
      {panelContent}
    </div>
  )
}
