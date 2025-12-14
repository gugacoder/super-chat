/**
 * DocsContext - Gerenciamento de estado global do explorador de documentação LYT
 *
 * Features:
 * - Navegação por menu hierárquico
 * - Histórico de documentos visitados
 * - Filtros por tags
 * - Busca full-text
 * - Resolução de links [[NomeArquivo]]
 */

import { createContext, useState, useEffect, useCallback, ReactNode } from 'react'
import type {
  MenuData,
  TagsData,
  DocFile,
  HistoryItem,
  DocsState,
  SearchResult,
  ResolveMatch,
} from '@/types/docs'
import * as docsService from '@/services/docsService'
import { registerLogoutCleanup, unregisterLogoutCleanup } from '@/lib/logoutCleanup'

const HISTORY_KEY = 'superchat:docs:history'
const MAX_HISTORY = 20

/**
 * Estado de desambiguação quando múltiplos arquivos têm mesmo nome
 */
export interface DisambiguationState {
  /** Nome do arquivo buscado */
  target: string
  /** Lista de matches ordenados por proximidade */
  options: ResolveMatch[]
}

/**
 * Interface do contexto
 */
export interface DocsContextType extends DocsState {
  // Ações de navegação
  loadDoc: (pasta: string, arquivo: string) => Promise<void>
  loadDocByPath: (path: string) => Promise<void>
  resolveAndLoadDoc: (nomeArquivo: string) => Promise<void>
  goToIndex: () => Promise<void>

  // Ações de filtro/busca
  setActiveFilters: (filters: string[]) => void
  toggleFilter: (tag: string) => void
  search: (query: string) => Promise<void>
  clearSearch: () => void

  // Ações de histórico
  clearHistory: () => void
  removeFromHistory: (arquivo: string) => void

  // Desambiguação
  disambiguation: DisambiguationState | null
  selectDisambiguation: (path: string) => Promise<void>
  cancelDisambiguation: () => void
}

export const DocsContext = createContext<DocsContextType | undefined>(undefined)

/**
 * Provider do contexto de docs
 */
