import { ReactNode } from 'react'
import { Header } from './Header'
import { Navigation } from './Navigation'

interface LayoutProps {
  children: ReactNode
}

/**
 * Layout principal da aplicação
 * Compõe Header fixo + Navigation sidebar + Conteúdo principal
 */
export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />

      {/* Main content area - com margem para header e sidebar */}
      <main className="pt-24 lg:pl-72">
        <div className="container mx-auto px-4 py-8 max-w-5xl">
          {children}
        </div>
      </main>
    </div>
  )
}
