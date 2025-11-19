import { useState, useRef, useEffect } from 'react'
import { Settings, LogOut, ChevronDown, Moon, Sun } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { useAuth } from '@/hooks/useAuth'

/**
 * Avatar Menu com dropdown
 * Contém: Theme Switcher, Configurações (desabilitado), Logout
 * Exibe nome do usuário autenticado e suas iniciais
 */

export function AvatarMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const { theme, toggleTheme } = useTheme()
  const { user, logout, isAuthenticated } = useAuth()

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

  // Pegar nome e role do usuário autenticado
  const displayName = user?.name || 'Usuário'
  const displayRole = user?.roles?.[0] || 'Visitante'

  const handleLogout = async () => {
    try {
      await logout()
      handleMenuItemClick()
    } catch (error) {
      console.error('Erro ao fazer logout:', error)
    }
  }

  // Não renderizar se não estiver autenticado
  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="relative" ref={menuRef}>
      {/* Avatar Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
        aria-label="Menu do usuário"
      >
        {/* Avatar com iniciais */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white font-bold text-sm shadow-md">
          {getInitials(displayName)}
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
          {/* Menu Items */}
          <div className="py-2">
            {/* User Info (não clicável) */}
            <div className="px-4 py-3 flex flex-col gap-0.5 border-b border-gray-200 dark:border-slate-700 mb-2">
              <span className="text-sm font-semibold text-gray-900 dark:text-slate-100">
                {displayName}
              </span>
              <span className="text-xs text-gray-500 dark:text-slate-400">
                {displayRole}
              </span>
              {user?.email && (
                <span className="text-xs text-gray-400 dark:text-slate-500">
                  {user.email}
                </span>
              )}
            </div>
            {/* Theme Switcher */}
            <button
              onClick={() => {
                toggleTheme()
                handleMenuItemClick()
              }}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-slate-700 flex items-center justify-center">
                {theme === 'light' ? (
                  <Moon className="w-4 h-4 text-gray-600 dark:text-slate-400" />
                ) : (
                  <Sun className="w-4 h-4 text-yellow-500" />
                )}
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                {theme === 'light' ? 'Tema Escuro' : 'Tema Claro'}
              </span>
            </button>

            {/* Base de Dados - REMOVIDO */}

            {/* Configurações - DESABILITADO */}
            <div
              className="px-4 py-3 flex items-center gap-3 opacity-40 cursor-not-allowed"
              title="Funcionalidade desabilitada"
            >
              <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <Settings className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                Configurações
              </span>
            </div>
          </div>

          {/* Logout */}
          <div className="border-t border-gray-200 dark:border-slate-700 pt-2">
            <button
              onClick={handleLogout}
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
