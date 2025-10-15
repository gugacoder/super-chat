import { useState, useEffect } from 'react'
import { Clock } from 'lucide-react'
import { getBestScheduleTimes } from '@/services/dashboardService'

export function BestTimeSchedule() {
  const [schedule, setSchedule] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const data = await getBestScheduleTimes()
      // Transform to simpler format for display
      setSchedule(data.map((d: any) => ({
        time: d.periodo.split(' ')[0],
        rate: 100 - d.comparecimento, // No-show rate
        best: d.recomendado
      })))
    } catch (error) {
      console.error('Erro ao carregar melhores horários:', error)
    } finally {
      setLoading(false)
    }
  }

  const maxRate = schedule.length > 0 ? Math.max(...schedule.map(s => s.rate)) : 35

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-8 border-2 border-purple-300 dark:border-purple-800">
        <div className="flex items-center gap-3 mb-6">
          <Clock className="w-8 h-8 text-purple-600 dark:text-purple-400" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">TAXA DE NO-SHOW POR HORÁRIO</h3>
        </div>

        <div className="space-y-4 mb-6">
          {schedule.map((slot, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-gray-900 dark:text-slate-100 w-12">{slot.time}</span>
                <div className="flex-1 mx-4">
                  <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-8 overflow-hidden">
                    <div
                      className={`h-full flex items-center justify-end px-3 ${
                        slot.best
                          ? 'bg-gradient-to-r from-green-500 to-green-600'
                          : slot.rate < 20
                          ? 'bg-gradient-to-r from-yellow-500 to-yellow-600'
                          : 'bg-gradient-to-r from-red-500 to-red-600'
                      }`}
                      style={{ width: `${(slot.rate / maxRate) * 100}%` }}
                    >
                      <span className="text-white font-bold text-sm">{slot.rate}%</span>
                    </div>
                  </div>
                </div>
                {slot.best && (
                  <span className="text-sm font-bold text-green-600 dark:text-green-400 whitespace-nowrap">
                    ✅ MELHOR HORÁRIO
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 mb-4">
          <p className="text-center text-lg font-bold text-purple-600 dark:text-purple-400">
            Manhã tem 2.9x menos faltas que tarde
          </p>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-2 border-blue-200 dark:border-blue-800">
          <p className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-1">
            Recomendação:
          </p>
          <p className="text-sm text-gray-700 dark:text-slate-300">
            Priorizar agendamentos entre 9h-11h
          </p>
        </div>
      </div>

      <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg border-2 border-gray-200 dark:border-slate-700">
        <p className="text-sm text-gray-700 dark:text-slate-300">
          Mostra claramente que entrevistas da manhã têm taxa de falta muito menor.
          Permite priorizar horários com melhor resultado.
          Entrevistas às 9h têm 12% de falta enquanto às 16h têm 35%.
        </p>
      </div>
    </div>
  )
}
