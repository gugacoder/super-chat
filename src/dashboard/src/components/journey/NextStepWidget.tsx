// components/journey/NextStepWidget.tsx
/**
 * Widget Flutuante de Próxima Etapa
 *
 * Dois estados:
 * 1. Boas-vindas (primeira vez): Explica o que é a jornada
 * 2. Próxima etapa: Sugere próxima página a visitar
 *
 * Aparece após 30s OU scroll >70%.
 * Pode ser dispensado e reaberto por botão flutuante.
 */

import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { X, Map, ArrowRight } from 'lucide-react'
import { useJourneyProgress } from '@/hooks/useJourneyProgress'

export function NextStepWidget() {
  const {
    getNextRecommendedStep,
    progress,
    dismissWidget,
    undismissWidget,
    markWelcomeShown,
    settings
  } = useJourneyProgress()
  const [visible, setVisible] = useState(false)

  const nextStep = getNextRecommendedStep()
  const isWelcomeState = !progress.welcomeShown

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

  // Função para aceitar o tour (garante que widget continua visível)
  const handleStartTour = () => {
    markWelcomeShown()
    setVisible(true) // Force visible para garantir continuidade
  }

  // Função para reabrir o widget quando clicar no botão redondo
  const handleReopenWidget = () => {
    undismissWidget() // Remove flag de dispensado
    setVisible(true) // Force visible imediatamente
  }

  // Construir URL completo (com section se aplicável)
  const targetUrl = nextStep ? (nextStep.section ? `${nextStep.path}#${nextStep.section}` : nextStep.path) : '/'

  // Botão flutuante para reabrir quando dispensado
  if (progress.widgetDismissed && settings.showNextStepWidget && nextStep && progress.completionPercentage < 100) {
    return (
      <button
        onClick={handleReopenWidget}
        className="fixed bottom-4 left-4 z-40 w-12 h-12 bg-primary hover:bg-primary/90 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110"
        aria-label="Reabrir guia da jornada"
        title="Reabrir guia da jornada"
      >
        <Map className="w-5 h-5" />
      </button>
    )
  }

  if (!visible || !nextStep) return null

  // Estado 1: Boas-vindas (primeira vez)
  if (isWelcomeState) {
    return (
      <div className="fixed bottom-4 left-4 z-40 max-w-sm animate-in slide-in-from-bottom-5 duration-500">
        <div className="bg-gradient-to-br from-primary to-primary-dark text-white rounded-xl shadow-2xl p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <Map className="w-5 h-5" />
              <h3 className="font-bold text-base">
                Bem-vindo à Jornada de Descoberta! 🎯
              </h3>
            </div>
            <button
              onClick={() => dismissWidget()}
              className="text-white/80 hover:text-white transition-colors"
              aria-label="Dispensar guia"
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
              onClick={() => dismissWidget()}
              className="px-4 py-2 text-white/90 hover:text-white text-sm font-medium"
            >
              Depois
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Estado 2: Próxima etapa (normal)
  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-sm animate-in slide-in-from-bottom-5 duration-500">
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
