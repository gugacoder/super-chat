/**
 * DocsTOC - Table of Contents com scroll spy
 */

import { useDocs } from '@/hooks/useDocs'
import type { TocItem } from '@/types/docs'

export function DocsTOC() {
  const { toc, activeHeading, scrollToHeading } = useDocs()

  if (!toc || toc.length === 0) {
    return (
      <div className="p-4 text-sm text-gray-500 dark:text-slate-400 text-center">
        Nenhum indice disponivel
      </div>
    )
  }

  const renderItem = (item: TocItem, depth = 0) => {
    const isActive = activeHeading === item.id
    const paddingLeft = depth * 12 + 12

    return (
      <div key={item.id}>
        <button
          onClick={() => scrollToHeading(item.id)}
          className={`
            w-full text-left text-sm py-1.5 px-3 rounded-md transition-colors
            hover:bg-gray-100 dark:hover:bg-slate-800
            ${isActive
              ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 font-medium'
              : 'text-gray-600 dark:text-slate-400'
            }
          `}
          style={{ paddingLeft: `${paddingLeft}px` }}
        >
          <span className="line-clamp-2">{item.text}</span>
        </button>

        {item.children.length > 0 && (
          <div>
            {item.children.map(child => renderItem(child, depth + 1))}
          </div>
        )}
      </div>
    )
  }

  return (
    <nav className="p-2">
      <div className="text-xs font-medium text-gray-400 dark:text-slate-500 uppercase tracking-wider px-3 py-2">
        Neste documento
      </div>
      {toc.map(item => renderItem(item))}
    </nav>
  )
}
