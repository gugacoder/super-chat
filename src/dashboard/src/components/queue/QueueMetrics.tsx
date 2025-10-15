// src/components/queue/QueueMetrics.tsx

import { useMemo } from 'react'
import { QueueMetrics as QueueMetricsType } from '@/types/queue'
import { Clock, CheckCircle, TrendingUp, AlertTriangle } from 'lucide-react'

interface QueueMetricsProps {
  metrics: QueueMetricsType
}

/**
 * Exibição de métricas da fila
 */
export function QueueMetrics({ metrics }: QueueMetricsProps) {
  const metricsCards = useMemo(() => [
    {
      label: 'Pendentes',
      value: metrics.totalPending,
      icon: Clock,
      color: 'text-yellow-600 dark:text-yellow-400',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
    },
    {
      label: 'Processados Hoje',
      value: metrics.totalProcessedToday,
      icon: CheckCircle,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      label: 'Tempo Médio (min)',
      value: Math.round(metrics.avgResolutionTime),
      icon: TrendingUp,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      label: 'Expirados',
      value: metrics.timeoutCount,
      icon: AlertTriangle,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
    },
  ], [metrics])

  return (
    <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-4">
        Métricas da Fila
      </h3>

      {/* Cards de métricas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {metricsCards.map((metric) => {
          const Icon = metric.icon
          return (
            <div
              key={metric.label}
              className={`${metric.bgColor} rounded-lg p-4`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className={`w-5 h-5 ${metric.color}`} />
                <span className="text-sm font-medium text-gray-600 dark:text-slate-400">
                  {metric.label}
                </span>
              </div>
              <div className={`text-2xl font-bold ${metric.color}`}>
                {metric.value}
              </div>
            </div>
          )
        })}
      </div>

      {/* Taxa de aprovação */}
      <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
            Taxa de Aprovação
          </span>
          <span className="text-lg font-bold text-green-600 dark:text-green-400">
            {metrics.approvalRate.toFixed(1)}%
          </span>
        </div>
        <div className="mt-2 w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
          <div
            className="bg-green-600 dark:bg-green-500 h-2 rounded-full transition-all"
            style={{ width: `${metrics.approvalRate}%` }}
          />
        </div>
      </div>
    </div>
  )
}
