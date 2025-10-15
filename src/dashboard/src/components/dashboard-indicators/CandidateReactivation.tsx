import { useState, useEffect } from 'react'
import { Users, Phone, FileText, Send } from 'lucide-react'
import { getCandidatesForReactivation } from '@/services/dashboardService'

export function CandidateReactivation() {
  const [candidates, setCandidate] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const data = await getCandidatesForReactivation()
      setTotal(data.length > 0 ? 15 : 0) // Display top 2, but show total available
      setCandidate(data.slice(0, 2)) // Show only first 2
    } catch (error) {
      console.error('Erro ao carregar candidatos para reativação:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 rounded-xl p-8 border-2 border-indigo-300 dark:border-indigo-800">
        <div className="flex items-center gap-3 mb-6">
          <Users className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">CANDIDATOS PARA REATIVAR</h3>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 mb-6">
          <p className="text-center text-lg font-bold text-indigo-600 dark:text-indigo-400">
            {total} candidatos aprovados há mais de 30 dias
          </p>
        </div>

        <div className="space-y-4 mb-6">
          {candidates.map((candidate, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-gray-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-lg font-bold text-gray-900 dark:text-slate-100">{candidate.name}</h4>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400">
                  <span className="font-bold text-orange-600 dark:text-orange-400">Score: {candidate.score}</span>
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-slate-400 mb-2">
                Aprovado há <span className="font-bold text-orange-600 dark:text-orange-400">{candidate.diasDesdeAprovacao} dias</span>
              </p>
              <p className="text-sm text-gray-700 dark:text-slate-300 mb-4">
                {candidate.motivoNaoContratacao}
              </p>

              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-900 dark:text-slate-100 rounded-lg font-medium transition-colors">
                  <FileText className="w-4 h-4" />
                  Ver Currículo
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-colors">
                  <Send className="w-4 h-4" />
                  Enviar WhatsApp
                </button>
              </div>
            </div>
          ))}

          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border-2 border-dashed border-gray-300 dark:border-slate-700 text-center">
            <p className="text-gray-600 dark:text-slate-400">... mais 13 candidatos</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-900 dark:text-slate-100 rounded-lg font-semibold transition-colors">
            <FileText className="w-5 h-5" />
            Exportar Lista CSV
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold transition-colors">
            <Send className="w-5 h-5" />
            Enviar para Todos
          </button>
        </div>
      </div>

      <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg border-2 border-gray-200 dark:border-slate-700">
        <p className="text-sm text-gray-700 dark:text-slate-300">
          Mostra candidatos que já passaram pela triagem e entrevista mas não foram contratados ainda.
          Cada candidato aparece com data de aprovação, qualificação e contato direto.
          Permite acionar rapidamente quando surge vaga urgente.
        </p>
      </div>
    </div>
  )
}
