import { Link } from 'react-router-dom'
import { Menu as MenuIcon, X } from 'lucide-react'
// import { ProgressBar } from './journey/ProgressBar'

interface HeaderProps {
  mobileMenuOpen: boolean
  onMobileMenuToggle: () => void
}

export function Header({ mobileMenuOpen, onMobileMenuToggle }: HeaderProps) {
  return (
    <>
      <header className="lg:hidden bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-700 sticky top-0 z-30 shadow-sm">
        <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Brand - Left */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img
              src="/logo-white.svg"
              alt="Cia Cuidadores"
              className="h-10 w-auto"
              style={{ filter: 'brightness(0) saturate(100%) invert(38%) sepia(60%) saturate(1234%) hue-rotate(225deg) brightness(95%) contrast(94%)' }}
            />
          </Link>

          {/* Mobile Menu Button - Right */}
          <button
            onClick={onMobileMenuToggle}
            className="p-2 text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
        </div>
      </header>

      {/* Barra de progresso global da jornada - DESATIVADA TEMPORARIAMENTE */}
      {/* <ProgressBar /> */}
    </>
  )
}
