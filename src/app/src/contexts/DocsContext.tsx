/**
 * DocsContext - Gerenciamento de estado global do explorador de documentacao LYT
 *
 * Nova arquitetura com:
 * - URLs semanticas /wiki/{lib}/{path}#anchor
 * - Navegacao por wikilinks com resolucao por proximidade
 * - TOC com scroll spy
 * - Historico de navegacao com back/forward
 * - Conexoes (outbound links + backlinks)
 */

import { createContext, useState, useEffect, useCallback, useRef, ReactNode } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import type {
  DocsLibrary,
  TreeNode,
  Tag,
  DocFile,
  NavigationEntry,
  SearchResult,
  TocItem,
  ResolvedLink,
  BacklinkInfo,
  DisambiguationState,
  DocsState,
} from '@/types/docs'
import * as docsService from '@/services/docsService'
import { registerLogoutCleanup, unregisterLogoutCleanup } from '@/lib/logoutCleanup'

const HISTORY_KEY = 'superchat:docs:history'
const CURRENT_LIBRARY_KEY = 'superchat:docs:library'
const MAX_HISTORY = 50

/**
 * Interface do contexto
 */
export interface DocsContextType extends DocsState {
  // Navegacao
  navigate: (path: string, options?: { anchor?: string; replace?: boolean }) => void
  navigateToLibrary: (library: string) => void
  navigateBack: () => void
  navigateForward: () => void
  canGoBack: boolean
  canGoForward: boolean

  // Wikilinks
  resolveWikilink: (target: string) => Promise<ResolvedLink>
  handleWikilinkClick: (target: string, anchor?: string) => Promise<void>

  // Desambiguacao
  selectDisambiguation: (path: string) => void
  cancelDisambiguation: () => void

  // TOC
  setActiveHeading: (id: string | null) => void
  scrollToHeading: (id: string) => void

  // Busca
  search: (query: string) => Promise<void>
  searchByTag: (tag: string) => Promise<void>
  clearSearch: () => void

  // UI
  toggleSidebar: () => void
  toggleRightPanel: () => void
  setSidebarOpen: (open: boolean) => void
  setRightPanelOpen: (open: boolean) => void

  // Biblioteca
  setCurrentLibrary: (library: DocsLibrary) => Promise<void>

  // Utilitarios
  getDocUrl: (path: string, anchor?: string) => string
  copyLinkToClipboard: (path: string, anchor?: string) => Promise<void>
}

export const DocsContext = createContext<DocsContextType | undefined>(undefined)

/**
 * Gera anchor ID a partir de texto de heading
 */
export function generateAnchorId(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove acentos
    .replace(/[^a-z0-9\s-]/g, '')    // Remove especiais
    .trim()
    .replace(/\s+/g, '-')            // Espacos -> hifens
    .replace(/-+/g, '-')             // Multiplos hifens -> um
}

/**
 * Extrai TOC do conteudo markdown
 */
function extractToc(content: string): TocItem[] {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm
  const items: TocItem[] = []
  const idCounts = new Map<string, number>()
  let match

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length
    const text = match[2].trim()
    let id = generateAnchorId(text)

    // Handle duplicate IDs
    const count = idCounts.get(id) || 0
    if (count > 0) {
      id = `${id}-${count}`
    }
    idCounts.set(id.replace(/-\d+$/, ''), count + 1)

    items.push({ id, text, level, children: [] })
  }

  // Build nested structure
  const root: TocItem[] = []
  const stack: { item: TocItem; level: number }[] = []

  for (const item of items) {
    while (stack.length > 0 && stack[stack.length - 1].level >= item.level) {
      stack.pop()
    }

    if (stack.length === 0) {
      root.push(item)
    } else {
      stack[stack.length - 1].item.children.push(item)
    }

    stack.push({ item, level: item.level })
  }

  return root
}

/**
 * Extrai titulo do documento
 */
function extractTitle(content: string, filename: string, frontmatter?: { titulo?: string }): string {
  if (frontmatter?.titulo) return frontmatter.titulo
  const match = content.match(/^#\s+(.+)$/m)
  if (match) return match[1].trim()
  return filename.replace(/\.md$/, '')
}

/**
 * Gera slug URL-friendly a partir de um path
 * Replica a logica do backend para consistencia
 */
function generateSlug(path: string): string {
  const withoutExt = path.replace(/\.md$/i, '')
  const segments = withoutExt.split('/')
  const slugSegments = segments.map(segment => {
    return segment
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '+')
      .replace(/[^\w+\-]/g, '')
      .replace(/\++/g, '+')
      .replace(/^\+|\+$/g, '')
  })
  return slugSegments.join('/')
}

