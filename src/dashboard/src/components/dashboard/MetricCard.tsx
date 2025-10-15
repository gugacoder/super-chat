/**
 * MetricCard - Componente reutilizável para exibir KPIs numéricos
 * Exibe ícone, label, valor e indicador de mudança/trend
 */

import { memo } from 'react'
import { LucideIcon, ArrowUp, ArrowDown } from 'lucide-react'

interface MetricCardProps {
  icon: LucideIcon
  label: string
  value: number | string
  change?: number          // ex: 23 para +23%
  trend?: 'up' | 'down'
  colorClass?: string      // ex: 'text-blue-500' para ícone
}

export const MetricCard = memo(function MetricCard({
  icon: Icon,
  label,
  value,
  change,
  trend,
  colorClass = 'text-primary'
}: MetricCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-slate-700 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        <Icon className={`w-8 h-8 ${colorClass}`} />
        {change !== undefined && (
          <div className={`flex items-center gap-1 text-sm font-semibold ${
            trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
          }`}>
            {trend === 'up' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
            {Math.abs(change)}%
          </div>
        )}
      </div>
      <h3 className="text-sm text-gray-600 dark:text-slate-400 mb-1">{label}</h3>
      <p className="text-3xl font-bold text-gray-900 dark:text-slate-100">
        {typeof value === 'number' ? value.toLocaleString('pt-BR') : value}
      </p>
    </div>
  )
})
