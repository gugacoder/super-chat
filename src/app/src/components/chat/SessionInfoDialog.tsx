/**
 * SessionInfoDialog - Dialog para exibir informações detalhadas de uma sessão
 */

import { Fragment, useState } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { X, Copy, Check, Loader2, Info } from 'lucide-react'
import { SessionInfo } from '@/types/session'

interface SessionInfoDialogProps {
  isOpen: boolean
  onClose: () => void
  sessionInfo: SessionInfo | null
  isLoading: boolean
}

/**
 * Formata uma data ISO para o formato brasileiro completo
 */
function formatDateTime(dateString: string): string {
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  } catch {
    return dateString
  }
}

export function SessionInfoDialog({ isOpen, onClose, sessionInfo, isLoading }: SessionInfoDialogProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyId = async () => {
    if (!sessionInfo?.sessionId) return

    try {
      await navigator.clipboard.writeText(sessionInfo.sessionId)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback para navegadores sem suporte
      const textArea = document.createElement('textarea')
      textArea.value = sessionInfo.sessionId
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/50 dark:bg-black/70" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-xl bg-surface-base shadow-2xl transition-all">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-surface-border">
                  <div className="flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-500" />
                    <Dialog.Title className="text-base font-semibold text-gray-900 dark:text-white">
                      Informações da Conversa
                    </Dialog.Title>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-1 rounded-md hover:bg-interactive-hover transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500 dark:text-slate-400" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-4">
                  {isLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="w-6 h-6 text-primary animate-spin" />
                      <span className="ml-2 text-sm text-gray-500 dark:text-slate-400">
                        Carregando...
                      </span>
                    </div>
                  ) : sessionInfo ? (
                    <div className="space-y-4">
                      {/* Título */}
                      <div>
                        <label className="block text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                          Título
                        </label>
                        <p className="text-sm text-gray-900 dark:text-white font-medium">
                          {sessionInfo.title || 'Nova Conversa'}
                        </p>
                      </div>

                      {/* ID da Sessão */}
                      <div>
                        <label className="block text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                          ID da Sessão
                        </label>
                        <div className="flex items-center gap-2">
                          <code className="flex-1 text-xs bg-gray-100 dark:bg-surface-elevated px-2 py-1.5 rounded font-mono text-gray-700 dark:text-slate-300 truncate">
                            {sessionInfo.sessionId}
                          </code>
                          <button
                            onClick={handleCopyId}
                            className="flex-shrink-0 p-1.5 rounded-md hover:bg-interactive-hover transition-colors"
                            title={copied ? 'Copiado!' : 'Copiar ID'}
                          >
                            {copied ? (
                              <Check className="w-4 h-4 text-green-500" />
                            ) : (
                              <Copy className="w-4 h-4 text-gray-400 dark:text-slate-500" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Criado em */}
                      <div>
                        <label className="block text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                          Criado em
                        </label>
                        <p className="text-sm text-gray-900 dark:text-white">
                          {formatDateTime(sessionInfo.createdAt)}
                        </p>
                      </div>

                      {/* Última atualização */}
                      <div>
                        <label className="block text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                          Última atualização
                        </label>
                        <p className="text-sm text-gray-900 dark:text-white">
                          {formatDateTime(sessionInfo.updatedAt)}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-sm text-gray-500 dark:text-slate-400">
                      Não foi possível carregar as informações.
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="px-4 py-3 border-t border-surface-border flex justify-end">
                  <button
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-slate-300 hover:bg-interactive-hover rounded-md transition-colors"
                  >
                    Fechar
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}
