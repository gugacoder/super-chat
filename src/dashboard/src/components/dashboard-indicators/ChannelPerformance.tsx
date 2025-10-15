import { Instagram, Facebook, Users } from 'lucide-react'

export function ChannelPerformance() {
  const channels = [
    {
      name: 'Instagram',
      icon: Instagram,
      candidates: 89,
      hires: 8,
      rate: 9.0,
      cost: 12.50,
      best: true,
      color: 'from-pink-500 to-purple-500'
    },
    {
      name: 'Facebook',
      icon: Facebook,
      candidates: 42,
      hires: 3,
      rate: 7.1,
      cost: 18.30,
      best: false,
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Indicação',
      icon: Users,
      candidates: 11,
      hires: 1,
      rate: 9.1,
      cost: 0,
      best: false,
      color: 'from-green-500 to-emerald-500'
    }
  ]

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        {channels.map((channel, index) => (
          <div
            key={index}
            className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-gray-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${channel.color} flex items-center justify-center`}>
                  <channel.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100">{channel.name}</h4>
              </div>
              {channel.best && (
                <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-400 rounded-full text-sm font-bold">
                  🥇 MELHOR
                </span>
              )}
            </div>

            <div className="mb-4">
              <p className="text-gray-700 dark:text-slate-300 mb-2">
                {channel.candidates} candidatos → {channel.hires} contratações
              </p>
              <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-6 overflow-hidden">
                <div
                  className={`bg-gradient-to-r ${channel.color} h-full flex items-center justify-end px-3`}
                  style={{ width: `${channel.rate * 10}%` }}
                >
                  <span className="text-white font-bold text-sm">{channel.rate}%</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-600 dark:text-slate-400">
              Custo{channel.cost === 0 ? '' : ' estimado'}:
              <span className="font-bold text-gray-900 dark:text-slate-100 ml-1">
                R$ {channel.cost.toFixed(2)}{channel.cost > 0 && '/candidato'}
              </span>
            </p>
          </div>
        ))}
      </div>

      <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg border-2 border-gray-200 dark:border-slate-700">
        <p className="text-sm text-gray-700 dark:text-slate-300">
          Mostra qual canal traz mais candidatos e qual tem melhor taxa de conversão.
          Inclui custo estimado por candidato quando aplicável.
          Permite decidir onde investir budget de marketing com base em dados concretos.
        </p>
      </div>
    </div>
  )
}
