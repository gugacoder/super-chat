import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { ProblemSolutionBlock } from '@/components/ProblemSolutionBlock'
import { StatsCard } from '@/components/StatsCard'
import { BarChart3, TrendingUp, AlertCircle, Target } from 'lucide-react'

export function DashboardAnalitico() {
  return (
    <div className="min-h-screen bg-white">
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {[
            {
              title: 'Funil de Recrutamento',
              description: 'Currículos → Entrevistas → Contratações. Taxa de conversão em cada etapa.',
              color: 'from-blue-50 to-indigo-50 border-blue-200'
            },
            {
              title: 'Tempo Médio de Contratação',
              description: 'Atual: 6.2 dias | Meta: 2 dias (48h) | Status: 54% acima da meta',
              color: 'from-red-50 to-orange-50 border-red-200'
            },
            {
              title: 'Taxa de No-Show',
              description: 'Esta semana: 28% | Meta: <18% | Detalhes: 28 entrevistas, 8 faltas',
              color: 'from-yellow-50 to-amber-50 border-yellow-200'
            },
            {
              title: 'Performance por Canal',
              description: 'Instagram: 9.0% | Facebook: 7.1% | Indicação: 9.1% + custo por candidato',
              color: 'from-green-50 to-emerald-50 border-green-200'
            },
            {
              title: 'Melhor Horário para Entrevistas',
              description: '09h: 12% no-show [Melhor] | 16h: 35% no-show | Insight: Manhã 2.9x melhor',
              color: 'from-purple-50 to-pink-50 border-purple-200'
            },
            {
              title: 'Candidatos para Reativar',
              description: '15 candidatos aprovados há mais de 30 dias. Acionar via WhatsApp.',
              color: 'from-indigo-50 to-blue-50 border-indigo-200'
            },
            {
              title: 'Evolução Temporal (6 meses)',
              description: 'Gráfico de linha mostrando tendências de currículos, entrevistas e contratações',
              color: 'from-teal-50 to-cyan-50 border-teal-200'
            },
            {
              title: 'KPIs do Mês',
              description: 'Currículos: 142 (+15% vs set) | Entrevistas: 68 (+8%) | Contratações: 12 (-5%)',
              color: 'from-gray-50 to-slate-50 border-gray-200'
            },
            {
              title: 'Status Operacional',
              description: 'Hoje: 3 entrevistas agendadas | Esta semana: 15 | Próxima: 3 (ALERTA: baixo)',
              color: 'from-orange-50 to-red-50 border-orange-200'
            },
            {
              title: 'Alertas Inteligentes',
              description: '🔴 No-show 28% (normal: 18%) | 🟡 12 candidatos 30+ dias | 🔵 Instagram +27%',
              color: 'from-violet-50 to-purple-50 border-violet-200'
            }
          ].map((indicator, i) => (
            <div key={i} className={`bg-gradient-to-br ${indicator.color} rounded-xl p-6 border-2 hover:shadow-lg transition-shadow`}>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">{i + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">{indicator.title}</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">{indicator.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="O que muda"
        subtitle="ANTES VS DEPOIS"
        background="white"
      >
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-gradient-to-r from-red-50 to-green-50 rounded-xl p-6 border-2 border-gray-200">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-red-700 mb-2">ANTES:</p>
                <p className="text-gray-700">"Acho que Instagram funciona melhor"</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-green-700 mb-2">DEPOIS:</p>
                <p className="text-gray-700">"Instagram: 9%, Facebook: 7.1% → investir mais em Instagram"</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-green-50 rounded-xl p-6 border-2 border-gray-200">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-red-700 mb-2">ANTES:</p>
                <p className="text-gray-700">"Muita gente falta na entrevista"</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-green-700 mb-2">DEPOIS:</p>
                <p className="text-gray-700">"28% de no-show, acima dos 18% normal → implementar lembretes"</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-green-50 rounded-xl p-6 border-2 border-gray-200">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-red-700 mb-2">ANTES:</p>
                <p className="text-gray-700">"Não lembro quem estava aprovado"</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-green-700 mb-2">DEPOIS:</p>
                <p className="text-gray-700">"15 candidatos prontos, Maria Silva há 45 dias"</p>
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

      <Section background="white" className="text-center">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Depende de:</h3>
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
