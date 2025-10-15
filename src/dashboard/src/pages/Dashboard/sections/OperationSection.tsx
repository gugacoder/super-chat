/**
 * OperationSection - Seção de métricas Operacionais
 * Exibe guardiões ativos, assistidos, escalas e em risco
 */

import { MetricCard } from '@/components/dashboard/MetricCard'
import { ChartCard } from '@/components/dashboard/ChartCard'
import { DashboardGrid } from '@/components/dashboard/DashboardGrid'
import { OperationalStatus } from '@/components/dashboard-indicators/OperationalStatus'
import { NoShowCard } from '@/components/dashboard-indicators/NoShowCard'
import { BestTimeSchedule } from '@/components/dashboard-indicators/BestTimeSchedule'
import { OperationMetrics } from '@/types/dashboard'
import { Users, Heart, CalendarDays, AlertTriangle } from 'lucide-react'

interface OperationSectionProps {
  metrics: OperationMetrics
}

export function OperationSection({ metrics }: OperationSectionProps) {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Operação</h2>

      {/* Componentes Indicadores */}
      <DashboardGrid columns={3}>
        <ChartCard title="Principais KPIs">
          <div className="flex flex-col gap-4 w-full">
            <MetricCard
              icon={Users}
              label="Guardiões Ativos"
              value={metrics.guardioesAtivos}
              change={4}
              trend="up"
              colorClass="text-blue-600 dark:text-blue-400"
            />
            <MetricCard
              icon={Heart}
              label="Assistidos Ativos"
              value={metrics.assistidosAtivos}
              change={2}
              trend="up"
              colorClass="text-pink-600 dark:text-pink-400"
            />
            <MetricCard
              icon={CalendarDays}
              label="Escalas Hoje"
              value={metrics.escalasHoje}
              colorClass="text-green-600 dark:text-green-400"
            />
            <MetricCard
              icon={AlertTriangle}
              label="Em Risco de Perder Prêmio"
              value={metrics.emRisco}
              colorClass="text-red-600 dark:text-red-400"
            />
          </div>
        </ChartCard>

        <ChartCard title="Taxa de No-Show">
          <NoShowCard />
        </ChartCard>

        <ChartCard title="Melhores Horários para Agendar">
          <BestTimeSchedule />
        </ChartCard>
      </DashboardGrid>
      

      {/* Componentes Indicadores */}
      <DashboardGrid columns={1}>
        <ChartCard title="Status Operacional">
          <OperationalStatus />
        </ChartCard>
      </DashboardGrid>
    </div>
  )
}
