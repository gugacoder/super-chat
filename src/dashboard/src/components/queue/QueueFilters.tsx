// src/components/queue/QueueFilters.tsx

import { Priority, QueueItemType } from '@/types/queue'
import { Filter } from 'lucide-react'

interface QueueFiltersProps {
  selectedPriority: Priority | 'all'
  selectedType: QueueItemType | 'all'
  onPriorityChange: (priority: Priority | 'all') => void
  onTypeChange: (type: QueueItemType | 'all') => void
}

/**
 * Filtros da fila de aprovações
 */
export function QueueFilters({
  selectedPriority,
  selectedType,
  onPriorityChange,
  onTypeChange,
}: QueueFiltersProps) {
  return (
    <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-gray-600 dark:text-slate-400" />
        <h3 className="font-semibold text-gray-900 dark:text-slate-100">Filtros</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Filtro de Prioridade */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
            Prioridade
          </label>
          <select
            className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-gray-900 dark:text-slate-100"
            value={selectedPriority}
            onChange={(e) => onPriorityChange(e.target.value as Priority | 'all')}
          >
            <option value="all">Todas</option>
            <option value="critical">🔴 Crítica</option>
            <option value="medium">🟡 Média</option>
            <option value="low">🟢 Baixa</option>
          </select>
        </div>

        {/* Filtro de Tipo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
            Tipo
          </label>
          <select
            className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-gray-900 dark:text-slate-100"
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value as QueueItemType | 'all')}
          >
            <option value="all">Todos</option>
            <option value="relatorio">Relatório</option>
            <option value="candidato">Candidato</option>
            <option value="escala">Escala</option>
            <option value="conflito">Conflito</option>
            <option value="outro">Outro</option>
          </select>
        </div>
      </div>
    </div>
  )
}
