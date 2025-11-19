import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Componente que rola automaticamente para o topo da página
 * quando a rota muda, OU rola até a âncora se houver hash na URL
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Se houver hash (âncora), rola até o elemento
      const id = hash.replace('#', '')
      const element = document.getElementById(id)

      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else {
      // Se não houver hash, rola para o topo
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}
