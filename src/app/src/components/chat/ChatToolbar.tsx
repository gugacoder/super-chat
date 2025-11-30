import { useState, useEffect, useRef } from 'react'
import { Lightbulb, X, Loader2 } from 'lucide-react'
import { useChat } from '@/hooks/useChat'
import { useModels } from '@/hooks/useModels'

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

export function ChatToolbar() {
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [suggestions, setSuggestions] = useState<Suggestion[]>(() => getCache()?.suggestions || [])
  const [seenIds, setSeenIds] = useState<string[]>(() => getSeenIds())
  const [usedIds, setUsedIds] = useState<string[]>(() => getUsedIds())
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { sendMessage } = useChat()
  const { selectedModel } = useModels()
  const panelRef = useRef<HTMLDivElement>(null)
  const toolbarRef = useRef<HTMLDivElement>(null)

  // Fecha ao clicar fora
  useEffect(() => {
    if (!showSuggestions) return

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node
      if (
        panelRef.current && !panelRef.current.contains(target) &&
        toolbarRef.current && !toolbarRef.current.contains(target)
      ) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showSuggestions])

  // Conta sugestões não vistas
  const newCount = suggestions.filter(s => !seenIds.includes(s.id)).length

  // Polling automático a cada 5 minutos
  useEffect(() => {
    const POLL_INTERVAL = 5 * 60 * 1000 // 5 minutos

    const checkForUpdates = () => {
      const cached = getCache()

      fetch('/api/1/chat/suggestions')
        .then(res => res.json())
        .then(data => {
          const newHash = data?.data?.hash
          const newSuggestions = data?.data?.suggestions || []

          // Só atualiza se hash mudou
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

  // Marca todas como vistas quando abre o painel
  useEffect(() => {
    if (showSuggestions && suggestions.length > 0) {
      const newIds = suggestions.filter(s => !seenIds.includes(s.id)).map(s => s.id)
      if (newIds.length > 0) {
        newIds.forEach(id => addSeenId(id))
        setSeenIds(prev => [...prev, ...newIds])
      }
    }
  }, [showSuggestions, suggestions, seenIds])

  // Stale-while-revalidate: mostra cache imediato, atualiza em background
  useEffect(() => {
    if (showSuggestions && !isLoading) {
      const cached = getCache()

      // Se não tem nada (nem cache), mostra loading
      if (suggestions.length === 0) {
        setIsLoading(true)
      }
      setError(null)

      fetch('/api/1/chat/suggestions')
        .then(res => res.json())
        .then(data => {
          // Formato: { code: 200, data: { hash, suggestions: [...] } }
          const newHash = data?.data?.hash
          const newSuggestions = data?.data?.suggestions || []

          // Atualiza cache se hash mudou
          if (newHash && (!cached || cached.hash !== newHash)) {
            setCache({ hash: newHash, suggestions: newSuggestions })
            setSuggestions(newSuggestions)
          } else if (suggestions.length === 0 && newSuggestions.length > 0) {
            setSuggestions(newSuggestions)
          }
        })
        .catch(() => {
          // Se não tem sugestões ainda, mostra erro
          if (suggestions.length === 0) {
            setError('Erro ao carregar sugestões')
          }
        })
        .finally(() => {
          setIsLoading(false)
        })
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showSuggestions])

  const handleQuestionClick = (id: string, prompt: string) => {
    // Marca como usado
    addUsedId(id)
    setUsedIds(prev => prev.includes(id) ? prev : [...prev, id])

    sendMessage(prompt, selectedModel?.id)
    setShowSuggestions(false)
  }

  return (
    <>
      {/* Toolbar fixa na lateral direita */}
      <div ref={toolbarRef} className="fixed right-0 top-1/2 -translate-y-1/2 z-40
                      bg-white dark:bg-slate-900
                      border border-r-0 border-gray-200 dark:border-slate-700
                      rounded-l-lg shadow-lg
                      flex flex-col items-center py-2 px-1">
        <button
          onClick={() => setShowSuggestions(!showSuggestions)}
          className={`
            p-2 rounded-lg transition-colors relative
            ${showSuggestions
              ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
              : 'hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-600 dark:text-slate-400'
            }
          `}
          title="Sugestões de perguntas"
        >
          <Lightbulb className="w-5 h-5" />
          {newCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {newCount}
            </span>
          )}
        </button>
      </div>

      {/* Painel de Sugestões */}
      {showSuggestions && (
        <div ref={panelRef} className="fixed right-12 top-1/2 -translate-y-1/2 z-40
                        w-80 max-h-[80vh] bg-white dark:bg-slate-900
                        border border-gray-200 dark:border-slate-700
                        rounded-lg shadow-xl flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-gray-200 dark:border-slate-700 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                Sugestões de Perguntas
              </h3>
            </div>
            <button
              onClick={() => setShowSuggestions(false)}
              className="p-1 hover:bg-gray-100 dark:hover:bg-slate-800 rounded transition-colors"
            >
              <X className="w-4 h-4 text-gray-500 dark:text-slate-400" />
            </button>
          </div>

          {/* Lista de Perguntas */}
          <div className="flex-1 overflow-y-auto p-2">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
              </div>
            ) : error ? (
              <div className="text-center py-8 text-sm text-red-500">
                {error}
              </div>
            ) : (
              <div className="space-y-2">
                {suggestions.map((suggestion) => {
                  const isNew = !seenIds.includes(suggestion.id)
                  const isUsed = usedIds.includes(suggestion.id)
                  return (
                    <button
                      key={suggestion.id}
                      onClick={() => handleQuestionClick(suggestion.id, suggestion.prompt)}
                      className={`w-full text-left p-3 rounded-lg
                                 hover:bg-primary/10 dark:hover:bg-primary/20
                                 border transition-colors group
                                 ${isUsed
                                   ? 'bg-gray-100/50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700'
                                   : isNew
                                     ? 'bg-gray-50 dark:bg-slate-800 border-amber-300/50 dark:border-amber-500/30'
                                     : 'bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700'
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

          {/* Footer hint */}
          <div className="p-3 border-t border-gray-200 dark:border-slate-700 flex-shrink-0">
            <p className="text-xs text-gray-400 dark:text-slate-500 text-center">
              Clique para enviar ao chat
            </p>
          </div>
        </div>
      )}
    </>
  )
}
