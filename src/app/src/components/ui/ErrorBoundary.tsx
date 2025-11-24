/**
 * ErrorBoundary - Componente genérico para capturar erros de renderização
 * Evita que erros em componentes filhos derrubem toda a aplicação
 *
 * Uso:
 * <ErrorBoundary fallback={<MeuFallback />}>
 *   <ComponenteQuePoderiaFalhar />
 * </ErrorBoundary>
 */

import { Component, ReactNode } from 'react'
import { logError } from '@/utils/errorLogger'

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void
  resetKeys?: Array<string | number> // Quando mudar, reseta o erro
  context?: string // Nome do contexto para logging (ex: "ChatHistory", "ArtifactsPanel")
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
  errorInfo: React.ErrorInfo | null
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    }
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      error
    }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    const context = this.props.context || 'ErrorBoundary'

    // Log do erro usando sistema de logging
    logError(error, {
      context,
      componentStack: errorInfo.componentStack || undefined,
      timestamp: new Date().toISOString()
    })

    // Callback customizado (opcional)
    this.props.onError?.(error, errorInfo)

    // Atualizar estado com informações do erro
    this.setState({
      errorInfo
    })
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    // Se resetKeys mudaram, resetar o estado de erro
    if (
      this.state.hasError &&
      this.props.resetKeys &&
      prevProps.resetKeys &&
      this.props.resetKeys.some((key, i) => key !== prevProps.resetKeys?.[i])
    ) {
      this.setState({
        hasError: false,
        error: null,
        errorInfo: null
      })
    }
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null
    })
  }

  render() {
    if (this.state.hasError) {
      // Se um fallback customizado foi fornecido, usar ele
      if (this.props.fallback) {
        return this.props.fallback
      }

      // Fallback padrão
      return (
        <div className="flex items-center justify-center min-h-[200px] p-6">
          <div className="max-w-md w-full bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <svg
                  className="w-6 h-6 text-red-600 dark:text-red-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-red-800 dark:text-red-200 mb-1">
                  Algo deu errado
                </h3>
                <p className="text-sm text-red-700 dark:text-red-300 mb-3">
                  {this.state.error?.message || 'Erro desconhecido ao renderizar este componente'}
                </p>
                <button
                  onClick={this.handleReset}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
                >
                  Tentar novamente
                </button>

                {/* Informações de debug (apenas em desenvolvimento) */}
                {process.env.NODE_ENV === 'development' && this.state.errorInfo && (
                  <details className="mt-4">
                    <summary className="text-xs text-red-600 dark:text-red-400 cursor-pointer hover:underline">
                      Detalhes técnicos
                    </summary>
                    <pre className="mt-2 text-xs text-red-800 dark:text-red-200 bg-red-100 dark:bg-red-950/50 p-2 rounded overflow-x-auto">
                      {this.state.errorInfo.componentStack}
                    </pre>
                  </details>
                )}
              </div>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
