/**
 * Cores de surface derivadas automaticamente
 */
interface SurfaceColors {
  subtle: string   // Fundo da página (mais escuro em dark, mais claro em light)
  muted: string    // Sidebar, painéis secundários
  base: string     // Área principal (cor base)
  elevated: string // Cards, modais
  border: string   // Bordas
}

/**
 * Variantes de uma cor semântica
 */
interface SemanticColorVariants {
  DEFAULT: string  // Cor base
  bg: string       // Fundo suave
  text: string     // Texto (calculado por contraste ou customizado)
  border: string   // Borda
  hover: string    // Estado hover
}

/**
 * Cores semânticas completas
 */
interface SemanticColors {
  success: SemanticColorVariants
  warning: SemanticColorVariants
  error: SemanticColorVariants
  info: SemanticColorVariants
}

/**
 * Cores de estados interativos
 */
interface InteractiveColors {
  hover: string        // Hover em elementos
  selected: string     // Item selecionado
  disabled: string     // Fundo desabilitado
  disabledText: string // Texto desabilitado
  focus: string        // Cor de focus
  focusRing: string    // Ring de focus (anel ao redor)
}

interface ThemeConfig {
  id: string
  name: string
  version: string
  branding: {
    title: string
    description: string
    slogan: string
  }
  colors: {
    primary: {
      DEFAULT: string
      hover: string
      light: string
      dark: string
    }
    accent: {
      DEFAULT: string
      light: string
      dark: string
    }
    background: {
      light: string
      dark: string
    }
    text: {
      light: string
      dark: string
    }
    surface?: {
      light: SurfaceColors
      dark: SurfaceColors
    }
    semantic?: {
      light: SemanticColors
      dark: SemanticColors
    }
    interactive?: {
      light: InteractiveColors
      dark: InteractiveColors
    }
  }
  assets: {
    favicon: string
    faviconDark: string
    faviconLight: string
    logoLight: string
    logoDark: string
    bannerLight: string
    bannerDark: string
  }
  support: {
    darkMode: boolean
  }
}

interface Window {
  __THEME__: ThemeConfig
}
