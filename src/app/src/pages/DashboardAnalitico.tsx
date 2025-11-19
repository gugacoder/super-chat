import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { ProblemSolutionBlock } from '@/components/ProblemSolutionBlock'
import { StatsCard } from '@/components/StatsCard'
import { FunnelChart } from '@/components/dashboard-indicators/FunnelChart'
import { KPITable } from '@/components/dashboard-indicators/KPITable'
import { TimelineChart } from '@/components/dashboard-indicators/TimelineChart'
import { NoShowCard } from '@/components/dashboard-indicators/NoShowCard'
import { TimeToHireCard } from '@/components/dashboard-indicators/TimeToHireCard'
import { ChannelPerformance } from '@/components/dashboard-indicators/ChannelPerformance'
import { BestTimeSchedule } from '@/components/dashboard-indicators/BestTimeSchedule'
import { CandidateReactivation } from '@/components/dashboard-indicators/CandidateReactivation'
import { OperationalStatus } from '@/components/dashboard-indicators/OperationalStatus'
import { SmartAlerts } from '@/components/dashboard-indicators/SmartAlerts'
import { RefreshCw, Lock } from 'lucide-react'

export function DashboardAnalitico() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Hero
        subtitle="FASE 1 - QUICK WIN"
        title="Dashboard Analítico"
        description="10 indicadores críticos atualizados a cada 6 horas. Decisões baseadas em dados reais, não em intuição."
        gradient
      />

      <Section background="white">
        <ProblemSolutionBlock
          problem="A operação acontece no escuro. Não há métricas consolidadas. Impossível identificar gargalos no processo seletivo. Decisões são baseadas em intuição, não em dados. Não há como medir se ações estão funcionando."
          solution="Dashboard web com 10 indicadores críticos, atualizado automaticamente a cada 6 horas. Visualização clara de funil de recrutamento, taxa de no-show, performance por canal e alertas inteligentes."
        />
      </Section>

      <Section
        title="10 Indicadores Críticos"
        subtitle="MÉTRICAS QUE IMPORTAM"
        background="gradient"
      >
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Indicador 1: Funil de Recrutamento */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">1</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Funil de Recrutamento</h3>
            </div>
            <FunnelChart />
          </div>

          {/* Indicador 2: KPIs do Mês */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">2</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">KPIs do Mês</h3>
            </div>
            <KPITable />
          </div>

          {/* Indicador 3: Evolução Temporal */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">3</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Evolução Temporal</h3>
            </div>
            <TimelineChart />
          </div>

          {/* Indicador 4: Taxa de No-Show */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">4</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Taxa de No-Show</h3>
            </div>
            <NoShowCard />
          </div>

          {/* Indicador 5: Tempo Médio de Contratação */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">5</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Tempo Médio de Contratação</h3>
            </div>
            <TimeToHireCard />
          </div>

          {/* Indicador 6: Performance por Canal */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">6</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Performance por Canal</h3>
            </div>
            <ChannelPerformance />
          </div>

          {/* Indicador 7: Melhor Horário para Entrevistas */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">7</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Melhor Horário para Entrevistas</h3>
            </div>
            <BestTimeSchedule />
          </div>

          {/* Indicador 8: Candidatos para Reativar */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">8</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Candidatos para Reativar</h3>
            </div>
            <CandidateReactivation />
          </div>

          {/* Indicador 9: Status Operacional */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">9</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Status Operacional</h3>
            </div>
            <OperationalStatus />
          </div>

          {/* Indicador 10: Alertas Inteligentes */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">10</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Alertas Inteligentes</h3>
            </div>
            <SmartAlerts />
          </div>
        </div>
      </Section>

      <Section
        title="O que muda"
        subtitle="ANTES VS DEPOIS"
        background="white"
      >
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-gradient-to-r from-red-50 to-green-50 dark:from-red-900/20 dark:to-green-900/20 rounded-xl p-6 border-2 border-gray-200 dark:border-slate-700">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-red-700 dark:text-red-400 mb-2">ANTES:</p>
                <p className="text-gray-700 dark:text-slate-300">"Acho que Instagram funciona melhor"</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-green-700 dark:text-green-400 mb-2">DEPOIS:</p>
                <p className="text-gray-700 dark:text-slate-300">"Instagram: 9%, Facebook: 7.1% → investir mais em Instagram"</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-green-50 dark:from-red-900/20 dark:to-green-900/20 rounded-xl p-6 border-2 border-gray-200 dark:border-slate-700">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-red-700 dark:text-red-400 mb-2">ANTES:</p>
                <p className="text-gray-700 dark:text-slate-300">"Muita gente falta na entrevista"</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-green-700 dark:text-green-400 mb-2">DEPOIS:</p>
                <p className="text-gray-700 dark:text-slate-300">"28% de no-show, acima dos 18% normal → implementar lembretes"</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-green-50 dark:from-red-900/20 dark:to-green-900/20 rounded-xl p-6 border-2 border-gray-200 dark:border-slate-700">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-red-700 dark:text-red-400 mb-2">ANTES:</p>
                <p className="text-gray-700 dark:text-slate-300">"Não lembro quem estava aprovado"</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-green-700 dark:text-green-400 mb-2">DEPOIS:</p>
                <p className="text-gray-700 dark:text-slate-300">"15 candidatos prontos, Maria Silva há 45 dias"</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Resultados"
        subtitle="IMPACTO MENSURÁVEL"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StatsCard
            value="100%"
            label="Visibilidade da operação"
            trend="Antes: 0% (sem métricas)"
          />
          <StatsCard
            value="80%+"
            label="Decisões baseadas em dados"
            trend="Antes: 20-30%"
          />
        </div>
      </Section>

      <Section
        title="Como Funciona a Atualização"
        subtitle="AUTOMÁTICO E TRANSPARENTE"
        background="white"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-8 border-2 border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-primary rounded-lg p-3">
                <RefreshCw className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">
                  Sincronização Automática a cada 6 horas
                </h3>
                <p className="text-gray-700 dark:text-slate-300 leading-relaxed">
                  O sistema sincroniza dados automaticamente a cada 6 horas. Puxa informações de currículos cadastrados,
                  entrevistas realizadas e contratações efetivadas. Calcula todas as métricas e atualiza os indicadores.
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <p className="text-gray-700 dark:text-slate-300">Puxa dados da API PrimeCare</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <p className="text-gray-700 dark:text-slate-300">Calcula métricas e indicadores automaticamente</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <p className="text-gray-700 dark:text-slate-300">Atualiza visualizações em tempo real</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <p className="text-gray-700 dark:text-slate-300">Identifica anomalias e gera alertas inteligentes</p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border-2 border-green-200 dark:border-green-800">
              <p className="text-center text-green-900 dark:text-green-300 font-semibold">
                A equipe apenas abre o navegador e vê os números atualizados. Nenhuma ação manual necessária.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Acesso"
        subtitle="SEGURO E MULTI-DISPOSITIVO"
        background="gray"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-8 border-2 border-purple-200 dark:border-purple-800">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-primary rounded-lg p-3">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">
                  Dashboard acessível de qualquer dispositivo
                </h3>
                <p className="text-gray-700 dark:text-slate-300 leading-relaxed">
                  Dashboard web acessível de qualquer dispositivo: computador, tablet ou celular.
                  Interface responsiva que se adapta a qualquer tamanho de tela.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="bg-white dark:bg-slate-800 rounded-lg p-6 text-center">
                <div className="text-4xl mb-3">💻</div>
                <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-2">Desktop</h4>
                <p className="text-sm text-gray-600 dark:text-slate-400">Visualização completa com todos os detalhes</p>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-lg p-6 text-center">
                <div className="text-4xl mb-3">📱</div>
                <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-2">Mobile</h4>
                <p className="text-sm text-gray-600 dark:text-slate-400">Acesso rápido aos indicadores principais</p>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-lg p-6 text-center">
                <div className="text-4xl mb-3">🔐</div>
                <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-2">Seguro</h4>
                <p className="text-sm text-gray-600 dark:text-slate-400">Login com usuário e senha</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
              <p className="text-center text-gray-700 dark:text-slate-300">
                <span className="font-bold">Conformidade LGPD:</span> Todos os dados são criptografados e acessados
                apenas por usuários autorizados com credenciais válidas.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section background="white" className="text-center">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">Depende de:</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              API PrimeCare: /api/curriculos, /api/entrevistas, /api/funcionarios
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              Rastreabilidade currículo→entrevista→funcionário
            </span>
          </div>
        </div>
      </Section>
    </div>
  )
}
