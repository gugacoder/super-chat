import { ReactNode } from 'react'
import { Header } from './Header'

interface LayoutProps {
  children: ReactNode
}

/**
 * Layout principal do site de apresentação
 * Header fixo + Conteúdo fullwidth
 */
export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Main content - fullwidth, sem sidebar */}
      <main>
        {children}
      </main>
    </div>
  )
}
