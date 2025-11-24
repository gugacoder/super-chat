/**
 * GlobalErrorFallback - Página de erro para o Error Boundary global
 * Exibida quando um erro não capturado derruba a aplicação inteira
 */

import { RefreshCw, Home, AlertTriangle } from 'lucide-react'

interface GlobalErrorFallbackProps {
  error?: Error
  resetError?: () => void
}

export function GlobalErrorFallback({ error, resetError }: GlobalErrorFallbackProps) {
  const handleReload = () => {
    window.location.reload()
  }

  const handleGoHome = () => {
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Card principal */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden">
          {/* Header com gradiente */}
          <div className="bg-gradient-to-r from-red-500 to-red-600 dark:from-red-600 dark:to-red-700 p-8 text-white">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-8 h-8" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold mb-1">Ops! Algo deu errado</h1>
                <p className="text-red-100 text-sm">
                  Encontramos um problema inesperado na aplicação
                </p>
              </div>
            </div>
          </div>

          {/* Corpo com informações */}
          <div className="p-8">
            <div className="space-y-6">
              {/* Mensagem amigável */}
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-slate-300">
                  Não se preocupe, seus dados estão seguros. Este é um erro temporário e nossa equipe já foi notificada.
                </p>
                <p className="text-sm text-gray-600 dark:text-slate-400">
                  Você pode tentar recarregar a página ou voltar para a página inicial.
                </p>
              </div>

              {/* Detalhes do erro (em desenvolvimento) */}
              {process.env.NODE_ENV === 'development' && error && (
                <details className="mt-4">
                  <summary className="cursor-pointer text-sm font-medium text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-slate-100 transition-colors">
                    Detalhes técnicos do erro
                  </summary>
                  <div className="mt-3 p-4 bg-gray-100 dark:bg-slate-800 rounded-lg">
                    <p className="text-sm font-semibold text-red-600 dark:text-red-400 mb-2">
                      {error.name}: {error.message}
                    </p>
                    {error.stack && (
                      <pre className="text-xs text-gray-700 dark:text-slate-300 overflow-x-auto whitespace-pre-wrap break-words">
                        {error.stack}
                      </pre>
                    )}
                  </div>
                </details>
              )}

              {/* Ações */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  onClick={resetError || handleReload}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark dark:bg-primary-light dark:hover:bg-primary text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-slate-900"
                >
                  <RefreshCw className="w-4 h-4" />
                  Recarregar Página
                </button>

                <button
                  onClick={handleGoHome}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-200 hover:bg-gray-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-gray-800 dark:text-slate-100 font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
                >
                  <Home className="w-4 h-4" />
                  Ir para Início
                </button>
              </div>
            </div>
          </div>

          {/* Footer com informações de suporte */}
          <div className="bg-gray-50 dark:bg-slate-800/50 px-8 py-4 border-t border-gray-200 dark:border-slate-700">
            <p className="text-xs text-gray-600 dark:text-slate-400 text-center">
              Se o problema persistir, entre em contato com o suporte ou tente limpar o cache do navegador.
            </p>
          </div>
        </div>

        {/* Dica adicional */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 dark:text-slate-400">
            Você pode pressionar{' '}
            <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 dark:text-slate-200 bg-gray-200 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded">
              Ctrl
            </kbd>
            {' + '}
            <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 dark:text-slate-200 bg-gray-200 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded">
              Shift
            </kbd>
            {' + '}
            <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 dark:text-slate-200 bg-gray-200 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded">
              R
            </kbd>
            {' '}
            para fazer um hard refresh
          </p>
        </div>
      </div>
    </div>
  )
}
