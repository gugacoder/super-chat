/**
 * useAutoScroll Hook
 * Auto-scroll para o final do container quando dependência mudar
 * Apenas faz scroll se usuário estiver perto do fundo (threshold 100px)
 */

import { useRef, useEffect } from 'react'

export function useAutoScroll<T>(dependency: T) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    // Encontrar o parent scrollable (overflow-y-auto)
    const scrollableParent = ref.current.closest('.overflow-y-auto') as HTMLElement
    if (!scrollableParent) {
      // Fallback: usar scrollIntoView
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
      return
    }

    // Verificar se usuário está perto do fundo (threshold 100px)
    const threshold = 100
    const isNearBottom =
      scrollableParent.scrollTop + scrollableParent.clientHeight >=
      scrollableParent.scrollHeight - threshold

    // Só auto-scroll se usuário estiver perto do fundo
    if (isNearBottom) {
      scrollableParent.scrollTop = scrollableParent.scrollHeight
    }
  }, [dependency])

  return ref
}
