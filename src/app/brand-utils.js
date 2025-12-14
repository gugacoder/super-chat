/**
 * Utilitários compartilhados para processamento de cores do brand
 * Usado por: vite-plugin-theme.ts, tailwind.config.js
 */

import { readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/**
 * Converte hex para HSL
 * @param {string} hex - Cor em formato hexadecimal
 * @returns {{ h: number, s: number, l: number }}
 */
export function hexToHsl(hex) {
  hex = hex.replace('#', '')
  if (hex.length === 8) hex = hex.substring(0, 6) // Remove alpha se presente

  const r = parseInt(hex.substring(0, 2), 16) / 255
  const g = parseInt(hex.substring(2, 4), 16) / 255
  const b = parseInt(hex.substring(4, 6), 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }

  return { h: h * 360, s: s * 100, l: l * 100 }
}

/**
 * Converte HSL para hex
 * @param {number} h - Hue (0-360)
 * @param {number} s - Saturation (0-100)
 * @param {number} l - Lightness (0-100)
 * @returns {string}
 */
export function hslToHex(h, s, l) {
  h = h / 360
  s = s / 100
  l = l / 100

  let r, g, b

  if (s === 0) {
    r = g = b = l
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1
      if (t > 1) t -= 1
      if (t < 1/6) return p + (q - p) * 6 * t
      if (t < 1/2) return q
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6
      return p
    }

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s
    const p = 2 * l - q
    r = hue2rgb(p, q, h + 1/3)
    g = hue2rgb(p, q, h)
    b = hue2rgb(p, q, h - 1/3)
  }

  const toHex = x => {
    const hex = Math.round(x * 255).toString(16)
    return hex.length === 1 ? '0' + hex : hex
  }

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

/**
 * Ajusta o brilho de uma cor hex
 * @param {string} hex - Cor em formato hexadecimal
 * @param {number} percent - Percentual de ajuste (-100 a 100)
 * @returns {string}
 */
export function adjustBrightness(hex, percent) {
  hex = hex.replace('#', '')

  let r = parseInt(hex.substring(0, 2), 16)
  let g = parseInt(hex.substring(2, 4), 16)
  let b = parseInt(hex.substring(4, 6), 16)

  r = Math.min(255, Math.max(0, Math.round(r * (1 + percent / 100))))
  g = Math.min(255, Math.max(0, Math.round(g * (1 + percent / 100))))
  b = Math.min(255, Math.max(0, Math.round(b * (1 + percent / 100))))

  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}

// =============================================================================
// FUNÇÕES DE CONTRASTE WCAG
// =============================================================================

/**
 * Calcula luminância relativa de uma cor (WCAG 2.1)
 * @param {string} hex - Cor em formato hexadecimal
 * @returns {number} Luminância relativa (0-1)
 */
export function getRelativeLuminance(hex) {
  hex = hex.replace('#', '')
  if (hex.length === 8) hex = hex.substring(0, 6)

  const r = parseInt(hex.substring(0, 2), 16) / 255
  const g = parseInt(hex.substring(2, 4), 16) / 255
  const b = parseInt(hex.substring(4, 6), 16) / 255

  const linearize = (c) => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)

  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b)
}

/**
 * Calcula ratio de contraste entre duas cores (WCAG 2.1)
 * @param {string} foreground - Cor do texto em hex
 * @param {string} background - Cor de fundo em hex
 * @returns {number} Ratio de contraste (1-21)
 */
