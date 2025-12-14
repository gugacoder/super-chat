import { useEffect } from 'react'
import { useTheme } from '@/contexts/ThemeContext'

/**
 * Hook para atualizar favicon dinamicamente quando dark mode muda
 *
 * Usa os ícones SVG do brand:
 * - icon-light.svg (para dark mode - ícone claro)
 * - icon-dark.svg (para light mode - ícone escuro)
 */
export function useThemeFavicon() {
  const { theme } = useTheme()

  useEffect(() => {
    const brandTheme = window.__THEME__
    if (!brandTheme) return

    // Em dark mode usa ícone dark (claro), em light mode usa ícone light (escuro)
    const faviconPath = theme === 'dark'
      ? `/${brandTheme.assets.faviconDark}`
      : `/${brandTheme.assets.faviconLight}`

    const link = document.querySelector("link[rel*='icon']") as HTMLLinkElement
    if (link) {
      link.href = faviconPath
      // Atualiza type para SVG
      link.type = 'image/svg+xml'
    }
  }, [theme])
}
