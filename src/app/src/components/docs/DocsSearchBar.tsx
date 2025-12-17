/**
 * DocsSearchBar - Barra de busca com filtros de tags
 */

import { useState, useEffect, useRef } from 'react'
import { Search, X, Tag } from 'lucide-react'
import { useDocs } from '@/hooks/useDocs'

export function DocsSearchBar() {
  const {
    search,
    clearSearch,
    searchResults,
    isSearching,
    tags,
    activeTags,
    toggleTag,
    loadDoc,
  } = useDocs()

  const [inputValue, setInputValue] = useState('')
  const [showResults, setShowResults] = useState(false)
  const [showTagsDropdown, setShowTagsDropdown] = useState(false)
  const debounceRef = useRef<NodeJS.Timeout>()
  const containerRef = useRef<HTMLDivElement>(null)

  // Debounce da busca
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    if (inputValue.length >= 2) {
      debounceRef.current = setTimeout(() => {
        search(inputValue)
      }, 300)
    } else if (inputValue.length === 0) {
      clearSearch()
    }

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [inputValue, search, clearSearch])

  // Fecha dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowResults(false)
        setShowTagsDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleResultClick = (folder: string, filename: string) => {
    loadDoc(folder, filename)
    // Mantém os resultados visíveis para permitir clicar em outros
    // O usuário pode limpar manualmente com o X
  }

  const handleClear = () => {
    setInputValue('')
    clearSearch()
    setShowResults(false)
  }

  // Lista de tags disponíveis (new format: Tag[])
  const availableTags = tags || []

  return (
    <div ref={containerRef} className="relative">
      {/* Input de busca */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-slate-500" />
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              setShowResults(true)
            }}
            onFocus={() => setShowResults(true)}
            placeholder="Buscar na documentação..."
            className="w-full pl-10 pr-8 py-2 text-sm rounded-lg border border-surface-border bg-surface-elevated text-gray-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          {inputValue && (
            <button
              onClick={handleClear}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 dark:text-slate-500 dark:hover:text-slate-300"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Botão de filtros de tags */}
        <button
          onClick={() => setShowTagsDropdown(!showTagsDropdown)}
          className={`
            p-2 rounded-lg border transition-colors
            ${activeTags.length > 0
              ? 'bg-primary/10 border-primary text-primary dark:bg-primary/20 dark:text-primary-light'
              : 'border-surface-border text-gray-500 dark:text-slate-400 hover:bg-interactive-hover'
            }
          `}
          title="Filtrar por tags"
        >
          <Tag className="w-4 h-4" />
          {activeTags.length > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-white text-xs rounded-full flex items-center justify-center">
              {activeTags.length}
            </span>
          )}
        </button>
      </div>

      {/* Tags ativas */}
      {activeTags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {activeTags.map((tagName) => {
            const tag = availableTags.find(t => t.name === tagName)
            return (
              <button
                key={tagName}
                onClick={() => toggleTag(tagName)}
                className="flex items-center gap-1 px-2 py-1 text-xs bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light rounded-full hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors"
              >
                {tag?.name || tagName}
                <X className="w-3 h-3" />
              </button>
            )
          })}
        </div>
      )}

      {/* Dropdown de tags */}
      {showTagsDropdown && availableTags.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-surface-elevated rounded-lg shadow-lg border border-surface-border z-50 max-h-64 overflow-y-auto">
          <div className="p-2">
            <div className="text-xs font-medium text-gray-500 dark:text-slate-400 mb-2 px-2">
              Filtrar por módulo
            </div>
            {availableTags.map((tag) => (
              <button
                key={tag.name}
                onClick={() => {
                  toggleTag(tag.name)
                  setShowTagsDropdown(false)
                }}
                className={`
                  w-full text-left px-3 py-2 text-sm rounded-lg transition-colors flex items-center justify-between
                  ${activeTags.includes(tag.name)
                    ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light'
                    : 'text-gray-700 dark:text-slate-300 hover:bg-interactive-hover'
                  }
                `}
              >
                <span className="capitalize">{tag.name}</span>
                <span className="text-xs text-gray-400 dark:text-slate-500">{tag.count}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Resultados da busca */}
      {showResults && inputValue.length >= 2 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-surface-elevated rounded-lg shadow-lg border border-surface-border z-50 max-h-80 overflow-y-auto">
          {isSearching ? (
            <div className="p-4 text-center text-sm text-gray-500 dark:text-slate-400">
              Buscando...
            </div>
          ) : searchResults.length === 0 ? (
            <div className="p-4 text-center text-sm text-gray-500 dark:text-slate-400">
              Nenhum resultado encontrado
            </div>
          ) : (
            <div className="py-1">
              {searchResults.map((result) => (
                <button
                  key={`${result.folder}/${result.filename}`}
                  onClick={() => handleResultClick(result.folder, result.filename)}
                  className="w-full text-left px-4 py-2 hover:bg-interactive-hover transition-colors"
                >
                  <div className="text-sm font-medium text-gray-900 dark:text-slate-100">
                    {result.title}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                    {result.excerpt}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
