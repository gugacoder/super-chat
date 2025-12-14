// src/components/ui/AlertDialog.tsx

import { Fragment } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { AlertCircle } from 'lucide-react'

interface AlertDialogProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  message: string
  variant?: 'info' | 'warning' | 'error'
  /** Callback para diálogos de confirmação. Se fornecido, mostra botão "Confirmar" */
  onConfirm?: () => void
  /** Texto do botão de confirmação */
  confirmLabel?: string
  /** Texto do botão de cancelamento (quando onConfirm é fornecido) */
  cancelLabel?: string
}

/**
 * Dialog profissional para mensagens de alerta
 * Baseado em Catalyst UI - https://catalyst.tailwindui.com/docs/dialog
 */
export function AlertDialog({
  isOpen,
  onClose,
  title = 'Atenção',
  message,
  variant = 'warning',
  onConfirm,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
}: AlertDialogProps) {
  const variantStyles = {
    info: {
      icon: 'text-semantic-info',
      title: 'text-semantic-info-text',
      bg: 'bg-semantic-info-bg',
    },
    warning: {
      icon: 'text-semantic-warning',
      title: 'text-semantic-warning-text',
      bg: 'bg-semantic-warning-bg',
    },
    error: {
      icon: 'text-semantic-error',
      title: 'text-semantic-error-text',
      bg: 'bg-semantic-error-bg',
    },
  }

  const styles = variantStyles[variant]

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Backdrop */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25 dark:bg-black/50" />
        </Transition.Child>

        {/* Dialog container */}
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-surface-elevated p-6 text-left align-middle shadow-xl transition-all">
                {/* Icon and Title */}
                <div className={`flex items-start gap-4 mb-4 p-4 rounded-lg ${styles.bg}`}>
                  <AlertCircle className={`w-6 h-6 flex-shrink-0 ${styles.icon}`} />
                  <div className="flex-1">
                    <Dialog.Title as="h3" className={`text-lg font-semibold ${styles.title}`}>
                      {title}
                    </Dialog.Title>
                    <Dialog.Description
                      as="p"
                      className="mt-2 text-sm text-gray-700 dark:text-slate-300"
                    >
                      {message}
                    </Dialog.Description>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3">
                  {onConfirm ? (
                    <>
                      <button
                        type="button"
                        className="px-4 py-2 bg-surface-muted hover:bg-interactive-hover text-gray-700 dark:text-slate-300 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-interactive-focus"
                        onClick={onClose}
                      >
                        {cancelLabel}
                      </button>
                      <button
                        type="button"
                        className="px-4 py-2 bg-semantic-error hover:bg-semantic-error-hover text-white rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-semantic-error"
                        onClick={onConfirm}
                        autoFocus
                      >
                        {confirmLabel}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="px-4 py-2 bg-surface-elevated hover:bg-interactive-hover text-gray-900 dark:text-white rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-interactive-focus"
                      onClick={onClose}
                      autoFocus
                    >
                      OK
                    </button>
                  )}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}
