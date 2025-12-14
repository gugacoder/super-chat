// hooks/useCurrentJourneyStep.ts
/**
 * Hook para obter o step da jornada correspondente à página atual
 *
 * Combina useLocation() com getCurrentStep() para retornar automaticamente
 * o step da jornada baseado na URL atual.
 *
 * @example
 * ```tsx
 * function PageComponent() {
 *   const { currentStep, nextStep, isFirstStep, isLastStep } = useCurrentJourneyStep()
 *
 *   if (!currentStep) {
 *     return null // Página não está na jornada
 *   }
 *
 *   return (
 *     <div>
 *       <h1>{currentStep.label}</h1>
 *       {nextStep && <Link to={nextStep.path}>Próximo: {nextStep.label}</Link>}
 *     </div>
 *   )
 * }
 * ```
 */

import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { useJourneyProgress } from './useJourneyProgress'
import type { JourneyStep } from '@/types/journey'

export interface CurrentJourneyStepResult {
  /** Step atual baseado na URL (null se página não está na jornada) */
  currentStep: JourneyStep | null

  /** Próximo step na sequência (null se é o último ou página não está na jornada) */
  nextStep: JourneyStep | null

  /** Próximo step NÃO VISITADO via busca cíclica (null se todos visitados) */
  nextUnvisitedStep: JourneyStep | null

  /** Step anterior na sequência (null se é o primeiro ou página não está na jornada) */
  previousStep: JourneyStep | null

  /** Índice do step atual (0-based, -1 se página não está na jornada) */
  currentIndex: number

  /** Total de steps na jornada */
  totalSteps: number

  /** Se é o primeiro step */
  isFirstStep: boolean

  /** Se é o último step */
  isLastStep: boolean

  /** Se a jornada está habilitada e carregada */
  isReady: boolean
}

export function useCurrentJourneyStep(): CurrentJourneyStepResult {
  const location = useLocation()
  const { isEnabled, isLoaded, steps, getCurrentStep, isPageVisited } = useJourneyProgress()

  return useMemo(() => {
    // Se jornada não está habilitada ou não carregou, retorna valores padrão
    if (!isEnabled || !isLoaded || steps.length === 0) {
      return {
        currentStep: null,
        nextStep: null,
        nextUnvisitedStep: null,
        previousStep: null,
        currentIndex: -1,
        totalSteps: 0,
        isFirstStep: false,
        isLastStep: false,
        isReady: false
      }
    }

    const currentStep = getCurrentStep(location.pathname)
    const currentIndex = currentStep ? steps.findIndex(s => s.id === currentStep.id) : -1

    // Busca cíclica do próximo step não visitado
    let nextUnvisitedStep: JourneyStep | null = null
    if (currentIndex >= 0) {
      // 1. Busca da posição atual+1 até o final
      for (let i = currentIndex + 1; i < steps.length; i++) {
        if (!isPageVisited(steps[i].id)) {
          nextUnvisitedStep = steps[i]
          break
        }
      }
      // 2. Se não encontrou, busca do início até antes da posição atual
      if (!nextUnvisitedStep) {
        for (let i = 0; i < currentIndex; i++) {
          if (!isPageVisited(steps[i].id)) {
            nextUnvisitedStep = steps[i]
            break
          }
        }
      }
    }

    return {
      currentStep,
      nextStep: currentIndex >= 0 && currentIndex < steps.length - 1
        ? steps[currentIndex + 1]
        : null,
      nextUnvisitedStep,
      previousStep: currentIndex > 0
        ? steps[currentIndex - 1]
        : null,
      currentIndex,
      totalSteps: steps.length,
      isFirstStep: currentIndex === 0,
      isLastStep: currentIndex === steps.length - 1,
      isReady: true
    }
  }, [isEnabled, isLoaded, steps, getCurrentStep, isPageVisited, location.pathname])
}
