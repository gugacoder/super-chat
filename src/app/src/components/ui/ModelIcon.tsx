/**
 * ModelIcon - Renderiza ícone de modelo baseado em metadata.icon
 * Suporta emojis e ícones Lucide
 */

import * as LucideIcons from 'lucide-react'
import { getModelIcon } from '@/utils/modelIcon'

interface ModelIconProps {
  iconArray?: string[]
  className?: string
  size?: number
}

/**
 * Componente que renderiza ícone de modelo seguindo tabela de decisão:
 * 1. Emoji direto → renderiza como texto
 * 2. Ícone Lucide (luc-*) → importa e renderiza componente
 * 3. Fallback → help-circle
 */
export function ModelIcon({ iconArray, className = '', size = 20 }: ModelIconProps) {
  const icon = getModelIcon(iconArray)

  if (icon.type === 'emoji') {
    return (
      <span
        className={`inline-flex items-center justify-center ${className}`}
        style={{ fontSize: `${size}px`, lineHeight: 1 }}
      >
        {icon.value}
      </span>
    )
  }

  // icon.type === 'lucide'
  // Converter kebab-case para PascalCase para importar de lucide-react
  // Ex: "message-circle" → "MessageCircle"
  const iconName = icon.value
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('')

  // Tentar obter ícone do Lucide
  const LucideIcon = (LucideIcons as any)[iconName] as React.ComponentType<LucideIcons.LucideProps>

  if (!LucideIcon) {
    // Fallback para HelpCircle se ícone não existir
    const FallbackIcon = LucideIcons.HelpCircle
    return <FallbackIcon className={className} size={size} />
  }

  return <LucideIcon className={className} size={size} />
}
