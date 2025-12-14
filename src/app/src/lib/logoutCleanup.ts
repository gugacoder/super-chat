/**
 * Logout Cleanup Registry
 *
 * Sistema centralizado para gerenciar limpeza de dados no logout.
 * Cada módulo pode registrar sua própria função de cleanup.
 *
 * Uso:
 * - Contextos React: usar registerLogoutCleanup() para registrar limpeza de estado
 * - Storage: adicionar chaves em USER_STORAGE_KEYS para limpeza automática
 *
 * @see CLAUDE.md "Common Pitfalls to Avoid" item 7
 */

type CleanupFn = () => void | Promise<void>

const cleanupRegistry: CleanupFn[] = []

/**
 * Registra uma função de cleanup para ser executada no logout.
 * Usado por contextos React para limpar estado em memória.
 *
 * @example
 * useEffect(() => {
 *   registerLogoutCleanup(() => {
 *     setMessages([])
 *     setSessionId(null)
 *   })
 * }, [])
 */
export const registerLogoutCleanup = (fn: CleanupFn): void => {
  if (!cleanupRegistry.includes(fn)) {
    cleanupRegistry.push(fn)
  }
}

/**
 * Remove uma função de cleanup do registry.
 * Útil para cleanup quando um componente é desmontado.
 */
export const unregisterLogoutCleanup = (fn: CleanupFn): void => {
  const index = cleanupRegistry.indexOf(fn)
  if (index > -1) {
    cleanupRegistry.splice(index, 1)
  }
}

/**
 * Executa todas as funções de cleanup registradas.
 * Chamado pelo AuthContext durante o logout.
 */
export const executeLogoutCleanup = async (): Promise<void> => {
  for (const fn of cleanupRegistry) {
    try {
      await fn()
    } catch (error) {
      console.error('[logoutCleanup] Erro ao executar cleanup:', error)
    }
  }
}

/**
 * Chaves de localStorage que contêm dados específicos do usuário.
 * Estas são limpas automaticamente no logout.
 *
 * NÃO inclui preferências de UI como theme, artifactsPanelWidth, etc.
 * Estas devem persistir entre usuários.
 *
 * IMPORTANTE: Ao adicionar novos storages com dados de usuário,
 * adicione a chave aqui para garantir limpeza no logout.
 */
const USER_STORAGE_KEYS = [
  // Chat
  'chat_messages',
  'chatLastRead',
  'chat_suggestions_cache',
  'chat_suggestions_seen',
  'chat_suggestions_used',

  // Sessions
  'superchat:sessions:cache',

  // Models (cache e seleção)
  'superchat:models:cache',
  'superchat:models:selected',

  // Journey (progresso de onboarding)
  'superchat-journey-progress',

  // Tokens
  'superchat_refresh_token',
] as const

/**
 * Chaves de sessionStorage que contêm dados específicos do usuário.
 */
const USER_SESSION_STORAGE_KEYS = [
  'superchat_access_token',
] as const

/**
 * Limpa todos os dados de storage específicos do usuário.
 * Chamado pelo AuthContext durante o logout.
 */
export const clearUserStorage = (): void => {
  // Limpa localStorage
  USER_STORAGE_KEYS.forEach(key => {
    localStorage.removeItem(key)
  })

  // Limpa sessionStorage
  USER_SESSION_STORAGE_KEYS.forEach(key => {
    sessionStorage.removeItem(key)
  })
}
