/**
 * SessionContext - Gerenciamento de sessões de chat
 * Responsável pela lista de sessões, CRUD e cache
 * Separado do ChatContext para melhor manutenibilidade
 */

import { createContext, useState, useEffect, useCallback, ReactNode } from 'react'
import { Message } from '@/types/chat'
import { SessionListItem, SessionInfo, SessionContextType, LoadHistoryResult } from '@/types/session'
import * as sessionService from '@/services/sessionService'
import { useAuth } from '@/hooks/useAuth'

export const SessionContext = createContext<SessionContextType | undefined>(undefined)

interface SessionProviderProps {
  children: ReactNode
}

export function SessionProvider({ children }: SessionProviderProps) {
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth()
  const [sessions, setSessions] = useState<SessionListItem[]>([])
  const [isLoadingSessions, setIsLoadingSessions] = useState(false)
  const [isLoadingHistory, setIsLoadingHistory] = useState(false)
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null)

  /**
   * Carrega lista de sessões (stale-while-revalidate)
   */
  const loadSessions = useCallback(async () => {
    // Primeiro, mostra cache se disponível
    const cached = sessionService.loadSessionsCache()
    if (cached) {
      setSessions(cached.sessions)
    }

    // Depois, revalida em background
    setIsLoadingSessions(true)
    try {
      const freshSessions = await sessionService.listSessions()
      setSessions(freshSessions)
      sessionService.saveSessionsCache(freshSessions)
    } catch {
      // Silencioso - mantém cache se falhar
    } finally {
      setIsLoadingSessions(false)
    }
  }, [])

  /**
   * Carrega histórico de uma sessão específica (com paginação)
   * Retorna as mensagens mais recentes e flag hasMore
   */
  const INITIAL_BATCH_SIZE = 30
  const loadSessionHistory = useCallback(async (sessionId: string): Promise<LoadHistoryResult> => {
    setIsLoadingHistory(true)
    try {
      const messages = await sessionService.getSessionHistory(sessionId, INITIAL_BATCH_SIZE, 0)
      setCurrentSessionId(sessionId)

      // Se retornou menos que o batch size, não há mais mensagens
      const hasMore = messages.length === INITIAL_BATCH_SIZE

      return { messages, hasMore }
    } catch (error) {
      console.error('Error loading session history:', error)
      throw error
    } finally {
      setIsLoadingHistory(false)
    }
  }, [])

  /**
   * Obtém informações de uma sessão
   */
  const getSessionInfo = useCallback(async (sessionId: string): Promise<SessionInfo> => {
    return await sessionService.getSessionInfo(sessionId)
  }, [])

  /**
   * Renomeia uma sessão (optimistic update)
   */
  const renameSession = useCallback(async (sessionId: string, title: string) => {
    // Optimistic update
    const previousSessions = [...sessions]
    setSessions(prev => prev.map(s =>
      s.id === sessionId ? { ...s, title, updatedAt: Date.now() } : s
    ))

    try {
      await sessionService.updateSessionTitle(sessionId, title)
      // Atualiza cache
      sessionService.saveSessionsCache(sessions.map(s =>
        s.id === sessionId ? { ...s, title, updatedAt: Date.now() } : s
      ))
    } catch (error) {
      // Reverte em caso de erro
      console.error('Error renaming session:', error)
      setSessions(previousSessions)
      throw error
    }
  }, [sessions])

  /**
   * Deleta uma sessão (optimistic update)
   */
  const deleteSession = useCallback(async (sessionId: string) => {
    // Guardar estado anterior para rollback
    const previousSessions = [...sessions]

    // Optimistic update - remover da lista
    setSessions(prev => prev.filter(s => s.id !== sessionId))
    sessionService.invalidateSessionsCache()

    try {
      await sessionService.deleteSession(sessionId)
      // Sucesso: salvar novo cache
      sessionService.saveSessionsCache(sessions.filter(s => s.id !== sessionId))
    } catch (error) {
      // Rollback em caso de erro
      console.error('Error deleting session:', error)
      setSessions(previousSessions)
      throw error
    }
  }, [sessions])

  /**
   * Adiciona nova sessão à lista
   */
  const addSessionToList = useCallback((session: SessionListItem) => {
    setSessions(prev => {
      // Evita duplicatas
      const filtered = prev.filter(s => s.id !== session.id)
      const updated = [session, ...filtered].sort((a, b) => b.updatedAt - a.updatedAt)
      sessionService.saveSessionsCache(updated)
      return updated
    })
  }, [])

  /**
   * Atualiza uma sessão existente na lista
   */
  const updateSessionInList = useCallback((sessionId: string, updates: Partial<SessionListItem>) => {
    setSessions(prev => {
      const updated = prev.map(s =>
        s.id === sessionId ? { ...s, ...updates } : s
      ).sort((a, b) => b.updatedAt - a.updatedAt)
      sessionService.saveSessionsCache(updated)
      return updated
    })
  }, [])

  /**
   * Atualiza informações da sessão atual (título)
   * Útil para capturar título gerado pelo backend após primeira mensagem
   */
  const refreshCurrentSessionInfo = useCallback(async () => {
    if (!currentSessionId) return

    try {
      const info = await sessionService.getSessionInfo(currentSessionId)
      // Atualiza apenas se o título mudou
      const currentSession = sessions.find(s => s.id === currentSessionId)
      if (currentSession && currentSession.title !== info.title) {
        setSessions(prev => {
          const updated = prev.map(s =>
            s.id === currentSessionId ? { ...s, title: info.title, updatedAt: Date.now() } : s
          ).sort((a, b) => b.updatedAt - a.updatedAt)
          sessionService.saveSessionsCache(updated)
          return updated
        })
      }
    } catch (error) {
      console.error('Error refreshing session info:', error)
    }
  }, [currentSessionId, sessions])

  // Carrega sessões ao montar, apenas se autenticado
  useEffect(() => {
    // Aguarda autenticação e só carrega se estiver autenticado
    if (!isAuthLoading && isAuthenticated) {
      loadSessions()
    }
  }, [loadSessions, isAuthenticated, isAuthLoading])

  // Auto-refresh quando a página ganha foco (visibilitychange)
  // Garante que a lista de sessões esteja atualizada ao voltar para a aba
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && isAuthenticated && !isAuthLoading) {
        loadSessions()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [isAuthenticated, isAuthLoading, loadSessions])

  // Limpa sessões ao fazer logout
  useEffect(() => {
    if (!isAuthenticated && !isAuthLoading) {
      setSessions([])
      setCurrentSessionId(null)
      sessionService.invalidateSessionsCache()
    }
  }, [isAuthenticated, isAuthLoading])

  return (
    <SessionContext.Provider value={{
      sessions,
      isLoadingSessions,
      isLoadingHistory,
      currentSessionId,
      loadSessions,
      loadSessionHistory,
      getSessionInfo,
      renameSession,
      deleteSession,
      setCurrentSessionId,
      addSessionToList,
      updateSessionInList,
      refreshCurrentSessionInfo
    }}>
      {children}
    </SessionContext.Provider>
  )
}
