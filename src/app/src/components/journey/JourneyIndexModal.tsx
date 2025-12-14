// components/journey/JourneyIndexModal.tsx
/**
 * Modal de Índice Completo da Jornada
 *
 * Lista todas as etapas da jornada carregadas do journey.json.
 * Indica progresso visual e permite navegação direta.
 */

import { useState } from 'react'
import { X, Check, ChevronRight, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useJourneyProgress } from '@/hooks/useJourneyProgress'
import { JourneyDocsDrawer } from './JourneyDocsDrawer'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export function JourneyIndexModal({ isOpen, onClose }: Props) {
  const { progress, isPageVisited, steps } = useJourneyProgress()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null)

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-surface-elevated rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden pointer-events-auto animate-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="sticky top-0 bg-gradient-to-r from-primary to-primary-dark text-white px-6 py-4 flex items-center justify-between border-white/10">
            <div>
              <h2 className="text-xl font-bold">Jornada de Descoberta</h2>
              <p className="text-sm text-white/80 mt-1">
                {progress.visitedPages.length} de {steps.length} etapas concluídas ({Math.round(progress.completionPercentage)}%)
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="px-6 pt-4">
            <div className="h-2 bg-gray-200 dark:bg-surface-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-primary-dark transition-all duration-500"
                style={{ width: `${progress.completionPercentage}%` }}
              />
            </div>
          </div>

          {/* Content - Scrollable */}
          <div className="overflow-y-auto max-h-[calc(90vh-180px)] px-6 py-4">
            <div className="divide-y divide-gray-100 dark:divide-slate-700 border rounded-xl overflow-hidden">
              {steps.map((step, index) => {
                const visited = isPageVisited(step.id)

                return (
                  <Link
                    key={step.id}
                    to={step.path}
                    onClick={onClose}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-interactive-hover transition-colors group"
                  >
                    {/* Step Number / Status Icon */}
                    <div className="flex-shrink-0">
                      {visited ? (
                        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 text-white" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-surface-elevated flex items-center justify-center">
                          <span className="text-xs font-medium text-gray-600 dark:text-slate-400">
                            {index + 1}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Step Label */}
                    <span className={`flex-1 text-sm ${
                      visited
                        ? 'text-gray-600 dark:text-slate-400'
                        : 'text-gray-900 dark:text-slate-100 font-medium'
                    }`}>
                      {step.label}
                    </span>

                    {/* Docs button on hover */}
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setSelectedStepId(step.id)
                        setDrawerOpen(true)
                      }}
                      className="p-1.5 rounded-lg hover:bg-interactive-hover transition-colors opacity-0 group-hover:opacity-100"
                      title="Ver documentação"
                    >
                      <BookOpen className="w-4 h-4 text-gray-500 dark:text-slate-400" />
                    </button>

                    {/* Arrow on hover */}
                    <ChevronRight className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-gray-50 dark:bg-surface-muted/50 px-6 py-3 border-surface-border">
            <p className="text-xs text-gray-600 dark:text-slate-400 text-center">
              Clique em qualquer etapa para navegar diretamente
            </p>
          </div>
        </div>
      </div>

      {/* Docs Drawer */}
      <JourneyDocsDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        initialStepId={selectedStepId || undefined}
      />
    </>
  )
}
