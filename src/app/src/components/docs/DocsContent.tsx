/**
 * DocsContent - Renderização de conteúdo markdown com suporte a links [[LYT]]
 *
 * Suporta formatos de wikilink:
 * - [[NomeArquivo]] - link simples
 * - [[NomeArquivo|Display]] - link com texto de exibição
 * - [[NomeArquivo|^alias]] - link com alias (^ é removido)
 *
 * Suporta navegação por âncoras:
 * - Links #secao fazem scroll suave sem recarregar o documento
 */

import React, { useMemo, useCallback, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { useDocs } from '@/hooks/useDocs'
import { DocsBreadcrumb } from './DocsBreadcrumb'
import { DocsRelatedLinks } from './DocsRelatedLinks'
import { FileText, Scale, Table as TableIcon } from 'lucide-react'

/**
 * Gera slug a partir de texto (para IDs de âncora)
 * Mantém acentos para compatibilidade com links markdown padrão
 */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '') // Remove caracteres especiais, mantém letras (incluindo acentuadas) e números
    .replace(/\s+/g, '-') // Espaços -> hífens
    .replace(/-+/g, '-') // Múltiplos hífens -> um
    .trim()
}

/**
 * Extrai texto de React children (pode ser string, array, ou elemento)
 */
function extractTextFromChildren(children: React.ReactNode): string {
  if (typeof children === 'string') {
    return children
  }
  if (typeof children === 'number') {
    return String(children)
  }
  if (Array.isArray(children)) {
    return children.map(extractTextFromChildren).join('')
  }
  if (children && typeof children === 'object' && 'props' in children) {
    return extractTextFromChildren((children as React.ReactElement).props.children)
  }
  return ''
}

/**
 * Pré-processa o markdown para converter [[wikilinks]] em spans clicáveis
 * Isso é feito ANTES do ReactMarkdown para evitar problemas com processamento de children
 */
function preprocessWikilinks(content: unknown): string {
  // Garante que content é string
  if (typeof content !== 'string') {
    console.warn('preprocessWikilinks: content is not a string', typeof content)
    return String(content || '')
  }

  // Regex para capturar [[target]] ou [[target|display]]
  const wikiLinkRegex = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g

  return content.replace(wikiLinkRegex, (_match, target: string, display?: string) => {
    const targetName = target.trim()
    let displayText = display?.trim() || targetName

    // Remove ^ do início se for alias (ex: |^alias -> alias)
    if (displayText.startsWith('^')) {
      displayText = displayText.slice(1)
    }

    // Determina o tipo pelo prefixo para estilização
    let docType = 'doc'
    if (targetName.startsWith('Regra')) docType = 'regra'
    else if (targetName.startsWith('Tabela')) docType = 'tabela'
    else if (targetName.startsWith('Índice')) docType = 'mapa'

    // Retorna um span com data attributes que serão processados pelo componente
    // Usamos HTML inline que será processado pelo rehype-raw
    return `<span class="wikilink" data-target="${targetName}" data-type="${docType}">${displayText}</span>`
  })
}

/**
 * Componente principal de conteúdo
 */
