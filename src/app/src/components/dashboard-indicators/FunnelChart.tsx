import { useState, useEffect } from 'react'
import { getFunnelStages } from '@/services/dashboardService'

export function FunnelChart() {
  const [stages, setStages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const data = await getFunnelStages()
      // Map to component format
      setStages([
        { label: 'Currículos Cadastrados', value: data[0]?.count || 0, percentage: data[0]?.percentage || 100, width: 100 },
        { label: 'Entrevistas Realizadas', value: data[2]?.count || 0, percentage: data[2]?.percentage || 0, width: data[2]?.percentage || 0 },
        { label: 'Contratações Efetivadas', value: data[4]?.count || 0, percentage: data[4]?.percentage || 0, width: data[4]?.percentage || 0 }
      ])
    } catch (error) {
      console.error('Erro ao carregar funil:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {stages.map((stage, index) => (
        <div key={index} className="space-y-2">
          <div className="flex justify-between items-baseline">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-slate-100">{stage.label}</h4>
            <span className="text-2xl font-bold text-primary">{stage.value.toLocaleString()}</span>
          </div>

          <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-8 overflow-hidden">
            <div
              className="bg-gradient-to-r from-primary to-primary/80 h-full flex items-center justify-end px-4 transition-all duration-500"
              style={{ width: `${stage.width}%` }}
            >
              <span className="text-white font-bold text-sm">{stage.width}%</span>
            </div>
          </div>

          {index < stages.length - 1 && (
            <div className="flex items-center gap-2 pl-4 text-sm text-gray-600 dark:text-slate-400">
              <span className="text-lg">↓</span>
              <span className="font-medium">{stages[index + 1].percentage}% converteram</span>
            </div>
          )}
        </div>
      ))}

      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-2 border-blue-200 dark:border-blue-800">
        <p className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-1">
          Taxa de Conversão Final: 3.7%
        </p>
        <p className="text-sm text-gray-700 dark:text-slate-300">
          Permite identificar exatamente em qual etapa os candidatos estão saindo do processo.
          Se 77% dos candidatos não chegam à entrevista, o problema está na triagem ou no contato inicial.
        </p>
      </div>
    </div>
  )
}
