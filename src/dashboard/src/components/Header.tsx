import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Menu as MenuIcon, X, ChevronDown, Bell, ClipboardCheck, MessageSquare } from 'lucide-react'
import { useState } from 'react'
import { Menu } from '@headlessui/react'
import { NotificationBadge } from './notifications/NotificationBadge'
import { QueueBadge } from './queue/QueueBadge'
import { ChatBadge } from './chat/ChatBadge'
import { AvatarMenu } from './AvatarMenu'
import { ProgressBar } from './journey/ProgressBar'
import { MenuItemStatus } from './journey/MenuItemStatus'
import { navigateToHomeSection } from '@/utils/smoothScroll'

const fundacaoSections = [
  { section: 'proposta', label: 'Fundação em 3 Camadas' },
  { section: 'orquestracao', label: 'Orquestração de Agentes' },
  { section: 'plataforma', label: 'Plataforma de Trabalho' },
  { section: 'api', label: 'PrimeCare API' },
]

const provaDeConceito = [
  { path: '/dashboard', label: 'Dashboard Analítico' },
  { path: '/dashboard/queue', label: 'Tarefas de Aprovação' },
  { path: '/dashboard/chat', label: 'Chat Analítico Multi-Tarefa' },
  { path: '/analise-de-entrevista', label: 'Análise de Entrevista por Transcrição' },
]

