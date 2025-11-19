// src/hooks/useCountdown.ts

import { useState, useEffect } from 'react'

export type UrgencyStatus = 'expired' | 'critical' | 'warning' | 'normal'

export interface CountdownTime {
  days: number
  hours: number
  minutes: number
  seconds: number
  totalSeconds: number
  urgency: UrgencyStatus
}

/**
 * Hook para countdown timer com status de urgência
 *
 * @param deadline - Data/hora limite
 * @returns Objeto com tempo restante e status de urgência
 */
export function useCountdown(deadline: Date): CountdownTime {
  const [timeRemaining, setTimeRemaining] = useState<CountdownTime>(() =>
    calculateTimeRemaining(deadline)
  )

  useEffect(() => {
    // Atualizar a cada segundo
    const interval = setInterval(() => {
      setTimeRemaining(calculateTimeRemaining(deadline))
    }, 1000)

    return () => clearInterval(interval)
  }, [deadline])

  return timeRemaining
}

/**
 * Calcula tempo restante e status de urgência
 */
function calculateTimeRemaining(deadline: Date): CountdownTime {
  const now = Date.now()
  const deadlineTime = deadline.getTime()
  const diffMs = deadlineTime - now

  // Se já expirou
  if (diffMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalSeconds: 0,
      urgency: 'expired',
    }
  }

  // Calcular componentes de tempo
  const totalSeconds = Math.floor(diffMs / 1000)
  const days = Math.floor(totalSeconds / (24 * 60 * 60))
  const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60))
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60)
  const seconds = totalSeconds % 60

  // Determinar urgência
  let urgency: UrgencyStatus = 'normal'

  if (totalSeconds <= 15 * 60) {
    // Menos de 15 minutos = crítico
    urgency = 'critical'
  } else if (totalSeconds <= 60 * 60) {
    // Menos de 1 hora = aviso
    urgency = 'warning'
  }

  return {
    days,
    hours,
    minutes,
    seconds,
    totalSeconds,
    urgency,
  }
}
