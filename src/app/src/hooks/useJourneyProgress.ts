// hooks/useJourneyProgress.ts
/**
 * Hook para acessar o contexto de progresso da jornada
 *
 * Retorna valores padrão quando JOURNEY_ENABLED=false ou fora do provider,
 * permitindo que componentes usem o hook sem quebrar.
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { completionPercentage, markPageVisited } = useJourneyProgress()
 *
 *   useEffect(() => {
 *     markPageVisited('fundacao-proposta')
 *   }, [])
 *
 *   return <div>Progresso: {completionPercentage}%</div>
 * }
 * ```
 */

import { useContext } from 'react'
import { JourneyProgressContext } from '@/contexts/JourneyProgressContext'
import { JourneyProgressContextType } from '@/types/journey'

// Valores padrão quando jornada está desabilitada
const disabledJourneyContext: JourneyProgressContextType = {
  isEnabled: false,
  isLoaded: true,
  steps: [],
  progress: {
    visitedPages: [],
    lastVisited: '',
    completionPercentage: 100,
    timestamp: Date.now(),
    currentPhase: 'completo',
    widgetDismissed: true,
    welcomeShown: true,
    achievementShown: true,
    journeyFinalized: true,
  },
  completionPercentage: 100, // Considera 100% para não mostrar botões de jornada
  currentPhase: 'completo',
  getCurrentStep: () => null,
  markPageVisited: () => {},
  isPageVisited: () => true,
  getNextRecommendedStep: () => null,
  resetJourney: () => {},
  dismissWidget: () => {},
  undismissWidget: () => {},
  markWelcomeShown: () => {},
  markAchievementShown: () => {},
  finalizeJourney: () => {},
  isJourneyComplete: () => true,
}

export function useJourneyProgress(): JourneyProgressContextType {
  const context = useContext(JourneyProgressContext)

  // Retorna valores padrão se o provider não existir (JOURNEY_ENABLED=false)
  if (!context) {
    return disabledJourneyContext
  }

  return context
}
