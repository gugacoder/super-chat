/**
 * ChartCard - Wrapper reutilizável para gráficos Recharts
 * Aceita qualquer gráfico como children e fornece layout consistente
 */

import { memo, ReactNode } from 'react'

interface ChartCardProps {
  title: string
  children: ReactNode
  actions?: ReactNode  // Opcional: filtros ou botões no header
}

export const ChartCard = memo(function ChartCard({
  title,
  children,
  actions
}: ChartCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100">{title}</h3>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      <div className="w-full">
        {children}
      </div>
    </div>
  )
})
