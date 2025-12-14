/**
 * DocsRelatedLinks - Painel de links relacionados extraídos do documento
 */

import { Link2, FileText, Scale, Table } from 'lucide-react'
import { useDocs } from '@/hooks/useDocs'

interface DocsRelatedLinksProps {
  links: string[]
}

export function DocsRelatedLinks({ links }: DocsRelatedLinksProps) {
  const { resolveAndLoadDoc } = useDocs()

  if (links.length === 0) return null

  // Agrupa links por tipo
  const grouped = links.reduce<{
    mapas: string[]
    regras: string[]
    tabelas: string[]
  }>((acc, link) => {
    if (link.startsWith('Regra')) {
      acc.regras.push(link)
    } else if (link.startsWith('Tabela')) {
      acc.tabelas.push(link)
    } else {
      acc.mapas.push(link)
    }
    return acc
  }, { mapas: [], regras: [], tabelas: [] })

  return (
    <div className="mt-8 pt-6 border-t border-surface-border">
      <div className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-slate-300 mb-4">
        <Link2 className="w-4 h-4" />
        <span>Links Relacionados</span>
        <span className="text-gray-400 dark:text-slate-500">({links.length})</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {/* Mapas */}
        {grouped.mapas.map((link) => (
          <button
            key={link}
            onClick={() => resolveAndLoadDoc(link)}
            className="flex items-center gap-2 p-2 text-sm text-left rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
          >
            <FileText className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{link}</span>
          </button>
        ))}

        {/* Regras */}
        {grouped.regras.map((link) => (
          <button
            key={link}
            onClick={() => resolveAndLoadDoc(link)}
            className="flex items-center gap-2 p-2 text-sm text-left rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors"
          >
            <Scale className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{link}</span>
          </button>
        ))}

        {/* Tabelas */}
        {grouped.tabelas.map((link) => (
          <button
            key={link}
            onClick={() => resolveAndLoadDoc(link)}
            className="flex items-center gap-2 p-2 text-sm text-left rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-colors"
          >
            <Table className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{link}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
