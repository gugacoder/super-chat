import { AlertCircle, AlertTriangle, Info } from 'lucide-react'

export function SmartAlerts() {
  const alerts = [
    {
      level: 'critical',
      icon: AlertCircle,
      color: 'red',
      title: 'CRÍTICO',
      message: 'Taxa de no-show subiu para 28% (normal: 18%)',
      action: 'Verificar se lembretes estão sendo enviados'
    },
    {
      level: 'warning',
      icon: AlertTriangle,
      color: 'yellow',
      title: 'ATENÇÃO',
      message: '12 candidatos aprovados há mais de 30 dias sem acionamento',
      action: 'Revisar lista e reativar candidatos'
    },
    {
      level: 'info',
      icon: Info,
      color: 'blue',
      title: 'INSIGHT',
      message: 'Instagram com desempenho 27% melhor que Facebook',
      action: 'Considerar realocar budget de marketing'
    }
  ]

  const colorMap = {
    red: {
      bg: 'bg-red-50 dark:bg-red-900/20',
      border: 'border-red-300 dark:border-red-800',
      icon: 'text-red-600 dark:text-red-400',
      badge: 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-400',
      text: 'text-red-900 dark:text-red-300'
    },
    yellow: {
      bg: 'bg-yellow-50 dark:bg-yellow-900/20',
      border: 'border-yellow-300 dark:border-yellow-800',
      icon: 'text-yellow-600 dark:text-yellow-400',
      badge: 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-400',
      text: 'text-yellow-900 dark:text-yellow-300'
    },
    blue: {
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      border: 'border-blue-300 dark:border-blue-800',
      icon: 'text-blue-600 dark:text-blue-400',
      badge: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400',
      text: 'text-blue-900 dark:text-blue-300'
    }
  }

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 rounded-xl p-8 border-2 border-violet-300 dark:border-violet-800">
        <div className="flex items-center gap-3 mb-6">
          <AlertCircle className="w-8 h-8 text-violet-600 dark:text-violet-400" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">ALERTAS ATIVOS (3)</h3>
        </div>

        <div className="space-y-4">
          {alerts.map((alert, index) => {
            const colors = colorMap[alert.color as keyof typeof colorMap]
            const Icon = alert.icon

            return (
              <div
                key={index}
                className={`${colors.bg} rounded-xl p-6 border-2 ${colors.border}`}
              >
                <div className="flex items-start gap-4">
                  <Icon className={`w-6 h-6 ${colors.icon} flex-shrink-0 mt-1`} />
                  <div className="flex-1">
                    <div className={`inline-block px-3 py-1 ${colors.badge} rounded-full text-sm font-bold mb-3`}>
                      {alert.level === 'critical' ? '🔴' : alert.level === 'warning' ? '🟡' : '🔵'} {alert.title}
                    </div>
                    <p className={`font-semibold ${colors.text} mb-2`}>
                      {alert.message}
                    </p>
                    <p className="text-sm text-gray-700 dark:text-slate-300">
                      <span className="font-semibold">Ação:</span> {alert.action}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg border-2 border-gray-200 dark:border-slate-700">
        <p className="text-sm text-gray-700 dark:text-slate-300">
          Sistema identifica automaticamente anomalias e problemas.
          Cada alerta inclui uma ação recomendada.
          Alertas são classificados por criticidade: vermelho para crítico, amarelo para atenção, azul para insights.
        </p>
      </div>
    </div>
  )
}
