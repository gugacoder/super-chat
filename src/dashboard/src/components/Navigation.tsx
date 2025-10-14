import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

/**
 * Links de navegação para as 9 páginas
 */
const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/recrutamento-automatizado', label: 'Recrutamento Automatizado' },
  { path: '/memoria-de-entrevista', label: 'Memória de Entrevista' },
  { path: '/dashboard-analitico', label: 'Dashboard Analítico' },
  { path: '/chat-analitico-com-ia', label: 'Chat Analítico com IA' },
  { path: '/humanizacao-de-relatorios', label: 'Humanização de Relatórios' },
  { path: '/assistente-de-expectativas-inteligente', label: 'Assistente de Expectativas' },
  { path: '/matching-inteligente-candidato-assistido', label: 'Matching Inteligente' },
  { path: '/plataforma-de-gestao-para-o-ciaprime', label: 'Plataforma de Gestão' },
]

/**
 * Componente de navegação com menu responsivo
 */
export function Navigation() {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-24 left-4 z-40 bg-primary text-white p-3 rounded-lg shadow-lg hover:bg-opacity-90 transition-all"
        aria-label="Toggle menu"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Navigation Sidebar */}
      <nav
        className={`
          fixed left-0 top-20 bottom-0 w-72 bg-white shadow-xl overflow-y-auto z-30 transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-6">
          <h2 className="text-lg font-bold text-primary mb-4">Soluções</h2>

          <ul className="space-y-1">
            {navLinks.map(link => {
              const isActive = location.pathname === link.path

              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`
                      block px-4 py-3 rounded-lg transition-all font-medium
                      ${isActive
                        ? 'bg-primary text-white shadow-md'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-primary'
                      }
                    `}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </nav>

      {/* Overlay para fechar menu mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-20"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
