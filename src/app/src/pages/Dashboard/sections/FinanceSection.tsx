/**
 * FinanceSection - Seção de métricas Financeiras com Insights de IA
 * Exibe faturamento, inadimplência, churn, alertas inteligentes e rentabilidade
 */

import { useState, useEffect } from 'react'
import { MetricCard } from '@/components/dashboard/MetricCard'
import { ChartCard } from '@/components/dashboard/ChartCard'
import { DashboardGrid } from '@/components/dashboard/DashboardGrid'
import { FinanceMetrics } from '@/types/dashboard'
import { DollarSign, AlertCircle, TrendingDown, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import {
  BarChart, Bar, Line, ComposedChart,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area
} from 'recharts'
import { useTheme } from '@/contexts/ThemeContext'
import {
  getSmartAlerts,
  getContractRentability,
  getFaturamentoEvolucao,
  getFluxoCaixaPrevisao,
  getInadimplenciaPorFaixa
} from '@/services/dashboardService'

interface FinanceSectionProps {
  metrics: FinanceMetrics
}

export function FinanceSection({ metrics }: FinanceSectionProps) {
  const { theme } = useTheme()
  const [smartAlerts, setSmartAlerts] = useState<any[]>([])
  const [contractRentability, setContractRentability] = useState<any[]>([])
  const [faturamentoEvolucao, setFaturamentoEvolucao] = useState<any[]>([])
  const [fluxoCaixaPrevisao, setFluxoCaixaPrevisao] = useState<any[]>([])
  const [inadimplenciaPorFaixa, setInadimplenciaPorFaixa] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadChartData()
  }, [])

  const loadChartData = async () => {
    try {
      const [alerts, rentability, faturamento, fluxo, inadimplencia] = await Promise.all([
        getSmartAlerts(),
        getContractRentability(),
        getFaturamentoEvolucao(),
        getFluxoCaixaPrevisao(),
        getInadimplenciaPorFaixa()
      ])
      setSmartAlerts(alerts)
      setContractRentability(rentability)
      setFaturamentoEvolucao(faturamento)
      setFluxoCaixaPrevisao(fluxo)
      setInadimplenciaPorFaixa(inadimplencia)
    } catch (error) {
      console.error('Erro ao carregar dados dos gráficos:', error)
    } finally {
      setLoading(false)
    }
  }

  const chartColors = {
    grid: theme === 'dark' ? '#334155' : '#e5e7eb',
    text: theme === 'dark' ? '#94a3b8' : '#6b7280',
    faturamento: '#8053BA',
    meta: '#10b981',
    custo: '#ef4444',
    recebimentos: '#10b981',
    pagamentos: '#ef4444',
    saldo: '#3b82f6',
    critical: '#ef4444',
    warning: '#f59e0b',
    healthy: '#10b981'
  }

  // Formatar valores em BRL
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }

  // Atingimento de meta
  const metaAtingimento = ((metrics.faturamentoMensal / metrics.metaFaturamento) * 100).toFixed(1)

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Financeiro - Insights com IA</h2>

      {/* KPIs Principais */}
      <DashboardGrid columns={4}>
        <MetricCard
          icon={DollarSign}
          label="Faturamento Mensal"
          value={formatCurrency(metrics.faturamentoMensal)}
          change={Number(metaAtingimento) - 100}
          trend={metrics.faturamentoMensal >= metrics.metaFaturamento ? 'up' : 'down'}
          colorClass="text-green-600 dark:text-green-400"
        />
        <MetricCard
          icon={AlertCircle}
          label="Inadimplência"
          value={`${metrics.inadimplenciaPct}%`}
          change={-2}
          trend="up"
          colorClass="text-red-600 dark:text-red-400"
        />
        <MetricCard
          icon={TrendingDown}
          label="Taxa de Churn"
          value={`${metrics.taxaChurn}%`}
          change={0.5}
          trend="down"
          colorClass="text-orange-600 dark:text-orange-400"
        />
        <MetricCard
          icon={Target}
          label="Margem Líquida"
          value={`${metrics.margemLiquida}%`}
          change={1.2}
          trend="up"
          colorClass="text-blue-600 dark:text-blue-400"
        />
      </DashboardGrid>

      {/* Alertas Inteligentes - Destaque */}
      <ChartCard title="🤖 Alertas Inteligentes - Ações Prioritárias">
        <div className="space-y-3">
          {smartAlerts.slice(0, 5).map((alert) => {
            const colorMap: Record<string, string> = {
              critical: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
              warning: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800',
              opportunity: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
            }
            const bgColor = colorMap[alert.type] || colorMap['warning']

            const iconMap: Record<string, string> = {
              critical: '🔴',
              warning: '🟡',
              opportunity: '🟢'
            }
            const icon = iconMap[alert.type] || iconMap['warning']

            return (
              <div key={alert.id} className={`p-4 rounded-lg border ${bgColor}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{icon}</span>
                      <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                        {alert.category}
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-slate-100 mb-1">
                      {alert.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {alert.description}
                    </p>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="font-semibold text-green-600 dark:text-green-400">
                        Impacto: {formatCurrency(alert.impact)}
                      </span>
                      <span className="text-gray-500">•</span>
                      <span className="text-gray-700 dark:text-gray-300">
                        💡 {alert.action}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </ChartCard>

      {/* Gráficos Principais */}
      <DashboardGrid columns={2}>
        {/* Evolução do Faturamento */}
        <ChartCard title="Evolução de Faturamento vs Meta">
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={faturamentoEvolucao}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="name" stroke={chartColors.text} />
              <YAxis stroke={chartColors.text} />
              <Tooltip
                contentStyle={{
                  backgroundColor: theme === 'dark' ? '#1e293b' : 'white',
                  border: `1px solid ${chartColors.grid}`,
                  borderRadius: '8px'
                }}
                formatter={(value: number) => formatCurrency(value)}
              />
              <Legend />
              <Area type="monotone" dataKey="custo" fill={chartColors.custo} fillOpacity={0.1} stroke="none" name="Custo" />
              <Bar dataKey="faturamento" fill={chartColors.faturamento} radius={[8, 8, 0, 0]} name="Faturamento" />
              <Line type="monotone" dataKey="meta" stroke={chartColors.meta} strokeWidth={2} strokeDasharray="5 5" name="Meta" />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Previsão Fluxo de Caixa */}
        <ChartCard title="Previsão de Fluxo de Caixa (4 semanas)">
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={fluxoCaixaPrevisao}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="name" stroke={chartColors.text} />
              <YAxis stroke={chartColors.text} />
              <Tooltip
                contentStyle={{
                  backgroundColor: theme === 'dark' ? '#1e293b' : 'white',
                  border: `1px solid ${chartColors.grid}`,
                  borderRadius: '8px'
                }}
                formatter={(value: number) => formatCurrency(value)}
              />
              <Legend />
              <Bar dataKey="recebimentos" fill={chartColors.recebimentos} radius={[8, 8, 0, 0]} name="Recebimentos" />
              <Bar dataKey="pagamentos" fill={chartColors.pagamentos} radius={[8, 8, 0, 0]} name="Pagamentos" />
              <Line type="monotone" dataKey="saldo" stroke={chartColors.saldo} strokeWidth={3} name="Saldo" />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Inadimplência por Faixa */}
        <ChartCard title="Inadimplência por Faixa de Atraso">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={inadimplenciaPorFaixa}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="name" stroke={chartColors.text} />
              <YAxis stroke={chartColors.text} />
              <Tooltip
                contentStyle={{
                  backgroundColor: theme === 'dark' ? '#1e293b' : 'white',
                  border: `1px solid ${chartColors.grid}`,
                  borderRadius: '8px'
                }}
                formatter={(value: number, name: string) => {
                  if (name === 'valor') return formatCurrency(value)
                  return `${value} clientes`
                }}
              />
              <Legend />
              <Bar dataKey="valor" fill={chartColors.custo} radius={[8, 8, 0, 0]} name="Valor" />
              <Bar dataKey="clientes" fill={chartColors.warning} radius={[8, 8, 0, 0]} name="Clientes" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Indicadores de Fluxo */}
        <ChartCard title="Indicadores de Fluxo de Caixa">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="flex items-center gap-3">
                <ArrowUpRight className="w-8 h-8 text-green-600 dark:text-green-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Recebimentos Previstos</p>
                  <p className="text-xl font-bold text-green-600 dark:text-green-400">
                    {formatCurrency(metrics.recebimentosPrevistos)}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <div className="flex items-center gap-3">
                <ArrowDownRight className="w-8 h-8 text-red-600 dark:text-red-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Pagamentos Previstos</p>
                  <p className="text-xl font-bold text-red-600 dark:text-red-400">
                    {formatCurrency(metrics.pagamentosPrevistos)}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-2 border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-3">
                <Target className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Fluxo de Caixa Líquido</p>
                  <p className={`text-2xl font-bold ${metrics.fluxoCaixaLiquido >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {formatCurrency(metrics.fluxoCaixaLiquido)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ChartCard>
      </DashboardGrid>

      {/* Tabela de Rentabilidade por Contrato */}
      <ChartCard title="Rentabilidade por Contrato - Top 10">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b-2 border-gray-200 dark:border-slate-700">
              <tr className="text-left">
                <th className="pb-3 font-semibold text-gray-700 dark:text-gray-300">Cliente</th>
                <th className="pb-3 font-semibold text-gray-700 dark:text-gray-300 text-right">Receita</th>
                <th className="pb-3 font-semibold text-gray-700 dark:text-gray-300 text-right">Custo</th>
                <th className="pb-3 font-semibold text-gray-700 dark:text-gray-300 text-right">Margem</th>
                <th className="pb-3 font-semibold text-gray-700 dark:text-gray-300 text-right">Margem %</th>
                <th className="pb-3 font-semibold text-gray-700 dark:text-gray-300 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {contractRentability.map((contract) => (
                <tr key={contract.id} className="border-b border-gray-100 dark:border-slate-800">
                  <td className="py-3 text-gray-900 dark:text-slate-100">{contract.clientName}</td>
                  <td className="py-3 text-right text-gray-700 dark:text-gray-300">
                    {formatCurrency(contract.revenue)}
                  </td>
                  <td className="py-3 text-right text-gray-700 dark:text-gray-300">
                    {formatCurrency(contract.cost)}
                  </td>
                  <td className="py-3 text-right font-semibold text-gray-900 dark:text-slate-100">
                    {formatCurrency(contract.margin)}
                  </td>
                  <td className="py-3 text-right font-semibold">
                    <span className={
                      contract.status === 'critical' ? 'text-red-600 dark:text-red-400' :
                      contract.status === 'warning' ? 'text-yellow-600 dark:text-yellow-400' :
                      'text-green-600 dark:text-green-400'
                    }>
                      {contract.marginPct.toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-3 text-center">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      contract.status === 'critical' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                      contract.status === 'warning' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' :
                      'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    }`}>
                      {contract.status === 'critical' ? '🔴 Crítico' :
                       contract.status === 'warning' ? '🟡 Atenção' :
                       '🟢 Saudável'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  )
}
