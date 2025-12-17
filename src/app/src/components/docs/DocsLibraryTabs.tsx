/**
 * DocsLibraryTabs - Tabs horizontais para seleção de biblioteca
 */

import { useDocs } from '@/hooks/useDocs'
import type { DocsLibrary } from '@/types/docs'

interface DocsLibraryTabsProps {
  className?: string
}

export function DocsLibraryTabs({ className = '' }: DocsLibraryTabsProps) {
  const { libraries, currentLibrary, setCurrentLibrary, isLoadingTree } = useDocs()

  // Não renderiza se não há bibliotecas ou só há uma
  if (libraries.length <= 1) {
    return null
  }

  const handleTabClick = (library: DocsLibrary) => {
    if (library.name !== currentLibrary?.name && !isLoadingTree) {
      setCurrentLibrary(library)
    }
  }

  return (
    <div className={`flex gap-1 px-3 py-2 border-b border-surface-border ${className}`}>
      {libraries.map((library) => {
        const isActive = library.name === currentLibrary?.name
        const colorClass = library.color
          ? `${isActive ? `text-${library.color}-600 dark:text-${library.color}-400` : ''}`
          : ''

        return (
          <button
            key={library.name}
            onClick={() => handleTabClick(library)}
            disabled={isLoadingTree}
            className={`
              px-3 py-1.5 text-sm font-medium rounded-lg transition-all
              ${isActive
                ? `bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light ${colorClass}`
                : 'text-gray-600 dark:text-slate-400 hover:bg-interactive-hover hover:text-gray-900 dark:hover:text-slate-200'
              }
              ${isLoadingTree ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
            title={library.description}
          >
            {library.title}
            {library.status === 'draft' && (
              <span className="ml-1.5 px-1 py-0.5 text-[10px] bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded">
                Rascunho
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
