import { Link } from 'react-router-dom'

/**
 * Header fixo do site com logo
 */
export function Header() {
  return (
    <header className="bg-primary text-white shadow-lg fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <img
            src="/logo-white.svg"
            alt="Cia Cuidadores"
            className="h-10 w-auto"
          />
          <div>
            <h1 className="text-xl font-bold">Cia Cuidadores</h1>
            <p className="text-sm opacity-90">Transformação Digital</p>
          </div>
        </Link>

        <nav className="hidden md:flex gap-6">
          <Link
            to="/"
            className="text-white hover:text-gray-200 transition-colors font-medium"
          >
            Home
          </Link>
          <a
            href="#solucoes"
            className="text-white hover:text-gray-200 transition-colors font-medium"
          >
            Soluções
          </a>
        </nav>
      </div>
    </header>
  )
}
