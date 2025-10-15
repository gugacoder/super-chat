import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Database, Settings, LogOut, ChevronDown } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'

/**
 * Avatar Menu com dropdown
 * Contém: Theme Switcher, Base de Dados, Configurações, Logout
 */

interface AvatarMenuProps {
  userName?: string
  userEmail?: string
}

export function AvatarMenu({
  userName = 'Rachel Menezes',
  userEmail = 'rachel@ciacuidadores.com.br'
}: AvatarMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Fechar ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const handleMenuItemClick = () => {
    setIsOpen(false)
  }

  // Iniciais do nome (ex: "Rachel Menezes" → "RM")
  const getInitials = (name: string) => {
    const parts = name.split(' ')
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
    }
    return name.substring(0, 2).toUpperCase()
  }

  return (
    <div className="relative" ref={menuRef}>
      {/* Avatar Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
        aria-label="Menu do usuário"
      >
        {/* Avatar com iniciais */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white font-bold text-sm shadow-md">
          {getInitials(userName)}
        </div>

        {/* Nome (oculto em mobile) */}
        <div className="hidden md:flex flex-col items-start">
          <span className="text-sm font-semibold text-gray-900 dark:text-slate-100">
            {userName}
          </span>
          <span className="text-xs text-gray-500 dark:text-slate-400">
            Administrador
          </span>
        </div>

        {/* Chevron */}
        <ChevronDown
          className={`w-4 h-4 text-gray-600 dark:text-slate-400 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="
            absolute top-full right-0 mt-2
            w-72 bg-white dark:bg-slate-800
            rounded-xl shadow-2xl border border-gray-200 dark:border-slate-700
            py-2 z-50
            animate-in slide-in-from-top-2 duration-200
          "
        >
          {/* User Info */}
          <div className="px-4 py-3 border-b border-gray-200 dark:border-slate-700">
            <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">
              {userName}
            </p>
            <p className="text-xs text-gray-500 dark:text-slate-400">
              {userEmail}
            </p>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            {/* Theme Switcher (inline) */}
            <div className="px-4 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-slate-700/50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-slate-700 flex items-center justify-center">
                  <span className="text-lg">🌓</span>
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                  Tema
                </span>
              </div>
              <ThemeToggle />
            </div>

            {/* Base de Dados */}
            <Link
              to="/admin/candidatos"
              onClick={handleMenuItemClick}
              className="px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Database className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                Base de Dados
              </span>
            </Link>

            {/* Configurações */}
            <Link
              to="/configuracoes"
              onClick={handleMenuItemClick}
              className="px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <Settings className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                Configurações
              </span>
            </Link>
          </div>

          {/* Logout */}
          <div className="border-t border-gray-200 dark:border-slate-700 pt-2">
            <button
              onClick={() => {
                // TODO: Implementar logout
                console.log('Logout')
                handleMenuItemClick()
              }}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-red-600 dark:text-red-400"
            >
              <div className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <LogOut className="w-4 h-4" />
              </div>
              <span className="text-sm font-medium">
                Sair
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
