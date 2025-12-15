/**
 * DocsBreadcrumb - Navegação hierárquica baseada no frontmatter up:
 */

import { ChevronRight, Home } from 'lucide-react'
import { useDocs } from '@/hooks/useDocs'
import { extractUpLink } from '@/services/docsService'

export function DocsBreadcrumb() {
  const { currentDoc, resolveAndLoadDoc, goToIndex } = useDocs()

  if (!currentDoc) return null

  // Extrai link "up" do frontmatter
  const upLink = extractUpLink(currentDoc.frontmatter.up as string | undefined)

  // Extrai título do documento atual
  const currentTitle = currentDoc.content.match(/^#\s+(.+)$/m)?.[1] ||
    currentDoc.filename.replace(/\.md$/, '')

  return (
    <nav className="flex items-center gap-1 text-sm text-gray-500 dark:text-slate-400 mb-4 flex-wrap">
      {/* Home */}
      <button
        onClick={goToIndex}
        className="flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
      >
        <Home className="w-4 h-4" />
        <span>Início</span>
      </button>

      {/* Up link (página pai) */}
      {upLink && (
        <>
          <ChevronRight className="w-4 h-4 text-gray-400 dark:text-slate-500" />
          <button
            onClick={() => resolveAndLoadDoc(upLink)}
            className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            {upLink}
          </button>
        </>
      )}

      {/* Documento atual */}
      <ChevronRight className="w-4 h-4 text-gray-400 dark:text-slate-500" />
      <span className="text-gray-900 dark:text-slate-100 font-medium">
        {currentTitle}
      </span>
    </nav>
  )
}
