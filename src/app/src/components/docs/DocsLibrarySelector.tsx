/**
 * DocsLibrarySelector - Seletor de biblioteca ativo
 */

import { useState, useRef, useEffect } from 'react'
import { useDocs } from '@/hooks/useDocs'
import { ChevronDown, Library, Check, BookOpen, FileBox, Archive } from 'lucide-react'

const statusIcons = {
  stable: BookOpen,
  draft: FileBox,
  archived: Archive,
}

const statusColors = {
  stable: 'text-emerald-500',
  draft: 'text-amber-500',
  archived: 'text-gray-400',
}

export function DocsLibrarySelector() {
  const { libraries, currentLibrary, navigateToLibrary } = useDocs()
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  if (!currentLibrary) return null

  // Single library - no selector needed
  if (libraries.length <= 1) {
    return (
      <div className="flex items-center gap-2 px-3 py-2">
        <Library size={18} className="text-emerald-500" />
        <span className="font-medium text-gray-900 dark:text-slate-100">
          {currentLibrary.title}
        </span>
      </div>
    )
  }

  const StatusIcon = statusIcons[currentLibrary.status || 'stable']

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
      >
        <StatusIcon size={18} className={statusColors[currentLibrary.status || 'stable']} />
        <span className="flex-1 text-left font-medium text-gray-900 dark:text-slate-100 truncate">
          {currentLibrary.title}
        </span>
        <ChevronDown size={16} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg shadow-lg z-50 overflow-hidden">
          {libraries.map(lib => {
            const Icon = statusIcons[lib.status || 'stable']
            const isActive = lib.name === currentLibrary.name

            return (
              <button
                key={lib.name}
                onClick={() => {
                  navigateToLibrary(lib.name)
                  setIsOpen(false)
                }}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors
                  ${isActive
                    ? 'bg-emerald-50 dark:bg-emerald-900/20'
                    : 'hover:bg-gray-100 dark:hover:bg-slate-700'
                  }
                `}
              >
                <Icon size={18} className={statusColors[lib.status || 'stable']} />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 dark:text-slate-100 truncate">
                    {lib.title}
                  </div>
                  {lib.description && (
                    <div className="text-xs text-gray-500 dark:text-slate-400 truncate">
                      {lib.description}
                    </div>
                  )}
                </div>
                {isActive && (
                  <Check size={16} className="text-emerald-500 flex-shrink-0" />
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
