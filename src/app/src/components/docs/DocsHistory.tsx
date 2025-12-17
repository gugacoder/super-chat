/**
 * DocsHistory - Lista de documentos recentemente visitados
 * Suporta cross-library: mostra biblioteca para itens de outras libs
 */

import { Clock, X, Trash2, Library } from 'lucide-react'
import { useDocs } from '@/hooks/useDocs'
import type { HistoryItem } from '@/types/docs'

interface DocsHistoryProps {
  /** Callback chamado quando um item é selecionado (para fechar o painel hover) */
  onSelectItem?: () => void
}

export function DocsHistory({ onSelectItem }: DocsHistoryProps) {
  const { history, loadDocFromHistory, removeFromHistory, clearHistory, currentDoc, currentLibrary, libraries } = useDocs()

  if (history.length === 0) {
    return (
      <div className="px-3 py-4 text-sm text-gray-400 dark:text-slate-500 text-center">
        Nenhum documento visitado
      </div>
    )
  }

  const handleItemClick = (item: HistoryItem) => {
    loadDocFromHistory(item)
    onSelectItem?.()
  }

  // Verifica se o item é de outra biblioteca
  const isOtherLibrary = (item: HistoryItem) => item.library !== currentLibrary?.name

  // Busca título da biblioteca
  const getLibraryTitle = (libraryName: string) => {
    const lib = libraries.find(l => l.name === libraryName)
    return lib?.title || libraryName
  }

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-surface-border">
        <div className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-slate-300">
          <Clock className="w-4 h-4" />
          <span>Recentes</span>
        </div>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="p-1 rounded text-gray-400 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400 transition-colors"
            title="Limpar histórico"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Lista */}
      <div className="flex-1 overflow-y-auto">
        {history.map((item) => {
          const isActive = currentDoc?.filename === item.filename &&
                          currentDoc?.folder === item.folder &&
                          item.library === currentLibrary?.name
          const fromOtherLib = isOtherLibrary(item)

          return (
            <div
              key={`${item.library}/${item.folder}/${item.filename}`}
              className={`
                group flex items-center gap-2 px-3 py-2 cursor-pointer
                hover:bg-interactive-hover transition-colors
                ${isActive ? 'bg-primary/10 dark:bg-primary/20' : ''}
              `}
              onClick={() => handleItemClick(item)}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  {fromOtherLib && (
                    <span className="flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded shrink-0">
                      <Library className="w-3 h-3" />
                      {getLibraryTitle(item.library)}
                    </span>
                  )}
                  <span className={`
                    text-sm truncate
                    ${isActive
                      ? 'text-primary dark:text-primary-light font-medium'
                      : 'text-gray-700 dark:text-slate-300'
                    }
                  `}>
                    {item.title}
                  </span>
                </div>
                <div className="text-xs text-gray-400 dark:text-slate-500 truncate">
                  {item.folder || 'raiz'}
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  removeFromHistory(item.library, item.filename)
                }}
                className="opacity-0 group-hover:opacity-100 p-1 rounded text-gray-400 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400 transition-all"
                title="Remover do histórico"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
