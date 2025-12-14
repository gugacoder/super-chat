// contexts/JourneyProgressContext.tsx
/**
 * Context Provider para Jornada de Descoberta
 *
 * Gerencia o estado do progresso do usuário na jornada de onboarding.
 * Carrega configuração dinamicamente de /api/1/journey/config.
 *
 * ARQUITETURA SIMPLIFICADA:
 * - `visitedPages` são armazenados no localStorage
 * - `completionPercentage` e `currentPhase` são SEMPRE calculados dinamicamente
 * - Nunca há inconsistência entre steps e progresso
 *
 * Features:
 * - Carregamento dinâmico da configuração (journey.json)
 * - Persistência mínima em localStorage (só o necessário)
 * - Sincronização entre abas
 * - Cálculo consistente de progresso
 */

import { createContext, useState, useEffect, ReactNode, useMemo, useCallback } from 'react'
import { JourneyProgress, JourneyProgressContextType, JourneyStep, JourneyPhase } from '@/types/journey'
import { getJourneyConfig } from '@/services/journeyService'
import { JOURNEY_ENABLED } from '@/lib/featureFlags'

const STORAGE_KEY = 'superchat-journey-progress'

/**
 * Contexto global do progresso da jornada
 */
export const JourneyProgressContext = createContext<JourneyProgressContextType | undefined>(undefined)

interface Props {
  children: ReactNode
}

/**
 * Dados persistidos no localStorage (apenas o essencial)
 */
interface PersistedProgress {
  visitedPages: string[]
  lastVisited: string
  achievementShown: boolean
  widgetDismissed: boolean
  welcomeShown: boolean
  journeyFinalized: boolean // Usuário clicou em "Concluir" e viu confetes
}

/**
 * Estado inicial (primeira visita)
 */
const getInitialPersistedProgress = (): PersistedProgress => ({
  visitedPages: [],
  lastVisited: '',
  achievementShown: false,
  widgetDismissed: false,
  welcomeShown: false,
  journeyFinalized: false
})

/**
 * Carrega dados do localStorage
 */
const loadFromStorage = (): PersistedProgress => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return getInitialPersistedProgress()

    const parsed = JSON.parse(stored)

    // Validação básica - se não tem visitedPages como array, reseta
    if (!Array.isArray(parsed.visitedPages)) {
      console.warn('[Journey]: Invalid localStorage data, resetting...')
      return getInitialPersistedProgress()
    }

    return parsed as PersistedProgress
  } catch (error) {
    console.error('[Journey]: Error loading from localStorage:', error)
    return getInitialPersistedProgress()
  }
}

/**
 * Salva dados no localStorage (com debounce)
 */
let saveTimeout: ReturnType<typeof setTimeout> | null = null

const saveToStorage = (data: PersistedProgress): void => {
  if (saveTimeout) clearTimeout(saveTimeout)

  saveTimeout = setTimeout(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      window.dispatchEvent(new CustomEvent('journey-progress-update', { detail: data }))
    } catch (error) {
      console.error('[Journey]: Error saving to localStorage:', error)
    }
  }, 500)
}

/**
 * CÁLCULO CENTRAL DE PROGRESSO
 * Esta é a ÚNICA função que calcula o progresso - garante consistência
 */
function calculateProgress(visitedPages: string[], steps: JourneyStep[]): number {
  if (steps.length === 0) return 0
  if (visitedPages.length === 0) return 0

  // Soma os pesos APENAS dos steps que:
  // 1. Existem na configuração atual
  // 2. Foram visitados
  const totalWeight = steps
    .filter(step => visitedPages.includes(step.id))
    .reduce((sum, step) => sum + step.weight, 0)

  // Garante que nunca ultrapassa 100
  return Math.min(Math.round(totalWeight), 100)
}

/**
 * Determina a fase baseada no progresso
 */
function getPhase(percentage: number): JourneyPhase {
  if (percentage >= 100) return 'completo'
  if (percentage > 0) return 'em_progresso'
  return 'inicio'
}

/**
 * Provider do contexto de progresso da jornada
 */
