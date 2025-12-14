import { Link } from 'react-router-dom'
import { Menu as MenuIcon, X } from 'lucide-react'
import { ThemeAwareLogo } from './ui/ThemeAwareLogo'

interface HeaderProps {
  mobileMenuOpen: boolean
  onMobileMenuToggle: () => void
}

export function Header({ mobileMenuOpen, onMobileMenuToggle }: HeaderProps) {
  return (
    <>
      <header className="lg:hidden bg-surface-base sticky top-0 z-30 shadow-sm">
        <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Brand - Left */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <ThemeAwareLogo
              variant="auto"
              alt={window.__THEME__?.branding?.title || 'Logo'}
              className="h-10 w-auto"
            />
          </Link>

          {/* Mobile Menu Button - Right */}
          <button
            onClick={onMobileMenuToggle}
            className="p-2 text-gray-700 dark:text-slate-300 hover:bg-interactive-hover rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
        </div>
      </header>

    </>
  )
}
