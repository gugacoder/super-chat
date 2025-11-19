import { useState, useEffect } from 'react'
import { getRecruitmentTimeline } from '@/services/dashboardService'

export function TimelineChart() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const timeline = await getRecruitmentTimeline()
      setData(timeline)
    } catch (error) {
      console.error('Erro ao carregar timeline:', error)
    } finally {
      setLoading(false)
    }
  }

  const months = data.map(d => d.name)
  const curriculos = data.map(d => d.curriculos)
  const entrevistas = data.map(d => d.entrevistas)
  const contratacoes = data.map(d => d.contratacoes)
  const maxValue = curriculos.length > 0 ? Math.max(...curriculos) : 180

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-gray-200 dark:border-slate-700">
        <div className="relative h-64">
          {/* Grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between">
            {[200, 150, 100, 50, 0].map((value) => (
              <div key={value} className="flex items-center">
                <span className="text-xs text-gray-500 dark:text-slate-400 w-8">{value}</span>
                <div className="flex-1 border-t border-gray-200 dark:border-slate-700"></div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="absolute inset-0 pl-10 pt-2 pb-8">
            <div className="relative h-full flex items-end justify-between gap-4">
              {months.map((month, index) => {
                const currHeight = (curriculos[index] / maxValue) * 100
                const entrHeight = (entrevistas[index] / maxValue) * 100
                const contrHeight = (contratacoes[index] / maxValue) * 100

                return (
                  <div key={month} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div className="relative w-full flex justify-center gap-1">
                      <div
                        className="w-2 bg-blue-500 rounded-t transition-all hover:opacity-80 cursor-pointer"
                        style={{ height: `${currHeight}%` }}
                        title={`Currículos: ${curriculos[index]}`}
                      />
                      <div
                        className="w-2 bg-purple-500 rounded-t transition-all hover:opacity-80 cursor-pointer"
                        style={{ height: `${entrHeight}%` }}
                        title={`Entrevistas: ${entrevistas[index]}`}
                      />
                      <div
                        className="w-2 bg-green-500 rounded-t transition-all hover:opacity-80 cursor-pointer"
                        style={{ height: `${contrHeight}%` }}
                        title={`Contratações: ${contratacoes[index]}`}
                      />
                    </div>
                    <span className="text-xs text-gray-600 dark:text-slate-400 mt-2">{month}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-6 mt-4 pt-4 border-t border-gray-200 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-slate-300">Currículos</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-slate-300">Entrevistas</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-slate-300">Contratações</span>
          </div>
        </div>
      </div>

      <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg border-2 border-gray-200 dark:border-slate-700">
        <p className="text-sm text-gray-700 dark:text-slate-300">
          Permite identificar padrões sazonais. Se sempre cai em julho, é possível planejar com antecedência.
          Mostra se investimentos em marketing estão gerando resultado ao longo do tempo.
        </p>
      </div>
    </div>
  )
}
