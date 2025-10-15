import { Link } from 'react-router-dom'
import { Menu, X, Database } from 'lucide-react'
import { useState } from 'react'
import { ThemeToggle } from './ThemeToggle'

const solutions = [
  { path: '/recrutamento-automatizado', label: 'Recrutamento' },
  { path: '/memoria-de-entrevista', label: 'Memória de Entrevista' },
  { path: '/dashboard-analitico', label: 'Dashboard' },
  { path: '/chat-analitico-com-ia', label: 'Chat IA' },
  { path: '/humanizacao-de-relatorios', label: 'Relatórios' },
  { path: '/assistente-de-expectativas-inteligente', label: 'Expectativas' },
  { path: '/matching-inteligente-candidato-assistido', label: 'Matching' },
  { path: '/plataforma-de-gestao-para-o-ciaprime', label: 'Plataforma' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-700 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img
              src="/logo-white.svg"
              alt="Cia Cuidadores"
              className="h-10 w-auto"
              style={{ filter: 'brightness(0) saturate(100%) invert(38%) sepia(60%) saturate(1234%) hue-rotate(225deg) brightness(95%) contrast(94%)' }}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            <a
              href="/#home"
              className="text-gray-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors font-medium"
            >
              Home
            </a>

            <div className="relative group">
              <button className="text-gray-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors font-medium flex items-center gap-1">
                Soluções
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown */}
              <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-gray-100 dark:border-slate-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="p-2">
                  {solutions.map((solution) => (
                    <Link
                      key={solution.path}
                      to={solution.path}
                      className="block px-4 py-2 text-gray-700 dark:text-slate-300 hover:bg-primary/5 dark:hover:bg-primary-light/10 hover:text-primary dark:hover:text-primary-light rounded-lg transition-colors"
                    >
                      {solution.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <a
              href="#roadmap"
              className="text-gray-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors font-medium"
            >
              Roadmap
            </a>

            <Link
              to="/admin/candidatos"
              className="px-4 py-2 text-primary dark:text-primary-light border-2 border-primary dark:border-primary-light rounded-lg hover:bg-primary hover:text-white dark:hover:bg-primary-light dark:hover:text-slate-900 transition-all font-medium flex items-center gap-2"
            >
              <Database size={18} />
              Admin
            </Link>

            <ThemeToggle />
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 dark:text-slate-300"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-100 dark:border-slate-700 pt-4">
            <nav className="flex flex-col gap-2">
              <a
                href="/#home"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg"
              >
                Home
              </a>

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

              <a
                href="#roadmap"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg"
              >
                Roadmap
              </a>

              <Link
                to="/admin/candidatos"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-primary dark:text-primary-light font-semibold hover:bg-primary/5 dark:hover:bg-primary-light/10 rounded-lg flex items-center gap-2"
              >
                <Database size={18} />
                Admin CRUD
              </Link>

              <div className="px-4 py-2 flex items-center gap-2">
                <ThemeToggle />
                <span className="text-sm text-gray-600 dark:text-slate-400">Tema</span>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