/**
 * Converte path interno para URL da aplicacao (usando slug)
 */
function pathToUrl(library: string, path: string, anchor?: string): string {
  // Gera slug para URL limpa
  const slug = generateSlug(path)
  const base = `/wiki/${library}/${slug}`
  return anchor ? `${base}#${anchor}` : base
}

/**
 * Extrai slug da URL
 * Retorna o slug (sem extensao) para ser resolvido via API
 */
function urlToSlug(pathname: string): { library: string; slug: string } | null {
  const match = pathname.match(/^\/wiki\/([^/]+)(?:\/(.*))?$/)
  if (!match) return null

  const library = match[1]
  const slug = match[2] || ''

  return { library, slug }
}

/**
 * Provider do contexto de docs
 */
export function DocsProvider({ children }: { children: ReactNode }) {
  const routerNavigate = useNavigate()
  const location = useLocation()

  // Estado inicial
  const [isEnabled, setIsEnabled] = useState(false)
  const [isConfigLoaded, setIsConfigLoaded] = useState(false)

  // Bibliotecas
  const [libraries, setLibraries] = useState<DocsLibrary[]>([])
  const [currentLibrary, setCurrentLibraryState] = useState<DocsLibrary | null>(null)

  // Navegacao
  const [tree, setTree] = useState<TreeNode[] | null>(null)
  const [currentDoc, setCurrentDoc] = useState<DocFile | null>(null)
  const [currentPath, setCurrentPath] = useState<string | null>(null)
  const [currentAnchor, setCurrentAnchor] = useState<string | null>(null)

  // TOC
  const [toc, setToc] = useState<TocItem[]>([])
  const [activeHeading, setActiveHeading] = useState<string | null>(null)

  // History
  const [history, setHistory] = useState<NavigationEntry[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  // Connections
  const [outboundLinks, setOutboundLinks] = useState<ResolvedLink[]>([])
  const [backlinks, setBacklinks] = useState<BacklinkInfo[]>([])

  // Filtros
  const [tags, setTags] = useState<Tag[] | null>(null)
  const [activeTags, setActiveTags] = useState<string[]>([])
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])

  // Loading states
  const [isLoadingTree, setIsLoadingTree] = useState(false)
  const [isLoadingDoc, setIsLoadingDoc] = useState(false)
  const [isSearching, setIsSearching] = useState(false)

  // UI State
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [rightPanelOpen, setRightPanelOpen] = useState(true)

  // Error state
  const [error, setError] = useState<string | null>(null)

  // Desambiguacao
  const [disambiguation, setDisambiguation] = useState<DisambiguationState | null>(null)

  // Refs para evitar loops
  const isNavigatingRef = useRef(false)
  const lastLoadedPathRef = useRef<string | null>(null)

  // Carrega historico do localStorage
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

  // Persiste historico no localStorage
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)))
    }
  }, [history])

  // Registra limpeza no logout
  useEffect(() => {
    const cleanupFn = () => {
      setCurrentDoc(null)
      setSearchResults([])
      setActiveTags([])
      setOutboundLinks([])
      setBacklinks([])
      setToc([])
    }

    registerLogoutCleanup(cleanupFn)
    return () => unregisterLogoutCleanup(cleanupFn)
  }, [])

  // Funcao para carregar tree e tags de uma biblioteca
  const loadLibraryData = useCallback(async (library: DocsLibrary) => {
    setIsLoadingTree(true)
    setActiveTags([])
    setSearchResults([])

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

  // Inicializa config e bibliotecas (apenas uma vez no mount)
  useEffect(() => {
    const init = async () => {
      try {
        const config = await docsService.getDocsConfig()
        setIsEnabled(config.enabled)
        setLibraries(config.libraries || [])
        setIsConfigLoaded(true)

        if (config.enabled && config.libraries?.length > 0) {
          // Tenta restaurar biblioteca do localStorage ou da URL
          const urlInfo = urlToSlug(window.location.pathname)
          const savedLibrary = localStorage.getItem(CURRENT_LIBRARY_KEY)

          let initialLibrary: DocsLibrary | undefined

          if (urlInfo) {
            initialLibrary = config.libraries.find(l => l.name === urlInfo.library)
          }

          if (!initialLibrary && savedLibrary) {
            initialLibrary = config.libraries.find(l => l.name === savedLibrary)
          }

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
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // Roda apenas no mount - navegacao é tratada em outro useEffect

  // Carrega documento quando URL muda
  useEffect(() => {
    // Debug log
    console.log('[DocsContext] URL change detected:', {
      pathname: location.pathname,
      hash: location.hash,
      isConfigLoaded,
      isEnabled,
      currentLibrary: currentLibrary?.name,
      isNavigating: isNavigatingRef.current,
    })

    if (!isConfigLoaded || !isEnabled || !currentLibrary) {
      console.log('[DocsContext] Skipping load - not ready')
      return
    }

    const urlInfo = urlToSlug(location.pathname)
    console.log('[DocsContext] URL parsed:', urlInfo)

    if (!urlInfo) {
      console.log('[DocsContext] Invalid URL format')
      return
    }

    // Verifica se e a mesma biblioteca
    if (urlInfo.library !== currentLibrary.name) {
      console.log('[DocsContext] Different library, switching to:', urlInfo.library)
      const targetLib = libraries.find(l => l.name === urlInfo.library)
      if (targetLib) {
        setCurrentLibraryState(targetLib)
        loadLibraryData(targetLib)
      }
      return
    }

    const slug = urlInfo.slug
    // Normaliza anchor: decode URL e remove acentos para bater com IDs dos headings
    const rawAnchor = location.hash?.slice(1) || null
    const anchor = rawAnchor ? generateAnchorId(decodeURIComponent(rawAnchor)) : null

    console.log('[DocsContext] Slug to load:', slug, 'Anchor:', anchor)

    // Carrega documento em background e atualiza estado apenas quando pronto
    const loadDocument = async () => {
      console.log('[DocsContext] Loading document by slug:', slug)

      // Limpa erro anterior
      setError(null)

      // Calcula o path esperado antes de carregar (para verificar se é o mesmo doc)
      let expectedPath: string | null = null
      if (!slug) {
        expectedPath = currentLibrary.indexPage || 'README.md'
      }

      // Verifica se é apenas mudança de anchor no mesmo documento
      // (só funciona se já sabemos o path - para slugs precisamos resolver primeiro)
      if (expectedPath && expectedPath === lastLoadedPathRef.current && currentDoc) {
        console.log('[DocsContext] Same document (index), updating anchor only')
        if (anchor !== currentAnchor) {
          setCurrentAnchor(anchor)
        }
        return
      }

      // Mostra loading apenas se não há documento carregado ainda
      const showLoading = !currentDoc
      if (showLoading) {
        setIsLoadingDoc(true)
      }

      try {
        let doc: DocFile
        let path: string

        if (!slug) {
          // Sem slug, carrega pagina inicial da biblioteca
          const indexPage = currentLibrary.indexPage || 'README.md'
          const { folder, filename } = docsService.parsePath(indexPage)
          doc = await docsService.getDocsFile(folder, filename, currentLibrary.name)
          path = indexPage
        } else {
          // Primeiro tenta resolver o slug via API
          const resolved = await docsService.resolveSlug(slug, currentLibrary.name)

          if (resolved) {
            // Slug encontrado - carrega pelo path real
            console.log('[DocsContext] Slug resolved to path:', resolved.path)

            // Verifica se é o mesmo documento (agora que sabemos o path real)
            if (resolved.path === lastLoadedPathRef.current && currentDoc) {
              console.log('[DocsContext] Same document, updating anchor only')
              if (anchor !== currentAnchor) {
                setCurrentAnchor(anchor)
              }
              if (showLoading) setIsLoadingDoc(false)
              return
            }

            doc = await docsService.getDocsFile(resolved.folder, resolved.filename, currentLibrary.name)
            path = resolved.path
          } else {
            // Slug nao encontrado - tenta carregar diretamente como path legado
            console.log('[DocsContext] Slug not found, trying as legacy path')
            const legacyPath = slug.replace(/\+/g, ' ') + '.md'
            const { folder, filename } = docsService.parsePath(legacyPath)
            doc = await docsService.getDocsFile(folder, filename, currentLibrary.name)
            path = legacyPath
          }
        }

        console.log('[DocsContext] Document loaded:', doc.filename, 'Content length:', doc.content.length)

        // Prepara todos os dados antes de atualizar o estado
        const tocItems = extractToc(doc.content)
        const title = extractTitle(doc.content, doc.filename, doc.frontmatter)

        // Resolve links em background (não bloqueia a renderização)
        const linksPromise = resolveOutboundLinks(doc.links, path, currentLibrary.name)

        // Atualiza todos os estados de uma vez (React batching)
        lastLoadedPathRef.current = path
        setCurrentDoc(doc)
        setCurrentPath(path)
        setCurrentAnchor(anchor)
        setToc(tocItems)
        if (showLoading) setIsLoadingDoc(false)

        // Adiciona ao historico
        addToHistory(currentLibrary.name, path, title, anchor)

        // Atualiza links quando prontos (não bloqueia UI)
        linksPromise.then(links => {
          setOutboundLinks(links)
        }).catch(() => {
          setOutboundLinks([])
        })

        // TODO: Fetch backlinks quando API suportar
        setBacklinks([])

      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error'
        console.error(`[DocsContext] Failed to load [${slug}]:`, message, err)
        setError(message.includes('not found') ? `Documento nao encontrado: ${slug}` : message)
        if (showLoading) setIsLoadingDoc(false)
      }
    }

    loadDocument()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.hash, isConfigLoaded, isEnabled, currentLibrary?.name])

  // Resolve todos os outbound links
  const resolveOutboundLinks = async (
    links: string[],
    contextPath: string,
    library: string
  ): Promise<ResolvedLink[]> => {
    const resolved: ResolvedLink[] = []

    for (const link of links) {
      // Parse wikilink: [[Target|Display]] or [[Target#Anchor|Display]]
      const match = link.match(/^([^|#]+)(?:#([^|]+))?(?:\|(.+))?$/)
      if (!match) continue

      const target = match[1].trim()
      const anchor = match[2]?.trim()
      const displayText = match[3]?.trim() || target

      try {
        const response = await docsService.resolveDocsFile(target, contextPath, library)

        resolved.push({
          original: `[[${link}]]`,
          target,
          displayText,
          anchor,
          resolvedPath: response.found ? response.results[0]?.path || null : null,
          disambiguation: response.disambiguation,
          matches: response.results,
        })
      } catch {
        resolved.push({
          original: `[[${link}]]`,
          target,
          displayText,
          anchor,
          resolvedPath: null,
          disambiguation: false,
        })
      }
    }

    return resolved
  }

  // Adiciona entrada ao historico
  const addToHistory = useCallback((library: string, path: string, _title: string, anchor?: string | null) => {
    const entry: NavigationEntry = {
      library,
      path,
      anchor: anchor || undefined,
      scrollPosition: 0,
      timestamp: Date.now(),
    }

    setHistory(prev => {
      // Remove entrada duplicada se existir
      const filtered = prev.filter(
        h => !(h.library === library && h.path === path)
      )
      return [entry, ...filtered].slice(0, MAX_HISTORY)
    })

    setHistoryIndex(0)
  }, [])

  // Navegacao
  const navigate = useCallback((path: string, options?: { anchor?: string; replace?: boolean }) => {
    if (!currentLibrary) return

    isNavigatingRef.current = true
    const url = pathToUrl(currentLibrary.name, path, options?.anchor)
    routerNavigate(url, { replace: options?.replace })

    // Reset flag apos navegacao
    setTimeout(() => {
      isNavigatingRef.current = false
    }, 100)
  }, [currentLibrary, routerNavigate])

  const navigateToLibrary = useCallback((libraryName: string) => {
    const library = libraries.find(l => l.name === libraryName)
    if (!library) return

    setCurrentLibraryState(library)
    localStorage.setItem(CURRENT_LIBRARY_KEY, libraryName)
    loadLibraryData(library)

    // Navega para index da biblioteca
    const indexPage = library.indexPage || 'README.md'
    const url = pathToUrl(libraryName, indexPage)
    routerNavigate(url)
  }, [libraries, loadLibraryData, routerNavigate])

  const navigateBack = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const entry = history[historyIndex + 1]
      setHistoryIndex(historyIndex + 1)

      isNavigatingRef.current = true
      const url = pathToUrl(entry.library, entry.path, entry.anchor)
      routerNavigate(url)
      setTimeout(() => { isNavigatingRef.current = false }, 100)
    }
  }, [history, historyIndex, routerNavigate])

  const navigateForward = useCallback(() => {
    if (historyIndex > 0) {
      const entry = history[historyIndex - 1]
      setHistoryIndex(historyIndex - 1)

      isNavigatingRef.current = true
      const url = pathToUrl(entry.library, entry.path, entry.anchor)
      routerNavigate(url)
      setTimeout(() => { isNavigatingRef.current = false }, 100)
    }
  }, [history, historyIndex, routerNavigate])

  // Wikilink resolution
  const resolveWikilink = useCallback(async (target: string): Promise<ResolvedLink> => {
    if (!currentLibrary || !currentPath) {
      return {
        original: `[[${target}]]`,
        target,
        displayText: target,
        resolvedPath: null,
        disambiguation: false,
      }
    }

    // Parse target: Name#Anchor|Display
    const match = target.match(/^([^|#]+)(?:#([^|]+))?(?:\|(.+))?$/)
    const name = match?.[1]?.trim() || target
    const anchor = match?.[2]?.trim()
    const displayText = match?.[3]?.trim() || name

    try {
      const response = await docsService.resolveDocsFile(name, currentPath, currentLibrary.name)

      return {
        original: `[[${target}]]`,
        target: name,
        displayText,
        anchor,
        resolvedPath: response.found ? response.results[0]?.path || null : null,
        disambiguation: response.disambiguation,
        matches: response.results,
      }
    } catch {
      return {
        original: `[[${target}]]`,
        target: name,
        displayText,
        anchor,
        resolvedPath: null,
        disambiguation: false,
      }
    }
  }, [currentLibrary, currentPath])

  const handleWikilinkClick = useCallback(async (target: string, anchor?: string) => {
    const resolved = await resolveWikilink(target)

    if (resolved.disambiguation && resolved.matches) {
      setDisambiguation({
        target: resolved.target,
        options: resolved.matches,
      })
      return
    }

    if (resolved.resolvedPath) {
      navigate(resolved.resolvedPath, { anchor: anchor || resolved.anchor })
    } else {
      setError(`Documento nao encontrado: ${target}`)
    }
  }, [resolveWikilink, navigate])

  // Desambiguacao
  const selectDisambiguation = useCallback((path: string) => {
    setDisambiguation(null)
    navigate(path)
  }, [navigate])

  const cancelDisambiguation = useCallback(() => {
    setDisambiguation(null)
  }, [])

  // TOC
  const scrollToHeading = useCallback((id: string) => {
    // ID já está normalizado (sem acentos)
    const element = document.getElementById(id)

    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setCurrentAnchor(id)
      // Update URL hash - ID já está limpo, não precisa encode
      window.history.replaceState(null, '', `#${id}`)
    }
  }, [])

  // Busca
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

  const clearSearch = useCallback(() => {
    setSearchResults([])
  }, [])

  // UI toggles
  const toggleSidebar = useCallback(() => setSidebarOpen(prev => !prev), [])
  const toggleRightPanel = useCallback(() => setRightPanelOpen(prev => !prev), [])

  // Biblioteca
  const setCurrentLibrary = useCallback(async (library: DocsLibrary) => {
    setCurrentLibraryState(library)
    localStorage.setItem(CURRENT_LIBRARY_KEY, library.name)
    setCurrentDoc(null)
    setCurrentPath(null)
    lastLoadedPathRef.current = null
    await loadLibraryData(library)
  }, [loadLibraryData])

  // Utilitarios
  const getDocUrl = useCallback((path: string, anchor?: string): string => {
    if (!currentLibrary) return ''
    const baseUrl = window.location.origin
    return baseUrl + pathToUrl(currentLibrary.name, path, anchor)
  }, [currentLibrary])

  const copyLinkToClipboard = useCallback(async (path: string, anchor?: string) => {
    const url = getDocUrl(path, anchor)
    try {
      await navigator.clipboard.writeText(url)
    } catch (err) {
      console.error('Failed to copy to clipboard', err)
    }
  }, [getDocUrl])

  const value: DocsContextType = {
    // Estado
    isEnabled,
    isConfigLoaded,
    libraries,
    currentLibrary,
    tree,
    currentDoc,
    currentPath,
    currentAnchor,
    toc,
    activeHeading,
    history,
    historyIndex,
    outboundLinks,
    backlinks,
    tags,
    activeTags,
    searchResults,
    isLoadingTree,
    isLoadingDoc,
    isSearching,
    sidebarOpen,
    rightPanelOpen,
    error,
    disambiguation,

    // Navegacao
    navigate,
    navigateToLibrary,
    navigateBack,
    navigateForward,
    canGoBack: historyIndex < history.length - 1,
    canGoForward: historyIndex > 0,

    // Wikilinks
    resolveWikilink,
    handleWikilinkClick,

    // Desambiguacao
    selectDisambiguation,
    cancelDisambiguation,

    // TOC
    setActiveHeading,
    scrollToHeading,

    // Busca
    search,
    searchByTag,
    clearSearch,

    // UI
    toggleSidebar,
    toggleRightPanel,
    setSidebarOpen,
    setRightPanelOpen,

    // Biblioteca
    setCurrentLibrary,

    // Utilitarios
    getDocUrl,
    copyLinkToClipboard,
  }

  return (
    <DocsContext.Provider value={value}>
      {children}
    </DocsContext.Provider>
  )
}
