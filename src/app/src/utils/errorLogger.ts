/**
 * errorLogger - Sistema centralizado de logging de erros
 * Fornece logging estruturado com níveis de severidade
 * Preparado para futura integração com serviços externos (Sentry, LogRocket, etc.)
 */

export type ErrorLevel = 'error' | 'warning' | 'info' | 'debug'

export interface ErrorLogContext {
  context?: string
  userId?: string
  sessionId?: string
  componentStack?: string
  timestamp?: string
  additionalData?: Record<string, unknown>
  [key: string]: unknown
}

export interface ErrorLog {
  level: ErrorLevel
  message: string
  error?: Error
  context: ErrorLogContext
  timestamp: string
}

/**
 * Armazena logs em memória (limitado aos últimos 100)
 * Útil para debug e para exibir em painel de admin
 */
const errorLogs: ErrorLog[] = []
const MAX_LOGS = 100

/**
 * Adiciona um log ao histórico
 */
function addLog(log: ErrorLog) {
  errorLogs.unshift(log)
  if (errorLogs.length > MAX_LOGS) {
    errorLogs.pop()
  }
}

/**
 * Formata o log para console com cores e estrutura
 */
function formatConsoleLog(log: ErrorLog): void {
  const styles = {
    error: 'color: #ef4444; font-weight: bold',
    warning: 'color: #f59e0b; font-weight: bold',
    info: 'color: #3b82f6; font-weight: bold',
    debug: 'color: #8b5cf6; font-weight: bold'
  }

  const emoji = {
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️',
    debug: '🔍'
  }

  console.groupCollapsed(
    `%c${emoji[log.level]} [${log.level.toUpperCase()}] ${log.message}`,
    styles[log.level]
  )

  if (log.error) {
    console.error('Error:', log.error)
    if (log.error.stack) {
      console.error('Stack:', log.error.stack)
    }
  }

  if (log.context.context) {
    console.log('Context:', log.context.context)
  }

  if (log.context.componentStack) {
    console.log('Component Stack:', log.context.componentStack)
  }

  if (log.context.additionalData) {
    console.log('Additional Data:', log.context.additionalData)
  }

  console.log('Timestamp:', log.timestamp)

  console.groupEnd()
}

/**
 * Envia erro para serviços externos (implementação futura)
 */
function sendToExternalService(log: ErrorLog): void {
  // TODO: Integração com Sentry, LogRocket, ou serviço próprio
  // if (window.Sentry) {
  //   window.Sentry.captureException(log.error, {
  //     level: log.level,
  //     contexts: { custom: log.context }
  //   })
  // }
}

/**
 * Log genérico com nível customizado
 */
export function log(
  level: ErrorLevel,
  message: string,
  error?: Error,
  context: ErrorLogContext = {}
): void {
  const logEntry: ErrorLog = {
    level,
    message,
    error,
    context: {
      ...context,
      timestamp: context.timestamp || new Date().toISOString()
    },
    timestamp: new Date().toISOString()
  }

  // Adicionar ao histórico
  addLog(logEntry)

  // Log no console (sempre em desenvolvimento, apenas errors em produção)
  if (process.env.NODE_ENV === 'development' || level === 'error') {
    formatConsoleLog(logEntry)
  }

  // Enviar para serviço externo apenas errors e warnings em produção
  if (process.env.NODE_ENV === 'production' && (level === 'error' || level === 'warning')) {
    sendToExternalService(logEntry)
  }
}

/**
 * Log de erro (nível mais alto)
 */
export function logError(error: Error, context: ErrorLogContext = {}): void {
  log('error', error.message, error, context)
}

/**
 * Log de warning
 */
export function logWarning(message: string, context: ErrorLogContext = {}): void {
  log('warning', message, undefined, context)
}

/**
 * Log de informação
 */
export function logInfo(message: string, context: ErrorLogContext = {}): void {
  log('info', message, undefined, context)
}

/**
 * Log de debug (apenas em desenvolvimento)
 */
export function logDebug(message: string, context: ErrorLogContext = {}): void {
  if (process.env.NODE_ENV === 'development') {
    log('debug', message, undefined, context)
  }
}

/**
 * Retorna todos os logs armazenados (útil para debug panel)
 */
export function getAllLogs(): ErrorLog[] {
  return [...errorLogs]
}

/**
 * Limpa todos os logs armazenados
 */
export function clearLogs(): void {
  errorLogs.length = 0
}

/**
 * Retorna logs filtrados por nível
 */
export function getLogsByLevel(level: ErrorLevel): ErrorLog[] {
  return errorLogs.filter(log => log.level === level)
}

/**
 * Handler global para erros não capturados
 */
export function initGlobalErrorHandlers(): void {
  // Erros não capturados
  window.addEventListener('error', (event) => {
    logError(event.error || new Error(event.message), {
      context: 'Global Error Handler',
      additionalData: {
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno
      }
    })
  })

  // Promises rejeitadas não tratadas
  window.addEventListener('unhandledrejection', (event) => {
    logError(
      event.reason instanceof Error ? event.reason : new Error(String(event.reason)),
      {
        context: 'Unhandled Promise Rejection',
        additionalData: {
          promise: event.promise
        }
      }
    )
  })

  logInfo('Global error handlers initialized')
}
