/**
 * useAutoScroll Hook
 * Auto-scroll para o final do container quando dependência mudar
 */

import { useRef, useEffect } from 'react'

export function useAutoScroll<T>(dependency: T) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
    }
  }, [dependency])

  return ref
}
