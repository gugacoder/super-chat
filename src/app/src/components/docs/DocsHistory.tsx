/**
 * DocsHistory - Lista de documentos recentemente visitados
 */

import { Clock, X, Trash2 } from 'lucide-react'
import { useDocs } from '@/hooks/useDocs'

interface DocsHistoryProps {
  /** Callback chamado quando um item é selecionado (para fechar o painel hover) */
  onSelectItem?: () => void
}

export function DocsHistory({ onSelectItem }: DocsHistoryProps) {
  const { history, loadDoc, removeFromHistory, clearHistory, currentDoc } = useDocs()

  if (history.length === 0) {
    return (
      <div className="px-3 py-4 text-sm text-gray-400 dark:text-slate-500 text-center">
        Nenhum documento visitado
      </div>
    )
  }

  const handleItemClick = (folder: string, filename: string) => {
    loadDoc(folder, filename)
    onSelectItem?.()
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
          const isActive = currentDoc?.filename === item.filename && currentDoc?.folder === item.folder
          return (
            <div
              key={`${item.folder}/${item.filename}`}
              className={`
                group flex items-center gap-2 px-3 py-2 cursor-pointer
                hover:bg-interactive-hover transition-colors
                ${isActive ? 'bg-primary/10 dark:bg-primary/20' : ''}
              `}
              onClick={() => handleItemClick(item.folder, item.filename)}
            >
              <div className="flex-1 min-w-0">
                <div className={`
                  text-sm truncate
                  ${isActive
                    ? 'text-primary dark:text-primary-light font-medium'
                    : 'text-gray-700 dark:text-slate-300'
                  }
                `}>
                  {item.title}
                </div>
                <div className="text-xs text-gray-400 dark:text-slate-500 truncate">
                  {item.folder || 'raiz'}
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  removeFromHistory(item.filename)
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