export function DocsContent() {
  const { currentDoc, isLoadingDoc, error, resolveAndLoadDoc } = useDocs()

  // Handler para clicks em wikilinks
  const handleWikilinkClick = useCallback((target: string) => {
    resolveAndLoadDoc(target)
  }, [resolveAndLoadDoc])

  // Scroll para âncora quando documento carrega (se há hash na URL)
  useEffect(() => {
    if (currentDoc && !isLoadingDoc) {
      const hash = window.location.hash
      if (hash) {
        // Pequeno delay para garantir que o DOM foi renderizado
        setTimeout(() => {
          // Decodifica o hash (ex: #vis%C3%A3o-geral -> #visão-geral)
          const decodedHash = decodeURIComponent(hash)
          const targetId = decodedHash.slice(1) // Remove o #
          const element = document.getElementById(targetId)
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        }, 100)
      }
    }
  }, [currentDoc, isLoadingDoc])

  // Pré-processa o conteúdo para converter wikilinks
  const processedContent = useMemo(() => {
    if (!currentDoc?.content) return ''
    return preprocessWikilinks(currentDoc.content)
  }, [currentDoc?.content])

  // Componentes customizados para ReactMarkdown
  const components = useMemo(() => ({
    // Estilo de parágrafos
    p: ({ children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
      <p {...props}>{children}</p>
    ),

    // Estilo de headings com IDs para âncoras
    h1: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
      // Extrai texto de children (pode ser string, array ou elemento)
      const text = extractTextFromChildren(children)
      const id = props.id || slugify(text)
      return (
        <h1 id={id} className="text-2xl font-bold text-gray-900 dark:text-slate-100 mt-6 mb-4 pb-2 border-b border-surface-border scroll-mt-20" {...props}>
          {children}
        </h1>
      )
    },
    h2: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
      const text = extractTextFromChildren(children)
      const id = props.id || slugify(text)
      return (
        <h2 id={id} className="text-xl font-bold text-gray-900 dark:text-slate-100 mt-6 mb-3 scroll-mt-20" {...props}>
          {children}
        </h2>
      )
    },
    h3: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
      const text = extractTextFromChildren(children)
      const id = props.id || slugify(text)
      return (
        <h3 id={id} className="text-lg font-semibold text-gray-900 dark:text-slate-100 mt-4 mb-2 scroll-mt-20" {...props}>
          {children}
        </h3>
      )
    },

    // Estilo de tabelas
    table: ({ children }: { children?: React.ReactNode }) => (
      <div className="overflow-x-auto my-4">
        <table className="min-w-full border-collapse border border-surface-border">
          {children}
        </table>
      </div>
    ),
    th: ({ children, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) => (
      <th className="border border-surface-border bg-gray-50 dark:bg-surface-elevated px-4 py-2 text-left font-semibold" {...props}>
        {children}
      </th>
    ),
    td: ({ children, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) => (
      <td className="border border-surface-border px-4 py-2" {...props}>
        {children}
      </td>
    ),

    // Blocos de código
    pre: ({ children }: { children?: React.ReactNode }) => (
      <pre className="bg-gray-900 dark:bg-surface-subtle text-gray-100 rounded-lg p-4 my-4 overflow-x-auto text-sm">
        {children}
      </pre>
    ),
    code: ({ children, className }: { children?: React.ReactNode; className?: string }) => {
      if (className) {
        return <code className={className}>{children}</code>
      }
      return (
        <code className="bg-gray-100 dark:bg-surface-elevated px-1.5 py-0.5 rounded text-sm text-primary dark:text-primary-light">
          {children}
        </code>
      )
    },

    // Links - detecta âncoras para scroll sem recarregar
    a: ({ href, children }: { href?: string; children?: React.ReactNode }) => {
      // Link de âncora (mesmo documento)
      if (href?.startsWith('#')) {
        const handleAnchorClick = (e: React.MouseEvent) => {
          e.preventDefault()
          // Decodifica o href (ex: #vis%C3%A3o-geral -> #visão-geral)
          const decodedHref = decodeURIComponent(href)
          const targetId = decodedHref.slice(1) // Remove o #
          const element = document.getElementById(targetId)
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' })
            // Atualiza hash na URL sem recarregar
            window.history.replaceState(null, '', href)
          }
        }
        return (
          <a
            href={href}
            onClick={handleAnchorClick}
            className="text-emerald-600 dark:text-emerald-400 underline hover:no-underline cursor-pointer"
          >
            {children}
          </a>
        )
      }

      // Link externo
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-emerald-600 dark:text-emerald-400 underline hover:no-underline"
        >
          {children}
        </a>
      )
    },

    // Blockquotes
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-4 border-primary dark:border-primary-light pl-4 my-4 italic text-gray-600 dark:text-slate-400">
        {children}
      </blockquote>
    ),

    // WikiLinks - spans com classe especial
    span: ({ children, className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => {
      if (className === 'wikilink') {
        const target = (props as { 'data-target'?: string })['data-target'] || ''

        return (
          <button
            type="button"
            onClick={() => handleWikilinkClick(target)}
            className="text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer font-medium"
          >
            {children}
          </button>
        )
      }
      return <span className={className} {...props}>{children}</span>
    },
  }), [handleWikilinkClick])

  // Loading state
  if (isLoadingDoc) {
    return (
      <div className="flex-1 p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 dark:bg-surface-muted rounded w-1/4" />
          <div className="h-8 bg-gray-200 dark:bg-surface-muted rounded w-3/4" />
          <div className="space-y-2 mt-6">
            <div className="h-4 bg-gray-200 dark:bg-surface-muted rounded w-full" />
            <div className="h-4 bg-gray-200 dark:bg-surface-muted rounded w-5/6" />
            <div className="h-4 bg-gray-200 dark:bg-surface-muted rounded w-4/6" />
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="flex-1 p-6">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      </div>
    )
  }

  // Empty state
  if (!currentDoc) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 text-gray-400 dark:text-slate-500">
        <div className="text-center">
          <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Selecione um documento para visualizar</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto p-6">
        {/* Breadcrumb */}
        <DocsBreadcrumb />

        {/* Badge de tipo */}
        {currentDoc.frontmatter.type && (
          <div className="mb-4">
            <span className={`
              inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full
              ${currentDoc.frontmatter.type === 'mapa'
                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                : currentDoc.frontmatter.type === 'regra'
                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                  : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
              }
            `}>
              {currentDoc.frontmatter.type === 'mapa' && <FileText className="w-3 h-3" />}
              {currentDoc.frontmatter.type === 'regra' && <Scale className="w-3 h-3" />}
              {currentDoc.frontmatter.type === 'tabela' && <TableIcon className="w-3 h-3" />}
              {currentDoc.frontmatter.type}
            </span>
          </div>
        )}

        {/* Conteúdo Markdown */}
        <article className="prose prose-sm dark:prose-invert max-w-none prose-headings:scroll-mt-20 prose-a:text-primary dark:prose-a:text-primary-light">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw]}
            components={components as never}
          >
            {processedContent}
          </ReactMarkdown>
        </article>

        {/* Links relacionados */}
        {currentDoc.links.length > 0 && (
          <DocsRelatedLinks links={currentDoc.links} />
        )}
      </div>
    </div>
  )
}
