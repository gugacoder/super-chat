/**
 * useSessionUrlSync - Hook para sincronização bidirecional URL ↔ Estado de sessão
 *
 * Permite deep linking para sessões específicas via query parameter:
 * /dashboard/chat/?id={session-id}
 *
 * Cenários tratados:
 * - Acesso direto via URL: carrega sessão ou mostra erro
 * - Seleção de sessão: atualiza URL
 * - Nova conversa: limpa URL
 * - Navegação browser (back/forward): carrega sessão correspondente
 * - Refresh: mantém sessão
 */

import { useEffect, useRef, useState, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useChat } from '@/hooks/useChat'
import { useSession } from '@/hooks/useSession'
import { useToast } from '@/components/ui/Toast'

interface SessionUrlSyncState {
  /** True enquanto carrega sessão a partir da URL */
  isLoadingFromUrl: boolean
  /** Mensagem de erro se houver problema com a URL */
  urlError: string | null
  /** Limpa o erro */
  clearUrlError: () => void
}

// Validação UUID v4 (formato gerado pelo app)
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export function useSessionUrlSync(): SessionUrlSyncState {
  const [searchParams, setSearchParams] = useSearchParams()
  const { showToast } = useToast()

  // Chat context
  const {
    sessionId: currentSessionId,
    setSessionMessages,
    startNewChat,
    isLoading: isChatLoading
  } = useChat()

  // Session context
  const { loadSessionHistory, setCurrentSessionId } = useSession()

  // State
  const [isLoadingFromUrl, setIsLoadingFromUrl] = useState(false)
  const [urlError, setUrlError] = useState<string | null>(null)

  // Refs para controle de loops infinitos
  const processedUrlRef = useRef<string | null>(null)
  const isUpdatingUrlRef = useRef(false)
  const lastSyncedSessionRef = useRef<string | null>(null)
  const initialLoadDoneRef = useRef(false)

  // Obter ID da URL
  const urlSessionId = searchParams.get('id')

  const clearUrlError = useCallback(() => setUrlError(null), [])

  // ===== EFFECT 1: URL → State (carregar sessão da URL) =====
  useEffect(() => {
    // Ignorar se estamos atualizando a URL (evita loop)
    if (isUpdatingUrlRef.current) return

    // Ignorar se já processamos esta URL
    if (urlSessionId === processedUrlRef.current) return

    // Não interromper streaming ativo
    if (isChatLoading) return

    const loadFromUrl = async () => {
      processedUrlRef.current = urlSessionId

      // Caso 1: Sem ID na URL
      if (!urlSessionId) {
        // Se tinha uma sessão sincronizada antes (navegou de volta), iniciar novo chat
        if (lastSyncedSessionRef.current && initialLoadDoneRef.current) {
          startNewChat()
          setCurrentSessionId(null)
          lastSyncedSessionRef.current = null
        }
        // Não marcar initialLoadDoneRef aqui - deixar o EFFECT 2 sincronizar a URL primeiro
        return
      }

      // Caso 2: Validar formato UUID
      if (!UUID_REGEX.test(urlSessionId)) {
        showToast('error', 'ID de sessão inválido na URL')
        setSearchParams({}, { replace: true })
        processedUrlRef.current = null
        initialLoadDoneRef.current = true
        return
      }

      // Caso 3: Já está na sessão correta
      if (urlSessionId === currentSessionId) {
        lastSyncedSessionRef.current = urlSessionId
        initialLoadDoneRef.current = true
        return
      }

      // Caso 4: Carregar sessão da URL
      setIsLoadingFromUrl(true)
      setUrlError(null)

      try {
        const { messages, hasMore } = await loadSessionHistory(urlSessionId)
        setSessionMessages(messages, urlSessionId, hasMore)
        lastSyncedSessionRef.current = urlSessionId
      } catch (error: any) {
        console.error('[useSessionUrlSync] Erro ao carregar sessão:', error)

        // Identificar tipo de erro
        const status = error?.status || error?.response?.status
        const message = error?.message || ''

        if (status === 404 || message.includes('not found') || message.includes('404')) {
          showToast('error', 'Sessão não encontrada')
          setUrlError('Sessão não encontrada')
        } else if (status === 403 || message.includes('forbidden') || message.includes('403')) {
          showToast('error', 'Sem permissão para acessar esta sessão')
          setUrlError('Sem permissão')
        } else {
          showToast('error', 'Erro ao carregar sessão')
          setUrlError('Erro ao carregar sessão')
        }

        // Limpar URL e iniciar novo chat
        setSearchParams({}, { replace: true })
        processedUrlRef.current = null
        startNewChat()
      } finally {
        setIsLoadingFromUrl(false)
        initialLoadDoneRef.current = true
      }
    }

    loadFromUrl()
  }, [
    urlSessionId,
    currentSessionId,
    isChatLoading,
    loadSessionHistory,
    setSessionMessages,
    startNewChat,
    setCurrentSessionId,
    setSearchParams,
    showToast
  ])

  // ===== EFFECT 2: State → URL (sincronizar URL quando sessão muda) =====
  useEffect(() => {
    // Não atualizar durante carregamento da URL
    if (isLoadingFromUrl) return

    const currentUrlId = searchParams.get('id')

    // Caso 1: Session existe e URL diferente → atualizar URL
    if (currentSessionId && currentUrlId !== currentSessionId) {
      // Se a URL não tem ID e é o primeiro load, usar replace para não poluir histórico
      const useReplace = !currentUrlId && !initialLoadDoneRef.current

      isUpdatingUrlRef.current = true
      setSearchParams({ id: currentSessionId }, { replace: useReplace })
      lastSyncedSessionRef.current = currentSessionId

      // Marcar que o load inicial foi feito
      if (!initialLoadDoneRef.current) {
        initialLoadDoneRef.current = true
      }

      // Reset flag após o ciclo de render
      requestAnimationFrame(() => {
        isUpdatingUrlRef.current = false
      })
    }

    // Caso 2: Sem session mas URL tem ID → limpar URL
    // (isso acontece quando startNewChat é chamado diretamente)
    if (!currentSessionId && currentUrlId && !isLoadingFromUrl) {
      isUpdatingUrlRef.current = true
      setSearchParams({}, { replace: true })
      lastSyncedSessionRef.current = null

      requestAnimationFrame(() => {
        isUpdatingUrlRef.current = false
      })
    }
  }, [currentSessionId, searchParams, setSearchParams, isLoadingFromUrl])

  // ===== EFFECT 3: Browser back/forward navigation =====
  useEffect(() => {
    const handlePopState = () => {
      // Forçar reprocessamento da URL
      processedUrlRef.current = null
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  return {
    isLoadingFromUrl,
    urlError,
    clearUrlError
  }
}
