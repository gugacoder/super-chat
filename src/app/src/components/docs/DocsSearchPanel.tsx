/**
 * DocsSearchPanel - Painel de pesquisa para o painel direito
 */

import { useState, useRef, useEffect } from 'react'
import { useDocs } from '@/hooks/useDocs'
import { Search, X, Loader2, FileText } from 'lucide-react'

export function DocsSearchPanel() {
  const { search, searchResults, isSearching, clearSearch, navigate } = useDocs()
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const debounceRef = useRef<NodeJS.Timeout>()

  // Debounced search
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    if (query.length >= 2) {
      debounceRef.current = setTimeout(() => {
        search(query)
      }, 300)
    } else {
      clearSearch()
    }

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [query, search, clearSearch])

  // Keyboard shortcut (Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleResultClick = (folder: string, filename: string) => {
    const path = folder ? `${folder}/${filename}` : filename
    navigate(path)
  }

  const handleClear = () => {
    setQuery('')
    clearSearch()
    inputRef.current?.focus()
  }

  return (
    <div className="h-full flex flex-col">
      {/* Search Input */}
      <div className="p-3 border-b border-gray-200 dark:border-slate-700">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Buscar... (Ctrl+K)"
            className="w-full pl-9 pr-8 py-2 text-sm bg-gray-100 dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-md outline-none ring-0 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-gray-700 dark:text-slate-300 placeholder-gray-400"
          />
          {query && (
            <button
              onClick={handleClear}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-400"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="flex-1 overflow-auto">
        {isSearching ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 size={20} className="animate-spin text-gray-400" />
          </div>
        ) : query.length < 2 ? (
          <div className="p-4 text-sm text-gray-500 dark:text-slate-400 text-center">
            Digite pelo menos 2 caracteres para buscar
          </div>
        ) : searchResults.length === 0 ? (
          <div className="p-4 text-sm text-gray-500 dark:text-slate-400 text-center">
            Nenhum resultado para "{query}"
          </div>
        ) : (
          <div className="py-1">
            <div className="px-3 py-1.5 text-xs text-gray-400 dark:text-slate-500">
              {searchResults.length} resultado{searchResults.length !== 1 ? 's' : ''}
            </div>
            {searchResults.map((result, index) => (
              <button
                key={index}
                onClick={() => handleResultClick(result.folder, result.filename)}
                className="w-full text-left px-3 py-2.5 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <FileText size={14} className="text-gray-400 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-900 dark:text-slate-100 truncate">
                    {result.title}
                  </span>
                </div>
                {result.excerpt && (
                  <p className="text-xs text-gray-500 dark:text-slate-400 mt-1 line-clamp-2 pl-6">
                    {result.excerpt}
                  </p>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
