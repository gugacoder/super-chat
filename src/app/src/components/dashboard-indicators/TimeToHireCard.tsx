import { useState, useEffect } from 'react'
import { Clock } from 'lucide-react'
import { getTimeToHireData } from '@/services/dashboardService'

export function TimeToHireCard() {
  const [hires, setHires] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const data = await getTimeToHireData()
      setHires(data.map((h: any) => h.days))
    } catch (error) {
      console.error('Erro ao carregar dados de time to hire:', error)
    } finally {
      setLoading(false)
    }
  }

  const avg = hires.length > 0 ? (hires.reduce((a, b) => a + b, 0) / hires.length).toFixed(1) : '0'

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-xl p-8 border-2 border-red-300 dark:border-red-800">
        <div className="flex items-center gap-3 mb-6">
          <Clock className="w-8 h-8 text-red-600 dark:text-red-400" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">TEMPO MÉDIO DE CONTRATAÇÃO</h3>
        </div>

        <div className="text-center mb-8">
          <p className="text-6xl font-bold text-red-600 dark:text-red-400 mb-2">{avg} dias</p>
        </div>

        <div className="relative mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-600 dark:text-slate-400">0d</span>
            <span className="text-xs text-gray-600 dark:text-slate-400">2d</span>
            <span className="text-xs text-gray-600 dark:text-slate-400">4d</span>
            <span className="text-xs text-gray-600 dark:text-slate-400">6d</span>
            <span className="text-xs text-gray-600 dark:text-slate-400">8d</span>
          </div>

          <div className="relative h-4 bg-gradient-to-r from-green-200 via-yellow-200 to-red-200 dark:from-green-900/40 dark:via-yellow-900/40 dark:to-red-900/40 rounded-full">
            {/* Meta marker */}
            <div className="absolute top-0 bottom-0" style={{ left: '25%' }}>
              <div className="w-0.5 h-full bg-green-600 dark:bg-green-400"></div>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-semibold text-green-600 dark:text-green-400 whitespace-nowrap">
                🎯 Meta (2d)
              </div>
            </div>

            {/* Atual marker */}
            <div className="absolute top-0 bottom-0" style={{ left: '77.5%' }}>
              <div className="w-0.5 h-full bg-red-600 dark:bg-red-400"></div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-semibold text-red-600 dark:text-red-400 whitespace-nowrap">
                📍 Atual (6.2d)
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 mb-6">
          <p className="text-center text-lg font-bold text-red-600 dark:text-red-400">
            54% acima da meta
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg p-4">
          <p className="text-sm font-semibold text-gray-700 dark:text-slate-300 mb-3">
            Últimas 10 contratações:
          </p>
          <div className="flex flex-wrap gap-2">
            {hires.map((days, index) => (
              <span
                key={index}
                className={`px-3 py-1 rounded-full text-sm font-bold ${
                  days <= 2
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400'
                    : days <= 4
                    ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400'
                    : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'
                }`}
              >
                {days}d
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg border-2 border-gray-200 dark:border-slate-700">
        <p className="text-sm text-gray-700 dark:text-slate-300">
          Mostra se a meta crítica de 48 horas está sendo cumprida. Lista as últimas contratações
          para identificar quais demoraram muito. Permite tomar ações específicas quando o tempo está muito acima da meta.
        </p>
      </div>
    </div>
  )
}
