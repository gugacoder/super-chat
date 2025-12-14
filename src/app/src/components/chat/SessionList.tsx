/**
 * SessionList - Lista de sessões agrupadas por data
 */

import { useMemo } from 'react'
import { Loader2, History } from 'lucide-react'
import { SessionListItem, SessionInfo } from '@/types/session'
import { SessionItem } from './SessionItem'

interface SessionListProps {
  sessions: SessionListItem[]
  currentSessionId: string | null
  isLoading: boolean
  loadingSessionId?: string | null
  onSelectSession: (sessionId: string) => void
  onRenameSession: (sessionId: string, title: string) => Promise<void>
  onDeleteSession: (sessionId: string) => Promise<void>
  onGetSessionInfo: (sessionId: string) => Promise<SessionInfo>
}

/**
 * Agrupa sessões por data
 */
function groupSessionsByDate(sessions: SessionListItem[]): Record<string, SessionListItem[]> {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const yesterday = today - 24 * 60 * 60 * 1000
  const weekAgo = today - 7 * 24 * 60 * 60 * 1000
  const monthAgo = today - 30 * 24 * 60 * 60 * 1000

  const groups: Record<string, SessionListItem[]> = {}

  sessions.forEach(session => {
    let group: string

    if (session.updatedAt >= today) {
      group = 'Hoje'
    } else if (session.updatedAt >= yesterday) {
      group = 'Ontem'
    } else if (session.updatedAt >= weekAgo) {
      group = 'Esta semana'
    } else if (session.updatedAt >= monthAgo) {
      group = 'Este mês'
    } else {
      const date = new Date(session.updatedAt)
      group = date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
      // Capitaliza primeira letra
      group = group.charAt(0).toUpperCase() + group.slice(1)
    }

    if (!groups[group]) {
      groups[group] = []
    }
    groups[group].push(session)
  })

  return groups
}

/**
 * Skeleton loader para sessões
 */
function SessionSkeleton() {
  return (
    <div className="p-3 animate-pulse">
      <div className="flex items-start gap-2">
        <div className="w-4 h-4 bg-gray-200 dark:bg-surface-muted rounded mt-0.5" />
        <div className="flex-1">
          <div className="h-4 bg-gray-200 dark:bg-surface-muted rounded w-3/4 mb-2" />
          <div className="h-3 bg-gray-100 dark:bg-surface-elevated rounded w-1/2" />
        </div>
      </div>
    </div>
  )
}

export function SessionList({
  sessions,
  currentSessionId,
  isLoading,
  loadingSessionId,
  onSelectSession,
  onRenameSession,
  onDeleteSession,
  onGetSessionInfo
}: SessionListProps) {
  const groupedSessions = useMemo(() => groupSessionsByDate(sessions), [sessions])
  const groupOrder = ['Hoje', 'Ontem', 'Esta semana', 'Este mês']

  // Ordena grupos: primeiro os conhecidos, depois os meses
  const sortedGroups = Object.keys(groupedSessions).sort((a, b) => {
    const indexA = groupOrder.indexOf(a)
    const indexB = groupOrder.indexOf(b)

    if (indexA !== -1 && indexB !== -1) return indexA - indexB
    if (indexA !== -1) return -1
    if (indexB !== -1) return 1

    // Meses: mais recente primeiro
    return b.localeCompare(a)
  })

  // Loading state
  if (isLoading && sessions.length === 0) {
    return (
      <div className="p-2 space-y-1">
        <SessionSkeleton />
        <SessionSkeleton />
        <SessionSkeleton />
        <SessionSkeleton />
        <SessionSkeleton />
      </div>
    )
  }

  // Empty state
  if (sessions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
        <History className="w-12 h-12 text-gray-300 dark:text-slate-600 mb-4" />
        <h4 className="text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
          Nenhuma conversa
        </h4>
        <p className="text-xs text-gray-500 dark:text-slate-400">
          Suas conversas aparecerão aqui
        </p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto relative">
      {/* Barra de progresso sutil no topo - posição absoluta para não causar layout shift */}
      {isLoading && sessions.length > 0 && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gray-200 dark:bg-surface-muted overflow-hidden z-20">
          <div className="h-full bg-primary dark:bg-primary-light animate-[indeterminate_1.5s_ease-in-out_infinite] w-1/3" />
        </div>
      )}

      {/* Grupos de sessões */}
      {sortedGroups.map(group => (
        <div key={group} className="mb-2">
          {/* Header do grupo */}
          <div className="px-3 py-2 sticky top-0 backdrop-blur-sm z-10">
            <h3 className="text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
              {group}
            </h3>
          </div>

          {/* Sessões do grupo */}
          <div className="px-1 space-y-0.5">
            {groupedSessions[group].map(session => (
              <SessionItem
                key={session.id}
                session={session}
                isActive={session.id === currentSessionId}
                isLoading={session.id === loadingSessionId}
                onSelect={onSelectSession}
                onRename={onRenameSession}
                onDelete={onDeleteSession}
                onGetInfo={onGetSessionInfo}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
