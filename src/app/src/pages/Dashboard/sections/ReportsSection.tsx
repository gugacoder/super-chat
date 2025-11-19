/**
 * ReportsSection - Seção de métricas de Relatórios
 * Exibe relatórios enviados, aprovação automática e aguardando revisão
 */

import { useState, useEffect } from 'react'
import { MetricCard } from '@/components/dashboard/MetricCard'
import { ChartCard } from '@/components/dashboard/ChartCard'
import { DashboardGrid } from '@/components/dashboard/DashboardGrid'
import { KPITable } from '@/components/dashboard-indicators/KPITable'
import { SmartAlerts } from '@/components/dashboard-indicators/SmartAlerts'
import { ReportsMetrics } from '@/types/dashboard'
import { Send, CheckCircle, Clock } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useTheme } from '@/contexts/ThemeContext'
import { getRelatoriosPorSemana } from '@/services/dashboardService'

interface ReportsSectionProps {
  metrics: ReportsMetrics
}

export function ReportsSection({ metrics }: ReportsSectionProps) {
  const { theme } = useTheme()
  const [chartData, setChartData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadChartData()
  }, [])

  const loadChartData = async () => {
    try {
      const data = await getRelatoriosPorSemana()
      setChartData(data)
    } catch (error) {
      console.error('Erro ao carregar dados do gráfico:', error)
    } finally {
      setLoading(false)
    }
  }

  const chartColors = {
    grid: theme === 'dark' ? '#334155' : '#e5e7eb',
    text: theme === 'dark' ? '#94a3b8' : '#6b7280',
    line1: '#8053BA',
    line2: '#10b981'
  }

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Relatórios</h2>

      {/* KPIs Principais */}
      <DashboardGrid columns={3}>
        <MetricCard
          icon={Send}
          label="Relatórios Enviados"
          value={`${metrics.enviadosHoje} / ${metrics.totalEsperados}`}
          change={3}
          trend="up"
          colorClass="text-blue-600 dark:text-blue-400"
        />
        <MetricCard
          icon={CheckCircle}
          label="Aprovação Automática"
          value={`${metrics.aprovacaoAutomatica}%`}
          change={2}
          trend="up"
          colorClass="text-green-600 dark:text-green-400"
        />
        <MetricCard
          icon={Clock}
          label="Aguardando Revisão"
          value={metrics.aguardandoRevisao}
          colorClass="text-orange-600 dark:text-orange-400"
        />
      </DashboardGrid>

      {/* Gráficos e Componentes Indicadores */}
      <DashboardGrid columns={2}>
        <ChartCard title="Relatórios por Semana">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="name" stroke={chartColors.text} />
              <YAxis stroke={chartColors.text} />
              <Tooltip
                contentStyle={{
                  backgroundColor: theme === 'dark' ? '#1e293b' : 'white',
                  border: `1px solid ${chartColors.grid}`,
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="enviados" stroke={chartColors.line1} strokeWidth={2} name="Enviados" />
              <Line type="monotone" dataKey="esperados" stroke={chartColors.line2} strokeWidth={2} name="Esperados" strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="KPIs de Qualidade">
          <KPITable />
        </ChartCard>

        <ChartCard title="Alertas Inteligentes">
          <SmartAlerts />
        </ChartCard>
      </DashboardGrid>
    </div>
  )
}
