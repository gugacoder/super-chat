/**
 * useAutoScroll Hook
 * Auto-scroll inteligente para o final do container quando dependência mudar
 * Detecta se usuário está no fundo e expõe controle manual
 *
 * Dois thresholds separados:
 * - autoScrollThreshold (50px): para manter auto-scroll durante streaming
 * - buttonThreshold (400px): para mostrar/esconder o botão de scroll
 *
 * forceScrollTrigger: quando muda, força scroll para o bottom independente da posição
 */

import { useRef, useEffect, useState, useCallback } from 'react'

interface UseAutoScrollOptions {
  autoScrollThreshold?: number  // Threshold para auto-scroll (default: 50px)
  buttonThreshold?: number      // Threshold para mostrar botão (default: 400px)
  forceScrollTrigger?: number   // Quando muda, força scroll para o bottom
}

export function useAutoScroll<T>(
  dependency: T,
  options: UseAutoScrollOptions = {}
) {
  const { autoScrollThreshold = 50, buttonThreshold = 400, forceScrollTrigger } = options

  const ref = useRef<HTMLDivElement>(null)
  const [isNearBottom, setIsNearBottom] = useState(true)       // Para auto-scroll (< 50px)
  const [showScrollButton, setShowScrollButton] = useState(false)  // Para mostrar botão (>= 400px)
  const isAutoScrolling = useRef(false)
  const prevForceScrollTrigger = useRef(forceScrollTrigger)

  // Função para calcular distância do fundo
  const getDistanceFromBottom = useCallback((scrollableParent: HTMLElement) => {
    return scrollableParent.scrollHeight - scrollableParent.scrollTop - scrollableParent.clientHeight
  }, [])

  // Função para rolar até o fundo manualmente
  const scrollToBottom = useCallback(() => {
    if (!ref.current) return

    const scrollableParent = ref.current.closest('.overflow-y-auto') as HTMLElement
    if (!scrollableParent) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
      return
    }

    scrollableParent.scrollTo({
      top: scrollableParent.scrollHeight,
      behavior: 'smooth'
    })
  }, [])

  // Listener de scroll para atualizar estados
  useEffect(() => {
    if (!ref.current) return

    const scrollableParent = ref.current.closest('.overflow-y-auto') as HTMLElement
    if (!scrollableParent) return

    const handleScroll = () => {
      // Ignorar scroll programático
      if (isAutoScrolling.current) return

      const distance = getDistanceFromBottom(scrollableParent)

      // Para auto-scroll: se está perto do bottom (< 50px)
      setIsNearBottom(distance < autoScrollThreshold)

      // Para mostrar botão: >= 400px mostra, < 400px não mostra
      setShowScrollButton(distance >= buttonThreshold)
    }

    scrollableParent.addEventListener('scroll', handleScroll, { passive: true })

    // Check inicial
    handleScroll()

    return () => {
      scrollableParent.removeEventListener('scroll', handleScroll)
    }
  }, [getDistanceFromBottom, autoScrollThreshold, buttonThreshold])

  // Auto-scroll quando dependência muda (APENAS se está perto do bottom)
  useEffect(() => {
    if (!ref.current || !isNearBottom) return

    const scrollableParent = ref.current.closest('.overflow-y-auto') as HTMLElement
    if (!scrollableParent) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
      return
    }

    // Usar requestAnimationFrame para suavizar durante streaming
    requestAnimationFrame(() => {
      isAutoScrolling.current = true
      scrollableParent.scrollTop = scrollableParent.scrollHeight

      // Reset flag
      setTimeout(() => {
        isAutoScrolling.current = false
      }, 100)
    })
  }, [dependency, isNearBottom])

  // Force scroll quando forceScrollTrigger muda (independente da posição atual)
  useEffect(() => {
    if (forceScrollTrigger === undefined) return
    if (prevForceScrollTrigger.current === forceScrollTrigger) return

    prevForceScrollTrigger.current = forceScrollTrigger

    if (!ref.current) return

    const scrollableParent = ref.current.closest('.overflow-y-auto') as HTMLElement
    if (!scrollableParent) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
      return
    }

    // Forçar scroll para o bottom imediatamente
    requestAnimationFrame(() => {
      isAutoScrolling.current = true
      scrollableParent.scrollTo({
        top: scrollableParent.scrollHeight,
        behavior: 'smooth'
      })

      // Atualizar estado para que o auto-scroll continue funcionando
      setIsNearBottom(true)
      setShowScrollButton(false)

      // Reset flag após a animação
      setTimeout(() => {
        isAutoScrolling.current = false
      }, 300)
    })
  }, [forceScrollTrigger])

  return { ref, isAtBottom: !showScrollButton, scrollToBottom }
}
