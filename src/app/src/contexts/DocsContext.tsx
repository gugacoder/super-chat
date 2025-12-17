/**
 * DocsContext - Gerenciamento de estado global do explorador de documentação LYT
 *
 * Features:
 * - Múltiplas bibliotecas com tabs horizontais
 * - Navegação por menu hierárquico
 * - Histórico de documentos visitados
 * - Filtros por tags
 * - Busca full-text
 * - Resolução de links [[NomeArquivo]]
 *
 * Aligned with n8n workflow (workflows/docs.json) response formats
 */

import { createContext, useState, useEffect, useCallback, ReactNode } from 'react'
import type {
  DocsLibrary,
  TreeNode,
  Tag,
  DocFile,
  HistoryItem,
  DocsState,
  SearchResult,
  ResolveMatch,
} from '@/types/docs'
import * as docsService from '@/services/docsService'
import { registerLogoutCleanup, unregisterLogoutCleanup } from '@/lib/logoutCleanup'

const HISTORY_KEY = 'superchat:docs:history'
const CURRENT_LIBRARY_KEY = 'superchat:docs:library'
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
  // Ações de biblioteca
  setCurrentLibrary: (library: DocsLibrary) => Promise<void>

  // Ações de navegação
  loadDoc: (folder: string, filename: string) => Promise<void>
  loadDocByPath: (path: string) => Promise<void>
  loadDocFromHistory: (item: HistoryItem) => Promise<void>
  resolveAndLoadDoc: (nomeArquivo: string) => Promise<void>
  goToIndex: () => Promise<void>

  // Ações de filtro/busca
  setActiveTags: (tags: string[]) => void
  toggleTag: (tag: string) => void
  search: (query: string) => Promise<void>
  clearSearch: () => void
  searchByTag: (tag: string) => Promise<void>

  // Ações de histórico
  clearHistory: () => void
  removeFromHistory: (library: string, filename: string) => void

  // Desambiguação
  disambiguation: DisambiguationState | null
  selectDisambiguation: (path: string) => Promise<void>
  cancelDisambiguation: () => void

  // Explorador de pastas
  explorerPath: string
  setExplorerPath: (path: string) => void
}

export const DocsContext = createContext<DocsContextType | undefined>(undefined)

/**
 * Provider do contexto de docs
 */
