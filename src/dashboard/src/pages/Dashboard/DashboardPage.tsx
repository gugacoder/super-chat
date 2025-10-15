/**
 * DashboardPage - Página principal do módulo Dashboard
 * Exibe métricas e KPIs em tempo real das soluções de automação
 */

import { useState } from 'react'
import { DashboardFilters } from '@/components/dashboard/DashboardFilters'
import { RecruitmentSection } from './sections/RecruitmentSection'
import { ReportsSection } from './sections/ReportsSection'
import { OperationSection } from './sections/OperationSection'
import { PeriodFilter, SolutionFilter } from '@/types/dashboard'
import {
  getRecruitmentMetrics,
  getReportsMetrics,
  getOperationMetrics
} from '@/services/mockDashboardData'

export function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodFilter>('hoje')
  const [selectedSolution, setSelectedSolution] = useState<SolutionFilter>('todas')

  // Buscar dados mockados baseado no período selecionado
  const recruitmentMetrics = getRecruitmentMetrics(selectedPeriod)
  const reportsMetrics = getReportsMetrics(selectedPeriod)
  const operationMetrics = getOperationMetrics()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-slate-100 mb-2">
            Dashboard Analítico
          </h1>
          <p className="text-gray-600 dark:text-slate-400">
            Métricas e KPIs em tempo real das soluções de automação
          </p>
        </div>

        {/* Filtros */}
        <DashboardFilters
          selectedPeriod={selectedPeriod}
          selectedSolution={selectedSolution}
          onPeriodChange={setSelectedPeriod}
          onSolutionChange={setSelectedSolution}
        />

        {/* Seções */}
        <div className="space-y-12">
          {/* Mostrar seções baseado no filtro de solução */}
          {(selectedSolution === 'todas' || selectedSolution === 'recrutamento') && (
            <RecruitmentSection metrics={recruitmentMetrics} />
          )}

          {(selectedSolution === 'todas' || selectedSolution === 'relatorios') && (
            <ReportsSection metrics={reportsMetrics} />
          )}

          {(selectedSolution === 'todas') && (
            <OperationSection metrics={operationMetrics} />
          )}
        </div>
      </div>
    </div>
  )
}
