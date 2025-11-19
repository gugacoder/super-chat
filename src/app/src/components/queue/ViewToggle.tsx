// src/components/queue/ViewToggle.tsx

import { List, LayoutGrid } from 'lucide-react'
import type { ViewMode } from '@/types/queue'

interface ViewToggleProps {
  viewMode: ViewMode
  onChange: (mode: ViewMode) => void
}

/**
 * Toggle para alternar entre visualização em lista e Kanban
 */
export function ViewToggle({ viewMode, onChange }: ViewToggleProps) {
  const buttonClass = (mode: ViewMode) =>
    `p-2 rounded-lg transition-colors ${
      viewMode === mode
        ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400'
        : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-400 hover:bg-gray-200 dark:hover:bg-slate-600'
    }`

  return (
    <div className="flex items-center gap-2 bg-gray-50 dark:bg-slate-800 p-1 rounded-lg">
      <button
        onClick={() => onChange('list')}
        className={buttonClass('list')}
        aria-label="Visualização em lista"
        title="Visualização em lista"
      >
        <List className="w-5 h-5" />
      </button>
      <button
        onClick={() => onChange('kanban')}
        className={buttonClass('kanban')}
        aria-label="Visualização Kanban"
        title="Visualização Kanban"
      >
        <LayoutGrid className="w-5 h-5" />
      </button>
    </div>
  )
}
