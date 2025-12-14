/**
 * RightPanel - Sidebar fixa à direita com tabs (Sugestões | Histórico)
 * Layout: parte do flex container, não mais floating
 */

import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Lightbulb, History, X, Loader2, Plus, RefreshCw, Search, Pin } from 'lucide-react'
import { useSession } from '@/hooks/useSession'
import { useChat } from '@/hooks/useChat'
import { SessionList } from './SessionList'
import { SearchResultItem } from './SearchResultItem'
import { searchSessions } from '@/services/sessionService'
import { SearchResultItem as SearchResultType } from '@/types/session'
import { SUGGESTIONS_ENABLED } from '@/lib/featureFlags'

type TabType = 'suggestions' | 'history'

interface Suggestion {
  id: string
  title: string
  description: string
  prompt: string
}

interface SuggestionsCache {
  hash: string
  suggestions: Suggestion[]
}

const CACHE_KEY = 'chat_suggestions_cache'
const SEEN_KEY = 'chat_suggestions_seen'
const USED_KEY = 'chat_suggestions_used'
const RIGHT_PANEL_OPEN_KEY = 'superchat:rightPanel:open'

function getCache(): SuggestionsCache | null {
  try {
    const cached = localStorage.getItem(CACHE_KEY)
    return cached ? JSON.parse(cached) : null
  } catch {
    return null
  }
}

function setCache(data: SuggestionsCache) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch {
    // ignore
  }
}

function getSeenIds(): string[] {
  try {
    const seen = localStorage.getItem(SEEN_KEY)
    return seen ? JSON.parse(seen) : []
  } catch {
    return []
  }
}

function addSeenId(id: string) {
  try {
    const seen = getSeenIds()
    if (!seen.includes(id)) {
      seen.push(id)
      localStorage.setItem(SEEN_KEY, JSON.stringify(seen))
    }
  } catch {
    // ignore
  }
}

function getUsedIds(): string[] {
  try {
    const used = localStorage.getItem(USED_KEY)
    return used ? JSON.parse(used) : []
  } catch {
    return []
  }
}

function addUsedId(id: string) {
  try {
    const used = getUsedIds()
    if (!used.includes(id)) {
      used.push(id)
      localStorage.setItem(USED_KEY, JSON.stringify(used))
    }
  } catch {
    // ignore
  }
}

