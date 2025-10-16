// src/components/queue/DiffViewer.tsx

import { FileText, Sparkles, Loader2 } from 'lucide-react'

interface DiffViewerProps {
  originalContent: string
  proposedContent: string
  onEdit?: (newContent: string) => void
  isSaving?: boolean
}

/**
 * Visualizador lado-a-lado de conteúdo original vs. proposto
 */
export function DiffViewer({ originalContent, proposedContent, onEdit, isSaving }: DiffViewerProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Conteúdo Original */}
      <div className="border border-gray-200 dark:border-slate-700 rounded-lg overflow-hidden">
        <div className="bg-red-50 dark:bg-red-900/20 px-4 py-2 border-b border-red-200 dark:border-red-800">
          <div className="flex items-center gap-2 text-red-700 dark:text-red-400 font-medium text-sm">
            <FileText className="w-4 h-4" />
            Original
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-800 min-h-[200px]">
          <p className="text-sm text-gray-700 dark:text-slate-300 whitespace-pre-wrap">
            {originalContent}
          </p>
        </div>
      </div>

      {/* Conteúdo Proposto (editável) */}
      <div className="border border-gray-200 dark:border-slate-700 rounded-lg overflow-hidden">
        <div className="bg-green-50 dark:bg-green-900/20 px-4 py-2 border-b border-green-200 dark:border-green-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-green-700 dark:text-green-400 font-medium text-sm">
              <Sparkles className="w-4 h-4" />
              Proposto pela IA
            </div>
            {isSaving && (
              <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Salvando...</span>
              </div>
            )}
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-800 min-h-[200px]">
          {onEdit ? (
            <textarea
              className="w-full min-h-[168px] text-sm text-gray-700 dark:text-slate-300 bg-transparent border-none focus:outline-none focus:ring-0 resize-none"
              defaultValue={proposedContent}
              onChange={(e) => onEdit(e.target.value)}
              placeholder="Edite o conteúdo proposto..."
            />
          ) : (
            <p className="text-sm text-gray-700 dark:text-slate-300 whitespace-pre-wrap">
              {proposedContent}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
