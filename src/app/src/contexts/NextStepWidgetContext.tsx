// contexts/NextStepWidgetContext.tsx
/**
 * Context para controlar visibilidade do NextStepWidget
 * Permite que componentes externos (como FloatingActionStack) controlem o toggle
 */

import { createContext, useContext, useState, ReactNode } from 'react'

interface NextStepWidgetContextType {
  isVisible: boolean
  show: () => void
  hide: () => void
  toggle: () => void
}

const NextStepWidgetContext = createContext<NextStepWidgetContextType | undefined>(undefined)

export function NextStepWidgetProvider({ children }: { children: ReactNode }) {
  const [isVisible, setIsVisible] = useState(false)

  const show = () => setIsVisible(true)
  const hide = () => setIsVisible(false)
  const toggle = () => setIsVisible(prev => !prev)

  return (
    <NextStepWidgetContext.Provider value={{ isVisible, show, hide, toggle }}>
      {children}
    </NextStepWidgetContext.Provider>
  )
}

export function useNextStepWidget() {
  const context = useContext(NextStepWidgetContext)
  if (!context) {
    throw new Error('useNextStepWidget must be used within NextStepWidgetProvider')
  }
  return context
}
