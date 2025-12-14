import { useTheme } from '@/contexts/ThemeContext'

interface ThemeAwareLogoProps {
  variant?: 'auto' | 'light' | 'dark' | 'banner-light' | 'banner-dark' | 'banner-auto'
  className?: string
  alt?: string
}

/**
 * Logo component that automatically selects the right logo
 * based on current theme and variant preference
 *
 * Assets disponíveis:
 * - logotype-light.svg / logotype-dark.svg (logos principais)
 * - banner-light.svg / banner-dark.svg (banners completos)
 * - icon-light.svg / icon-dark.svg (ícones pequenos)
 */
export function ThemeAwareLogo({
  variant = 'auto',
  className = '',
  alt = 'Logo'
}: ThemeAwareLogoProps) {
  const { theme } = useTheme() // light/dark mode
  const brandTheme = window.__THEME__

  if (!brandTheme) {
    return null
  }

  let logoAsset: string

  switch (variant) {
    case 'auto':
      // Seleciona automaticamente baseado no dark mode
      // Em dark mode usa logo dark (clara), em light mode usa logo light (escura)
      logoAsset = theme === 'dark'
        ? brandTheme.assets.logoDark
        : brandTheme.assets.logoLight
      break
    case 'light':
      logoAsset = brandTheme.assets.logoLight
      break
    case 'dark':
      logoAsset = brandTheme.assets.logoDark
      break
    case 'banner-auto':
      logoAsset = theme === 'dark'
        ? brandTheme.assets.bannerDark
        : brandTheme.assets.bannerLight
      break
    case 'banner-light':
      logoAsset = brandTheme.assets.bannerLight
      break
    case 'banner-dark':
      logoAsset = brandTheme.assets.bannerDark
      break
    default:
      logoAsset = brandTheme.assets.logoLight
  }

  return (
    <img
      src={`/${logoAsset}`}
      alt={alt}
      className={className}
    />
  )
}