export function getContrastRatio(foreground, background) {
  const l1 = getRelativeLuminance(foreground)
  const l2 = getRelativeLuminance(background)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

/**
 * Retorna cor de texto ideal (branco ou preto) baseado em contraste WCAG
 * @param {string} backgroundColor - Cor de fundo em hex
 * @returns {string} '#ffffff' ou '#000000'
 */
export function getIdealTextColor(backgroundColor) {
  const luminance = getRelativeLuminance(backgroundColor)
  // Se luminância > 0.179, fundo é claro, usar texto escuro
  // Esse threshold garante contraste 4.5:1 para AA compliance
  return luminance > 0.179 ? '#000000' : '#ffffff'
}

// =============================================================================
// CORES SEMÂNTICAS
// =============================================================================

/**
 * Cores semânticas padrão (quando não definidas no brand)
 */
export const DEFAULT_SEMANTIC_COLORS = {
  success: '#22c55e',  // green-500
  warning: '#f59e0b',  // amber-500
  error: '#ef4444',    // red-500
  info: '#3b82f6'      // blue-500
}

/**
 * Deriva variantes de uma cor semântica
 * @param {string} baseHex - Cor base em hex
 * @param {boolean} isDark - Se é dark mode
 * @param {string|null} customText - Cor de texto customizada (opcional)
 * @returns {{ DEFAULT: string, bg: string, text: string, border: string, hover: string }}
 */
export function deriveSemanticColor(baseHex, isDark, customText = null) {
  const hsl = hexToHsl(baseHex)

  // Background suave: muito mais claro (light) ou muito mais escuro (dark)
  const bgL = isDark
    ? Math.max(8, hsl.l * 0.2)   // Dark: fundo bem escuro com tom da cor
    : Math.min(96, hsl.l + (100 - hsl.l) * 0.88)  // Light: fundo bem claro
  const bgS = isDark ? hsl.s * 0.5 : hsl.s * 0.4  // Saturação reduzida

  const bg = hslToHex(hsl.h, bgS, bgL)

  // Texto: usa customizado ou calcula automaticamente
  const text = customText || getIdealTextColor(bg)

  // Borda: cor base com saturação reduzida e lightness ajustado
  const borderL = isDark
    ? Math.min(50, hsl.l + 15)
    : Math.max(50, hsl.l - 15)
  const border = hslToHex(hsl.h, hsl.s * 0.7, borderL)

  // Hover: cor base 10% mais escura/clara
  const hoverL = isDark
    ? Math.min(85, hsl.l + 10)
    : Math.max(15, hsl.l - 10)
  const hover = hslToHex(hsl.h, hsl.s, hoverL)

  return {
    DEFAULT: baseHex,
    bg,
    text,
    border,
    hover
  }
}

/**
 * Processa cores semânticas do brand, aplicando defaults se necessário
 * @param {object} brandSemantic - Objeto semantic do brand.json (pode ser undefined)
 * @param {boolean} isDark - Se é dark mode
 * @returns {object} Cores semânticas completas com variantes
 */
export function processSemanticColors(brandSemantic = {}, isDark) {
  const result = {}

  for (const [key, defaultColor] of Object.entries(DEFAULT_SEMANTIC_COLORS)) {
    const brandValue = brandSemantic[key]

    let baseColor = defaultColor
    let customText = null

    if (brandValue) {
      if (typeof brandValue === 'string') {
        // Formato simples: apenas cor base
        baseColor = brandValue
      } else if (typeof brandValue === 'object') {
        // Formato expandido: { DEFAULT, text? }
        baseColor = brandValue.DEFAULT || defaultColor
        customText = brandValue.text || null
      }
    }

    result[key] = deriveSemanticColor(baseColor, isDark, customText)
  }

  return result
}

// =============================================================================
// ESTADOS INTERATIVOS
// =============================================================================

/**
 * Deriva cores de estados interativos a partir do surface e primary
 * @param {object} surface - Surface colors derivadas
 * @param {string} primaryHex - Cor primary do brand
 * @param {boolean} isDark - Se é dark mode
 * @returns {object} Cores interativas
 */
export function deriveInteractiveColors(surface, primaryHex, isDark) {
  const primaryHsl = hexToHsl(primaryHex)

  return {
    // Hover: mais claro que o fundo (brilho) em ambos os modos
    hover: isDark
      ? adjustBrightness(surface.muted, 20)   // Dark: mais claro
      : adjustBrightness(surface.muted, 10),  // Light: também mais claro (brilho)

    // Selected: tom suave do primary
    selected: hslToHex(primaryHsl.h, 25, isDark ? 22 : 92),

    // Disabled: muito dessaturado e com contraste reduzido
    disabled: isDark ? '#3f3f3f' : '#d4d4d4',
    disabledText: isDark ? '#737373' : '#a3a3a3',

    // Focus ring: primary com boa visibilidade
    focus: primaryHex,
    focusRing: isDark
      ? hslToHex(primaryHsl.h, primaryHsl.s * 0.6, 30)
      : hslToHex(primaryHsl.h, primaryHsl.s * 0.4, 85)
  }
}

// =============================================================================
// DERIVAÇÃO DE SURFACE COLORS
// =============================================================================

/**
 * Deriva cores de surface a partir de uma cor base
 * @param {string} baseHex - Cor base em hex
 * @param {boolean} isDark - Se é dark mode
 * @returns {{ subtle: string, muted: string, base: string, elevated: string, border: string }}
 */
export function deriveSurfaceColors(baseHex, isDark) {
  const hsl = hexToHsl(baseHex)

  // Ajustes de lightness para cada variação
  // Dark mode: valores negativos = mais escuro, positivos = mais claro
  // Light mode: invertido
  const adjustments = isDark ? {
    subtle: -4,    // Fundo da página (mais escuro)
    muted: -4,      // Sidebar, painéis secundários
    base: 0,        // Área principal (cor base)
    elevated: 4,    // Cards, modais (mais claro)
    border: 8      // Bordas (ainda mais claro)
  } : {
    subtle: -4,   // Fundo da página (mais claro)
    muted: -4,    // Sidebar, painéis secundários
    base: 0,      // Área principal (cor base)
    elevated: 8,  // Cards, modais (mais escuro)
    border: 12    // Bordas (ainda mais escuro)
  }

  const derive = (adjustment) => {
    const newL = Math.max(0, Math.min(100, hsl.l + adjustment))
    return hslToHex(hsl.h, hsl.s, newL)
  }

  return {
    subtle: derive(adjustments.subtle),
    muted: derive(adjustments.muted),
    base: derive(adjustments.base),
    elevated: derive(adjustments.elevated),
    border: derive(adjustments.border)
  }
}

/**
 * Carrega a configuração do brand atual
 * @returns {{ brand: string, config: object }}
 */
export function loadBrandConfig() {
  const brandRootFile = path.resolve(__dirname, '../../brand/brand.json')
  const brandRoot = JSON.parse(readFileSync(brandRootFile, 'utf-8'))
  const currentBrand = brandRoot.currentBrand

  const brandFile = path.resolve(__dirname, `../../brand/${currentBrand}/brand.json`)
  const brandConfig = JSON.parse(readFileSync(brandFile, 'utf-8'))

  return { brand: currentBrand, config: brandConfig }
}

/**
 * Carrega cores do brand formatadas para Tailwind
 * @returns {object} Configuração de cores para Tailwind
 */
export function loadBrandColorsForTailwind() {
  const { config: brandConfig } = loadBrandConfig()
  const { temas } = brandConfig

  // Gera cor hover (10% mais escura)
  const accentHover = adjustBrightness(temas.light.accent, -10)

  // Deriva surface colors se definido
  const lightSurface = temas.light.surface
    ? deriveSurfaceColors(temas.light.surface, false)
    : null
  const darkSurface = temas.dark.surface
    ? deriveSurfaceColors(temas.dark.surface, true)
    : null

  const colors = {
    primary: {
      DEFAULT: temas.light.accent,
      hover: accentHover,
      light: temas.dark.accent,
      dark: temas.light.accent
    },
    accent: {
      DEFAULT: temas.light.accent,
      light: temas.dark.accent,
      dark: temas.light.accent
    }
  }

  // Adiciona surface colors usando CSS custom properties
  if (lightSurface && darkSurface) {
    colors.surface = {
      subtle: 'var(--surface-subtle)',
      muted: 'var(--surface-muted)',
      base: 'var(--surface-base)',
      elevated: 'var(--surface-elevated)',
      border: 'var(--surface-border)'
    }

    console.log('[Brand] Surface colors derived:')
    console.log(`  Light: subtle=${lightSurface.subtle}, muted=${lightSurface.muted}, base=${lightSurface.base}, elevated=${lightSurface.elevated}`)
    console.log(`  Dark:  subtle=${darkSurface.subtle}, muted=${darkSurface.muted}, base=${darkSurface.base}, elevated=${darkSurface.elevated}`)
  }

  // Adiciona cores semânticas usando CSS custom properties
  colors.semantic = {
    success: {
      DEFAULT: 'var(--semantic-success)',
      bg: 'var(--semantic-success-bg)',
      text: 'var(--semantic-success-text)',
      border: 'var(--semantic-success-border)',
      hover: 'var(--semantic-success-hover)'
    },
    warning: {
      DEFAULT: 'var(--semantic-warning)',
      bg: 'var(--semantic-warning-bg)',
      text: 'var(--semantic-warning-text)',
      border: 'var(--semantic-warning-border)',
      hover: 'var(--semantic-warning-hover)'
    },
    error: {
      DEFAULT: 'var(--semantic-error)',
      bg: 'var(--semantic-error-bg)',
      text: 'var(--semantic-error-text)',
      border: 'var(--semantic-error-border)',
      hover: 'var(--semantic-error-hover)'
    },
    info: {
      DEFAULT: 'var(--semantic-info)',
      bg: 'var(--semantic-info-bg)',
      text: 'var(--semantic-info-text)',
      border: 'var(--semantic-info-border)',
      hover: 'var(--semantic-info-hover)'
    }
  }

  // Adiciona estados interativos usando CSS custom properties
  colors.interactive = {
    hover: 'var(--interactive-hover)',
    selected: 'var(--interactive-selected)',
    disabled: 'var(--interactive-disabled)',
    'disabled-text': 'var(--interactive-disabled-text)',
    focus: 'var(--interactive-focus)',
    'focus-ring': 'var(--interactive-focus-ring)'
  }

  return colors
}

/**
 * Gera todas as CSS variables para cores do brand
 * Usado pelo ThemeContext para injetar cores dinamicamente
 * @returns {{ light: object, dark: object }}
 */
export function generateCSSVariables() {
  const { config: brandConfig } = loadBrandConfig()
  const { temas, semantic } = brandConfig

  // Surface colors
  const lightSurface = deriveSurfaceColors(temas.light.surface, false)
  const darkSurface = deriveSurfaceColors(temas.dark.surface, true)

  // Semantic colors
  const lightSemantic = processSemanticColors(semantic, false)
  const darkSemantic = processSemanticColors(semantic, true)

  // Interactive colors
  const lightInteractive = deriveInteractiveColors(lightSurface, temas.light.accent, false)
  const darkInteractive = deriveInteractiveColors(darkSurface, temas.dark.accent, true)

  const buildVars = (surface, semantic, interactive, accent) => ({
    // Surface
    '--surface-subtle': surface.subtle,
    '--surface-muted': surface.muted,
    '--surface-base': surface.base,
    '--surface-elevated': surface.elevated,
    '--surface-border': surface.border,

    // Semantic: Success
    '--semantic-success': semantic.success.DEFAULT,
    '--semantic-success-bg': semantic.success.bg,
    '--semantic-success-text': semantic.success.text,
    '--semantic-success-border': semantic.success.border,
    '--semantic-success-hover': semantic.success.hover,

    // Semantic: Warning
    '--semantic-warning': semantic.warning.DEFAULT,
    '--semantic-warning-bg': semantic.warning.bg,
    '--semantic-warning-text': semantic.warning.text,
    '--semantic-warning-border': semantic.warning.border,
    '--semantic-warning-hover': semantic.warning.hover,

    // Semantic: Error
    '--semantic-error': semantic.error.DEFAULT,
    '--semantic-error-bg': semantic.error.bg,
    '--semantic-error-text': semantic.error.text,
    '--semantic-error-border': semantic.error.border,
    '--semantic-error-hover': semantic.error.hover,

    // Semantic: Info
    '--semantic-info': semantic.info.DEFAULT,
    '--semantic-info-bg': semantic.info.bg,
    '--semantic-info-text': semantic.info.text,
    '--semantic-info-border': semantic.info.border,
    '--semantic-info-hover': semantic.info.hover,

    // Interactive
    '--interactive-hover': interactive.hover,
    '--interactive-selected': interactive.selected,
    '--interactive-disabled': interactive.disabled,
    '--interactive-disabled-text': interactive.disabledText,
    '--interactive-focus': interactive.focus,
    '--interactive-focus-ring': interactive.focusRing,

    // Primary (accent alias)
    '--primary': accent,
    '--primary-rgb': hexToRgbString(accent)
  })

  return {
    light: buildVars(lightSurface, lightSemantic, lightInteractive, temas.light.accent),
    dark: buildVars(darkSurface, darkSemantic, darkInteractive, temas.dark.accent)
  }
}

/**
 * Converte hex para string RGB (para uso com rgba())
 * @param {string} hex
 * @returns {string} "r, g, b"
 */
function hexToRgbString(hex) {
  hex = hex.replace('#', '')
  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)
  return `${r}, ${g}, ${b}`
}
