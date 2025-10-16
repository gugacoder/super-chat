// components/journey/CompletionBadge.tsx
/**
 * Modal de Conquista 100%
 *
 * Exibe modal de celebração quando usuário completa a jornada.
 * Mostra apenas uma vez (salva em localStorage).
 */

import { useState, useEffect } from 'react'
import { useJourneyProgress } from '@/hooks/useJourneyProgress'
import { ConfettiEffect } from './ConfettiEffect'

export function CompletionBadge() {
  const { isJourneyComplete, progress, markAchievementShown } = useJourneyProgress()
  const [showModal, setShowModal] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    if (isJourneyComplete() && !progress.achievementShown) {
      setShowConfetti(true)
      setShowModal(true)

      // Parar confete após 2s
      setTimeout(() => setShowConfetti(false), 2000)
    }
  }, [isJourneyComplete, progress.achievementShown])

  const handleClose = () => {
    setShowModal(false)
    markAchievementShown()
  }

  if (!showModal) return null

  return (
    <>
      {showConfetti && <ConfettiEffect />}

      <div
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in duration-300"
        onClick={handleClose}
      >
        <div
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-in zoom-in-95 duration-500"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="text-6xl mb-4 animate-bounce">🎉</div>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-2">
            Parabéns, Explorador Completo!
          </h2>

          <p className="text-gray-600 dark:text-slate-400 mb-6">
            Você concluiu toda a jornada de descoberta da solução de transformação digital.
          </p>

          <div className="flex gap-3">
            <a
              href="mailto:contato@ciacuidadores.com.br?subject=Agendar Conversa - Jornada Completa"
              className="flex-1 bg-primary text-white py-3 px-4 rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              📅 Agendar Conversa
            </a>

            <button
              onClick={handleClose}
              className="flex-1 bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-slate-100 py-3 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors font-medium"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
