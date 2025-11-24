/**
 * Utilitários para processamento de ícones de modelos
 * Implementa tabela de decisão de fallback do padrão CODR Studio
 */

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
    return { type: 'lucide', value: 'help-circle' }
  }

  // 1. Procurar por emoji direto (caractere Unicode)
  // Emojis têm comprimento 1-2 (alguns são compostos) e não começam com letras ASCII
  const emoji = iconArray.find(icon => {
    const trimmed = icon.trim()
    // Emoji direto: não começa com letra/número (prefixos como fa-, mdi-, luc-)
    // e tem 1-4 caracteres (considerando emojis compostos como 👨‍👩‍👧‍👦)
    return trimmed.length > 0 && trimmed.length <= 4 && !/^[a-zA-Z0-9]/.test(trimmed)
  })

  if (emoji) {
    return { type: 'emoji', value: emoji.trim() }
  }

  // 2. Procurar por ícone Lucide (luc-*)
  const lucideIcon = iconArray.find(icon => icon.startsWith('luc-'))
  if (lucideIcon) {
    // Remove prefixo luc- e retorna o nome
    return { type: 'lucide', value: lucideIcon.replace('luc-', '') }
  }

  // 3. Fallback: usar primeiro item do array ou ícone padrão
  const firstIcon = iconArray[0]?.trim()
  if (firstIcon) {
    // Se primeiro item é emoji, retorna como emoji
    if (firstIcon.length <= 4 && !/^[a-zA-Z0-9]/.test(firstIcon)) {
      return { type: 'emoji', value: firstIcon }
    }
    // Caso contrário, assume como nome de ícone Lucide
    return { type: 'lucide', value: firstIcon }
  }

  // Fallback final
  return { type: 'lucide', value: 'help-circle' }
}
