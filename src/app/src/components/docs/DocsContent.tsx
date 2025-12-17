/**
 * DocsContent - Renderizador de conteudo markdown com suporte a wikilinks
 */

import { useEffect, useRef, useMemo } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { useDocs } from '@/hooks/useDocs'
import { generateAnchorId } from '@/contexts/DocsContext'
import { AlertCircle, Loader2, FileText, Link2 } from 'lucide-react'

/**
 * Preprocessa headings para incluir IDs únicos como atributos
 * Transforma: # Título -> <heading level="1" id="titulo">Título</heading>
 */
function preprocessHeadings(content: string): string {
  const idCounts = new Map<string, number>()

  return content.replace(/^(#{1,6})\s+(.+)$/gm, (_match, hashes: string, text: string) => {
    const level = hashes.length
    const headingText = text.trim()
    const baseId = generateAnchorId(headingText)

    // Gera ID único
    const count = idCounts.get(baseId) || 0
    const uniqueId = count > 0 ? `${baseId}-${count}` : baseId
    idCounts.set(baseId, count + 1)

    return `<heading level="${level}" data-id="${uniqueId}">${headingText}</heading>`
  })
}

/**
 * Preprocessa wikilinks no conteudo markdown
 */
function preprocessWikilinks(content: string): string {
  // [[Target|Display]] ou [[Target#Anchor|Display]]
  return content.replace(/\[\[([^\]]+)\]\]/g, (_match, inner) => {
    const parts = inner.split('|')
    const targetWithAnchor = parts[0].trim()
    const displayText = parts[1]?.trim() || targetWithAnchor

    // Parse target and anchor
    const anchorMatch = targetWithAnchor.match(/^([^#]+)(?:#(.+))?$/)
    const target = anchorMatch?.[1]?.trim() || targetWithAnchor
    const anchor = anchorMatch?.[2]?.trim() || ''

    return `<wikilink data-target="${target}" data-anchor="${anchor}">${displayText}</wikilink>`
  })
}

export function DocsContent() {
  const {
    currentDoc,
    currentPath,
    currentAnchor,
    isLoadingDoc,
    error,
    handleWikilinkClick,
    copyLinkToClipboard,
    setActiveHeading,
  } = useDocs()

  const contentRef = useRef<HTMLDivElement>(null)
  const observerRef = useRef<IntersectionObserver | null>(null)

  // Preprocessa conteudo: headings com IDs e wikilinks
  const processedContent = useMemo(() => {
    if (!currentDoc?.content) return ''
    // Primeiro processa headings (gera IDs únicos), depois wikilinks
    const withHeadings = preprocessHeadings(currentDoc.content)
    return preprocessWikilinks(withHeadings)
  }, [currentDoc?.content])

  // Handle clicks on custom elements
  useEffect(() => {
    const container = contentRef.current
    if (!container) return

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement

      // Handle wikilink clicks
      if (target.tagName === 'WIKILINK') {
        e.preventDefault()
        const linkTarget = target.dataset.target || ''
        const linkAnchor = target.dataset.anchor || undefined
        handleWikilinkClick(linkTarget, linkAnchor)
        return
      }

      // Handle copy link button clicks
      const copyBtn = target.closest('.copy-anchor-btn') as HTMLElement
      if (copyBtn) {
        e.preventDefault()
        const anchor = copyBtn.dataset.anchor || ''
        if (currentPath) {
          copyLinkToClipboard(currentPath, anchor)
        }
        return
      }
    }

    container.addEventListener('click', handleClick)
    return () => container.removeEventListener('click', handleClick)
  }, [handleWikilinkClick, copyLinkToClipboard, currentPath])

  // Setup scroll spy for headings
  useEffect(() => {
    const container = contentRef.current
    if (!container) return

    if (observerRef.current) {
      observerRef.current.disconnect()
    }

    const headings = container.querySelectorAll('h1, h2, h3, h4, h5, h6')
    if (headings.length === 0) return

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter(e => e.isIntersecting)
        if (visibleEntries.length > 0) {
          const topEntry = visibleEntries.reduce((prev, curr) => {
            return curr.boundingClientRect.top < prev.boundingClientRect.top ? curr : prev
          })
          setActiveHeading(topEntry.target.id)
        }
      },
      {
        rootMargin: '-10% 0px -80% 0px',
        threshold: 0,
      }
    )

    headings.forEach(heading => {
      observerRef.current?.observe(heading)
    })

    return () => {
      observerRef.current?.disconnect()
    }
  }, [processedContent, setActiveHeading])

  // Scroll to anchor on load - usa polling para aguardar elemento aparecer no DOM
  useEffect(() => {
    if (!currentAnchor || !contentRef.current) return

    let attempts = 0
    const maxAttempts = 20 // 20 * 50ms = 1 segundo máximo de espera
    const checkInterval = 50

    const tryScroll = () => {
      const element = document.getElementById(currentAnchor)
      const elementRect = element?.getBoundingClientRect()
      const hasValidPosition = elementRect && elementRect.height > 0 && elementRect.top !== 0

      if (element && hasValidPosition) {
        // Elemento existe e tem posição válida - executa scroll
        const scrollContainer = contentRef.current?.closest('.overflow-auto') as HTMLElement
        if (scrollContainer) {
          const containerRect = scrollContainer.getBoundingClientRect()
          const scrollTop = scrollContainer.scrollTop + (elementRect.top - containerRect.top) - 80
          scrollContainer.scrollTo({
            top: Math.max(0, scrollTop),
            behavior: 'smooth'
          })
        } else {
          // Fallback para scrollIntoView
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
        element.classList.add('highlight-anchor')
        setTimeout(() => element.classList.remove('highlight-anchor'), 2000)
        return
      }

      // Tenta novamente até atingir limite
      attempts++
      if (attempts < maxAttempts) {
        setTimeout(tryScroll, checkInterval)
      }
    }

    // Inicia a verificação após o primeiro render
    requestAnimationFrame(() => {
      tryScroll()
    })
  }, [currentAnchor, processedContent])

  // Componente de heading que lê o ID do atributo data-id (pré-computado)
  const HeadingContent = ({ children, id }: { children: React.ReactNode; id: string }) => (
    <>
      <span>{children}</span>
      <button
        className="copy-anchor-btn opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-gray-200 dark:hover:bg-slate-700 transition-opacity"
        data-anchor={id}
        title="Copiar link"
      >
        <Link2 size={14} className="text-gray-400" />
      </button>
    </>
  )

  const components = {
    // Custom heading element que recebe level e data-id do preprocessamento
    heading: ({ children, level, ...props }: React.HTMLAttributes<HTMLElement> & { level?: string; 'data-id'?: string }) => {
      const id = props['data-id'] || ''
      const HeadingTag = `h${level || '1'}` as keyof JSX.IntrinsicElements

      return (
        <HeadingTag
          id={id}
          className={`heading-${level || '1'} group flex items-center gap-2 scroll-mt-20`}
        >
          <HeadingContent id={id}>{children}</HeadingContent>
        </HeadingTag>
      )
    },

    // Wikilinks
    wikilink: ({ children, ...props }: React.HTMLAttributes<HTMLElement> & { 'data-target'?: string; 'data-anchor'?: string }) => {
      return (
        <button
          type="button"
          className="wikilink text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer font-medium border-b border-dashed border-emerald-400"
          data-target={props['data-target']}
          data-anchor={props['data-anchor']}
        >
          {children}
        </button>
      )
    },

    // Tables
    table: ({ children }: { children?: React.ReactNode }) => (
      <div className="overflow-x-auto my-4">
        <table className="min-w-full border-collapse border border-gray-200 dark:border-slate-700">
          {children}
        </table>
      </div>
    ),
    th: ({ children, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) => (
      <th className="border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 px-4 py-2 text-left font-semibold" {...props}>
        {children}
      </th>
    ),
    td: ({ children, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) => (
      <td className="border border-gray-200 dark:border-slate-700 px-4 py-2" {...props}>
        {children}
      </td>
    ),

    // Code blocks
    pre: ({ children }: { children?: React.ReactNode }) => (
      <pre className="bg-slate-900 text-slate-100 rounded-lg p-4 my-4 overflow-x-auto text-sm">
        {children}
      </pre>
    ),
    code: ({ children, className }: { children?: React.ReactNode; className?: string }) => {
      if (className) {
        return <code className={className}>{children}</code>
      }
      return (
        <code className="bg-gray-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-sm text-emerald-600 dark:text-emerald-400">
          {children}
        </code>
      )
    },

    // Links
    a: ({ href, children }: { href?: string; children?: React.ReactNode }) => {
      if (href?.startsWith('#')) {
        const handleClick = (e: React.MouseEvent) => {
          e.preventDefault()
          const targetId = decodeURIComponent(href.slice(1))
          const element = document.getElementById(targetId)
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
            window.history.replaceState(null, '', href)
          }
        }
        return (
          <a href={href} onClick={handleClick} className="text-emerald-600 dark:text-emerald-400 hover:underline">
            {children}
          </a>
        )
      }
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
          {children}
        </a>
      )
    },

    // Blockquotes
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-4 border-emerald-500 pl-4 my-4 italic text-gray-600 dark:text-slate-400">
        {children}
      </blockquote>
    ),
  }

  // Error state (only show if no document loaded)
  if (error && !currentDoc) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-3 text-red-500 dark:text-red-400 max-w-md text-center">
          <AlertCircle size={48} />
          <p className="text-lg font-medium">Erro ao carregar documento</p>
          <p className="text-sm text-gray-500 dark:text-slate-400">{error}</p>
        </div>
      </div>
    )
  }

  // No document selected and not loading
  if (!currentDoc && !isLoadingDoc) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center text-gray-500 dark:text-slate-400">
          <FileText size={48} className="mx-auto mb-3 opacity-50" />
          <p>Selecione um documento para visualizar</p>
        </div>
      </div>
    )
  }

  // Loading with no previous document
  if (!currentDoc && isLoadingDoc) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex items-center gap-3 text-gray-500 dark:text-slate-400">
          <Loader2 size={24} className="animate-spin" />
          <span>Carregando documento...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full overflow-auto relative">
      {/* Loading overlay - shows on top of existing content */}
      {isLoadingDoc && currentDoc && (
        <div className="absolute top-2 right-4 z-10">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/90 dark:bg-slate-800/90 rounded-full shadow-sm border border-gray-200 dark:border-slate-700">
            <Loader2 size={14} className="animate-spin text-emerald-500" />
            <span className="text-xs text-gray-500 dark:text-slate-400">Carregando...</span>
          </div>
        </div>
      )}

      <article
        ref={contentRef}
        className="docs-content max-w-4xl mx-auto px-8 py-6 prose prose-slate dark:prose-invert prose-headings:font-semibold prose-a:no-underline"
      >
        {/* Type badge */}
        {currentDoc.frontmatter.type && (
          <div className="not-prose mb-4">
            <span className={`
              inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full
              ${currentDoc.frontmatter.type === 'mapa'
                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                : currentDoc.frontmatter.type === 'regra'
                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                  : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
              }
            `}>
              {currentDoc.frontmatter.type}
            </span>
          </div>
        )}

        <ReactMarkdown
          key={currentDoc?.filename || 'empty'}
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw]}
          components={components as never}
        >
          {processedContent}
        </ReactMarkdown>
      </article>

      <style>{`
        .highlight-anchor {
          animation: anchor-highlight 2s ease-out;
        }

        @keyframes anchor-highlight {
          0% { background-color: rgba(16, 185, 129, 0.3); }
          100% { background-color: transparent; }
        }

        .docs-content h1 { font-size: 2rem; margin-top: 2rem; margin-bottom: 1rem; }
        .docs-content h2 { font-size: 1.5rem; margin-top: 1.5rem; margin-bottom: 0.75rem; border-bottom: 1px solid #e5e7eb; padding-bottom: 0.5rem; }
        .docs-content h3 { font-size: 1.25rem; margin-top: 1.25rem; margin-bottom: 0.5rem; }
        .docs-content h4 { font-size: 1.125rem; margin-top: 1rem; margin-bottom: 0.5rem; }

        .dark .docs-content h2 { border-color: #334155; }
      `}</style>
    </div>
  )
}
