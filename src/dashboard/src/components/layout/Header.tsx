import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Header() {
  const [isSolucoesOpen, setIsSolucoesOpen] = useState(false)

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold text-xl">C</span>
            </div>
            <span className="text-xl font-bold">Cia Cuidadores</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              to="/projeto"
              className="hover:text-blue-200 transition-colors font-medium"
            >
              Projeto
            </Link>

            <Link
              to="/dores"
              className="hover:text-blue-200 transition-colors font-medium"
            >
              Dores
            </Link>

            {/* Soluções Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsSolucoesOpen(true)}
              onMouseLeave={() => setIsSolucoesOpen(false)}
            >
              <button className="hover:text-blue-200 transition-colors font-medium flex items-center">
                Soluções
                <svg
                  className={`ml-1 w-4 h-4 transition-transform ${
                    isSolucoesOpen ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {isSolucoesOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-xl py-2 z-50">
                  <Link
                    to="/solucoes/humanizacao-relatorios"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 transition-colors"
                  >
                    Humanização de Relatórios
                  </Link>
                  <Link
                    to="/solucoes/recrutamento-automatizado"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 transition-colors"
                  >
                    Recrutamento Automatizado
                  </Link>
                  <Link
                    to="/solucoes/dashboard-analitico"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 transition-colors"
                  >
                    Dashboard Analítico
                  </Link>
                  <Link
                    to="/solucoes/matching-inteligente"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 transition-colors"
                  >
                    Matching Inteligente
                  </Link>
                  <div className="border-t border-gray-200 my-2"></div>
                  <Link
                    to="/solucoes"
                    className="block px-4 py-2 text-blue-600 font-medium hover:bg-blue-50 transition-colors"
                  >
                    Ver Todas →
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/arquitetura"
              className="hover:text-blue-200 transition-colors font-medium"
            >
              Arquitetura
            </Link>

            <Link
              to="/implementacao"
              className="hover:text-blue-200 transition-colors font-medium"
            >
              Implementação
            </Link>

            {/* Demos - Highlighted */}
            <Link
              to="/demos"
              className="bg-yellow-400 text-blue-900 px-4 py-2 rounded-lg font-bold hover:bg-yellow-300 transition-colors shadow-lg"
            >
              Demos
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