export function JourneyProgressProvider({ children }: Props) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [steps, setSteps] = useState<JourneyStep[]>([])
  const [persistedData, setPersistedData] = useState<PersistedProgress>(loadFromStorage)

  // ==================== VALORES CALCULADOS (SEMPRE CONSISTENTES) ====================

  /**
   * Filtra visitedPages para manter apenas IDs válidos
   * Isso garante que páginas de journeys antigos não afetem o cálculo
   */
  const validVisitedPages = useMemo(() => {
    if (steps.length === 0) return []
    return persistedData.visitedPages.filter(
      pageId => steps.some(step => step.id === pageId)
    )
  }, [persistedData.visitedPages, steps])

  /**
   * Progresso SEMPRE calculado dinamicamente
   * Nunca vem do localStorage - sempre derivado de steps + visitedPages
   */
  const completionPercentage = useMemo(() => {
    return calculateProgress(validVisitedPages, steps)
  }, [validVisitedPages, steps])

  /**
   * Fase SEMPRE derivada do progresso atual
   */
  const currentPhase = useMemo(() => {
    return getPhase(completionPercentage)
  }, [completionPercentage])

  /**
   * Objeto de progresso completo para compatibilidade
   */
  const progress: JourneyProgress = useMemo(() => ({
    visitedPages: validVisitedPages,
    lastVisited: persistedData.lastVisited,
    completionPercentage,
    timestamp: Date.now(),
    currentPhase,
    achievementShown: persistedData.achievementShown,
    widgetDismissed: persistedData.widgetDismissed,
    welcomeShown: persistedData.welcomeShown,
    journeyFinalized: persistedData.journeyFinalized
  }), [validVisitedPages, persistedData, completionPercentage, currentPhase])

  // ==================== CARREGAR CONFIGURAÇÃO ====================

  useEffect(() => {
    if (!JOURNEY_ENABLED) {
      setIsLoaded(true)
      return
    }

    const loadConfig = async () => {
      try {
        const config = await getJourneyConfig()
        if (config.enabled && config.steps.length > 0) {
          setSteps(config.steps)
        }
      } catch (error) {
        console.error('[Journey]: Failed to load config:', error)
      } finally {
        setIsLoaded(true)
      }
    }

    loadConfig()
  }, [])

  // ==================== SINCRONIZAÇÃO ENTRE ABAS ====================

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const newData = JSON.parse(e.newValue) as PersistedProgress
          setPersistedData(newData)
        } catch (error) {
          console.error('[Journey]: Error parsing storage event:', error)
        }
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  // ==================== SALVAR AO MUDAR ====================

  useEffect(() => {
    if (JOURNEY_ENABLED && isLoaded) {
      saveToStorage(persistedData)
    }
  }, [persistedData, isLoaded])

  // ==================== FUNÇÕES DO CONTEXT ====================

  /**
   * Retorna o step da página atual baseado no pathname
   */
  const getCurrentStep = useCallback((pathname: string): JourneyStep | null => {
    return steps.find(s => s.path === pathname) || null
  }, [steps])

  /**
   * Marca uma página como visitada
   * O progresso é recalculado automaticamente via useMemo
   */
  const markPageVisited = useCallback((pageId: string) => {
    // Verifica se o pageId existe nos steps atuais
    const stepExists = steps.some(s => s.id === pageId)
    if (!stepExists) {
      console.warn(`Journey: Attempted to mark unknown page: ${pageId}`)
      return
    }

    setPersistedData(prev => {
      // Já visitada? Ignorar
      if (prev.visitedPages.includes(pageId)) return prev

      console.log(`Journey: Marking page visited: ${pageId}`)
      return {
        ...prev,
        visitedPages: [...prev.visitedPages, pageId],
        lastVisited: pageId
      }
    })
  }, [steps])

  /**
   * Verifica se uma página foi visitada
   */
  const isPageVisited = useCallback(
    (pageId: string): boolean => {
      return validVisitedPages.includes(pageId)
    },
    [validVisitedPages]
  )

  /**
   * Retorna próxima etapa recomendada (primeira não visitada)
   */
  const getNextRecommendedStep = useCallback((): JourneyStep | null => {
    return steps.find(step => !validVisitedPages.includes(step.id)) || null
  }, [validVisitedPages, steps])

  /**
   * Reinicia a jornada completamente
   */
  const resetJourney = useCallback(() => {
    const initial = getInitialPersistedProgress()
    setPersistedData(initial)
    localStorage.removeItem(STORAGE_KEY)
    console.log('[Journey]: Reset complete')
  }, [])

  /**
   * Dispensa globalmente o widget de próxima etapa
   */
  const dismissWidget = useCallback(() => {
    setPersistedData(prev => ({ ...prev, widgetDismissed: true }))
  }, [])

  /**
   * Reabre o widget após ter sido dispensado
   */
  const undismissWidget = useCallback(() => {
    setPersistedData(prev => ({ ...prev, widgetDismissed: false }))
  }, [])

  /**
   * Marca que a mensagem de boas-vindas foi exibida
   */
  const markWelcomeShown = useCallback(() => {
    setPersistedData(prev => ({ ...prev, welcomeShown: true }))
  }, [])

  /**
   * Marca que o modal de conquista já foi exibido
   */
  const markAchievementShown = useCallback(() => {
    setPersistedData(prev => ({ ...prev, achievementShown: true }))
  }, [])

  /**
   * Finaliza a jornada (usuário clicou em "Concluir" e viu confetes)
   */
  const finalizeJourney = useCallback(() => {
    setPersistedData(prev => ({ ...prev, journeyFinalized: true }))
  }, [])

  /**
   * Verifica se jornada está completa
   * Todos os steps devem estar nas visitedPages válidas
   */
  const isJourneyComplete = useCallback((): boolean => {
    if (steps.length === 0) return false
    return steps.every(step => validVisitedPages.includes(step.id))
  }, [validVisitedPages, steps])

  // ==================== CONTEXT VALUE ====================

  const contextValue = useMemo<JourneyProgressContextType>(
    () => ({
      isEnabled: JOURNEY_ENABLED,
      isLoaded,
      steps,
      progress,
      getCurrentStep,
      markPageVisited,
      isPageVisited,
      getNextRecommendedStep,
      resetJourney,
      dismissWidget,
      undismissWidget,
      markWelcomeShown,
      markAchievementShown,
      finalizeJourney,
      isJourneyComplete,
      // Atalhos - agora sempre consistentes
      completionPercentage,
      currentPhase
    }),
    [
      isLoaded,
      steps,
      progress,
      getCurrentStep,
      markPageVisited,
      isPageVisited,
      getNextRecommendedStep,
      resetJourney,
      dismissWidget,
      undismissWidget,
      markWelcomeShown,
      markAchievementShown,
      finalizeJourney,
      isJourneyComplete,
      completionPercentage,
      currentPhase
    ]
  )

  return (
    <JourneyProgressContext.Provider value={contextValue}>
      {children}
    </JourneyProgressContext.Provider>
  )
}
