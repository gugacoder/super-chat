import { Link, useNavigate } from 'react-router-dom'
import { Menu as MenuIcon, X, Bell, ClipboardCheck, MessageSquare } from 'lucide-react'
import { useState } from 'react'
import { NotificationBadge } from './notifications/NotificationBadge'
import { QueueBadge } from './queue/QueueBadge'
import { ChatBadge } from './chat/ChatBadge'
import { AvatarMenu } from './AvatarMenu'
// import { ProgressBar } from './journey/ProgressBar'
import { navigateToHomeSection } from '@/utils/smoothScroll'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <>
      <header className="bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-700 sticky top-0 z-50 shadow-sm">
        <div className="px-6 py-4">
        <div className="flex items-center justify-center relative">
          {/* Brand - Left (absolute) */}
          <Link to="/" className="absolute left-0 flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img
              src="/logo-white.svg"
              alt="Cia Cuidadores"
              className="h-10 w-auto"
              style={{ filter: 'brightness(0) saturate(100%) invert(38%) sepia(60%) saturate(1234%) hue-rotate(225deg) brightness(95%) contrast(94%)' }}
            />
          </Link>

          {/* Navigation Menu - Center */}
          <nav className="hidden lg:flex items-center gap-6">
            <button
              onClick={() => navigateToHomeSection('home', navigate)}
              className="text-gray-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors font-medium"
            >
              Home
            </button>

            <Link
              to="/dashboard/chat"
              className="text-gray-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors font-medium"
            >
              Chat
            </Link>
          </nav>

          {/* Actions - Right (absolute) */}
          <div className="absolute right-0 hidden lg:flex items-center gap-3">
            {/* Notificações - DESABILITADO */}
            <div
              className="relative p-2 rounded-lg opacity-40 cursor-not-allowed"
              aria-label="Notificações (desabilitado)"
              title="Funcionalidade desabilitada"
            >
              <Bell className="w-5 h-5 text-gray-400 dark:text-slate-600" />
            </div>

            {/* Fila de Aprovações - DESABILITADO */}
            <div
              className="relative p-2 rounded-lg opacity-40 cursor-not-allowed"
              aria-label="Fila de Aprovações (desabilitado)"
              title="Funcionalidade desabilitada"
            >
              <ClipboardCheck className="w-5 h-5 text-gray-400 dark:text-slate-600" />
            </div>

            <Link
              to="/dashboard/chat"
              className="relative p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              aria-label="Chat Analítico"
            >
              <MessageSquare className="w-5 h-5 text-gray-600 dark:text-slate-400" />
              <ChatBadge />
            </Link>

            <AvatarMenu />
          </div>

          {/* Mobile Menu Button - Right (absolute) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="absolute right-0 lg:hidden p-2 text-gray-700 dark:text-slate-300"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-100 dark:border-slate-700 pt-4">
            <nav className="flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  navigateToHomeSection('home', navigate)
                }}
                className="px-4 py-2 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg text-left"
              >
                Home
              </button>

              <Link
                to="/dashboard/chat"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg text-left"
              >
                Chat
              </Link>

              {/* Notificações - DESABILITADO */}
              <div
                className="px-4 py-2 text-gray-400 dark:text-slate-600 rounded-lg flex items-center gap-2 relative opacity-40 cursor-not-allowed"
                title="Funcionalidade desabilitada"
              >
                <Bell size={18} />
                Notificações
              </div>

              {/* Fila de Aprovações - DESABILITADO */}
              <div
                className="px-4 py-2 text-gray-400 dark:text-slate-600 rounded-lg flex items-center gap-2 relative opacity-40 cursor-not-allowed"
                title="Funcionalidade desabilitada"
              >
                <ClipboardCheck size={18} />
                Fila de Aprovações
              </div>

              <Link
                to="/dashboard/chat"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg flex items-center gap-2 relative"
              >
                <MessageSquare size={18} />
                Chat Analítico
                <ChatBadge />
              </Link>

              <div className="px-4 py-2 mt-2 border-t border-gray-200 dark:border-slate-700 pt-4">
                <AvatarMenu />
              </div>
            </nav>
          </div>
        )}
        </div>
      </header>

      {/* Barra de progresso global da jornada - DESATIVADA TEMPORARIAMENTE */}
      {/* <ProgressBar /> */}
    </>
  )
}
