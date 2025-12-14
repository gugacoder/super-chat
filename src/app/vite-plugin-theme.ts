import { Plugin } from 'vite'
import { copyFileSync, mkdirSync, existsSync } from 'fs'
import path from 'path'
import {
  adjustBrightness,
  deriveSurfaceColors,
  loadBrandConfig,
  processSemanticColors,
  deriveInteractiveColors
} from './brand-utils.js'

/**
 * Interface para o brand.json de cada marca
 */
interface BrandConfig {
  brand: string
  title: string
  description: string
  slogan: string
  temas: {
    light: {
      primary: string
      primaryText: string
      secondary: string
      secondaryText: string
      accent: string
      accentText: string
      surface?: string
    }
    dark: {
      primary: string
      primaryText: string
      secondary: string
      secondaryText: string
      accent: string
      accentText: string
      surface?: string
    }
  }
  semantic?: {
    success?: string | { DEFAULT: string; text?: string }
    warning?: string | { DEFAULT: string; text?: string }
    error?: string | { DEFAULT: string; text?: string }
    info?: string | { DEFAULT: string; text?: string }
  }
}

/**
 * Interface para cores de surface derivadas
 */
interface SurfaceColors {
  subtle: string
  muted: string
  base: string
  elevated: string
  border: string
}

/**
 * Interface para cores semânticas derivadas
 */
interface SemanticColorVariants {
  DEFAULT: string
  bg: string
  text: string
  border: string
  hover: string
}

interface SemanticColors {
  success: SemanticColorVariants
  warning: SemanticColorVariants
  error: SemanticColorVariants
  info: SemanticColorVariants
}

/**
 * Interface para cores interativas derivadas
 */
interface InteractiveColors {
  hover: string
  selected: string
  disabled: string
  disabledText: string
  focus: string
  focusRing: string
}

/**
 * Interface para o tema interno do app (window.__THEME__)
 */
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

/**
 * Converte BrandConfig para ThemeConfig (formato interno do app)
 */
function brandToTheme(brand: BrandConfig): ThemeConfig {
  const { temas, semantic } = brand

  // Gera cor hover (10% mais escura)
  const accentHover = adjustBrightness(temas.light.accent, -10)

  // Deriva surface colors se definido
  const surfaceColors = (temas.light.surface && temas.dark.surface) ? {
    light: deriveSurfaceColors(temas.light.surface, false) as SurfaceColors,
    dark: deriveSurfaceColors(temas.dark.surface, true) as SurfaceColors
  } : undefined

  // Deriva semantic colors
  const semanticColors = {
    light: processSemanticColors(semantic, false) as SemanticColors,
    dark: processSemanticColors(semantic, true) as SemanticColors
  }

  // Deriva interactive colors (requer surface colors)
  const interactiveColors = surfaceColors ? {
    light: deriveInteractiveColors(surfaceColors.light, temas.light.accent, false) as InteractiveColors,
    dark: deriveInteractiveColors(surfaceColors.dark, temas.dark.accent, true) as InteractiveColors
  } : undefined

  const config: ThemeConfig = {
    id: brand.brand,
    name: brand.title,
    version: '1.0.0',
    branding: {
      title: brand.title,
      description: brand.description,
      slogan: brand.slogan
    },
    colors: {
      primary: {
        DEFAULT: temas.light.accent,
        hover: accentHover,
        light: temas.dark.accent,  // Para usar em dark mode
        dark: temas.light.accent   // Para usar em light mode
      },
      accent: {
        DEFAULT: temas.light.accent,
        light: temas.dark.accent,
        dark: temas.light.accent
      },
      background: {
        light: temas.light.primary,
        dark: temas.dark.primary
      },
      text: {
        light: temas.light.primaryText,
        dark: temas.dark.primaryText
      }
    },
    assets: {
      favicon: 'favicon.ico',
      faviconDark: 'icon-dark.svg',
      faviconLight: 'icon-light.svg',
      logoLight: 'logotype-light.svg',
      logoDark: 'logotype-dark.svg',
      bannerLight: 'banner-light.svg',
      bannerDark: 'banner-dark.svg'
    },
    support: {
      darkMode: true
    }
  }

  // Adiciona surface colors se disponíveis
  if (surfaceColors) {
    config.colors.surface = surfaceColors
    console.log(`[Brand] Surface colors derived:`)
    console.log(`  Light: subtle=${surfaceColors.light.subtle}, base=${surfaceColors.light.base}, elevated=${surfaceColors.light.elevated}`)
    console.log(`  Dark:  subtle=${surfaceColors.dark.subtle}, base=${surfaceColors.dark.base}, elevated=${surfaceColors.dark.elevated}`)
  }

  // Adiciona semantic colors
  config.colors.semantic = semanticColors
  console.log(`[Brand] Semantic colors derived:`)
  console.log(`  Success: ${semanticColors.light.success.DEFAULT} (light), ${semanticColors.dark.success.DEFAULT} (dark)`)
  console.log(`  Error: ${semanticColors.light.error.DEFAULT} (light), ${semanticColors.dark.error.DEFAULT} (dark)`)

  // Adiciona interactive colors se disponíveis
  if (interactiveColors) {
    config.colors.interactive = interactiveColors
    console.log(`[Brand] Interactive colors derived:`)
    console.log(`  Light hover: ${interactiveColors.light.hover}, selected: ${interactiveColors.light.selected}`)
    console.log(`  Dark hover: ${interactiveColors.dark.hover}, selected: ${interactiveColors.dark.selected}`)
  }

  return config
}

