import { TrendingUp, TrendingDown } from 'lucide-react'

export function KPITable() {
  const kpis = [
    { label: 'CURRÍCULOS', value: 142, trend: 15, positive: true },
    { label: 'ENTREVISTAS', value: 68, trend: 8, positive: true },
    { label: 'CONTRATAÇÕES', value: 12, trend: -5, positive: false },
    { label: 'CONVERSÃO', value: '8.5%', trend: -2, positive: false }
  ]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <div key={index} className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-gray-200 dark:border-slate-700 hover:shadow-lg transition-shadow">
            <p className="text-xs font-bold text-gray-500 dark:text-slate-400 mb-2">{kpi.label}</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-2">{kpi.value}</p>
            <div className={`flex items-center gap-1 text-sm font-semibold ${kpi.positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {kpi.positive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span>{Math.abs(kpi.trend)}% {kpi.positive ? '↑' : '↓'}</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">vs set/25</p>
          </div>
        ))}
      </div>

      <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg border-2 border-gray-200 dark:border-slate-700">
        <p className="text-sm text-gray-700 dark:text-slate-300">
          Cada número mostra se está melhorando ou piorando em relação ao mês anterior.
          Permite identificar problemas emergentes rapidamente. Se contratações caíram 5%,
          é possível tomar ações corretivas no mesmo mês.
        </p>
      </div>
    </div>
  )
}