export function DocsProvider({ children }: { children: ReactNode }) {
  // Estado inicial
  const [isEnabled, setIsEnabled] = useState(false)
  const [isConfigLoaded, setIsConfigLoaded] = useState(false)
  const [menu, setMenu] = useState<MenuData | null>(null)
  const [tags, setTags] = useState<TagsData | null>(null)
  const [currentDoc, setCurrentDoc] = useState<DocFile | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [activeFilters, setActiveFilters] = useState<string[]>([])
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [isLoadingMenu, setIsLoadingMenu] = useState(false)
  const [isLoadingDoc, setIsLoadingDoc] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [disambiguation, setDisambiguation] = useState<DisambiguationState | null>(null)

  // Carrega histórico do localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(HISTORY_KEY)
      if (saved) {
        setHistory(JSON.parse(saved))
      }
    } catch {
      // Ignora erro de parse
    }
  }, [])

  // Persiste histórico no localStorage
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
    }
  }, [history])

  // Registra limpeza no logout
  useEffect(() => {
    const cleanupFn = () => {
      setCurrentDoc(null)
      setSearchResults([])
      setActiveFilters([])
      // Não limpa histórico no logout - pode ser útil manter
    }

    registerLogoutCleanup(cleanupFn)

    return () => {
      unregisterLogoutCleanup(cleanupFn)
    }
  }, [])

  // Inicializa config e menu
  useEffect(() => {
    const init = async () => {
      try {
        const config = await docsService.getDocsConfig()
        setIsEnabled(config.enabled)
        setIsConfigLoaded(true)

        if (config.enabled) {
          setIsLoadingMenu(true)
          const [menuData, tagsData] = await Promise.all([
            docsService.getDocsMenu(),
            docsService.getDocsTags(),
          ])
          setMenu(menuData)
          setTags(tagsData)
          setIsLoadingMenu(false)
        }
      } catch (err) {
        console.error('Docs: Failed to initialize', err)
        setError('Failed to load documentation')
        setIsConfigLoaded(true)
        setIsLoadingMenu(false)
      }
    }

    init()
  }, [])

  // Adiciona item ao histórico
  const addToHistory = useCallback((doc: DocFile) => {
    const titulo = docsService.extractTitle(doc.content, doc.arquivo)
    const item: HistoryItem = {
      arquivo: doc.arquivo,
      pasta: doc.pasta,
      titulo,
      visitedAt: Date.now(),
    }

    setHistory(prev => {
      // Remove duplicata se existir
      const filtered = prev.filter(h => h.arquivo !== doc.arquivo)
      // Adiciona no início e limita tamanho
      return [item, ...filtered].slice(0, MAX_HISTORY)
    })
  }, [])

  // Carrega documento por pasta/arquivo
  const loadDoc = useCallback(async (pasta: string, arquivo: string) => {
    setIsLoadingDoc(true)
    setError(null)
    setDisambiguation(null)
    try {
      const doc = await docsService.getDocsFile(pasta, arquivo)
      setCurrentDoc(doc)
      addToHistory(doc)
    } catch (err) {
      console.error('Docs: Failed to load file', err)
      setError(`Failed to load: ${arquivo}`)
    } finally {
      setIsLoadingDoc(false)
    }
  }, [addToHistory])

  // Carrega documento por caminho completo (ex: "A/B/README.md")
  const loadDocByPath = useCallback(async (path: string) => {
    const lastSlash = path.lastIndexOf('/')
    const pasta = lastSlash === -1 ? '' : path.slice(0, lastSlash)
    const arquivo = lastSlash === -1 ? path : path.slice(lastSlash + 1)
    await loadDoc(pasta, arquivo)
  }, [loadDoc])

  // Resolve nome e carrega documento com suporte a desambiguação
  const resolveAndLoadDoc = useCallback(async (nomeArquivo: string) => {
    setIsLoadingDoc(true)
    setError(null)
    setDisambiguation(null)

    try {
      // Monta o contexto atual para cálculo de proximidade
      const context = currentDoc
        ? (currentDoc.pasta ? `${currentDoc.pasta}/${currentDoc.arquivo}` : currentDoc.arquivo)
        : undefined

      const resolved = await docsService.resolveDocsFile(nomeArquivo, context)

      if (!resolved.found || resolved.results.length === 0) {
        setError(`Documento não encontrado: ${nomeArquivo}`)
        setIsLoadingDoc(false)
        return
      }

      // Se precisa desambiguação, mostra popup
      if (resolved.disambiguation) {
        setDisambiguation({
          target: resolved.target,
          options: resolved.results,
        })
        setIsLoadingDoc(false)
        return
      }

      // Carrega o melhor match
      const best = resolved.results[0]
      await loadDocByPath(best.path)
    } catch (err) {
      console.error('Docs: Failed to resolve and load', err)
      setError(`Falha ao carregar: ${nomeArquivo}`)
    } finally {
      setIsLoadingDoc(false)
    }
  }, [currentDoc, loadDocByPath])

  // Seleciona uma opção da desambiguação
  const selectDisambiguation = useCallback(async (path: string) => {
    setDisambiguation(null)
    await loadDocByPath(path)
  }, [loadDocByPath])

  // Cancela desambiguação
  const cancelDisambiguation = useCallback(() => {
    setDisambiguation(null)
  }, [])

  // Vai para o índice (página inicial)
  const goToIndex = useCallback(async () => {
    await loadDoc('', 'Índice.md')
  }, [loadDoc])

  // Toggle de filtro de tag
  const toggleFilter = useCallback((tag: string) => {
    setActiveFilters(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }, [])

  // Busca full-text
  const search = useCallback(async (query: string) => {
    if (!query || query.length < 2) {
      setSearchResults([])
      return
    }

    setIsSearching(true)
    try {
      const { results } = await docsService.searchDocs(query)
      setSearchResults(results)
    } catch (err) {
      console.error('Docs: Search failed', err)
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }, [])

  // Limpa busca
  const clearSearch = useCallback(() => {
    setSearchResults([])
  }, [])

  // Limpa histórico
  const clearHistory = useCallback(() => {
    setHistory([])
    localStorage.removeItem(HISTORY_KEY)
  }, [])

  // Remove item do histórico
  const removeFromHistory = useCallback((arquivo: string) => {
    setHistory(prev => prev.filter(h => h.arquivo !== arquivo))
  }, [])

  const value: DocsContextType = {
    // Estado
    isEnabled,
    isConfigLoaded,
    menu,
    currentDoc,
    history,
    tags,
    activeFilters,
    searchResults,
    isLoadingMenu,
    isLoadingDoc,
    isSearching,
    error,

    // Ações de navegação
    loadDoc,
    loadDocByPath,
    resolveAndLoadDoc,
    goToIndex,

    // Ações de filtro/busca
    setActiveFilters,
    toggleFilter,
    search,
    clearSearch,

    // Ações de histórico
    clearHistory,
    removeFromHistory,

    // Desambiguação
    disambiguation,
    selectDisambiguation,
    cancelDisambiguation,
  }

  return (
    <DocsContext.Provider value={value}>
      {children}
    </DocsContext.Provider>
  )
}
