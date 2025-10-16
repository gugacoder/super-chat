// components/journey/NextStepWidget.tsx
/**
 * Widget Flutuante de Próxima Etapa
 *
 * Sugere a próxima página a visitar na jornada.
 * Aparece após 30s OU scroll >70%.
 * Pode ser dispensado globalmente.
 */

import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { useJourneyProgress } from '@/hooks/useJourneyProgress'

export function NextStepWidget() {
  const { getNextRecommendedStep, progress, dismissWidget, settings } = useJourneyProgress()
  const [visible, setVisible] = useState(false)

  const nextStep = getNextRecommendedStep()

  useEffect(() => {
    // Não mostrar se: desabilitado, dispensado, sem próximo step, ou jornada completa
    if (!settings.showNextStepWidget || progress.widgetDismissed || !nextStep || progress.completionPercentage >= 100) {
      setVisible(false)
      return
    }

    // Timer de 30s
    const timer = setTimeout(() => setVisible(true), 30000)

    // Scroll >70%
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      if (scrollPercent > 70) setVisible(true)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [nextStep, progress.widgetDismissed, progress.completionPercentage, settings.showNextStepWidget])

  if (!visible || !nextStep) return null

  // Construir URL completo (com section se aplicável)
  const targetUrl = nextStep.section ? `${nextStep.path}#${nextStep.section}` : nextStep.path

  return (
    <div className="fixed bottom-4 right-4 z-40 max-w-sm animate-in slide-in-from-bottom-5 duration-500">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-gray-200 dark:border-slate-700 p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-sm">
            📍 Próxima Etapa Recomendada
          </h3>
          <button
            onClick={() => dismissWidget()}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            aria-label="Dispensar widget"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-gray-600 dark:text-slate-400 mb-3">
          {nextStep.label}
        </p>

        <Link
          to={targetUrl}
          className="block w-full bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors text-center text-sm font-medium"
        >
          Continuar →
        </Link>
      </div>
    </div>
  )
}
