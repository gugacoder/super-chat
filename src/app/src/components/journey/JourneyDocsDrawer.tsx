// components/journey/JourneyDocsDrawer.tsx
/**
 * Drawer lateral para exibição de documentação do aplicativo
 *
 * Desliza da direita, permite navegar pela documentação completa
 * sem sair da página atual. A jornada do usuário referencia esta área.
 */

import { useState, useEffect, useCallback, useMemo } from 'react'
import { X, ChevronRight, BookOpen, Home } from 'lucide-react'
import { useJourneyProgress } from '@/hooks/useJourneyProgress'
import { getJourneyDocById } from '@/services/journeyService'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

// Item especial para o índice (sempre primeiro no menu)
const INDEX_ITEM = {
  id: 'index',
  label: 'Início',
  path: '',
  weight: 0
}

interface JourneyDocsDrawerProps {
  isOpen: boolean
  onClose: () => void
  initialStepId?: string
}

export function JourneyDocsDrawer({ isOpen, onClose, initialStepId }: JourneyDocsDrawerProps) {
  const { steps } = useJourneyProgress()
  const [currentStepId, setCurrentStepId] = useState<string | null>(initialStepId || 'index')
  const [content, setContent] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Menu items: índice primeiro, depois os steps da jornada
  const menuItems = useMemo(() => [INDEX_ITEM, ...steps], [steps])

  // Carrega conteúdo quando step muda
  const loadContent = useCallback(async (stepId: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const doc = await getJourneyDocById(stepId)
      setContent(doc.content)
    } catch (err) {
      console.error('Failed to load journey doc:', err)
      setError('Não foi possível carregar a documentação.')
      setContent('')
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Carrega conteúdo inicial
  useEffect(() => {
    if (isOpen && currentStepId) {
      loadContent(currentStepId)
    }
  }, [isOpen, currentStepId, loadContent])

  // Atualiza step inicial quando prop muda
  useEffect(() => {
    if (initialStepId && initialStepId !== currentStepId) {
      setCurrentStepId(initialStepId)
    }
  }, [initialStepId, currentStepId])

  // Fecha com ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen, onClose])

  // Encontra step atual (incluindo o índice)
  const currentStep = menuItems.find(s => s.id === currentStepId)

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 z-40 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className={`
          fixed top-0 right-0 h-full w-full max-w-[612px] bg-surface-base
          shadow-2xl z-50 transform transition-transform duration-300 ease-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <h2 id="drawer-title" className="font-semibold text-gray-900 dark:text-slate-100">
              Documentação do Aplicativo
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-interactive-hover transition-colors"
            aria-label="Fechar documentação"
          >
            <X className="w-5 h-5 text-gray-500 dark:text-slate-400" />
          </button>
        </div>

        <div className="flex h-[calc(100%-56px)]">
          {/* Menu lateral */}
          <nav className="w-48 border-r border-surface-border overflow-y-auto">
            <ul className="py-2">
              {menuItems.map((item, index) => (
                <li key={item.id}>
                  <button
                    onClick={() => setCurrentStepId(item.id)}
                    className={`
                      w-full flex items-center gap-2 px-4 py-2 text-sm text-left
                      transition-colors
                      ${currentStepId === item.id
                        ? 'bg-primary/10 text-primary font-medium'
                        : 'text-gray-600 dark:text-slate-400 hover:bg-interactive-hover'
                      }
                    `}
                  >
                    {item.id === 'index' ? (
                      <Home className="w-5 h-5" />
                    ) : (
                      <span className="w-5 h-5 flex items-center justify-center rounded-full bg-gray-200 dark:bg-surface-muted text-xs font-medium">
                        {index}
                      </span>
                    )}
                    <span className="truncate">{item.label}</span>
                    {currentStepId === item.id && (
                      <ChevronRight className="w-4 h-4 ml-auto" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Conteúdo */}
          <div className="flex-1 overflow-y-auto">
            {isLoading ? (
              <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center h-full text-center px-4">
                <p className="text-red-500 mb-4">{error}</p>
                <button
                  onClick={() => currentStepId && loadContent(currentStepId)}
                  className="text-primary hover:underline"
                >
                  Tentar novamente
                </button>
              </div>
            ) : currentStep ? (
              <article className="p-6 prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {content}
                </ReactMarkdown>
              </article>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center px-4">
                <Home className="w-12 h-12 text-gray-300 dark:text-slate-600 mb-4" />
                <p className="text-gray-500 dark:text-slate-400">
                  Selecione um item do menu para ver a documentação.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
