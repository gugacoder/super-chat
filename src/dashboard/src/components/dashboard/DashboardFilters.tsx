/**
 * DashboardFilters - Controles de filtro para período e dashboard
 */

import { PeriodFilter, DashboardFilter } from '@/types/dashboard'
import { Calendar, Filter } from 'lucide-react'

interface DashboardFiltersProps {
  selectedPeriod: PeriodFilter
  selectedDashboard: DashboardFilter
  onPeriodChange: (period: PeriodFilter) => void
  onDashboardChange: (dashboard: DashboardFilter) => void
}

export function DashboardFilters({
  selectedPeriod,
  selectedDashboard,
  onPeriodChange,
  onDashboardChange
}: DashboardFiltersProps) {
  const periods: { value: PeriodFilter; label: string }[] = [
    { value: 'hoje', label: 'Hoje' },
    { value: 'semana', label: 'Esta Semana' },
    { value: 'mes', label: 'Este Mês' }
  ]

  const dashboards: { value: DashboardFilter; label: string }[] = [
    { value: 'todos', label: 'Todos os Dashboards' },
    { value: 'recrutamento', label: 'Recrutamento' },
    { value: 'relatorios', label: 'Relatórios' },
    { value: 'expectativas', label: 'Expectativas' },
    { value: 'financeiro', label: 'Financeiro' }
  ]

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8">
      {/* Filtro de Período */}
      <div className="flex-1">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
          <Calendar className="w-4 h-4" />
          Período
        </label>
        <div className="flex gap-2">
          {periods.map((period) => (
            <button
              key={period.value}
              onClick={() => onPeriodChange(period.value)}
              className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedPeriod === period.value
                  ? 'bg-primary text-white'
                  : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 border border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700'
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filtro de Dashboard */}
      <div className="flex-1">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
          <Filter className="w-4 h-4" />
          Dashboard
        </label>
        <select
          value={selectedDashboard}
          onChange={(e) => onDashboardChange(e.target.value as DashboardFilter)}
          className="w-full px-4 py-2 rounded-lg text-sm font-medium bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 border border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
        >
          {dashboards.map((dashboard) => (
            <option key={dashboard.value} value={dashboard.value}>
              {dashboard.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
