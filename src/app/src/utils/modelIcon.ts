/**
 * Utilitários para processamento de ícones de modelos
 * Implementa tabela de decisão de fallback do padrão CODR Studio
 */

const DEFAULT_ICON = { type: 'lucide' as const, value: 'help-circle' }

/**
 * Verifica se uma string é um emoji (caractere Unicode não-ASCII)
 */
function isEmoji(str: string): boolean {
  const trimmed = str.trim()
  return trimmed.length > 0 && trimmed.length <= 4 && !/^[a-zA-Z0-9]/.test(trimmed)
}

/**
 * Processa array de ícones metadata.icon seguindo tabela de decisão:
 * 1. Existe emoji direto (caractere Unicode)? Usa
 * 2. Existe luc-* (Lucide Icons)? Usa, removendo prefixo luc-
 * 3. Fallback padrão se nenhum for encontrado
 *
 * @param iconArray - Array de fallbacks de ícones do metadata
 * @returns { type: 'emoji' | 'lucide', value: string }
 */
export function getModelIcon(iconArray?: string[]): { type: 'emoji' | 'lucide'; value: string } {
  if (!iconArray || iconArray.length === 0) {
    return DEFAULT_ICON
  }

  // 1. Procurar por emoji direto
  const emoji = iconArray.find(icon => isEmoji(icon))
  if (emoji) {
    return { type: 'emoji', value: emoji.trim() }
  }

  // 2. Procurar por ícone Lucide (luc-*)
  const lucideIcon = iconArray.find(icon => icon.startsWith('luc-'))
  if (lucideIcon) {
    return { type: 'lucide', value: lucideIcon.replace('luc-', '') }
  }

  // 3. Fallback: usar primeiro item do array
  const firstIcon = iconArray[0]?.trim()
  if (firstIcon) {
    if (isEmoji(firstIcon)) {
      return { type: 'emoji', value: firstIcon }
    }
    return { type: 'lucide', value: firstIcon }
  }

  return DEFAULT_ICON
}
