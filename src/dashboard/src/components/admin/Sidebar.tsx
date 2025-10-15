import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Database, Home, Moon, Sun } from 'lucide-react';
import { COLLECTIONS } from '../../types/collections';
import { useTheme } from '../../contexts/ThemeContext';
import { navigateToHomeSection } from '../../utils/smoothScroll';

export function Sidebar() {
  const { collection } = useParams();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <div className="w-64 h-screen bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100 flex flex-col border-r border-gray-200 dark:border-slate-700 shadow-sm">
      {/* Header */}
      <button
        onClick={() => navigateToHomeSection('home', navigate)}
        className="block p-6 border-b border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors text-left w-full"
      >
        <div className="flex items-center gap-3">
          <Database className="w-8 h-8 text-primary dark:text-primary-light" />
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-slate-100">Base de Dados</h1>
            <p className="text-xs text-gray-500 dark:text-slate-400">Dados fictícios para demonstração</p>
          </div>
        </div>
      </button>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        <button
          onClick={() => navigateToHomeSection('home', navigate)}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-slate-100 transition-colors w-full"
        >
          <Home className="w-5 h-5" />
          <span className="text-sm font-medium">← Voltar ao Site</span>
        </button>

        <div className="pt-4 pb-2 px-3">
          <p className="text-xs font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
            Collections ({COLLECTIONS.length})
          </p>
        </div>

        {COLLECTIONS.map((col) => {
          const isActive = collection === col.name;
          // Use Database icon as fallback for all collections
          const Icon = Database;

          return (
            <Link
              key={col.name}
              to={`/admin/${col.name}`}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary dark:bg-primary-light text-white dark:text-slate-900 shadow-sm'
                  : 'text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-slate-100'
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{col.label}</p>
                <p className={`text-xs truncate ${isActive ? 'text-white/80 dark:text-slate-800/80' : 'text-gray-500 dark:text-slate-500'}`}>{col.description}</p>
              </div>
            </Link>
          );
        })}

        {/* Separador */}
        <div className="border-t border-gray-200 dark:border-slate-700 my-2"></div>

        {/* Botão de Tema */}
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-slate-100 transition-colors w-full"
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5" />
          ) : (
            <Sun className="w-5 h-5" />
          )}
          <span className="text-sm font-medium">
            {theme === 'light' ? 'Tema Escuro' : 'Tema Claro'}
          </span>
        </button>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900">
        <a
          href="https://codr.studio"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-gray-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary-light transition-colors text-center block"
        >
          Desenvolvido por <strong>CODR Studio</strong>
          <br />
          <span className="text-[10px]">Transforme sua presença digital</span>
        </a>
      </div>
    </div>
  );
}
