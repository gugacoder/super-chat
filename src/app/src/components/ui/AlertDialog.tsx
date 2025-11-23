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
}: AlertDialogProps) {
  const variantStyles = {
    info: {
      icon: 'text-blue-600 dark:text-blue-400',
      title: 'text-blue-900 dark:text-blue-100',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
    },
    warning: {
      icon: 'text-amber-600 dark:text-amber-400',
      title: 'text-amber-900 dark:text-amber-100',
      bg: 'bg-amber-50 dark:bg-amber-900/20',
    },
    error: {
      icon: 'text-red-600 dark:text-red-400',
      title: 'text-red-900 dark:text-red-100',
      bg: 'bg-red-50 dark:bg-red-900/20',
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
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white dark:bg-slate-800 p-6 text-left align-middle shadow-xl transition-all">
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
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="px-4 py-2 bg-gray-900 dark:bg-slate-700 hover:bg-gray-800 dark:hover:bg-slate-600 text-white rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                    onClick={onClose}
                    autoFocus
                  >
                    OK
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
