/**
 * DashboardFilters - Controles de filtro para período e solução
 */

import { PeriodFilter, SolutionFilter } from '@/types/dashboard'
import { Calendar, Filter } from 'lucide-react'

interface DashboardFiltersProps {
  selectedPeriod: PeriodFilter
  selectedSolution: SolutionFilter
  onPeriodChange: (period: PeriodFilter) => void
  onSolutionChange: (solution: SolutionFilter) => void
}

export function DashboardFilters({
  selectedPeriod,
  selectedSolution,
  onPeriodChange,
  onSolutionChange
}: DashboardFiltersProps) {
  const periods: { value: PeriodFilter; label: string }[] = [
    { value: 'hoje', label: 'Hoje' },
    { value: 'semana', label: 'Esta Semana' },
    { value: 'mes', label: 'Este Mês' }
  ]

  const solutions: { value: SolutionFilter; label: string }[] = [
    { value: 'todas', label: 'Todas as Soluções' },
    { value: 'recrutamento', label: 'Recrutamento' },
    { value: 'relatorios', label: 'Relatórios' },
    { value: 'expectativas', label: 'Expectativas' },
    { value: 'matching', label: 'Matching' },
    { value: 'entrevista', label: 'Entrevista' },
    { value: 'dashboard', label: 'Dashboard' },
    { value: 'chat', label: 'Chat' }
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

      {/* Filtro de Solução */}
      <div className="flex-1">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
          <Filter className="w-4 h-4" />
          Solução
        </label>
        <select
          value={selectedSolution}
          onChange={(e) => onSolutionChange(e.target.value as SolutionFilter)}
          className="w-full px-4 py-2 rounded-lg text-sm font-medium bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 border border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
        >
          {solutions.map((solution) => (
            <option key={solution.value} value={solution.value}>
              {solution.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
