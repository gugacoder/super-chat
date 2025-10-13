import React from 'react'
import { Link } from 'react-router-dom'

function Header({ title, subtitle, breadcrumbItems = [] }) {
  return (
    <header className="bg-white shadow-sm">
      {/* Linha 1: Título + Logo */}
      <div className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-medium text-primary">{title}</h1>
              {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
            </div>
            <Link to="/" className="transition-opacity hover:opacity-80">
              <img
                src="https://ciacuidadores.com.br/wp-content/themes/naitech_ciacuidadores/img/logo.svg"
                alt="Cia Cuidadores - Voltar para Home"
                className="h-12 cursor-pointer"
                title="Voltar para Home"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Linha 2: Breadcrumb */}
      {breadcrumbItems.length > 0 && (
        <div className="bg-gray-50">
          <nav className="max-w-6xl mx-auto px-4 py-3">
            <ol className="flex items-center space-x-2 text-sm">
              {breadcrumbItems.map((item, index) => (
                <li key={item.path} className="flex items-center">
                  {index > 0 && (
                    <span className="material-icons text-gray-400 text-sm mx-2">
                      chevron_right
                    </span>
                  )}
                  {index === breadcrumbItems.length - 1 ? (
                    <span className="text-gray-600 font-medium">{item.label}</span>
                  ) : (
                    <Link
                      to={item.path}
                      className="text-primary hover:text-purple-800 hover:underline transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
