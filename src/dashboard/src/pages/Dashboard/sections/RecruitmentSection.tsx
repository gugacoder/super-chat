/**
 * RecruitmentSection - Seção de métricas de Recrutamento
 * Exibe currículos, entrevistas, taxa de conversão e funil
 */

import { useState, useEffect } from 'react'
import { MetricCard } from '@/components/dashboard/MetricCard'
import { ChartCard } from '@/components/dashboard/ChartCard'
import { DashboardGrid } from '@/components/dashboard/DashboardGrid'
import { FunnelChart } from '@/components/dashboard-indicators/FunnelChart'
import { TimeToHireCard } from '@/components/dashboard-indicators/TimeToHireCard'
import { ChannelPerformance } from '@/components/dashboard-indicators/ChannelPerformance'
import { RecruitmentMetrics } from '@/types/dashboard'
import { FileText, Calendar, TrendingUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useTheme } from '@/contexts/ThemeContext'
import { getCurriculosPorDia } from '@/services/dashboardService'

interface RecruitmentSectionProps {
  metrics: RecruitmentMetrics
}

export function RecruitmentSection({ metrics }: RecruitmentSectionProps) {
  const { theme } = useTheme()
  const [chartData, setChartData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadChartData()
  }, [])

  const loadChartData = async () => {
    try {
      const data = await getCurriculosPorDia()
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
    bar: '#8053BA'
  }

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Recrutamento</h2>

      {/* KPIs Principais */}
      <DashboardGrid columns={3}>
        <MetricCard
          icon={FileText}
          label="Currículos Cadastrados"
          value={metrics.curriculosHoje}
          change={12}
          trend="up"
          colorClass="text-blue-600 dark:text-blue-400"
        />
        <MetricCard
          icon={Calendar}
          label="Entrevistas Agendadas"
          value={metrics.entrevistasAgendadas}
          change={8}
          trend="up"
          colorClass="text-green-600 dark:text-green-400"
        />
        <MetricCard
          icon={TrendingUp}
          label="Taxa de Conversão"
          value={`${metrics.taxaConversao}%`}
          change={5}
          trend="up"
          colorClass="text-purple-600 dark:text-purple-400"
        />
      </DashboardGrid>

      {/* Gráficos e Componentes Indicadores */}
      <DashboardGrid columns={2}>
        <ChartCard title="Currículos por Dia da Semana">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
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
              <Bar dataKey="curriculos" fill={chartColors.bar} radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Funil de Recrutamento">
          <FunnelChart />
        </ChartCard>

        <ChartCard title="Tempo Médio de Contratação">
          <TimeToHireCard />
        </ChartCard>

        <ChartCard title="Performance por Canal">
          <ChannelPerformance />
        </ChartCard>
      </DashboardGrid>
    </div>
  )
}
