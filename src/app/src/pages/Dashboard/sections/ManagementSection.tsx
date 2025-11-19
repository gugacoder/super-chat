/**
 * ManagementSection - Seção de Ferramentas de Gestão
 * Exibe cards de acesso rápido às ferramentas administrativas e de gestão
 */

import { DashboardGrid } from '@/components/dashboard/DashboardGrid'
import { QueueAccessCard } from '@/components/dashboard/QueueAccessCard'
import { ChatAccessCard } from '@/components/dashboard/ChatAccessCard'

export function ManagementSection() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-2">
          Gestão e Administração
        </h2>
        <p className="text-gray-600 dark:text-slate-400">
          Ferramentas de gestão e controle operacional
        </p>
      </div>

      {/* Cards de Acesso */}
      <DashboardGrid columns={3}>
        <QueueAccessCard />
        <ChatAccessCard />

        {/* Futuros cards podem ser adicionados aqui:
          - Card de Relatórios Gerenciais
          - Card de Configurações do Sistema
          - Card de Auditoria
          - etc.
        */}
      </DashboardGrid>
    </div>
  )
}
