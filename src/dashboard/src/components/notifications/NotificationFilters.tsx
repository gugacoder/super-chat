// src/components/notifications/NotificationFilters.tsx

import { NotificationPriority, NotificationSource } from '@/types/notifications'

interface Props {
  showUnreadOnly: boolean
  onShowUnreadOnlyChange: (value: boolean) => void
  selectedPriority: NotificationPriority | 'all'
  onPriorityChange: (priority: NotificationPriority | 'all') => void
  selectedSource: NotificationSource | 'all'
  onSourceChange: (source: NotificationSource | 'all') => void
}

export function NotificationFilters({
  showUnreadOnly,
  onShowUnreadOnlyChange,
  selectedPriority,
  onPriorityChange,
  selectedSource,
  onSourceChange
}: Props) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-4 mb-6 space-y-4 border border-gray-200 dark:border-slate-700">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-slate-300 mb-3">
        Filtros
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Toggle Não Lidas */}
        <div className="flex items-center gap-3">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={showUnreadOnly}
              onChange={(e) => onShowUnreadOnlyChange(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
          </label>
          <span className="text-sm text-gray-700 dark:text-slate-300">
            Apenas não lidas
          </span>
        </div>

        {/* Select de Prioridade */}
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-slate-400 mb-1">
            Prioridade
          </label>
          <select
            value={selectedPriority}
            onChange={(e) => onPriorityChange(e.target.value as NotificationPriority | 'all')}
            className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
          >
            <option value="all">Todas</option>
            <option value="critica">🔴 Crítica</option>
            <option value="media">🟡 Média</option>
            <option value="baixa">🟢 Baixa</option>
          </select>
        </div>

        {/* Select de Origem */}
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-slate-400 mb-1">
            Origem
          </label>
          <select
            value={selectedSource}
            onChange={(e) => onSourceChange(e.target.value as NotificationSource | 'all')}
            className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
          >
            <option value="all">Todas</option>
            <option value="recrutamento">Recrutamento</option>
            <option value="relatorios">Relatórios</option>
            <option value="expectativas">Expectativas</option>
            <option value="matching">Matching</option>
            <option value="entrevista">Entrevista</option>
            <option value="dashboard">Dashboard</option>
            <option value="chat">Chat</option>
          </select>
        </div>
      </div>
    </div>
  )
}
