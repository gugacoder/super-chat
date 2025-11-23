import { ReactNode, useState } from 'react'
// import { useEffect } from 'react'
// import { useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { Footer } from './Footer'
// import { useJourneyProgress } from '@/hooks/useJourneyProgress'
// import { identifyJourneyStep } from '@/utils/journeyMap'

interface LayoutProps {
  children: ReactNode
}

/**
 * Layout principal com Sidebar
 * Desktop: Sidebar colapsável à esquerda
 * Mobile: Header com hamburger menu que abre sidebar overlay
 * NOTA: Sistema de tracking de jornada desativado temporariamente
 */
export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Sistema de jornada desativado temporariamente
  // const location = useLocation()
  // const { markPageVisited } = useJourneyProgress()

  // Tracking automático ao trocar de página
  // useEffect(() => {
  //   const currentPath = location.pathname
  //   const currentSection = location.hash.replace('#', '')
  //   const stepId = identifyJourneyStep(currentPath, currentSection)
  //   if (stepId) {
  //     markPageVisited(stepId)
  //   }
  // }, [location.pathname, location.hash, markPageVisited])

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 flex">
      {/* Sidebar - Desktop always visible, Mobile overlay */}
      <Sidebar
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuClose={() => setMobileMenuOpen(false)}
      />

      {/* Main container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header - Mobile only */}
        <Header
          mobileMenuOpen={mobileMenuOpen}
          onMobileMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
        />

        {/* Main content */}
        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </div>
    </div>
  )
}
