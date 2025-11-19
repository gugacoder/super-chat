// contexts/JourneyProgressContext.tsx
/**
 * Context Provider para Jornada de Descoberta
 *
 * Gerencia todo o estado do progresso do usuário na jornada,
 * incluindo persistência em localStorage e sincronização entre abas.
 */

import { createContext, useState, useEffect, ReactNode, useMemo, useCallback } from 'react'
import { JourneyProgress, JourneyProgressContextType, JourneyStep } from '@/types/journey'
import {
  calculateProgress,
  getNextStep,
  getCurrentPhase,
  isJourneyComplete as checkJourneyComplete
} from '@/utils/journeyMap'

const STORAGE_KEY = 'cia-cuidadores-journey-progress'

/**
 * Contexto global do progresso da jornada
 */
export const JourneyProgressContext = createContext<JourneyProgressContextType | undefined>(undefined)

interface Props {
  children: ReactNode
}

/**
 * Estado inicial do progresso (primeira visita)
 */
const getInitialProgress = (): JourneyProgress => ({
  visitedPages: [],
  lastVisited: '',
  completionPercentage: 0,
  timestamp: Date.now(),
  currentPhase: 'fundacao',
  achievementShown: false,
  widgetDismissed: false,
  welcomeShown: false,
  settings: {
    showProgressBar: true,
    showNextStepWidget: true
  }
})

/**
 * Carrega progresso do localStorage com validação
 */
const loadProgressFromStorage = (): JourneyProgress => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return getInitialProgress()

    const parsed = JSON.parse(stored) as JourneyProgress

    // Validação básica de estrutura
    if (!Array.isArray(parsed.visitedPages)) {
      console.warn('Invalid progress data in localStorage, resetting...')
      return getInitialProgress()
    }

    return parsed
  } catch (error) {
    console.error('Error loading progress from localStorage:', error)
    return getInitialProgress()
  }
}

/**
 * Salva progresso no localStorage com debounce implícito
 */
let saveTimeout: NodeJS.Timeout | null = null

const saveProgressToStorage = (progress: JourneyProgress): void => {
  // Debounce: salvar no máximo 1x por segundo
  if (saveTimeout) clearTimeout(saveTimeout)

  saveTimeout = setTimeout(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))

      // Disparar evento customizado para sincronização na mesma aba
      // (storage event só dispara em outras abas)
      window.dispatchEvent(new CustomEvent('journey-progress-update', { detail: progress }))
    } catch (error) {
      console.error('Error saving progress to localStorage:', error)
    }
  }, 1000)
}

/**
 * Provider do contexto de progresso da jornada
 */
export function JourneyProgressProvider({ children }: Props) {
  const [progress, setProgress] = useState<JourneyProgress>(loadProgressFromStorage)

  // ==================== SINCRONIZAÇÃO ENTRE ABAS ====================

  useEffect(() => {
    /**
     * Listener para storage event (disparado por outras abas)
     */
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const newProgress = JSON.parse(e.newValue) as JourneyProgress
          setProgress(newProgress)
        } catch (error) {
          console.error('Error parsing storage event:', error)
        }
      }
    }

    /**
     * Listener para custom event (disparado pela mesma aba)
     */
    const handleCustomUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<JourneyProgress>
      if (customEvent.detail) {
        setProgress(customEvent.detail)
      }
    }

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('journey-progress-update', handleCustomUpdate)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('journey-progress-update', handleCustomUpdate)
    }
  }, [])

  // ==================== SALVAR PROGRESSO AO MUDAR ====================

  useEffect(() => {
    saveProgressToStorage(progress)
  }, [progress])

  // ==================== FUNÇÕES DO CONTEXT ====================

  /**
   * Marca uma página como visitada
   */
  const markPageVisited = useCallback((pageId: string) => {
    setProgress(prev => {
      // Já visitada? Ignorar
      if (prev.visitedPages.includes(pageId)) return prev

      const newVisitedPages = [...prev.visitedPages, pageId]
      const newPercentage = calculateProgress(newVisitedPages)
      const newPhase = getCurrentPhase(newPercentage)

      return {
        ...prev,
        visitedPages: newVisitedPages,
        lastVisited: pageId,
        completionPercentage: newPercentage,
        currentPhase: newPhase,
        timestamp: Date.now()
      }
    })
  }, [])

  /**
   * Verifica se uma página foi visitada
   */
  const isPageVisited = useCallback(
    (pageId: string): boolean => {
      return progress.visitedPages.includes(pageId)
    },
    [progress.visitedPages]
  )

  /**
   * Retorna próxima etapa recomendada
   */
  const getNextRecommendedStep = useCallback((): JourneyStep | null => {
    return getNextStep(progress.visitedPages)
  }, [progress.visitedPages])

  /**
   * Reinicia a jornada completamente
   */
  const resetJourney = useCallback(() => {
    const initialProgress = getInitialProgress()
    setProgress(initialProgress)
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  /**
   * Dispensa globalmente o widget de próxima etapa
   */
  const dismissWidget = useCallback(() => {
    setProgress(prev => ({
      ...prev,
      widgetDismissed: true,
      timestamp: Date.now()
    }))
  }, [])

  /**
   * Reabre o widget após ter sido dispensado
   */
  const undismissWidget = useCallback(() => {
    setProgress(prev => ({
      ...prev,
      widgetDismissed: false,
      timestamp: Date.now()
    }))
  }, [])

  /**
   * Marca que a mensagem de boas-vindas foi exibida
   */
  const markWelcomeShown = useCallback(() => {
    setProgress(prev => ({
      ...prev,
      welcomeShown: true,
      timestamp: Date.now()
    }))
  }, [])

  /**
   * Marca que o modal de conquista já foi exibido
   */
  const markAchievementShown = useCallback(() => {
    setProgress(prev => ({
      ...prev,
      achievementShown: true,
      timestamp: Date.now()
    }))
  }, [])

  /**
   * Atualiza configurações de exibição
   */
  const updateSettings = useCallback((newSettings: Partial<JourneyProgress['settings']>) => {
    setProgress(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...newSettings
      },
      timestamp: Date.now()
    }))
  }, [])

  /**
   * Verifica se jornada está completa
   */
  const isJourneyComplete = useCallback((): boolean => {
    return checkJourneyComplete(progress.visitedPages)
  }, [progress.visitedPages])

  // ==================== CONTEXT VALUE COM MEMOIZAÇÃO ====================

  /**
   * Value do context com useMemo para evitar re-renders desnecessários
   */
  const contextValue = useMemo<JourneyProgressContextType>(
    () => ({
      progress,
      markPageVisited,
      isPageVisited,
      getNextRecommendedStep,
      resetJourney,
      dismissWidget,
      undismissWidget,
      markWelcomeShown,
      markAchievementShown,
      updateSettings,
      isJourneyComplete,
      // Atalhos para facilitar consumo
      completionPercentage: progress.completionPercentage,
      currentPhase: progress.currentPhase,
      settings: progress.settings
    }),
    [
      progress,
      markPageVisited,
      isPageVisited,
      getNextRecommendedStep,
      resetJourney,
      dismissWidget,
      undismissWidget,
      markWelcomeShown,
      markAchievementShown,
      updateSettings,
      isJourneyComplete
    ]
  )

  return (
    <JourneyProgressContext.Provider value={contextValue}>
      {children}
    </JourneyProgressContext.Provider>
  )
}
