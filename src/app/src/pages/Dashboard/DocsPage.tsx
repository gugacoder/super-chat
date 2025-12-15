/**
 * DocsPage - Página principal do explorador de documentação LYT
 */

import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { DocsProvider } from '@/contexts/DocsContext'
import { DocsLayout } from '@/components/docs'
import { useDocs } from '@/hooks/useDocs'

/**
 * Componente interno que carrega o índice na montagem
 * Também detecta query parameter ?doc=NomeDocumento para navegação via URL
 */
function DocsPageContent() {
  const { goToIndex, currentDoc, isEnabled, isConfigLoaded, resolveAndLoadDoc } = useDocs()
  const [searchParams, setSearchParams] = useSearchParams()
  const docParam = searchParams.get('doc')
  const processedDocRef = useRef<string | null>(null)

  // Carrega documento do query parameter (navegação via URL direta)
  useEffect(() => {
    if (isConfigLoaded && isEnabled && docParam && docParam !== processedDocRef.current) {
      processedDocRef.current = docParam
      resolveAndLoadDoc(docParam)
    }
  }, [isConfigLoaded, isEnabled, docParam, resolveAndLoadDoc])

  // Sincroniza URL quando documento muda (via menu, wikilink, busca)
  useEffect(() => {
    if (currentDoc) {
      const docName = currentDoc.filename.replace(/\.md$/, '')
      const currentParam = searchParams.get('doc')

      // Só atualiza se diferente (evita loop infinito)
      if (currentParam !== docName) {
        // Marca como processado ANTES de atualizar URL para evitar que o outro effect recarregue
        processedDocRef.current = docName
        setSearchParams({ doc: docName }, { replace: true })
      }
    }
  }, [currentDoc, searchParams, setSearchParams])

  // Carrega o índice quando não há documento atual e não tem param
  useEffect(() => {
    if (isConfigLoaded && isEnabled && !currentDoc && !docParam) {
      goToIndex()
    }
  }, [isConfigLoaded, isEnabled, currentDoc, docParam, goToIndex])

  // Se não está habilitado, mostra mensagem
  if (isConfigLoaded && !isEnabled) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-4rem)] bg-gray-50 dark:bg-surface-subtle">
        <div className="text-center p-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-2">
            Documentação Desabilitada
          </h2>
          <p className="text-gray-500 dark:text-slate-400">
            A documentação está desabilitada nesta instância.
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
 * Página de documentação com provider
 */
export function DocsPage() {
  return (
    <DocsProvider>
      <DocsPageContent />
    </DocsProvider>
  )
}
