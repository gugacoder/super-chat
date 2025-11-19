import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { ProblemSolutionBlock } from '@/components/ProblemSolutionBlock'
import { ProcessStep } from '@/components/ProcessStep'
import { StatsCard } from '@/components/StatsCard'
import { Search, Brain, Bell, Award } from 'lucide-react'

export function MatchingInteligenteCandidatoAssistido() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Hero
        subtitle="FASE 2 - OTIMIZAÇÃO"
        title="Matching Inteligente Candidato-Assistido"
        description="Sistema que analisa todos os 4.487 candidatos em 2-5 minutos e retorna os 5 melhores com score e explicação."
        gradient
      />

      <Section background="white">
        <ProblemSolutionBlock
          problem="Base com 4.487 currículos + anos de histórico subutilizada. Responsável gasta 2-4 horas procurando candidato adequado por caso. Seleção baseada em memória limitada e intuição. Impossível comparar 4.487 candidatos manualmente."
          solution="Sistema que analisa todos os 4.487 candidatos em 2-5 minutos (background) e retorna os 5 melhores com score (0-100%) e explicação humanizada do porquê cada um é boa escolha."
        />
      </Section>

      <Section
        title="Como Funciona"
        subtitle="4 FASES"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto">
          <ProcessStep
            number={1}
            icon={Search}
            title="Solicitação (5 minutos)"
            description="Responsável preenche formulário simples com dados do assistido e clica [Buscar Candidatos]"
          >
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
              <p className="font-semibold text-gray-900 dark:text-slate-100 mb-3">Formulário:</p>
              <ul className="space-y-2 text-gray-700 dark:text-slate-300">
                <li>• Nome do assistido</li>
                <li>• Idade, região</li>
                <li>• Condição de saúde (Alzheimer, Parkinson, Diabetes...)</li>
                <li>• Necessidades (medicação, curativos, sondas)</li>
                <li>• Horário (diurno/noturno/12h/24h)</li>
              </ul>
              <div className="mt-4 bg-primary/10 dark:bg-primary-light/10 rounded-lg p-4 border border-primary/20 dark:border-primary-light/20">
                <p className="text-gray-700 dark:text-slate-300 italic">
                  "Estamos analisando 4.487 candidatos. Isso leva 2-5 minutos. Te avisamos quando estiver pronto! 📱"
                </p>
              </div>
            </div>
          </ProcessStep>

          <ProcessStep
            number={2}
            icon={Brain}
            title="Processamento (2-5 min, background)"
            description="Sistema trabalha em background: filtra por critérios eliminatórios → calcula score com 6 critérios → gera explicação humanizada → rankeia top 5"
          >
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
              <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-4">Score (0-100%):</h4>
              <div className="space-y-2 text-gray-700 dark:text-slate-300">
                <p><strong>30%</strong> Experiência relevante (anos com a condição, NPS)</p>
                <p><strong>20%</strong> Proximidade geográfica (≤3km = máximo)</p>
                <p><strong>15%</strong> Disponibilidade horário (imediato = máximo)</p>
                <p><strong>15%</strong> Habilidades técnicas (% que possui)</p>
                <p><strong>10%</strong> Histórico de sucesso (taxa permanência)</p>
                <p><strong>10%</strong> Soft Skills (empatia, paciência)</p>
              </div>
            </div>
          </ProcessStep>

          <ProcessStep
            number={3}
            icon={Bell}
            title="Notificação"
            description="WhatsApp + Dashboard notificam quando análise está pronta"
          >
            <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-2 border-green-200 dark:border-green-800">
              <p className="text-gray-800 dark:text-slate-200">
                📱 "✅ Match pronto!<br/><br/>
                Encontramos os melhores candidatos para Dona Maria Silva (Alzheimer, Centro, 24h)<br/><br/>
                Top 5 candidatos com score 87%+<br/>
                [Ver Resultados]"
              </p>
            </div>
          </ProcessStep>

          <ProcessStep
            number={4}
            icon={Award}
            title="Resultados"
            description="Sistema apresenta os 5 melhores candidatos com score, explicação humanizada e breakdown detalhado"
            isLast
          >
            <div className="space-y-6">
              {/* Candidato #1 */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border-2 border-green-200 dark:border-green-800 shadow-lg">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900 dark:text-slate-100">#1 Maria Santos</h4>
                    <p className="text-gray-600 dark:text-slate-400">📍 2.1km (Centro) • 💼 8 anos experiência</p>
                    <p className="text-gray-600 dark:text-slate-400">📞 (32) 99999-1234 • ✅ Disponível hoje</p>
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-bold text-green-600">94%</p>
                    <p className="text-yellow-500 text-2xl">⭐⭐⭐</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="font-semibold text-green-700 mb-2">✅ POR QUE É BOA ESCOLHA:</p>
                  <ul className="space-y-1 text-gray-700">
                    <li>• 3 anos cuidando de Alzheimer (NPS 9.2)</li>
                    <li>• Mora a 2km, chega em 10min em emergência</li>
                    <li>• Disponível plantão 24h (início imediato)</li>
                    <li>• Alta empatia e paciência (entrevista 2023)</li>
                    <li>• Sabe administrar medicação oral e injetável</li>
                  </ul>
                </div>

                <div className="mb-4">
                  <p className="font-semibold text-orange-700 dark:text-orange-400 mb-2">⚠️ PONTOS DE ATENÇÃO:</p>
                  <p className="text-gray-600 dark:text-slate-400">• Nenhum</p>
                </div>

                <div className="flex gap-3">
                  <button className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition">
                    Ver Currículo
                  </button>
                  <button className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition">
                    ACIONAR
                  </button>
                </div>
              </div>

              {/* Candidato #2 */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border-2 border-blue-200 dark:border-blue-800 shadow-lg">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900 dark:text-slate-100">#2 João Oliveira</h4>
                    <p className="text-gray-600 dark:text-slate-400">📍 5.3km (São Mateus) • 💼 5 anos experiência</p>
                    <p className="text-gray-600 dark:text-slate-400">📞 (32) 98888-5678 • ✅ Disponível amanhã</p>
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-bold text-blue-600">87%</p>
                    <p className="text-yellow-500 text-2xl">⭐⭐</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="font-semibold text-green-700 dark:text-green-400 mb-2">✅ POR QUE É BOA ESCOLHA:</p>
                  <ul className="space-y-1 text-gray-700 dark:text-slate-300">
                    <li>• 18 meses com demência (NPS 8.7)</li>
                    <li>• Certificado Cuidador de Idosos (2023)</li>
                    <li>• Proativo e comunicativo</li>
                    <li>• 12 matches anteriores, taxa sucesso 83%</li>
                  </ul>
                </div>

                <div className="mb-4">
                  <p className="font-semibold text-orange-700 dark:text-orange-400 mb-2">⚠️ PONTOS DE ATENÇÃO:</p>
                  <ul className="space-y-1 text-gray-600 dark:text-slate-400">
                    <li>• Mora 5km (15min de carro, depende trânsito)</li>
                    <li>• Experiência com Alzheimer mais curta (18m)</li>
                  </ul>
                </div>

                <div className="flex gap-3">
                  <button className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition">
                    Ver Currículo
                  </button>
                  <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
                    ACIONAR
                  </button>
                </div>
              </div>
            </div>
          </ProcessStep>
        </div>
      </Section>

      <Section
        title="Casos de Uso"
        subtitle="EXEMPLOS REAIS"
        background="white"
      >
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-6 border-2 border-red-200 dark:border-red-800">
            <p className="font-bold text-red-900 dark:text-red-300 mb-3">Caso 1 - Urgente</p>
            <p className="text-gray-700 dark:text-slate-300 text-sm">
              Cliente liga às 9h → Match pronto às 9h08 → Candidato acionado às 9h12 → No local às 10h30
            </p>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border-2 border-blue-200 dark:border-blue-800">
            <p className="font-bold text-blue-900 dark:text-blue-300 mb-3">Caso 2 - Múltiplos</p>
            <p className="text-gray-700 dark:text-slate-300 text-sm">
              3 matches solicitados de uma vez → Todos prontos em 5-6 minutos
            </p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-2 border-green-200 dark:border-green-800">
            <p className="font-bold text-green-900 dark:text-green-300 mb-3">Caso 3 - Preventivo</p>
            <p className="text-gray-700 dark:text-slate-300 text-sm">
              Solicita na sexta para segunda → Segunda o match já está pronto
            </p>
          </div>
        </div>
      </Section>

      <Section
        title="Resultados"
        subtitle="IMPACTO MENSURÁVEL"
        background="gradient"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatsCard
            value="15min"
            label="Tempo para encontrar candidato"
            trend="Antes: 2-4h"
          />
          <StatsCard
            value="75%"
            label="Taxa aceitação 1º candidato (meta)"
            trend="6 meses"
          />
          <StatsCard
            value="95%"
            label="Cumprimento meta 48h (meta)"
            trend="6 meses"
          />
        </div>
      </Section>

      <Section background="white" className="text-center">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">Depende de:</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              API PrimeCare: /api/curriculos, /api/funcionarios
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              Memória de Entrevista (soft skills)
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              Histórico de matches anteriores
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              GPT-4 ou Claude (agente com tools)
            </span>
          </div>
        </div>
      </Section>
    </div>
  )
}
