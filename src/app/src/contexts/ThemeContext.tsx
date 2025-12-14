import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

type Theme = 'light' | 'dark'

interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

/**
 * Converte hex para string RGB
 */
function hexToRgbString(hex: string): string {
  hex = hex.replace('#', '')
  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)
  return `${r}, ${g}, ${b}`
}

/**
 * Injeta todas as CSS custom properties baseado no tema atual
 */
function injectThemeColors(theme: Theme) {
  const themeConfig = window.__THEME__
  if (!themeConfig) return

  const root = document.documentElement
  const isDark = theme === 'dark'

  // Surface colors
  if (themeConfig.colors?.surface) {
    const surfaceColors = isDark
      ? themeConfig.colors.surface.dark
      : themeConfig.colors.surface.light

    if (surfaceColors) {
      root.style.setProperty('--surface-subtle', surfaceColors.subtle)
      root.style.setProperty('--surface-muted', surfaceColors.muted)
      root.style.setProperty('--surface-base', surfaceColors.base)
      root.style.setProperty('--surface-elevated', surfaceColors.elevated)
      root.style.setProperty('--surface-border', surfaceColors.border)
    }
  }

  // Semantic colors
  if (themeConfig.colors?.semantic) {
    const semantic = isDark
      ? themeConfig.colors.semantic.dark
      : themeConfig.colors.semantic.light

    if (semantic) {
      // Success
      if (semantic.success) {
        root.style.setProperty('--semantic-success', semantic.success.DEFAULT)
        root.style.setProperty('--semantic-success-bg', semantic.success.bg)
        root.style.setProperty('--semantic-success-text', semantic.success.text)
        root.style.setProperty('--semantic-success-border', semantic.success.border)
        root.style.setProperty('--semantic-success-hover', semantic.success.hover)
      }
      // Warning
      if (semantic.warning) {
        root.style.setProperty('--semantic-warning', semantic.warning.DEFAULT)
        root.style.setProperty('--semantic-warning-bg', semantic.warning.bg)
        root.style.setProperty('--semantic-warning-text', semantic.warning.text)
        root.style.setProperty('--semantic-warning-border', semantic.warning.border)
        root.style.setProperty('--semantic-warning-hover', semantic.warning.hover)
      }
      // Error
      if (semantic.error) {
        root.style.setProperty('--semantic-error', semantic.error.DEFAULT)
        root.style.setProperty('--semantic-error-bg', semantic.error.bg)
        root.style.setProperty('--semantic-error-text', semantic.error.text)
        root.style.setProperty('--semantic-error-border', semantic.error.border)
        root.style.setProperty('--semantic-error-hover', semantic.error.hover)
      }
      // Info
      if (semantic.info) {
        root.style.setProperty('--semantic-info', semantic.info.DEFAULT)
        root.style.setProperty('--semantic-info-bg', semantic.info.bg)
        root.style.setProperty('--semantic-info-text', semantic.info.text)
        root.style.setProperty('--semantic-info-border', semantic.info.border)
        root.style.setProperty('--semantic-info-hover', semantic.info.hover)
      }
    }
  }

  // Interactive colors
  if (themeConfig.colors?.interactive) {
    const interactive = isDark
      ? themeConfig.colors.interactive.dark
      : themeConfig.colors.interactive.light

    if (interactive) {
      root.style.setProperty('--interactive-hover', interactive.hover)
      root.style.setProperty('--interactive-selected', interactive.selected)
      root.style.setProperty('--interactive-disabled', interactive.disabled)
      root.style.setProperty('--interactive-disabled-text', interactive.disabledText)
      root.style.setProperty('--interactive-focus', interactive.focus)
      root.style.setProperty('--interactive-focus-ring', interactive.focusRing)
    }
  }

  // Primary color
  const primaryColor = isDark
    ? themeConfig.colors?.primary?.light
    : themeConfig.colors?.primary?.DEFAULT

  if (primaryColor) {
    root.style.setProperty('--primary', primaryColor)
    root.style.setProperty('--primary-rgb', hexToRgbString(primaryColor))
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    // Verificar preferência salva no localStorage
    const saved = localStorage.getItem('theme') as Theme | null
    if (saved) return saved

    // Verificar preferência do sistema
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark'
    }

    return 'light'
  })

  useEffect(() => {
    const root = window.document.documentElement

    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }

    // Injeta todas as CSS custom properties (surface, semantic, interactive)
    injectThemeColors(theme)

    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
