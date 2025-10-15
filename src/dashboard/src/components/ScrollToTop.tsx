import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Componente que rola automaticamente para o topo da página
 * sempre que a rota muda
 */
export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
