import { useState, useRef, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Home,
  MessageSquare,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Bell,
  ClipboardCheck,
  Moon,
  Sun,
  LogOut,
  Settings,
  RefreshCw
} from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { useAuth } from '@/hooks/useAuth'
import { ChatBadge } from './chat/ChatBadge'
import { navigateToHomeSection } from '@/utils/smoothScroll'
import { useVersion } from '@/contexts/VersionContext'

/**
 * Sidebar Component
 *
 * Features:
 * - Collapsible sidebar with brand icon as toggle
 * - Navigation menu (Home, Chat)
 * - User avatar with dropdown menu
 * - Badges for notifications and chat
 * - Theme switcher
 * - Responsive design (Desktop: fixed, Mobile: overlay)
 * - Persists collapsed state to localStorage
 */

const SIDEBAR_COLLAPSED_KEY = 'superchat:sidebar:collapsed'

interface MenuItem {
  id: string
  label: string
  subtitle: string
  icon: typeof Home
  onClick?: () => void
  href?: string
}

interface SidebarProps {
  mobileMenuOpen: boolean
  onMobileMenuClose: () => void
}

export function Sidebar({ mobileMenuOpen, onMobileMenuClose }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem(SIDEBAR_COLLAPSED_KEY)
    return saved !== null ? saved === 'true' : true
  })
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [hoveredIcon, setHoveredIcon] = useState(false)
  const userMenuRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const { user, logout, isAuthenticated } = useAuth()
  const version = useVersion()
  const hasUpdate = version?.hasUpdate ?? false
  const reload = version?.reload ?? (() => window.location.reload())

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false)
      }
    }

    if (isUserMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isUserMenuOpen])

  // Persist collapsed state to localStorage
  useEffect(() => {
    localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(isCollapsed))
  }, [isCollapsed])

  // Menu items
  const menuItems: MenuItem[] = [
    {
      id: 'home',
      label: 'Home',
      subtitle: 'Página inicial',
      icon: Home,
      onClick: () => navigateToHomeSection('home', navigate)
    },
    {
      id: 'chat',
      label: 'Chat',
      subtitle: 'Chat analítico',
      icon: MessageSquare,
      href: '/dashboard/chat'
    },
    // Docs - sempre disponível (backend controla se está habilitado)
    {
      id: 'docs',
      label: 'Docs',
      subtitle: 'Documentação LYT',
      icon: BookOpen,
      href: '/dashboard/docs'
    }
  ]

  // Get user initials
  const getInitials = (name: string) => {
    const parts = name.split(' ')
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
    }
    return name.substring(0, 2).toUpperCase()
  }

  const displayName = user?.name || 'Usuário'
  const displayRole = user?.roles?.[0] || 'Visitante'

  const handleLogout = async () => {
    try {
      await logout()
      setIsUserMenuOpen(false)
    } catch (error) {
      console.error('Erro ao fazer logout:', error)
    }
  }

  const handleToggleTheme = () => {
    toggleTheme()
    setIsUserMenuOpen(false)
  }

  // Check if menu item is active
  const isActive = (itemId: string) => {
    if (itemId === 'home') return location.pathname === '/'
    if (itemId === 'chat') return location.pathname.includes('/chat')
    if (itemId === 'docs') return location.pathname.includes('/docs')
    return false
  }

  // Brand info from theme
  const brandTheme = window.__THEME__
  const brandTitle = brandTheme?.branding?.title || 'App'
  const brandSlogan = brandTheme?.branding?.slogan || ''

  // Favicon path based on theme (usando SVGs)
  // Em dark mode usa ícone dark (claro), em light mode usa ícone light (escuro)
  const faviconPath = theme === 'dark'
    ? `/${brandTheme?.assets?.faviconDark || 'icon-dark.svg'}`
    : `/${brandTheme?.assets?.faviconLight || 'icon-light.svg'}`

  if (!isAuthenticated) {
    return null
  }

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={onMobileMenuClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 bottom-0 z-50
          bg-surface-muted
           transition-all duration-200 ease-in-out
          flex flex-col

          /* Desktop: always visible, collapsible width */
          lg:flex lg:z-40
          ${isCollapsed ? 'lg:w-16' : 'lg:w-72'}

          /* Mobile: overlay, slide in/out */
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          w-72
        `}
      >
        {/* Header - Brand + Toggle */}
        <div className="p-4 border-surface-border">
          <div className="flex items-center gap-3">
            {/* Brand Icon - Toggle Button */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              onMouseEnter={() => setHoveredIcon(true)}
              onMouseLeave={() => setHoveredIcon(false)}
              className="relative flex-shrink-0 w-8 h-8 rounded-lg hover:bg-surface-elevated transition-colors flex items-center justify-center group"
              aria-label={isCollapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
            >
              {/* Favicon */}
              <img
                src={faviconPath}
                alt={brandTitle}
                className={`w-5 h-5 object-contain transition-opacity ${hoveredIcon ? 'opacity-0' : 'opacity-100'}`}
              />

              {/* Arrow on hover */}
              {hoveredIcon && (
                <div className="absolute inset-0 flex items-center justify-center">
                  {isCollapsed ? (
                    <ChevronRight className="w-5 h-5 text-primary" />
                  ) : (
                    <ChevronLeft className="w-5 h-5 text-primary" />
                  )}
                </div>
              )}
            </button>

            {/* Brand Text */}
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <h2 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                  {brandTitle}
                </h2>
                <p className="text-xs text-gray-500 dark:text-slate-400 truncate">
                  {brandSlogan}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Banner de nova versão */}
        {hasUpdate && !isCollapsed && (
          <button
            onClick={reload}
            className="mx-3 mb-2 px-3 py-2 bg-semantic-info-bg
                       text-semantic-info-text text-xs rounded-lg
                       hover:opacity-90 transition-colors
                       flex items-center gap-2"
          >
            <RefreshCw className="w-3 h-3" />
            Nova versão disponível
          </button>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.id)

              const className = `
                w-full flex items-center px-3 py-2.5 rounded-lg
                transition-colors group relative
                ${isCollapsed ? 'justify-center' : 'justify-start gap-3'}
                ${active
                  ? 'bg-interactive-selected text-primary'
                  : 'text-gray-700 dark:text-slate-300 hover:bg-interactive-hover'
                }
              `

              const content = (
                <>
                  <Icon className={`w-5 h-5 flex-shrink-0 ${active ? 'text-primary' : ''}`} />
                  {!isCollapsed && (
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-medium truncate text-left ${active ? 'text-primary' : ''}`}>
                        {item.label}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-slate-400 truncate text-left">
                        {item.subtitle}
                      </div>
                    </div>
                  )}
                  {/* Chat badge */}
                  {item.id === 'chat' && !isCollapsed && (
                    <div className="flex-shrink-0">
                      <ChatBadge />
                    </div>
                  )}
                </>
              )

              if (item.href) {
                return (
                  <Link
                    key={item.id}
                    to={item.href}
                    className={className}
                    onClick={onMobileMenuClose}
                  >
                    {content}
                  </Link>
                )
              }

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    item.onClick?.()
                    onMobileMenuClose()
                  }}
                  className={className}
                >
                  {content}
                </button>
              )
            })}
          </div>
        </nav>

        {/* Footer - Badges + User Menu */}
        <div className="border-t border-surface-border p-3">
          {/* Badges Row/Column */}
          <div className={`mb-3 ${isCollapsed ? 'flex flex-col items-center gap-2' : 'flex items-center gap-2 px-1'}`}>
            {/* Notifications Badge - DISABLED */}
            <div
              className="p-2 rounded-lg opacity-40 cursor-not-allowed"
              title="Funcionalidade desabilitada"
            >
              <Bell className="w-4 h-4 text-gray-400 dark:text-slate-600" />
            </div>

            {/* Tasks Badge - DISABLED */}
            <div
              className="p-2 rounded-lg opacity-40 cursor-not-allowed"
              title="Funcionalidade desabilitada"
            >
              <ClipboardCheck className="w-4 h-4 text-gray-400 dark:text-slate-600" />
            </div>

            {/* Chat Badge - ACTIVE */}
            <Link
              to="/dashboard/chat"
              className="relative p-2 hover:bg-interactive-hover rounded-lg transition-colors"
              aria-label="Chat Analítico"
            >
              <MessageSquare className="w-4 h-4 text-gray-600 dark:text-slate-400" />
              <ChatBadge />
            </Link>
          </div>

          {/* User Menu */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className={`
                w-full flex items-center gap-3 p-2 rounded-lg
                hover:bg-interactive-hover
                transition-colors
                ${isCollapsed ? 'justify-center' : ''}
              `}
            >
              {/* Avatar */}
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white font-bold text-xs shadow-md flex-shrink-0">
                {getInitials(displayName)}
              </div>

              {/* User Info */}
              {!isCollapsed && (
                <div className="flex-1 min-w-0 text-left">
                  <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {displayName}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-slate-400 truncate">
                    {displayRole}
                  </div>
                </div>
              )}
            </button>

            {/* User Dropdown Menu */}
            {isUserMenuOpen && (
              <div
                className={`
                  absolute bottom-full mb-2
                  ${isCollapsed ? 'left-full ml-2' : 'left-0'}
                  w-72 bg-surface-elevated
                  rounded-xl shadow-2xl                   py-2 z-50
                  animate-in slide-in-from-bottom-2 duration-200
                `}
              >
                {/* User Info Header */}
                <div className="px-4 py-3 flex flex-col gap-0.5 mb-2">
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
                  onClick={handleToggleTheme}
                  className="w-full px-4 py-3 flex items-center gap-3 hover:bg-interactive-hover transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-surface-muted flex items-center justify-center">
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

                {/* Settings */}
                <Link
                  to="/configuracoes"
                  onClick={() => setIsUserMenuOpen(false)}
                  className="px-4 py-3 flex items-center gap-3 hover:bg-interactive-hover transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                    <Settings className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                    Configurações
                  </span>
                </Link>

                {/* Logout */}
                <div className="border-t pt-2 mt-2">
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-semantic-error-bg transition-colors text-semantic-error"
                  >
                    <div className="w-8 h-8 rounded-lg bg-semantic-error-bg flex items-center justify-center">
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
        </div>
      </aside>

      {/* Spacing for content when sidebar is visible */}
      <div className={`hidden lg:block ${isCollapsed ? 'w-16' : 'w-72'} flex-shrink-0 transition-all duration-200`} />
    </>
  )
}