export function RightPanel() {
  // URL sync para deep linking de sessões
  const [searchParams, setSearchParams] = useSearchParams()

  const [isOpen, setIsOpen] = useState(() => {
    const saved = localStorage.getItem(RIGHT_PANEL_OPEN_KEY)
    return saved !== null ? saved === 'true' : false
  })
  const [isHoverOpen, setIsHoverOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<TabType>('history')
  const [suggestions, setSuggestions] = useState<Suggestion[]>(() => getCache()?.suggestions || [])
  const [seenIds, setSeenIds] = useState<string[]>(() => getSeenIds())
  const [usedIds, setUsedIds] = useState<string[]>(() => getUsedIds())
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false)
  const [suggestionsError, setSuggestionsError] = useState<string | null>(null)

  // Estado de pesquisa
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<SearchResultType[] | null>(null)
  const [isSearching, setIsSearching] = useState(false)

  // Estado de loading de sessão (não mais usado para carregamento, apenas para feedback visual)
  const [loadingSessionId, setLoadingSessionId] = useState<string | null>(null)

  const { sendMessage, startNewChat, setSessionMessages } = useChat()
  const {
    sessions,
    isLoadingSessions,
    currentSessionId,
    loadSessions,
    loadSessionHistory,
    getSessionInfo,
    renameSession,
    deleteSession,
    setCurrentSessionId
  } = useSession()

  // Conta sugestões não vistas
  const newSuggestionsCount = suggestions.filter(s => !seenIds.includes(s.id)).length

  // Persist open state to localStorage
  useEffect(() => {
    localStorage.setItem(RIGHT_PANEL_OPEN_KEY, String(isOpen))
  }, [isOpen])

  // Polling automático de sugestões a cada 5 minutos
  useEffect(() => {
    if (!SUGGESTIONS_ENABLED) return

    const POLL_INTERVAL = 5 * 60 * 1000

    const checkForUpdates = () => {
      const cached = getCache()

      fetch('/api/1/chat/suggestions')
        .then(res => res.json())
        .then(data => {
          const newHash = data?.data?.hash
          const newSuggestions = data?.data?.suggestions || []

          if (newHash && (!cached || cached.hash !== newHash)) {
            setCache({ hash: newHash, suggestions: newSuggestions })
            setSuggestions(newSuggestions)
          }
        })
        .catch(() => {
          // Silencioso em background
        })
    }

    const interval = setInterval(checkForUpdates, POLL_INTERVAL)
    return () => clearInterval(interval)
  }, [])

  // Marca sugestões como vistas quando abre a tab
  useEffect(() => {
    if (isOpen && activeTab === 'suggestions' && suggestions.length > 0) {
      const newIds = suggestions.filter(s => !seenIds.includes(s.id)).map(s => s.id)
      if (newIds.length > 0) {
        newIds.forEach(id => addSeenId(id))
        setSeenIds(prev => [...prev, ...newIds])
      }
    }
  }, [isOpen, activeTab, suggestions, seenIds])

  // Carrega sugestões quando abre a tab
  useEffect(() => {
    if (!SUGGESTIONS_ENABLED) return
    if (isOpen && activeTab === 'suggestions' && !isLoadingSuggestions) {
      const cached = getCache()

      if (suggestions.length === 0) {
        setIsLoadingSuggestions(true)
      }
      setSuggestionsError(null)

      fetch('/api/1/chat/suggestions')
        .then(res => res.json())
        .then(data => {
          const newHash = data?.data?.hash
          const newSuggestions = data?.data?.suggestions || []

          if (newHash && (!cached || cached.hash !== newHash)) {
            setCache({ hash: newHash, suggestions: newSuggestions })
            setSuggestions(newSuggestions)
          } else if (suggestions.length === 0 && newSuggestions.length > 0) {
            setSuggestions(newSuggestions)
          }
        })
        .catch(() => {
          if (suggestions.length === 0) {
            setSuggestionsError('Erro ao carregar sugestões')
          }
        })
        .finally(() => {
          setIsLoadingSuggestions(false)
        })
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, activeTab])

  // Debounce de pesquisa (300ms)
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults(null)
      return
    }

    const timer = setTimeout(async () => {
      setIsSearching(true)
      try {
        const data = await searchSessions(searchQuery)
        setSearchResults(data.matches)
      } catch (err) {
        console.error('Search error:', err)
        setSearchResults([])
      } finally {
        setIsSearching(false)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [searchQuery])

  // Limpa pesquisa ao trocar de tab
  useEffect(() => {
    if (activeTab !== 'history') {
      setSearchQuery('')
      setSearchResults(null)
    }
  }, [activeTab])

  const handleSuggestionClick = (id: string, prompt: string) => {
    addUsedId(id)
    setUsedIds(prev => prev.includes(id) ? prev : [...prev, id])
    closeHoverPanel() // Fecha se estiver em modo hover
    sendMessage(prompt) // Modelo vem do contexto automaticamente
  }

  const handleSelectSession = async (sessionId: string) => {
    if (loadingSessionId) return // Evita cliques múltiplos

    closeHoverPanel() // Fecha se estiver em modo hover

    // Navegar via URL - o hook useSessionUrlSync fará o carregamento
    setSearchParams({ id: sessionId }, { replace: false })
  }

  const handleNewChat = () => {
    closeHoverPanel() // Fecha se estiver em modo hover

    // Limpar URL - o hook iniciará novo chat
    setSearchParams({}, { replace: false })
    startNewChat()
    setCurrentSessionId(null)
  }

  const handleDeleteSession = async (sessionId: string) => {
    const currentUrlId = searchParams.get('id')

    // Se deletando a sessão atual (ou da URL), limpar URL primeiro
    if (sessionId === currentSessionId || sessionId === currentUrlId) {
      setSearchParams({}, { replace: true })
      startNewChat()
      setCurrentSessionId(null)
    }

    await deleteSession(sessionId)
  }

  // Handlers para click (expansão permanente)
  const handleOpenTab = (tab: TabType) => {
    // Se sugestões estiver desabilitado e tentar abrir, redireciona para histórico
    const targetTab = (!SUGGESTIONS_ENABLED && tab === 'suggestions') ? 'history' : tab
    setActiveTab(targetTab)
    setIsOpen(true)
    setIsHoverOpen(false) // Garante que não está em modo hover
  }

  // Handlers para hover (expansão temporária)
  const handleMouseEnterCollapsed = (tab: TabType) => {
    if (!isOpen) {
      // Se sugestões estiver desabilitado e tentar abrir, redireciona para histórico
      const targetTab = (!SUGGESTIONS_ENABLED && tab === 'suggestions') ? 'history' : tab
      setActiveTab(targetTab)
      setIsHoverOpen(true)
    }
  }

  const handleMouseLeavePanel = () => {
    if (isHoverOpen && !isOpen) {
      setIsHoverOpen(false)
    }
  }

  // Fecha o painel hover ao clicar em um item
  const closeHoverPanel = () => {
    if (isHoverOpen) {
      setIsHoverOpen(false)
    }
  }

  // Determina se o painel deve estar visualmente aberto
  const isPanelExpanded = isOpen || isHoverOpen

  // Barra de ícones (sempre visível quando colapsado ou em hover mode)
  const IconBar = () => (
    <div className="flex-shrink-0 flex flex-col items-center py-4 px-2 gap-2
                    bg-surface-base">
      <button
        onClick={() => handleOpenTab('history')}
        onMouseEnter={() => handleMouseEnterCollapsed('history')}
        className={`p-2 rounded-lg hover:bg-interactive-hover
                   transition-colors ${isHoverOpen && activeTab === 'history'
                     ? 'text-blue-600 dark:text-blue-400 bg-interactive-hover'
                     : 'text-gray-600 dark:text-slate-400'}`}
        title="Histórico de conversas"
      >
        <History className="w-5 h-5" />
      </button>
      {SUGGESTIONS_ENABLED && (
        <button
          onClick={() => handleOpenTab('suggestions')}
          onMouseEnter={() => handleMouseEnterCollapsed('suggestions')}
          className={`p-2 rounded-lg hover:bg-interactive-hover
                     transition-colors relative ${isHoverOpen && activeTab === 'suggestions'
                       ? 'text-amber-600 dark:text-amber-400 bg-interactive-hover'
                       : 'text-gray-600 dark:text-slate-400'}`}
          title="Sugestões de perguntas"
        >
          <Lightbulb className="w-5 h-5" />
          {newSuggestionsCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {newSuggestionsCount}
            </span>
          )}
        </button>
      )}
    </div>
  )

  // === Estado Fechado: apenas barra de ícones ===
  if (!isPanelExpanded) {
    return <IconBar />
  }

  // Conteúdo do painel (reutilizado em ambos os modos)
  const PanelContent = () => (
    <>
      {/* Header */}
      <div className="flex-shrink-0 p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {activeTab === 'suggestions' ? (
              <Lightbulb className="w-4 h-4 text-amber-500" />
            ) : (
              <History className="w-4 h-4 text-blue-500" />
            )}
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
              {activeTab === 'suggestions' ? 'Sugestões' : 'Histórico'}
            </h3>
          </div>
          <div className="flex items-center gap-1">
            {activeTab === 'history' && (
              <>
                <button
                  onClick={() => loadSessions()}
                  disabled={isLoadingSessions}
                  className="p-1.5 hover:bg-interactive-hover rounded transition-colors disabled:opacity-50"
                  title="Atualizar histórico"
                >
                  <RefreshCw className={`w-4 h-4 text-gray-500 dark:text-slate-400 ${isLoadingSessions ? 'animate-spin' : ''}`} />
                </button>
                <button
                  onClick={handleNewChat}
                  className="p-1.5 hover:bg-interactive-hover rounded transition-colors"
                  title="Nova conversa"
                >
                  <Plus className="w-4 h-4 text-gray-500 dark:text-slate-400" />
                </button>
              </>
            )}
            {isHoverOpen && !isOpen ? (
              // Modo hover: mostrar pin para fixar
              <button
                onClick={() => handleOpenTab(activeTab)}
                className="p-1.5 hover:bg-interactive-hover rounded transition-colors"
                title="Fixar painel"
              >
                <Pin className="w-4 h-4 text-gray-500 dark:text-slate-400" />
              </button>
            ) : (
              // Modo fixo: mostrar X para fechar
              <button
                onClick={() => {
                  setIsOpen(false)
                  setIsHoverOpen(false)
                }}
                className="p-1.5 hover:bg-interactive-hover rounded transition-colors"
                title="Fechar painel"
              >
                <X className="w-4 h-4 text-gray-500 dark:text-slate-400" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex-shrink-0 flex">
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors relative
            ${activeTab === 'history'
              ? 'text-blue-600 dark:text-blue-400'
              : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-300'
            }`}
        >
          <History className="w-4 h-4" />
          <span>Histórico</span>
          {activeTab === 'history' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
          )}
        </button>
        {SUGGESTIONS_ENABLED && (
          <button
            onClick={() => setActiveTab('suggestions')}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors relative
              ${activeTab === 'suggestions'
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-300'
              }`}
          >
            <Lightbulb className="w-4 h-4" />
            <span>Sugestões</span>
            {newSuggestionsCount > 0 && activeTab !== 'suggestions' && (
              <span className="w-2 h-2 bg-red-500 rounded-full" />
            )}
            {activeTab === 'suggestions' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500" />
            )}
          </button>
        )}
      </div>

      {/* Caixa de Pesquisa (apenas na tab Histórico) */}
      {activeTab === 'history' && (
        <div className="flex-shrink-0 px-3 py-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar conversas..."
              className="w-full pl-8 pr-8 py-1.5 text-sm rounded-md
                         border border-surface-border
                         bg-surface-elevated
                         text-gray-900 dark:text-white
                         placeholder-gray-400 dark:placeholder-slate-500
                         focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
                         transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2
                           p-0.5 rounded hover:bg-interactive-hover
                           text-gray-400 hover:text-gray-600 dark:hover:text-slate-300
                           transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Conteúdo */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {SUGGESTIONS_ENABLED && activeTab === 'suggestions' ? (
          // Tab Sugestões
          <div className="flex-1 overflow-y-auto p-2">
            {isLoadingSuggestions ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
              </div>
            ) : suggestionsError ? (
              <div className="text-center py-8 text-sm text-red-500">
                {suggestionsError}
              </div>
            ) : suggestions.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                <Lightbulb className="w-12 h-12 text-gray-300 dark:text-slate-600 mb-4" />
                <h4 className="text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
                  Nenhuma sugestão
                </h4>
                <p className="text-xs text-gray-500 dark:text-slate-400">
                  Sugestões aparecerão aqui
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {suggestions.map((suggestion) => {
                  const isNew = !seenIds.includes(suggestion.id)
                  const isUsed = usedIds.includes(suggestion.id)
                  return (
                    <button
                      key={suggestion.id}
                      onClick={() => handleSuggestionClick(suggestion.id, suggestion.prompt)}
                      className={`w-full text-left p-3 rounded-lg
                                 hover:bg-primary/10 dark:hover:bg-primary/20
                                 border transition-colors group
                                 ${isUsed
                                   ? 'bg-gray-100/50 dark:bg-surface-elevated/50 border-surface-border'
                                   : isNew
                                     ? 'bg-gray-50 dark:bg-surface-elevated border-amber-300/50 dark:border-amber-500/30'
                                     : 'bg-gray-50 dark:bg-surface-elevated border-surface-border'
                                 }
                                 hover:border-primary/30 dark:hover:border-primary/30`}
                    >
                      <div className="flex items-start gap-2">
                        {isNew && !isUsed && (
                          <span className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                        )}
                        {isUsed && (
                          <span className="mt-0.5 text-green-500 dark:text-green-400 flex-shrink-0 text-xs">✓</span>
                        )}
                        <div className="flex-1">
                          <h4 className={`text-sm font-medium mb-1
                                         group-hover:text-primary dark:group-hover:text-primary-light
                                         ${isUsed
                                           ? 'text-gray-500 dark:text-slate-400'
                                           : 'text-gray-900 dark:text-white'
                                         }`}>
                            {suggestion.title}
                          </h4>
                          <p className="text-xs text-gray-500 dark:text-slate-400 line-clamp-2">
                            {suggestion.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        ) : (
          // Tab Histórico
          <div className="flex-1 overflow-y-auto">
            {/* Estado: Pesquisando */}
            {isSearching && (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
              </div>
            )}

            {/* Estado: Resultados da pesquisa */}
            {!isSearching && searchResults !== null && (
              <div className="p-2 space-y-2">
                {searchResults.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
                    <Search className="w-10 h-10 text-gray-300 dark:text-slate-600 mb-3" />
                    <p className="text-sm text-gray-500 dark:text-slate-400">
                      Nenhum resultado para "{searchQuery}"
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="text-xs text-gray-400 dark:text-slate-500 px-1">
                      {searchResults.length} resultado{searchResults.length !== 1 ? 's' : ''} encontrado{searchResults.length !== 1 ? 's' : ''}
                    </p>
                    {searchResults.map((result) => (
                      <SearchResultItem
                        key={result.sessionId}
                        result={result}
                        onSelect={handleSelectSession}
                      />
                    ))}
                  </>
                )}
              </div>
            )}

            {/* Estado: Lista normal de sessões */}
            {!isSearching && searchResults === null && (
              <SessionList
                sessions={sessions}
                currentSessionId={currentSessionId}
                isLoading={isLoadingSessions}
                loadingSessionId={loadingSessionId}
                onSelectSession={handleSelectSession}
                onRenameSession={renameSession}
                onDeleteSession={handleDeleteSession}
                onGetSessionInfo={getSessionInfo}
              />
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 p-3">
        <p className="text-xs text-gray-400 dark:text-slate-500 text-center">
          {SUGGESTIONS_ENABLED && activeTab === 'suggestions'
            ? 'Clique para enviar ao chat'
            : 'Clique para carregar conversa'
          }
        </p>
      </div>
    </>
  )

  // === Estado Hover: barra de ícones + painel flutuante ===
  if (isHoverOpen && !isOpen) {
    return (
      <div className="relative flex-shrink-0">
        <IconBar />
        {/* Painel flutuante */}
        <div
          className="absolute right-full top-0 h-full w-80 flex flex-col
                     bg-surface-base shadow-xl border-l border-surface-border
                     z-50"
          onMouseLeave={handleMouseLeavePanel}
        >
          <PanelContent />
        </div>
      </div>
    )
  }

  // === Estado Aberto (permanente): sidebar completa ===
  return (
    <div
      className="flex-shrink-0 w-80 flex flex-col bg-surface-base"
      onMouseLeave={handleMouseLeavePanel}
    >
      <PanelContent />
    </div>
  )
}
