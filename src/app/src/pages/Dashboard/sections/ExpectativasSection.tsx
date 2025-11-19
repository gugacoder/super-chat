/**
 * ExpectativasSection - Seção de métricas de Expectativas/Ponto
 * Exibe adesão, distribuição de níveis e notificações
 */

import { useState, useEffect } from 'react'
import { MetricCard } from '@/components/dashboard/MetricCard'
import { ChartCard } from '@/components/dashboard/ChartCard'
import { DashboardGrid } from '@/components/dashboard/DashboardGrid'
import { ExpectativasMetrics } from '@/types/dashboard'
import { CheckCircle2, AlertTriangle, Bell, TrendingUp } from 'lucide-react'
import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { useTheme } from '@/contexts/ThemeContext'
import { getAdesaoPorMomento, getEvolucaoAdesao } from '@/services/dashboardService'

interface ExpectativasSectionProps {
  metrics: ExpectativasMetrics
}

export function ExpectativasSection({ metrics }: ExpectativasSectionProps) {
  const { theme } = useTheme()
  const [adesaoPorMomento, setAdesaoPorMomento] = useState<any[]>([])
  const [evolucaoAdesao, setEvolucaoAdesao] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadChartData()
  }, [])

  const loadChartData = async () => {
    try {
      const [adesao, evolucao] = await Promise.all([
        getAdesaoPorMomento(),
        getEvolucaoAdesao()
      ])
      setAdesaoPorMomento(adesao)
      setEvolucaoAdesao(evolucao)
    } catch (error) {
      console.error('Erro ao carregar dados dos gráficos:', error)
    } finally {
      setLoading(false)
    }
  }

  const chartColors = {
    grid: theme === 'dark' ? '#334155' : '#e5e7eb',
    text: theme === 'dark' ? '#94a3b8' : '#6b7280',
    bar: '#8053BA',
    line1: '#10b981',
    line2: '#ef4444',
    verde: '#10b981',
    amarelo: '#f59e0b',
    vermelho: '#ef4444'
  }

  // Dados para PieChart de distribuição de níveis
  const distribuicaoData = [
    { name: 'Verde (0-10%)', value: metrics.distribuicaoNiveis.verde, color: chartColors.verde },
    { name: 'Amarelo (11-50%)', value: metrics.distribuicaoNiveis.amarelo, color: chartColors.amarelo },
    { name: 'Vermelho (51-100%)', value: metrics.distribuicaoNiveis.vermelho, color: chartColors.vermelho }
  ]

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Expectativas</h2>

      {/* KPIs Principais */}
      <DashboardGrid columns={4}>
        <MetricCard
          icon={CheckCircle2}
          label="Registros Realizados"
          value={`${metrics.registrosRealizados} / ${metrics.registrosEsperados}`}
          change={2}
          trend="up"
          colorClass="text-green-600 dark:text-green-400"
        />
        <MetricCard
          icon={TrendingUp}
          label="Taxa de Adesão"
          value={`${metrics.adesaoPct}%`}
          change={1}
          trend="up"
          colorClass="text-blue-600 dark:text-blue-400"
        />
        <MetricCard
          icon={AlertTriangle}
          label="Em Risco de Perder Prêmio"
          value={metrics.emRisco}
          colorClass="text-red-600 dark:text-red-400"
        />
        <MetricCard
          icon={Bell}
          label="Notificações Enviadas"
          value={metrics.notificacoesEnviadas}
          change={5}
          trend="up"
          colorClass="text-purple-600 dark:text-purple-400"
        />
      </DashboardGrid>

      {/* Gráficos e Visualizações */}
      <DashboardGrid columns={2}>
        <ChartCard title="Distribuição de Níveis">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={distribuicaoData}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={(entry) => `${entry.name}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {distribuicaoData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: theme === 'dark' ? '#1e293b' : 'white',
                  border: `1px solid ${chartColors.grid}`,
                  borderRadius: '8px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Adesão por Momento do Dia">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={adesaoPorMomento}>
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
              <Bar dataKey="adesao" fill={chartColors.bar} radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Evolução Semanal de Adesão">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={evolucaoAdesao}>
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
              <Line type="monotone" dataKey="adesao" stroke={chartColors.line1} strokeWidth={2} name="Adesão %" />
              <Line type="monotone" dataKey="emRisco" stroke={chartColors.line2} strokeWidth={2} name="Em Risco" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Taxa de Resposta a Notificações">
          <div className="flex flex-col items-center justify-center h-[250px] gap-4">
            <div className="text-6xl font-bold text-purple-600 dark:text-purple-400">
              {metrics.taxaRespostaNotificacoes}%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              dos guardiões respondem às notificações
            </div>
            <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-4 overflow-hidden">
              <div
                className="bg-purple-600 dark:bg-purple-400 h-4 transition-all duration-300"
                style={{ width: `${metrics.taxaRespostaNotificacoes}%` }}
              />
            </div>
          </div>
        </ChartCard>
      </DashboardGrid>
    </div>
  )
}
