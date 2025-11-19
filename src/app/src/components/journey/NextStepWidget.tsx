// components/journey/NextStepWidget.tsx
/**
 * Widget Flutuante de Próxima Etapa
 *
 * Dois estados:
 * 1. Boas-vindas (primeira vez): Explica o que é a jornada
 * 2. Próxima etapa: Sugere próxima página a visitar
 *
 * Botão toggle sempre visível para abrir/fechar.
 */

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowRight } from 'lucide-react'
import { useJourneyProgress } from '@/hooks/useJourneyProgress'
import { useNextStepWidget } from '@/contexts/NextStepWidgetContext'

export function NextStepWidget() {
  const {
    getNextRecommendedStep,
    progress,
    markWelcomeShown,
    settings
  } = useJourneyProgress()
  const { isVisible, hide, show } = useNextStepWidget()
  const [hasAutoShown, setHasAutoShown] = useState(false)

  const nextStep = getNextRecommendedStep()
  const isWelcomeState = !progress.welcomeShown

  // Auto-show após 30s OU scroll >70% (apenas na primeira vez)
  useEffect(() => {
    if (hasAutoShown || isVisible || !nextStep || progress.completionPercentage >= 100) {
      return
    }

    // Timer de 30s
    const timer = setTimeout(() => {
      show()
      setHasAutoShown(true)
    }, 30000)

    // Scroll >70%
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      if (scrollPercent > 70) {
        show()
        setHasAutoShown(true)
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [hasAutoShown, isVisible, nextStep, progress.completionPercentage, show])

  // Função para aceitar o tour (garante que widget continua visível)
  const handleStartTour = () => {
    markWelcomeShown()
    show()
  }

  // Não renderizar se desabilitado ou jornada completa
  if (!settings.showNextStepWidget || !nextStep || progress.completionPercentage >= 100) {
    return null
  }

  // Construir URL completo (com section se aplicável)
  const targetUrl = nextStep.section ? `${nextStep.path}#${nextStep.section}` : nextStep.path

  return (
    <>
      {/* Widget - Estado 1: Boas-vindas (primeira vez) */}
      {isVisible && isWelcomeState && (
        <div className="fixed bottom-4 left-4 z-40 max-w-sm animate-in slide-in-from-bottom-5 duration-500">
          <div className="bg-gradient-to-br from-primary to-primary-dark text-white rounded-xl shadow-2xl p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🗺️</span>
                <h3 className="font-bold text-base">
                  Bem-vindo à Jornada de Descoberta! 🎯
                </h3>
              </div>
              <button
                onClick={hide}
                className="text-white/80 hover:text-white transition-colors"
                aria-label="Fechar guia"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-white/90 mb-4 leading-relaxed">
              Este é o <strong>guia interativo</strong> que vai te mostrar todas as soluções e funcionalidades do site.
              Acompanhe seu progresso e descubra tudo que preparamos para você!
            </p>

            <div className="flex gap-2">
              <button
                onClick={handleStartTour}
                className="flex-1 bg-white text-primary py-2 px-4 rounded-lg hover:bg-white/90 transition-colors text-sm font-semibold flex items-center justify-center gap-1"
              >
                Começar Tour <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={hide}
                className="px-4 py-2 text-white/90 hover:text-white text-sm font-medium"
              >
                Depois
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Widget - Estado 2: Próxima etapa (normal) */}
      {isVisible && !isWelcomeState && (
        <div className="fixed bottom-4 left-4 z-40 max-w-sm animate-in slide-in-from-bottom-5 duration-500">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-gray-200 dark:border-slate-700 p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-sm">
                📍 Próxima Etapa Recomendada
              </h3>
              <button
                onClick={hide}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                aria-label="Fechar widget"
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
      )}
    </>
  )
}