export function DocsProvider({ children }: { children: ReactNode }) {
  // Estado inicial
  const [isEnabled, setIsEnabled] = useState(false)
  const [isConfigLoaded, setIsConfigLoaded] = useState(false)

  // Bibliotecas
  const [libraries, setLibraries] = useState<DocsLibrary[]>([])
  const [currentLibrary, setCurrentLibraryState] = useState<DocsLibrary | null>(null)

  // Navegação
  const [tree, setTree] = useState<TreeNode[] | null>(null)
  const [tags, setTags] = useState<Tag[] | null>(null)
  const [currentDoc, setCurrentDoc] = useState<DocFile | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])

  // Filtros
  const [activeTags, setActiveTags] = useState<string[]>([])
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])

  // Loading states
  const [isLoadingTree, setIsLoadingTree] = useState(false)
  const [isLoadingDoc, setIsLoadingDoc] = useState(false)
  const [isSearching, setIsSearching] = useState(false)

  // Error state
  const [error, setError] = useState<string | null>(null)

  // Desambiguação
  const [disambiguation, setDisambiguation] = useState<DisambiguationState | null>(null)

  // Estado do explorador de pastas
  const [explorerPath, setExplorerPath] = useState('')

  // Carrega histórico e biblioteca atual do localStorage
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem(HISTORY_KEY)
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory))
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
      setActiveTags([])
      // Não limpa histórico no logout - pode ser útil manter
    }

    registerLogoutCleanup(cleanupFn)

    return () => {
      unregisterLogoutCleanup(cleanupFn)
    }
  }, [])

  // Função para carregar tree e tags de uma biblioteca
  const loadLibraryData = useCallback(async (library: DocsLibrary) => {
    setIsLoadingTree(true)
    setActiveTags([])
    setSearchResults([])
    setExplorerPath('')

    try {
      const [treeData, tagsData] = await Promise.all([
        docsService.getDocsTree(library.name),
        docsService.getDocsTags(library.name),
      ])
      setTree(treeData)
      setTags(tagsData)
    } catch (err) {
      console.error(`Docs: Failed to load library data [${library.name}]:`, err)
      setTree(null)
      setTags(null)
    } finally {
      setIsLoadingTree(false)
    }
  }, [])

  // Inicializa config e bibliotecas
  useEffect(() => {
    const init = async () => {
      try {
        const config = await docsService.getDocsConfig()
        setIsEnabled(config.enabled)
        setLibraries(config.libraries || [])
        setIsConfigLoaded(true)

        if (config.enabled && config.libraries?.length > 0) {
          // Tenta restaurar biblioteca do localStorage
          const savedLibrary = localStorage.getItem(CURRENT_LIBRARY_KEY)
          let initialLibrary = config.libraries.find(l => l.name === savedLibrary)

          // Fallback para default ou primeira
          if (!initialLibrary) {
            initialLibrary = config.libraries.find(l => l.name === config.defaultLibrary) || config.libraries[0]
          }

          setCurrentLibraryState(initialLibrary)
          await loadLibraryData(initialLibrary)
        }
      } catch (err) {
        console.error('Docs: Failed to initialize', err)
        setError('Failed to load documentation')
        setIsConfigLoaded(true)
        setIsLoadingTree(false)
      }
    }

    init()
  }, [loadLibraryData])

  // Ação para trocar biblioteca
  const setCurrentLibrary = useCallback(async (library: DocsLibrary) => {
    setCurrentLibraryState(library)
    localStorage.setItem(CURRENT_LIBRARY_KEY, library.name)
    setCurrentDoc(null)
    await loadLibraryData(library)
  }, [loadLibraryData])

  // Adiciona item ao histórico
  const addToHistory = useCallback((doc: DocFile, library: string) => {
    const title = docsService.extractTitle(doc.content, doc.filename)
    const item: HistoryItem = {
      library,
      folder: doc.folder,
      filename: doc.filename,
      title,
      visitedAt: Date.now(),
    }

    setHistory(prev => {
      // Remove duplicata se existir
      const filtered = prev.filter(
        h => h.filename !== doc.filename || h.folder !== doc.folder || h.library !== library
      )
      // Adiciona no início e limita tamanho
      return [item, ...filtered].slice(0, MAX_HISTORY)
    })
  }, [])

  // Carrega documento por folder/filename (com cache stale-while-revalidate)
  const loadDoc = useCallback(async (folder: string, filename: string) => {
    if (!currentLibrary) return

    setIsLoadingDoc(true)
    setError(null)
    setDisambiguation(null)
    try {
      const doc = await docsService.getDocsFile(folder, filename, currentLibrary.name, (freshDoc) => {
        // Callback: atualiza silenciosamente quando versão nova chega
        setCurrentDoc(freshDoc)
      })
      setCurrentDoc(doc)
      addToHistory(doc, currentLibrary.name)
    } catch (err) {
      const path = folder ? `${folder}/${filename}` : filename
      const message = err instanceof Error ? err.message : 'Unknown error'
      console.error(`Docs: Failed to load [${path}]:`, message)
      setError(message.includes('not found') ? `Documento não encontrado: ${path}` : message)
    } finally {
      setIsLoadingDoc(false)
    }
  }, [currentLibrary, addToHistory])

  // Carrega documento por caminho completo (ex: "A/B/README.md")
  const loadDocByPath = useCallback(async (path: string) => {
    const { folder, filename } = docsService.parsePath(path)
    await loadDoc(folder, filename)
  }, [loadDoc])

  // Carrega documento do histórico (pode trocar de biblioteca se necessário)
  const loadDocFromHistory = useCallback(async (item: HistoryItem) => {
    // Verifica se precisa trocar de biblioteca
    if (item.library !== currentLibrary?.name) {
      const targetLibrary = libraries.find(l => l.name === item.library)
      if (!targetLibrary) {
        console.error(`Docs: Library not found [${item.library}]`)
        setError(`Biblioteca não encontrada: ${item.library}`)
        return
      }
      // Troca de biblioteca e depois carrega o documento
      await setCurrentLibrary(targetLibrary)
    }

    // Agora carrega o documento (currentLibrary já está atualizado ou é o mesmo)
    setIsLoadingDoc(true)
    setError(null)
    setDisambiguation(null)
    try {
      const lib = item.library // Usa a biblioteca do item, não currentLibrary (pode ter mudado)
      const doc = await docsService.getDocsFile(item.folder, item.filename, lib, (freshDoc) => {
        setCurrentDoc(freshDoc)
      })
      setCurrentDoc(doc)
      addToHistory(doc, lib)
    } catch (err) {
      const path = item.folder ? `${item.folder}/${item.filename}` : item.filename
      const message = err instanceof Error ? err.message : 'Unknown error'
      console.error(`Docs: Failed to load [${path}]:`, message)
      setError(message.includes('not found') ? `Documento não encontrado: ${path}` : message)
    } finally {
      setIsLoadingDoc(false)
    }
  }, [currentLibrary, libraries, setCurrentLibrary, addToHistory])

  // Resolve nome e carrega documento com suporte a desambiguação
  const resolveAndLoadDoc = useCallback(async (nomeArquivo: string) => {
    if (!currentLibrary) return

    setIsLoadingDoc(true)
    setError(null)
    setDisambiguation(null)

    try {
      // Monta o contexto atual para cálculo de proximidade
      const context = currentDoc
        ? (currentDoc.folder ? `${currentDoc.folder}/${currentDoc.filename}` : currentDoc.filename)
        : undefined

      const resolved = await docsService.resolveDocsFile(nomeArquivo, context, currentLibrary.name)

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
      const message = err instanceof Error ? err.message : 'Unknown error'
      console.error(`Docs: Failed to resolve [${nomeArquivo}]:`, message)
      setError(message.includes('not found') ? `Documento não encontrado: ${nomeArquivo}` : message)
    } finally {
      setIsLoadingDoc(false)
    }
  }, [currentLibrary, currentDoc, loadDocByPath])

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
  // Se falhar, não mostra erro (silencioso para auto-load inicial)
  const goToIndex = useCallback(async () => {
    if (!currentLibrary) return

    // Usa indexPage da biblioteca ou README.md como padrão
    const libraryIndexPage = currentLibrary.indexPage || 'README.md'
    const { folder, filename } = docsService.parsePath(libraryIndexPage)

    setIsLoadingDoc(true)
    setError(null)
    setDisambiguation(null)
    try {
      const doc = await docsService.getDocsFile(folder, filename, currentLibrary.name)
      setCurrentDoc(doc)
      addToHistory(doc, currentLibrary.name)
    } catch (err) {
      // Silencioso - não seta erro para página inicial
      // Usuário pode navegar manualmente pelo explorador
      const path = folder ? `${folder}/${filename}` : filename
      console.warn(`Docs: Index page not found [${path}]`)
    } finally {
      setIsLoadingDoc(false)
    }
  }, [currentLibrary, addToHistory])

  // Toggle de filtro de tag
  const toggleTag = useCallback((tag: string) => {
    setActiveTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }, [])

  // Busca full-text
  const search = useCallback(async (query: string) => {
    if (!currentLibrary || !query || query.length < 2) {
      setSearchResults([])
      return
    }

    setIsSearching(true)
    try {
      const results = await docsService.searchDocs(query, 20, currentLibrary.name)
      setSearchResults(results)
    } catch (err) {
      console.error('Docs: Search failed', err)
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }, [currentLibrary])

  // Busca por tag
  const searchByTag = useCallback(async (tag: string) => {
    if (!currentLibrary) return

    setIsSearching(true)
    try {
      const results = await docsService.searchDocsByTag(tag, currentLibrary.name)
      setSearchResults(results)
    } catch (err) {
      console.error('Docs: Search by tag failed', err)
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }, [currentLibrary])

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
  const removeFromHistory = useCallback((library: string, filename: string) => {
    setHistory(prev => prev.filter(h => h.filename !== filename || h.library !== library))
  }, [])

  const value: DocsContextType = {
    // Estado - Config
    isEnabled,
    isConfigLoaded,

    // Estado - Bibliotecas
    libraries,
    currentLibrary,

    // Estado - Navegação
    tree,
    currentDoc,
    history,

    // Estado - Filtros
    tags,
    activeTags,
    searchResults,

    // Estado - Loading
    isLoadingTree,
    isLoadingDoc,
    isSearching,

    // Estado - Error
    error,

    // Ações de biblioteca
    setCurrentLibrary,

    // Ações de navegação
    loadDoc,
    loadDocByPath,
    loadDocFromHistory,
    resolveAndLoadDoc,
    goToIndex,

    // Ações de filtro/busca
    setActiveTags,
    toggleTag,
    search,
    searchByTag,
    clearSearch,

    // Ações de histórico
    clearHistory,
    removeFromHistory,

    // Desambiguação
    disambiguation,
    selectDisambiguation,
    cancelDisambiguation,

    // Explorador de pastas
    explorerPath,
    setExplorerPath,
  }

  return (
    <DocsContext.Provider value={value}>
      {children}
    </DocsContext.Provider>
  )
}
