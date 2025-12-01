/**
 * SearchResultItem - Componente para exibir um resultado de pesquisa de sessão
 * Mostra título, data e snippets com termos destacados
 */

import { MessageSquare } from 'lucide-react'
import { SearchResultItem as SearchResultType, SearchSnippet } from '@/types/session'
import { extractSessionUUID } from '@/services/sessionService'

interface SearchResultItemProps {
  result: SearchResultType
  onSelect: (sessionId: string) => void
}

/**
 * Destaca o termo de busca no snippet
 */
function HighlightedSnippet({ snippet, term }: { snippet: string; term: string }) {
  if (!term) return <>{snippet}</>

  // Criar regex case-insensitive para o termo
  const regex = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
  const parts = snippet.split(regex)

  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className="bg-amber-200 dark:bg-amber-800/50 text-inherit px-0.5 rounded">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  )
}

/**
 * Formata timestamp para data legível
 * Retorna string vazia se timestamp for null/undefined
 */
function formatDate(timestamp: string | number | null | undefined): string {
  if (!timestamp) return ''

  const date = new Date(typeof timestamp === 'string' ? parseInt(timestamp) : timestamp)
  if (isNaN(date.getTime())) return ''

  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) {
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  } else if (days === 1) {
    return 'Ontem'
  } else if (days < 7) {
    return date.toLocaleDateString('pt-BR', { weekday: 'short' })
  } else {
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
  }
}

export function SearchResultItem({ result, onSelect }: SearchResultItemProps) {
  const sessionUUID = extractSessionUUID(result.sessionId)

  return (
    <button
      onClick={() => onSelect(sessionUUID)}
      className="w-full text-left p-3 rounded-lg
                 bg-gray-50 dark:bg-slate-800
                 hover:bg-primary/10 dark:hover:bg-primary/20
                 border border-gray-200 dark:border-slate-700
                 hover:border-primary/30 dark:hover:border-primary/30
                 transition-colors group"
    >
      {/* Header: ícone, título e data */}
      <div className="flex items-start gap-2 mb-1.5">
        <MessageSquare className="w-4 h-4 text-gray-400 dark:text-slate-500 mt-0.5 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate
                           group-hover:text-primary dark:group-hover:text-primary-light">
              {result.title || 'Sem título'}
            </h4>
            <span className="text-xs text-gray-400 dark:text-slate-500 flex-shrink-0">
              {formatDate(result.updateAt || result.createdAt)}
            </span>
          </div>
        </div>
      </div>

      {/* Snippets com termos destacados */}
      {result.snippets && result.snippets.length > 0 && (
        <div className="ml-6 space-y-1">
          {result.snippets.slice(0, 2).map((snippet: SearchSnippet, index: number) => (
            <p key={index} className="text-xs text-gray-500 dark:text-slate-400 line-clamp-2">
              <HighlightedSnippet snippet={snippet.snippet} term={snippet.term} />
            </p>
          ))}
          {result.snippets.length > 2 && (
            <p className="text-xs text-gray-400 dark:text-slate-500 italic">
              +{result.snippets.length - 2} ocorrências
            </p>
          )}
        </div>
      )}
    </button>
  )
}
