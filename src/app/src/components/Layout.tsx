import { ReactNode, useState } from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { Footer } from './Footer'
import { FloatingActionStack } from './FloatingActionStack'
import { FAB_ENABLED } from '@/lib/featureFlags'

interface LayoutProps {
  children: ReactNode
}

/**
 * Layout principal com Sidebar
 * Desktop: Sidebar colapsável à esquerda
 * Mobile: Header com hamburger menu que abre sidebar overlay
 *
 * O tracking de jornada é feito automaticamente pelo NextStepWidget
 * quando VITE_JOURNEY_ENABLED=true
 */
export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-surface-subtle flex">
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

      {/* Botões flutuantes (Chat, Índice, Guia) */}
      {FAB_ENABLED && <FloatingActionStack />}
    </div>
  )
}
