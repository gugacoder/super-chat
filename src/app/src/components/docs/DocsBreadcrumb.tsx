/**
 * DocsBreadcrumb - Navegacao hierarquica por caminho
 */

import { useDocs } from '@/hooks/useDocs'
import { ChevronRight, Home, Library } from 'lucide-react'

export function DocsBreadcrumb() {
  const { currentDoc, currentPath, currentLibrary, libraries, navigate, navigateToLibrary } = useDocs()

  if (!currentPath || !currentLibrary) return null

  // Parse path into segments
  const segments = currentPath.replace(/\.md$/, '').split('/').filter(Boolean)
  const showLibrary = libraries.length > 1

  // Get title from frontmatter or first heading
  const title = currentDoc?.frontmatter?.titulo ||
    currentDoc?.content?.match(/^#\s+(.+)$/m)?.[1] ||
    segments[segments.length - 1] ||
    'Documento'

  return (
    <nav className="flex items-center gap-1 text-sm text-gray-500 dark:text-slate-400 overflow-hidden">
      {/* Library (if multiple) */}
      {showLibrary && (
        <>
          <button
            onClick={() => navigateToLibrary(currentLibrary.name)}
            className="flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex-shrink-0"
          >
            <Library size={14} />
            <span className="truncate max-w-[100px]">{currentLibrary.title}</span>
          </button>
          <ChevronRight size={14} className="text-gray-400 flex-shrink-0" />
        </>
      )}

      {/* Home */}
      <button
        onClick={() => navigate(currentLibrary.indexPage || 'README.md')}
        className="flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex-shrink-0"
      >
        <Home size={14} />
      </button>

      {/* Path segments (folders) */}
      {segments.slice(0, -1).map((segment, index) => {
        const path = segments.slice(0, index + 1).join('/') + '/README.md'
        return (
          <span key={index} className="flex items-center gap-1 flex-shrink-0">
            <ChevronRight size={14} className="text-gray-400" />
            <button
              onClick={() => navigate(path)}
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors truncate max-w-[100px]"
            >
              {segment}
            </button>
          </span>
        )
      })}

      {/* Current document */}
      <ChevronRight size={14} className="text-gray-400 flex-shrink-0" />
      <span className="text-gray-900 dark:text-slate-100 font-medium truncate">
        {title}
      </span>
    </nav>
  )
}
