// src/components/queue/TimerBadge.tsx

import { Clock, AlertCircle } from 'lucide-react'
import { useCountdown } from '@/hooks/useCountdown'

interface TimerBadgeProps {
  deadline: Date
  showIcon?: boolean
}

/**
 * Badge com countdown e indicação visual de urgência
 */
export function TimerBadge({ deadline, showIcon = true }: TimerBadgeProps) {
  const countdown = useCountdown(deadline)

  // Configuração de cor baseada em urgência
  const urgencyConfig = {
    expired: {
      className: 'bg-gray-100 text-gray-700 dark:bg-surface-base/30 dark:text-gray-400',
      icon: Clock,
    },
    critical: {
      className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 animate-pulse',
      icon: AlertCircle,
    },
    warning: {
      className: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      icon: Clock,
    },
    normal: {
      className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      icon: Clock,
    },
  }

  const config = urgencyConfig[countdown.urgency]
  const Icon = config.icon

  // Formatar tempo
  const formatTime = (): string => {
    if (countdown.urgency === 'expired') {
      return 'Expirado'
    }

    const { days, hours, minutes, seconds } = countdown

    if (days > 0) {
      return `${days}d ${hours}h`
    }

    if (hours > 0) {
      return `${hours}h ${minutes}m`
    }

    if (minutes > 0) {
      return `${minutes}m ${seconds}s`
    }

    return `${seconds}s`
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}
    >
      {showIcon && <Icon className="w-3.5 h-3.5" />}
      {formatTime()}
    </span>
  )
}
