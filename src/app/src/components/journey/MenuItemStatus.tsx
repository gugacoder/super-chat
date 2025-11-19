// components/journey/MenuItemStatus.tsx
/**
 * Ícone de Status do Item de Menu
 *
 * Exibe um ícone indicando o status de uma página na jornada:
 * - ✓ Verde: Página visitada
 * - 📍 Azul pulsante: Página atual
 * - ⚪ Cinza: Página não visitada
 *
 * Props:
 * - pageId: ID do step na jornada (ex: "fundacao-proposta")
 * - isCurrent: Se é a página atualmente exibida
 */

import { Check, Circle, MapPin } from 'lucide-react'
import { useJourneyProgress } from '@/hooks/useJourneyProgress'

interface MenuItemStatusProps {
  /** ID do step na jornada */
  pageId: string

  /** Se esta é a página atualmente exibida */
  isCurrent: boolean
}

export function MenuItemStatus({ pageId, isCurrent }: MenuItemStatusProps) {
  const { isPageVisited } = useJourneyProgress()
  const visited = isPageVisited(pageId)

  // Página atual: ícone azul pulsante
  if (isCurrent) {
    return (
      <MapPin
        className="w-4 h-4 text-blue-600 dark:text-blue-400 animate-pulse"
        aria-label="Página atual"
      />
    )
  }

  // Página visitada: check verde
  if (visited) {
    return (
      <Check
        className="w-4 h-4 text-green-600 dark:text-green-400"
        aria-label="Página visitada"
      />
    )
  }

  // Página não visitada: círculo cinza
  return (
    <Circle
      className="w-4 h-4 text-gray-300 dark:text-slate-600"
      aria-label="Página não visitada"
    />
  )
}
