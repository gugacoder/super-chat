/**
 * DocsConnections - Exibe links de saida e backlinks
 */

import { useDocs } from '@/hooks/useDocs'
import { ArrowUpRight, ArrowDownLeft, FileText, AlertCircle } from 'lucide-react'

export function DocsConnections() {
  const { outboundLinks, backlinks, navigate, handleWikilinkClick } = useDocs()

  const hasOutbound = outboundLinks.length > 0
  const hasBacklinks = backlinks.length > 0

  if (!hasOutbound && !hasBacklinks) {
    return (
      <div className="p-4 text-sm text-gray-500 dark:text-slate-400 text-center">
        Nenhuma conexao encontrada
      </div>
    )
  }

  return (
    <div className="p-3 space-y-4">
      {/* Outbound Links */}
      {hasOutbound && (
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-2">
            <ArrowUpRight size={14} />
            <span>Links neste documento</span>
          </div>
          <div className="space-y-1">
            {outboundLinks.map((link, index) => (
              <button
                key={index}
                onClick={() => {
                  if (link.resolvedPath) {
                    navigate(link.resolvedPath, { anchor: link.anchor })
                  } else {
                    handleWikilinkClick(link.target, link.anchor)
                  }
                }}
                className={`
                  w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md text-left
                  hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors
                  ${link.resolvedPath
                    ? 'text-gray-700 dark:text-slate-300'
                    : 'text-red-500 dark:text-red-400'
                  }
                `}
              >
                {link.resolvedPath ? (
                  <FileText size={14} className="text-gray-400 flex-shrink-0" />
                ) : (
                  <AlertCircle size={14} className="text-red-400 flex-shrink-0" />
                )}
                <span className="truncate">{link.displayText}</span>
                {link.disambiguation && (
                  <span className="text-xs text-amber-500 ml-auto">?</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Backlinks */}
      {hasBacklinks && (
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-2">
            <ArrowDownLeft size={14} />
            <span>Documentos que linkam para este</span>
          </div>
          <div className="space-y-1">
            {backlinks.map((link, index) => (
              <button
                key={index}
                onClick={() => navigate(link.path)}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md text-left text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              >
                <FileText size={14} className="text-gray-400 flex-shrink-0" />
                <span className="truncate">{link.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
