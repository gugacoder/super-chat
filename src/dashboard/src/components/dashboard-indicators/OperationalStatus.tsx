import { useState, useEffect } from 'react'
import { Calendar, AlertTriangle } from 'lucide-react'
import { getOperationalStatus } from '@/services/dashboardService'

export function OperationalStatus() {
  const [status, setStatus] = useState<any>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const data = await getOperationalStatus()
      setStatus(data)
    } catch (error) {
      console.error('Erro ao carregar status operacional:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-xl p-8 border-2 border-orange-300 dark:border-orange-800">
        <div className="flex items-center gap-3 mb-6">
          <Calendar className="w-8 h-8 text-orange-600 dark:text-orange-400" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">STATUS OPERACIONAL (PRÓXIMOS 7 DIAS)</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border-2 border-gray-200 dark:border-slate-700">
            <h4 className="text-sm font-bold text-gray-500 dark:text-slate-400 mb-3">Hoje (Seg 13/10)</h4>
            <ul className="space-y-2 text-gray-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>3 entrevistas agendadas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>8 novos currículos ontem</span>
              </li>
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border-2 border-gray-200 dark:border-slate-700">
            <h4 className="text-sm font-bold text-gray-500 dark:text-slate-400 mb-3">Esta Semana</h4>
            <ul className="space-y-2 text-gray-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>15 entrevistas agendadas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>12 currículos em análise</span>
              </li>
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border-2 border-gray-200 dark:border-slate-700">
            <h4 className="text-sm font-bold text-gray-500 dark:text-slate-400 mb-3">Situação Atual</h4>
            <ul className="space-y-2 text-gray-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>{status.guardioesAtivos || 0} guardiões ativos</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>{status.assistidosAtivos || 0} assistidos ativos</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>{status.escalasHoje || 0} escalas hoje</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-2 border-red-200 dark:border-red-800">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-red-900 dark:text-red-300 mb-1">
                Próxima semana: apenas 3 entrevistas agendadas
              </p>
              <p className="text-sm text-red-700 dark:text-red-400">
                (abaixo da média de 15)
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg border-2 border-gray-200 dark:border-slate-700">
        <p className="text-sm text-gray-700 dark:text-slate-300">
          Mostra o que vai acontecer nos próximos dias e não apenas o que já passou.
          Permite identificar problemas antes de virarem crise.
          Se a próxima semana está vazia de entrevistas, é possível agir com antecedência.
        </p>
      </div>
    </div>
  )
}
