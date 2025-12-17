/**
 * DocsDisambiguation - Modal para escolher entre multiplos documentos
 */

import { useDocs } from '@/hooks/useDocs'
import { X, FileText, FolderOpen } from 'lucide-react'

export function DocsDisambiguation() {
  const { disambiguation, selectDisambiguation, cancelDisambiguation } = useDocs()

  if (!disambiguation) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={cancelDisambiguation}
      />

      {/* Modal */}
      <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-xl max-w-md w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-slate-700">
          <h3 className="font-semibold text-gray-900 dark:text-slate-100">
            Multiplos documentos encontrados
          </h3>
          <button
            onClick={cancelDisambiguation}
            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-400"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-sm text-gray-500 dark:text-slate-400 mb-4">
            Encontramos varios documentos com o nome <strong>"{disambiguation.target}"</strong>.
            Selecione qual deseja abrir:
          </p>

          <div className="space-y-2">
            {disambiguation.options.map((option, index) => {
              // Parse path to show folder
              const lastSlash = option.path.lastIndexOf('/')
              const folder = lastSlash > 0 ? option.path.slice(0, lastSlash) : ''
              const filename = lastSlash > 0 ? option.path.slice(lastSlash + 1) : option.path

              return (
                <button
                  key={index}
                  onClick={() => selectDisambiguation(option.path)}
                  className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors text-left"
                >
                  <FileText size={20} className="text-gray-400 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 dark:text-slate-100 truncate">
                      {filename.replace(/\.md$/, '')}
                    </div>
                    {folder && (
                      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-slate-400 mt-0.5">
                        <FolderOpen size={12} />
                        <span className="truncate">{folder}</span>
                      </div>
                    )}
                  </div>
                  <span className="text-xs text-gray-400 bg-gray-100 dark:bg-slate-700 px-2 py-0.5 rounded">
                    score: {option.score}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 bg-gray-50 dark:bg-slate-900/50 border-t border-gray-200 dark:border-slate-700">
          <button
            onClick={cancelDisambiguation}
            className="w-full px-4 py-2 text-sm font-medium text-gray-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  )
}