const solutions = [
  { path: '/recrutamento-automatizado', label: 'Recrutamento Automatizado' },
  { path: '/humanizacao-de-relatorios', label: 'Humanização de Relatórios' },
  { path: '/dashboard-analitico', label: 'Dashboard Analítico' },
  { path: '/memoria-de-entrevista', label: 'Memória de Entrevista' },
  { path: '/chat-analitico-com-ia', label: 'Chat Analítico com IA' },
  { path: '/assistente-de-expectativas-inteligente', label: 'Assistente de Expectativas' },
  { path: '/matching-inteligente-candidato-assistido', label: 'Matching Inteligente' },
  { path: '/plataforma-de-gestao-para-o-ciaprime', label: 'Plataforma de Gestão' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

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

            <Menu as="div" className="relative">
              <Menu.Button className="text-gray-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors font-medium flex items-center gap-1">
                Fundação
                <ChevronDown className="w-4 h-4" />
              </Menu.Button>

              <Menu.Items className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-gray-100 dark:border-slate-700 focus:outline-none">
                <div className="p-2">
                  {fundacaoSections.map((item) => (
                    <Menu.Item key={item.section}>
                      {({ active }) => (
                        <button
                          onClick={() => navigateToHomeSection(item.section, navigate)}
                          className={`w-full text-left flex items-center gap-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-primary/5 dark:bg-primary-light/10 text-primary dark:text-primary-light'
                              : 'text-gray-700 dark:text-slate-300'
                          }`}
                        >
                          <MenuItemStatus
                            pageId={`fundacao-${item.section}`}
                            isCurrent={location.pathname === '/' && location.hash === `#${item.section}`}
                          />
                          {item.label}
                        </button>
                      )}
                    </Menu.Item>
                  ))}
                </div>
              </Menu.Items>
            </Menu>

            <Menu as="div" className="relative">
              <Menu.Button className="text-gray-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors font-medium flex items-center gap-1">
                Soluções
                <ChevronDown className="w-4 h-4" />
              </Menu.Button>

              <Menu.Items className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-gray-100 dark:border-slate-700 focus:outline-none">
                <div className="p-2">
                  {solutions.map((solution, idx) => {
                    const solutionIds = ['recrutamento', 'humanizacao', 'dashboard', 'memoria', 'chat', 'expectativas', 'matching', 'plataforma']
                    return (
                      <Menu.Item key={solution.path}>
                        {({ active }) => (
                          <Link
                            to={solution.path}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                              active
                                ? 'bg-primary/5 dark:bg-primary-light/10 text-primary dark:text-primary-light'
                                : 'text-gray-700 dark:text-slate-300'
                            }`}
                          >
                            <MenuItemStatus
                              pageId={`solucao-${solutionIds[idx]}`}
                              isCurrent={location.pathname === solution.path}
                            />
                            {solution.label}
                          </Link>
                        )}
                      </Menu.Item>
                    )
                  })}
                </div>
              </Menu.Items>
            </Menu>

            <Menu as="div" className="relative">
              <Menu.Button className="text-gray-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors font-medium flex items-center gap-1">
                Roadmap
                <ChevronDown className="w-4 h-4" />
              </Menu.Button>

              <Menu.Items className="absolute top-full left-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-gray-100 dark:border-slate-700 focus:outline-none">
                <div className="p-2">
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => navigateToHomeSection('roadmap', navigate)}
                        className={`w-full text-left flex items-center gap-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-primary/5 dark:bg-primary-light/10 text-primary dark:text-primary-light'
                            : 'text-gray-700 dark:text-slate-300'
                        }`}
                      >
                        <MenuItemStatus
                          pageId="roadmap-jornada"
                          isCurrent={location.pathname === '/' && location.hash === '#roadmap'}
                        />
                        Jornada de Transformação
                      </button>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <Link
                        to="/inventario"
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-primary/5 dark:bg-primary-light/10 text-primary dark:text-primary-light'
                            : 'text-gray-700 dark:text-slate-300'
                        }`}
                      >
                        <MenuItemStatus
                          pageId="roadmap-inventario"
                          isCurrent={location.pathname === '/inventario'}
                        />
                        Setup: Mapa de Recursos
                      </Link>
                    )}
                  </Menu.Item>
                </div>
              </Menu.Items>
            </Menu>

            <Menu as="div" className="relative">
              <Menu.Button className="text-gray-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors font-medium flex items-center gap-1">
                Prova de Conceito
                <ChevronDown className="w-4 h-4" />
              </Menu.Button>

              <Menu.Items className="absolute top-full left-0 mt-2 w-72 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-gray-100 dark:border-slate-700 focus:outline-none">
                <div className="p-2">
                  {provaDeConceito.map((item, idx) => {
                    const pocIds = ['dashboard', 'queue', 'chat', 'analise']
                    return (
                      <Menu.Item key={item.path}>
                        {({ active }) => (
                          <Link
                            to={item.path}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                              active
                                ? 'bg-primary/5 dark:bg-primary-light/10 text-primary dark:text-primary-light'
                                : 'text-gray-700 dark:text-slate-300'
                            }`}
                          >
                            <MenuItemStatus
                              pageId={`poc-${pocIds[idx]}`}
                              isCurrent={location.pathname === item.path}
                            />
                            {item.label}
                          </Link>
                        )}
                      </Menu.Item>
                    )
                  })}
                </div>
              </Menu.Items>
            </Menu>
          </nav>

          {/* Actions - Right (absolute) */}
          <div className="absolute right-0 hidden lg:flex items-center gap-3">
            <Link
              to="/dashboard/notifications"
              className="relative p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              aria-label="Notificações"
            >
              <Bell className="w-5 h-5 text-gray-600 dark:text-slate-400" />
              <NotificationBadge />
            </Link>

            <Link
              to="/dashboard/queue"
              className="relative p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              aria-label="Fila de Aprovações"
            >
              <ClipboardCheck className="w-5 h-5 text-gray-600 dark:text-slate-400" />
              <QueueBadge />
            </Link>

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

              <div className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-slate-500 uppercase tracking-wider">
                Fundação
              </div>

              {fundacaoSections.map((item) => (
                <button
                  key={item.section}
                  onClick={() => {
                    setMobileMenuOpen(false)
                    navigateToHomeSection(item.section, navigate)
                  }}
                  className="px-4 py-2 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg pl-8 text-left"
                >
                  {item.label}
                </button>
              ))}

              <div className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-slate-500 uppercase tracking-wider">
                Soluções
              </div>

              {solutions.map((solution) => (
                <Link
                  key={solution.path}
                  to={solution.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg pl-8"
                >
                  {solution.label}
                </Link>
              ))}

              <div className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-slate-500 uppercase tracking-wider">
                Roadmap
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  navigateToHomeSection('roadmap', navigate)
                }}
                className="px-4 py-2 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg text-left pl-8"
              >
                Jornada de Transformação
              </button>

              <Link
                to="/inventario"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg pl-8"
              >
                Setup: Mapa de Recursos
              </Link>

              <div className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-slate-500 uppercase tracking-wider">
                Prova de Conceito
              </div>

              {provaDeConceito.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg pl-8"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                to="/dashboard/notifications"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg flex items-center gap-2 relative"
              >
                <Bell size={18} />
                Notificações
                <NotificationBadge />
              </Link>

              <Link
                to="/dashboard/queue"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg flex items-center gap-2 relative"
              >
                <ClipboardCheck size={18} />
                Fila de Aprovações
                <QueueBadge />
              </Link>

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

      {/* Barra de progresso global da jornada */}
      <ProgressBar />
    </>
  )
}
