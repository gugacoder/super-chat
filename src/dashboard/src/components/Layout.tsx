import { ReactNode, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { useJourneyProgress } from '@/hooks/useJourneyProgress'
import { identifyJourneyStep } from '@/utils/journeyMap'

interface LayoutProps {
  children: ReactNode
}

/**
 * Layout principal do site de apresentação
 * Header fixo + Conteúdo fullwidth + Footer CODR
 * + Tracking automático de progresso da jornada
 */
export function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const { markPageVisited } = useJourneyProgress()

  // Tracking automático ao trocar de página
  useEffect(() => {
    const currentPath = location.pathname
    const currentSection = location.hash.replace('#', '')

    const stepId = identifyJourneyStep(currentPath, currentSection)
    if (stepId) {
      markPageVisited(stepId)
    }
  }, [location.pathname, location.hash, markPageVisited])

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Header />

      {/* Main content - fullwidth, sem sidebar */}
      <main>
        {children}
      </main>

      <Footer />
    </div>
  )
}