export function themePlugin(): Plugin {
  let themeConfig: ThemeConfig

  return {
    name: 'vite-plugin-theme',

    configResolved() {
      // Carrega brand config usando utilitário compartilhado
      const { brand: currentBrand, config: brandConfig } = loadBrandConfig()

      console.log(`[Brand] Current brand: ${currentBrand}`)

      // Converter para formato interno
      themeConfig = brandToTheme(brandConfig as BrandConfig)

      console.log(`[Brand] Loaded: ${themeConfig.name}`)
    },

    buildStart() {
      // Copiar assets para /public/
      copyBrandAssets(themeConfig.id)
    },

    configureServer() {
      // Dev mode: copiar assets no startup
      copyBrandAssets(themeConfig.id)
    },

    transformIndexHtml(html) {
      // Injetar meta tags e window.__THEME__
      const title = `${themeConfig.branding.title} | ${themeConfig.branding.slogan}`

      return html
        .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
        .replace(
          /(<meta name="description" content=").*?(")/,
          `$1${themeConfig.branding.description}$2`
        )
        .replace(
          /<link rel="icon"[^>]*>/,
          '<link rel="icon" type="image/x-icon" href="/favicon.ico" />'
        )
        .replace(
          '</head>',
          `<script>window.__THEME__ = ${JSON.stringify(themeConfig)}</script></head>`
        )
    }
  }
}

function copyBrandAssets(brandId: string) {
  const srcDir = path.resolve(__dirname, `../../brand/${brandId}`)
  const destDir = path.resolve(__dirname, './public')

  if (!existsSync(destDir)) {
    mkdirSync(destDir, { recursive: true })
  }

  // Mapeia arquivos do brand para o public
  const fileMappings = [
    { src: 'favicon.ico', dest: 'favicon.ico' },
    { src: 'icon-dark.svg', dest: 'icon-dark.svg' },
    { src: 'icon-light.svg', dest: 'icon-light.svg' },
    { src: 'logotype-light.svg', dest: 'logotype-light.svg' },
    { src: 'logotype-dark.svg', dest: 'logotype-dark.svg' },
    { src: 'banner-light.svg', dest: 'banner-light.svg' },
    { src: 'banner-dark.svg', dest: 'banner-dark.svg' }
  ]

  fileMappings.forEach(({ src, dest }) => {
    const srcPath = path.join(srcDir, src)
    const destPath = path.join(destDir, dest)
    if (existsSync(srcPath)) {
      copyFileSync(srcPath, destPath)
      console.log(`[Brand] ✓ ${src} → ${dest}`)
    } else {
      console.warn(`[Brand] ✗ Missing: ${src}`)
    }
  })
}
