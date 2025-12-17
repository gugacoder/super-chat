/**
 * DocsPage - Pagina principal do explorador de documentacao LYT
 *
 * Nova arquitetura com URLs semanticas:
 * - /docs -> seletor de bibliotecas
 * - /docs/{library} -> pagina inicial da biblioteca
 * - /docs/{library}/{path} -> documento especifico
 * - /docs/{library}/{path}#anchor -> secao especifica
 */

import { DocsProvider } from '@/contexts/DocsContext'
import { DocsLayout } from '@/components/docs'
import { useDocs } from '@/hooks/useDocs'

/**
 * Componente interno que renderiza o conteudo
 */
function DocsPageContent() {
  const { isEnabled, isConfigLoaded } = useDocs()

  // Loading state
  if (!isConfigLoaded) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-4rem)] bg-white dark:bg-surface-base">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500" />
      </div>
    )
  }

  // Disabled state
  if (!isEnabled) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-4rem)] bg-gray-50 dark:bg-surface-subtle">
        <div className="text-center p-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-2">
            Documentacao Desabilitada
          </h2>
          <p className="text-gray-500 dark:text-slate-400">
            A documentacao esta desabilitada nesta instancia.
          </p>
          <p className="text-sm text-gray-400 dark:text-slate-500 mt-2">
            Configure DOCS_ENABLED=true no .env para habilitar.
          </p>
        </div>
      </div>
    )
  }

  return <DocsLayout />
}

/**
 * Pagina de documentacao com provider
 */
export function DocsPage() {
  return (
    <DocsProvider>
      <DocsPageContent />
    </DocsProvider>
  )
}
