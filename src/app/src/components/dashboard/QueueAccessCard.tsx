/**
 * QueueAccessCard - Card de acesso rápido à Fila de Aprovações
 * Exibe contador de itens pendentes e botão de acesso
 */

import { Link } from 'react-router-dom'
import { ClipboardCheck, ArrowRight, Clock } from 'lucide-react'
import { useQueue } from '@/contexts/QueueContext'

export function QueueAccessCard() {
  const { items } = useQueue()

  const pendingCount = items.length
  const criticalCount = items.filter(item => item.priority === 'critical').length

  return (
    <Link
      to="/dashboard/queue"
      className="block group hover:scale-[1.02] transition-all duration-300"
    >
      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-2xl p-6 border-2 border-yellow-200 dark:border-yellow-800 shadow-lg hover:shadow-xl transition-all">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-yellow-500 dark:bg-yellow-600 flex items-center justify-center shadow-md">
              <ClipboardCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100">
                Fila de Aprovações
              </h3>
              <p className="text-sm text-gray-600 dark:text-slate-400">
                Gestão de pendências IA
              </p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-400 dark:text-slate-500 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors group-hover:translate-x-1" />
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white/60 dark:bg-slate-800/40 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <ClipboardCheck className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
              <span className="text-xs font-medium text-gray-600 dark:text-slate-400">
                Pendentes
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-slate-100">
              {pendingCount}
            </p>
          </div>

          <div className="bg-white/60 dark:bg-slate-800/40 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-red-600 dark:text-red-400" />
              <span className="text-xs font-medium text-gray-600 dark:text-slate-400">
                Urgentes
              </span>
            </div>
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">
              {criticalCount}
            </p>
          </div>
        </div>

        {/* Status */}
        {pendingCount > 0 ? (
          <div className="flex items-center gap-2 text-sm">
            {criticalCount > 0 ? (
              <>
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-gray-700 dark:text-slate-300 font-medium">
                  Atenção: {criticalCount} {criticalCount === 1 ? 'item urgente' : 'itens urgentes'}
                </span>
              </>
            ) : (
              <>
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                <span className="text-gray-700 dark:text-slate-300">
                  Tudo sob controle
                </span>
              </>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-gray-700 dark:text-slate-300">
              Nenhuma pendência
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}
