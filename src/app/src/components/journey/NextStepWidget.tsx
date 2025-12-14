// components/journey/NextStepWidget.tsx
/**
 * Widget Flutuante da Jornada de Onboarding
 *
 * Exibe informações sobre a página ATUAL (não a próxima):
 * - Nome da página atual
 * - Resumo do card (carregado do markdown)
 * - Botão "Ver detalhes" → abre drawer de documentação
 * - Botão "Avançar" → navega para próxima etapa
 *
 * Estados:
 * 1. Boas-vindas (primeira vez): Explica o que é a jornada
 * 2. Página atual: Exibe informações sobre a página onde o usuário está
 */

import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowRight, BookOpen, ChevronRight, PartyPopper } from 'lucide-react'
import { useJourneyProgress } from '@/hooks/useJourneyProgress'
import { useCurrentJourneyStep } from '@/hooks/useCurrentJourneyStep'
import { useNextStepWidget } from '@/contexts/NextStepWidgetContext'
import { useAuth } from '@/hooks/useAuth'
import { getJourneyCard } from '@/services/journeyService'
import { JourneyDocsDrawer } from './JourneyDocsDrawer'
import { ConfettiEffect } from './ConfettiEffect'

export function NextStepWidget() {
  const { isAuthenticated } = useAuth()
  const {
    isEnabled,
    isLoaded,
    progress,
    markWelcomeShown,
    markPageVisited,
    finalizeJourney,
    isJourneyComplete
  } = useJourneyProgress()

  const { currentStep, nextUnvisitedStep, isReady } = useCurrentJourneyStep()
  const { isVisible, hide, show } = useNextStepWidget()

  const [hasAutoShown, setHasAutoShown] = useState(false)
  const [cardContent, setCardContent] = useState<string>('')
  const [isLoadingCard, setIsLoadingCard] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [showCongrats, setShowCongrats] = useState(false)

  const isWelcomeState = !progress.welcomeShown

  // Carrega conteúdo do card quando step atual muda
  const loadCardContent = useCallback(async (stepId: string) => {
    setIsLoadingCard(true)
    try {
      const card = await getJourneyCard(stepId)
      setCardContent(card.content)
    } catch (err) {
      console.error('Failed to load journey card:', err)
      setCardContent('')
    } finally {
      setIsLoadingCard(false)
    }
  }, [])

  // Carrega card quando step atual muda
  useEffect(() => {
    if (currentStep && isReady) {
      loadCardContent(currentStep.id)
    }
  }, [currentStep, isReady, loadCardContent])

  // Marca página atual como visitada automaticamente
  useEffect(() => {
    if (currentStep && isReady) {
      markPageVisited(currentStep.id)
    }
  }, [currentStep, isReady, markPageVisited])

  // Auto-show após 3s (apenas na primeira vez, mais rápido que antes)
  useEffect(() => {
    if (!isEnabled || !isReady || hasAutoShown || isVisible || !currentStep) {
      return
    }

    // Se jornada já completa, não mostrar
    if (isJourneyComplete()) {
      return
    }

    // Timer mais curto para onboarding
    const timer = setTimeout(() => {
      show()
      setHasAutoShown(true)
    }, 3000)

    return () => {
      clearTimeout(timer)
    }
  }, [isEnabled, isReady, hasAutoShown, isVisible, currentStep, show, isJourneyComplete])

  // Função para aceitar o tour (garante que widget continua visível)
  const handleStartTour = () => {
    markWelcomeShown()
    show()
  }

  // Abre drawer de documentação
  const handleOpenDocs = () => {
    setIsDrawerOpen(true)
  }

  // Conclui a jornada com confetes e mensagem de parabéns
  const handleCompleteJourney = () => {
    if (!currentStep) return

    // Marca a última página como visitada
    markPageVisited(currentStep.id)

    // Dispara confetes
    setShowConfetti(true)

    // Mostra o widget de parabéns após breve delay
    setTimeout(() => {
      setShowCongrats(true)
    }, 300)

    // Remove confetes após animação
    setTimeout(() => {
      setShowConfetti(false)
    }, 4000)

    // Marca jornada como finalizada pelo usuário
    finalizeJourney()
  }

  // Não renderizar se não autenticado, desabilitado, não carregado, ou jornada já finalizada
  if (!isAuthenticated || !isEnabled || !isLoaded || !isReady || progress.journeyFinalized) {
    return null
  }

  // Não renderizar se não estamos em uma página da jornada
  if (!currentStep) {
    return null
  }

  // Não renderizar se jornada completa (exceto para mostrar parabéns)
  const journeyComplete = isJourneyComplete()

  return (
    <>
      {/* Widget - Estado 1: Boas-vindas (primeira vez) */}
      {isVisible && isWelcomeState && !journeyComplete && (
        <div className="fixed bottom-4 left-4 z-40 max-w-sm animate-in slide-in-from-bottom-5 duration-500">
          <div className="bg-gradient-to-br from-primary to-primary-dark text-white rounded-xl shadow-2xl p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🗺️</span>
                <h3 className="font-bold text-base">
                  Bem-vindo à Jornada!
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
              Este guia vai te mostrar as principais funcionalidades do sistema.
              Em cada página, você verá dicas de uso e poderá explorar a documentação completa.
            </p>

            <div className="flex gap-2">
              <button
                onClick={handleStartTour}
                className="flex-1 bg-white text-primary py-2 px-4 rounded-lg hover:bg-white/90 transition-colors text-sm font-semibold flex items-center justify-center gap-1"
              >
                Começar <ArrowRight className="w-4 h-4" />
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

      {/* Widget - Estado 2: Página atual (inclui botão Concluir quando todas páginas visitadas) */}
      {isVisible && !isWelcomeState && !showCongrats && (
        <div className="fixed bottom-4 left-4 z-40 max-w-sm animate-in slide-in-from-bottom-5 duration-500">
          <div className="bg-surface-elevated rounded-xl shadow-2xl p-4 border border-surface-border">
            {/* Header */}
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">📍</span>
                <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-sm">
                  {currentStep.label}
                </h3>
              </div>
              <button
                onClick={hide}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                aria-label="Fechar widget"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Conteúdo do card */}
            <div className="mb-3">
              {isLoadingCard ? (
                <div className="h-10 animate-pulse bg-gray-100 dark:bg-surface-muted rounded" />
              ) : cardContent ? (
                <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">
                  {cardContent}
                </p>
              ) : (
                <p className="text-sm text-gray-500 dark:text-slate-500 italic">
                  Explore esta página para continuar a jornada.
                </p>
              )}
            </div>

            {/* Botões */}
            <div className="flex gap-2">
              <button
                onClick={handleOpenDocs}
                className="flex-1 flex items-center justify-center gap-1 py-2 px-3 rounded-lg border border-surface-border text-gray-700 dark:text-slate-300 hover:bg-interactive-hover transition-colors text-sm font-medium"
              >
                <BookOpen className="w-4 h-4" />
                Ver detalhes
              </button>

              {nextUnvisitedStep ? (
                <Link
                  to={nextUnvisitedStep.path}
                  className="flex-1 flex items-center justify-center gap-1 bg-primary text-white py-2 px-3 rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                >
                  Avançar
                  <ChevronRight className="w-4 h-4" />
                </Link>
              ) : isJourneyComplete() ? (
                <button
                  onClick={handleCompleteJourney}
                  className="flex-1 flex items-center justify-center gap-1 bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
                >
                  <PartyPopper className="w-4 h-4" />
                  Concluir jornada
                </button>
              ) : null}
            </div>
          </div>
        </div>
      )}

      {/* Confetes */}
      {showConfetti && <ConfettiEffect />}

      {/* Widget - Estado 3: Parabéns (exibido apenas após clicar em "Concluir") */}
      {showCongrats && (
        <div className="fixed bottom-4 left-4 z-40 max-w-sm animate-in slide-in-from-bottom-5 duration-500">
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-xl shadow-2xl p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <PartyPopper className="w-6 h-6" />
                <h3 className="font-bold text-base">
                  Parabéns!
                </h3>
              </div>
              <button
                onClick={() => {
                  setShowCongrats(false)
                  hide()
                }}
                className="text-white/80 hover:text-white transition-colors"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-white/90 mb-4 leading-relaxed">
              Você completou a jornada de descoberta! Agora você conhece as principais funcionalidades do sistema.
            </p>

            <button
              onClick={() => {
                setShowCongrats(false)
                hide()
              }}
              className="w-full bg-white text-green-600 py-2 px-4 rounded-lg hover:bg-white/90 transition-colors text-sm font-semibold"
            >
              Continuar explorando
            </button>
          </div>
        </div>
      )}

      {/* Drawer de documentação */}
      <JourneyDocsDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        initialStepId={currentStep?.id}
      />
    </>
  )
}
