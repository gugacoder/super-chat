import { useState, useEffect } from 'react'
import { AlertCircle } from 'lucide-react'
import { getNoShowData } from '@/services/dashboardService'

export function NoShowCard() {
  const [data, setData] = useState({ percentual: 0, noShows: 0, comparecimentos: 0, total: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const noShowData = await getNoShowData()
      setData(noShowData)
    } catch (error) {
      console.error('Erro ao carregar dados de no-show:', error)
    } finally {
      setLoading(false)
    }
  }

  const isAboveTarget = data.percentual > 18

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl p-8 border-2 border-yellow-300 dark:border-yellow-800">
        <div className="flex items-center gap-3 mb-6">
          <AlertCircle className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">TAXA DE NO-SHOW</h3>
        </div>

        <div className="text-center mb-6">
          <p className="text-6xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">{data.percentual}%</p>
          <p className="text-sm text-gray-600 dark:text-slate-400">(Últimos 30 dias)</p>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center py-2 border-b border-gray-300 dark:border-slate-700">
            <span className="text-gray-700 dark:text-slate-300">Entrevistas agendadas:</span>
            <span className="font-bold text-gray-900 dark:text-slate-100">{data.total}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-300 dark:border-slate-700">
            <span className="text-gray-700 dark:text-slate-300">Faltas:</span>
            <span className="font-bold text-red-600 dark:text-red-400">{data.noShows}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-gray-700 dark:text-slate-300">Realizadas:</span>
            <span className="font-bold text-green-600 dark:text-green-400">{data.comparecimentos}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-700 dark:text-slate-300">Meta:</span>
            <span className="text-lg font-bold text-green-600 dark:text-green-400">&lt;18%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-700 dark:text-slate-300">Status:</span>
            <span className={`text-lg font-bold ${isAboveTarget ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
              {isAboveTarget ? 'ACIMA DA META' : 'DENTRO DA META'}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg border-2 border-gray-200 dark:border-slate-700">
        <p className="text-sm text-gray-700 dark:text-slate-300">
          Medidor claro da taxa de faltas. Permite medir impacto de ações como lembretes automáticos.
          Se implementar lembretes e a taxa cair de 28% para 15%, é possível confirmar que funcionou.
        </p>
      </div>
    </div>
  )
}
