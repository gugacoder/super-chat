// components/journey/JourneyIndexButton.tsx
/**
 * Botão Flutuante Discreto do Índice da Jornada
 *
 * Fica fixo no lado direito da tela (posição média vertical).
 * Abre o modal com índice completo ao clicar.
 */

import { useState } from 'react'
import { List } from 'lucide-react'
import { useJourneyProgress } from '@/hooks/useJourneyProgress'
import { JourneyIndexModal } from './JourneyIndexModal'

export function JourneyIndexButton() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { settings, progress } = useJourneyProgress()

  // Não mostrar se desabilitado ou jornada completa
  if (!settings.showProgressBar || progress.completionPercentage >= 100) {
    return null
  }

  return (
    <>
      {/* Botão Flutuante */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed right-4 top-1/2 -translate-y-1/2 z-40 group"
        aria-label="Abrir índice da jornada"
        title="Ver índice completo"
      >
        {/* Badge de Progresso */}
        <div className="relative">
          {/* Círculo de fundo */}
          <div className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 shadow-lg border-2 border-gray-200 dark:border-slate-700 flex items-center justify-center group-hover:border-primary dark:group-hover:border-primary-light transition-all group-hover:scale-110">
            <List className="w-5 h-5 text-gray-600 dark:text-slate-400 group-hover:text-primary dark:group-hover:text-primary-light transition-colors" />
          </div>

          {/* Badge de porcentagem */}
          <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shadow-md">
            {Math.round(progress.completionPercentage)}
          </div>
        </div>

        {/* Label que aparece no hover (à esquerda do botão) */}
        <div className="absolute right-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <div className="bg-gray-900 dark:bg-slate-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap">
            Índice da Jornada
            {/* Arrow */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-0 h-0 border-t-4 border-b-4 border-l-4 border-transparent border-l-gray-900 dark:border-l-slate-700" />
          </div>
        </div>
      </button>

      {/* Modal */}
      <JourneyIndexModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
