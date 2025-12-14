/**
 * DocPreviewModal - Modal para preview de documentação LYT no chat
 * Abre documento em popup sem sair do chat
 */

import { Fragment, useState, useEffect, useMemo, useCallback } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { X, ExternalLink, FileText, Scale, Table as TableIcon, Loader2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { resolveDocsFile, getDocsFile, extractTitle } from '@/services/docsService'

interface DocPreviewModalProps {
  isOpen: boolean
  onClose: () => void
  /** Nome do documento a ser carregado (ex: "Tabela Contas a Pagar") */
  docName: string
}

/**
 * Extrai pasta e arquivo de um path completo
 * "A/B/README.md" → { pasta: "A/B", arquivo: "README.md" }
 */
function parsePath(path: string): { pasta: string; arquivo: string } {
  const lastSlash = path.lastIndexOf('/')
  if (lastSlash === -1) {
    return { pasta: '', arquivo: path }
  }
  return {
    pasta: path.slice(0, lastSlash),
    arquivo: path.slice(lastSlash + 1),
  }
}

/**
 * Pré-processa o markdown para converter [[wikilinks]] em spans clicáveis
 */
function preprocessWikilinks(content: string, onWikilinkClick: (target: string) => void): string {
  if (typeof content !== 'string') return String(content || '')

  const wikiLinkRegex = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g

  return content.replace(wikiLinkRegex, (_match, target: string, display?: string) => {
    const targetName = target.trim()
    let displayText = display?.trim() || targetName

    if (displayText.startsWith('^')) {
      displayText = displayText.slice(1)
    }

    let docType = 'doc'
    if (targetName.startsWith('Regra')) docType = 'regra'
    else if (targetName.startsWith('Tabela')) docType = 'tabela'
    else if (targetName.startsWith('Índice')) docType = 'mapa'

    return `<span class="doc-wikilink" data-target="${targetName}" data-type="${docType}">${displayText}</span>`
  })
}

export function DocPreviewModal({ isOpen, onClose, docName }: DocPreviewModalProps) {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [docContent, setDocContent] = useState<string | null>(null)
  const [docTitle, setDocTitle] = useState<string>(docName)
  const [docType, setDocType] = useState<string>('doc')

  // Carrega o documento quando o modal abre
  useEffect(() => {
    if (!isOpen || !docName) return

    const loadDoc = async () => {
      setIsLoading(true)
      setError(null)
      setDocContent(null)

      try {
        // Primeiro resolve o nome para pasta/arquivo
        const resolved = await resolveDocsFile(docName)

        if (!resolved.found || resolved.results.length === 0) {
          setError(`Documento não encontrado: ${docName}`)
          return
        }

        // Extrai pasta e arquivo do melhor resultado
        const { pasta, arquivo } = parsePath(resolved.results[0].path)

        // Então carrega o conteúdo
        const doc = await getDocsFile(pasta, arquivo)
        setDocContent(doc.content)
        setDocTitle(extractTitle(doc.content, arquivo))

        // Determina o tipo
        if (pasta === 'regras' || docName.startsWith('Regra')) {
          setDocType('regra')
        } else if (pasta === 'tabelas' || docName.startsWith('Tabela')) {
          setDocType('tabela')
        } else if (docName.startsWith('Índice')) {
          setDocType('mapa')
        } else {
          setDocType('doc')
        }
      } catch (err) {
        console.error('Erro ao carregar documento:', err)
        setError('Não foi possível carregar o documento.')
      } finally {
        setIsLoading(false)
      }
    }

    loadDoc()
  }, [isOpen, docName])

  // Handler para navegar para a página de docs
  const handleOpenInDocs = () => {
    onClose()
    navigate(`/dashboard/docs?doc=${encodeURIComponent(docName)}`)
  }

  // Handler para wikilinks internos (recarrega o mesmo modal com outro doc)
  const handleWikilinkClick = useCallback((target: string) => {
    // Fecha e reabre com novo documento
    // Usa um pequeno delay para a transição
    setDocContent(null)
    setDocTitle(target)

    const loadNewDoc = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const resolved = await resolveDocsFile(target)

        if (!resolved.found || resolved.results.length === 0) {
          setError(`Documento não encontrado: ${target}`)
          return
        }

        // Extrai pasta e arquivo do melhor resultado
        const { pasta, arquivo } = parsePath(resolved.results[0].path)

        const doc = await getDocsFile(pasta, arquivo)
        setDocContent(doc.content)
        setDocTitle(extractTitle(doc.content, arquivo))

        if (pasta === 'regras' || target.startsWith('Regra')) {
          setDocType('regra')
        } else if (pasta === 'tabelas' || target.startsWith('Tabela')) {
          setDocType('tabela')
        } else if (target.startsWith('Índice')) {
          setDocType('mapa')
        } else {
          setDocType('doc')
        }
      } catch (err) {
        console.error('Erro ao carregar documento:', err)
        setError('Não foi possível carregar o documento.')
      } finally {
        setIsLoading(false)
      }
    }

    loadNewDoc()
  }, [])

  // Processa o conteúdo para wikilinks
  const processedContent = useMemo(() => {
    if (!docContent) return ''
    return preprocessWikilinks(docContent, handleWikilinkClick)
  }, [docContent, handleWikilinkClick])

  // Componentes para ReactMarkdown
  const markdownComponents = useMemo(() => ({
    // Headings
    h1: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mt-6 mb-4 pb-2 border-b border-surface-border" {...props}>
        {children}
      </h1>
    ),
    h2: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100 mt-6 mb-3" {...props}>
        {children}
      </h2>
    ),
    h3: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mt-4 mb-2" {...props}>
        {children}
      </h3>
    ),

    // Tables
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

    // Code blocks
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

    // Links
    a: ({ href, children }: { href?: string; children?: React.ReactNode }) => (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary dark:text-primary-light underline hover:no-underline"
      >
        {children}
      </a>
    ),

    // Blockquotes
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-4 border-primary dark:border-primary-light pl-4 my-4 italic text-gray-600 dark:text-slate-400">
        {children}
      </blockquote>
    ),

    // WikiLinks - spans com classe especial
    span: ({ children, className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => {
      if (className === 'doc-wikilink') {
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

  // Ícone baseado no tipo
  const TypeIcon = docType === 'regra' ? Scale : docType === 'tabela' ? TableIcon : FileText

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Backdrop */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/50 dark:bg-black/70" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-4xl h-[85vh] transform overflow-hidden rounded-2xl bg-surface-base shadow-2xl transition-all flex flex-col">
                {/* Header */}
                <div className="flex-shrink-0 px-6 py-4 border-b border-surface-border bg-gray-50/50 dark:bg-surface-elevated/30">
                  <div className="flex items-center justify-between gap-4">
                    {/* Título com ícone */}
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`
                        p-2 rounded-lg
                        ${docType === 'regra'
                          ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                          : docType === 'tabela'
                            ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                            : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                        }
                      `}>
                        <TypeIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <Dialog.Title className="text-lg font-semibold text-gray-900 dark:text-slate-100 truncate">
                          {docTitle}
                        </Dialog.Title>
                        <p className="text-xs text-gray-500 dark:text-slate-400 capitalize">
                          {docType === 'regra' ? 'Regra' : docType === 'tabela' ? 'Tabela' : 'Documento'}
                        </p>
                      </div>
                    </div>

                    {/* Ações */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {/* Abrir na área de docs */}
                      <button
                        onClick={handleOpenInDocs}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-slate-300 hover:bg-interactive-hover rounded-md transition-colors"
                        title="Abrir na área de documentação"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span className="hidden sm:inline">Abrir em Docs</span>
                      </button>

                      {/* Fechar */}
                      <button
                        onClick={onClose}
                        className="p-2 text-gray-500 dark:text-slate-400 hover:bg-interactive-hover rounded-md transition-colors"
                        title="Fechar"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                  {isLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <div className="flex flex-col items-center gap-3">
                        <Loader2 className="w-8 h-8 text-primary dark:text-primary-light animate-spin" />
                        <p className="text-sm text-gray-500 dark:text-slate-400">Carregando documento...</p>
                      </div>
                    </div>
                  ) : error ? (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center max-w-sm">
                        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                          <X className="w-6 h-6 text-red-600 dark:text-red-400" />
                        </div>
                        <p className="text-gray-600 dark:text-slate-400">{error}</p>
                        <button
                          onClick={handleOpenInDocs}
                          className="mt-4 px-4 py-2 text-sm font-medium text-primary dark:text-primary-light hover:underline"
                        >
                          Tentar na área de documentação
                        </button>
                      </div>
                    </div>
                  ) : (
                    <article className="prose prose-sm dark:prose-invert max-w-none prose-headings:scroll-mt-20 prose-a:text-primary dark:prose-a:text-primary-light">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        rehypePlugins={[rehypeRaw]}
                        components={markdownComponents as never}
                      >
                        {processedContent}
                      </ReactMarkdown>
                    </article>
                  )}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}
