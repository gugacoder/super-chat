import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { ProblemSolutionBlock } from '@/components/ProblemSolutionBlock'
import { StatsCard } from '@/components/StatsCard'
import { MessageSquare, Lightbulb, TrendingUp } from 'lucide-react'

export function ChatAnaliticoComIA() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        subtitle="FASE 2 - OTIMIZAÇÃO"
        title="Chat Analítico com IA"
        description="Análises complexas em 30-60 segundos. IA responde perguntas em linguagem natural e sugere insights proativos."
        gradient
      />

      <Section background="white">
        <ProblemSolutionBlock
          problem="Dashboard mostra números, mas falta tempo para análise profunda. Quando uma métrica muda, não fica claro o porquê. Identificar padrões complexos exige horas de trabalho manual. Insights críticos passam despercebidos."
          solution="Chat onde você faz perguntas em linguagem natural e a IA responde com análise profunda em segundos. Funciona em 2 modos: Proativo (IA sugere perguntas) e Reativo (você pergunta)."
        />
      </Section>

      <Section
        title="2 Modos de Operação"
        subtitle="INTELIGÊNCIA PROATIVA E REATIVA"
        background="gradient"
      >
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-primary/20">
            <div className="flex items-center gap-3 mb-6">
              <Lightbulb className="w-10 h-10 text-yellow-500" />
              <h3 className="text-2xl font-bold text-gray-900">Modo 1: Proativo</h3>
            </div>
            <p className="text-gray-700 mb-6">
              Todo dia às 8h, a IA analisa todas as métricas e identifica anomalias.
              Envia 3-5 perguntas estratégicas ranqueadas por urgência.
            </p>
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border border-red-200">
              <p className="text-sm font-semibold text-red-700 mb-2">🔴 URGENTE</p>
              <p className="text-gray-800 font-medium mb-3">"Por que a taxa de no-show subiu 30% esta semana?"</p>
              <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 transition">
                Analisar
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-purple/20">
            <div className="flex items-center gap-3 mb-6">
              <MessageSquare className="w-10 h-10 text-primary" />
              <h3 className="text-2xl font-bold text-gray-900">Modo 2: Reativo</h3>
            </div>
            <p className="text-gray-700 mb-6">
              Você digita qualquer pergunta em português. A IA consulta o banco de dados,
              calcula estatísticas e responde com dados + recomendações.
            </p>
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200">
              <p className="text-gray-800 mb-3">
                💬 <strong>Você:</strong> "Qual canal tem melhor custo-benefício?"
              </p>
              <p className="text-gray-700 text-sm">
                🤖 <strong>IA:</strong> "Instagram: R$ 12,50/candidato com 9% conversão [Melhor]..."
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Exemplo de Análise Profunda"
        subtitle="RESPOSTA EM 60 SEGUNDOS"
        background="white"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-2xl p-8 border-2 border-gray-200 shadow-xl">
            <div className="mb-6">
              <p className="text-lg font-semibold text-gray-900 mb-2">
                👤 "Por que a taxa de no-show subiu 30% esta semana?"
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <p className="font-semibold text-primary mb-4">🤖 Identifiquei 3 fatores principais:</p>

              <div className="space-y-4 text-gray-700">
                <div>
                  <p className="font-semibold mb-1">1. Lembretes de WhatsApp não foram enviados segunda e terça (falha no sistema)</p>
                  <p className="text-sm pl-4">→ 12 das 15 faltas foram nesses dias</p>
                </div>

                <div>
                  <p className="font-semibold mb-1">2. Chuva forte segunda-feira</p>
                  <p className="text-sm pl-4">→ Entrevistas presenciais: 40% falta</p>
                  <p className="text-sm pl-4">→ Entrevistas online: apenas 8% falta</p>
                </div>

                <div>
                  <p className="font-semibold mb-1">3. Horários concentrados 15h-17h</p>
                  <p className="text-sm pl-4">→ Esse horário sempre tem +25% de falta</p>
                  <p className="text-sm pl-4">→ Melhor horário: 9h-11h (12% falta)</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="font-semibold text-green-700 mb-3">💡 RECOMENDAÇÕES:</p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Verificar sistema de lembretes (urgente)</li>
                  <li>• Priorizar entrevistas online em dias de chuva</li>
                  <li>• Realocar entrevistas para período da manhã</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Perguntas que você pode fazer"
        subtitle="EXEMPLOS"
        background="gradient"
      >
        <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {[
            "Qual canal de captação tem melhor custo-benefício?",
            "Quantos candidatos vou precisar no próximo trimestre?",
            "Qual perfil de candidato tem melhor taxa de permanência?",
            "Se eu investir 30% mais em Instagram, qual o retorno esperado?",
            "Por que a conversão caiu este mês?",
            "Quais candidatos estão prontos para casos de Alzheimer?"
          ].map((question, i) => (
            <div key={i} className="bg-white rounded-lg p-4 border border-gray-200 hover:border-primary hover:shadow-md transition">
              <p className="text-gray-700">{question}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Resultados"
        subtitle="IMPACTO MENSURÁVEL"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StatsCard
            value="30-60s"
            label="Tempo para análise complexa"
            trend="Antes: 2-4 horas"
          />
          <StatsCard
            value="80%+"
            label="Decisões baseadas em dados"
            trend="Antes: 20-30%"
          />
        </div>
      </Section>

      <Section background="gray" className="text-center">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Depende de:</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              Acesso ao banco de dados do PrimeCare
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              Séries temporais históricas (6-12 meses)
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              GPT-4 ou Claude 3.5 Sonnet com function calling
            </span>
          </div>
        </div>
      </Section>
    </div>
  )
}
