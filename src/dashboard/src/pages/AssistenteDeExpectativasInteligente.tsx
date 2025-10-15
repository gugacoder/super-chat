import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { ProblemSolutionBlock } from '@/components/ProblemSolutionBlock'
import { StatsCard } from '@/components/StatsCard'

export function AssistenteDeExpectativasInteligente() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Hero
        subtitle="FASE 2 - OTIMIZAÇÃO"
        title="Assistente de Expectativas Inteligente"
        description="Sistema que aprende o comportamento de cada guardião e adapta a comunicação. Aumenta adesão ao ponto de 70% para 95%."
        gradient
      />

      <Section background="white">
        <ProblemSolutionBlock
          problem="150 guardiões precisam bater ponto digital para ganhar prêmio mensal. Apenas 70% conseguem (adesão). 45 pessoas perdem o prêmio por esquecimento, não por má fé. Responsável gasta 5h por semana enviando lembretes manuais. Sistema atual trata todos iguais (não adapta)."
          solution="Sistema que aprende o comportamento de cada guardião (últimos 7 dias) e adapta a comunicação. Classifica por comportamento (Verde/Amarelo/Vermelho) e personaliza lembretes. Framework reutilizável para qualquer expectativa."
        />
      </Section>

      <Section
        title="Classificação por Comportamento"
        subtitle="3 PERFIS ADAPTATIVOS"
        background="gradient"
      >
        <div className="space-y-8 max-w-5xl mx-auto">
          {/* Verde */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8 border-2 border-green-200 dark:border-green-800 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-500 dark:bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                ✓
              </div>
              <div>
                <h3 className="text-2xl font-bold text-green-900 dark:text-green-300">🟢 VERDE (0-10% de falha) = ASSÍDUO</h3>
                <p className="text-green-700 dark:text-green-400">Pessoa confiável. Não precisa de lembrete preventivo.</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-green-200 dark:border-green-800">
              <p className="font-semibold text-gray-900 dark:text-slate-100 mb-3">Estratégia: Voto de confiança</p>
              <p className="text-gray-700 dark:text-slate-300 mb-4">Envia lembrete APENAS se falhar (anômalo). Tom: Preocupação genuína.</p>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500 dark:border-green-600">
                <p className="text-gray-800 dark:text-slate-200 italic">
                  📱 "Oi Maria! Está tudo bem? Vi que você não bateu o ponto hoje. Aconteceu algo?"
                </p>
              </div>
            </div>
          </div>

          {/* Amarelo */}
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-2xl p-8 border-2 border-yellow-200 dark:border-yellow-800 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-yellow-500 dark:bg-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                !
              </div>
              <div>
                <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-300">🟡 AMARELO (11-50% de falha) = TEM FALHADO</h3>
                <p className="text-yellow-700 dark:text-yellow-400">Pessoa em desenvolvimento. Precisa de apoio.</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-yellow-200 dark:border-yellow-800">
              <p className="font-semibold text-gray-900 dark:text-slate-100 mb-3">Estratégia: Preventivo + corretivo</p>
              <p className="text-gray-700 dark:text-slate-300 mb-4">Envia lembrete ANTES (15 minutos antes do ponto). Se não bater, envia lembrete CORRETIVO.</p>
              <div className="space-y-3">
                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500 dark:border-yellow-600">
                  <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">6h45 (preventivo):</p>
                  <p className="text-gray-800 dark:text-slate-200 italic">
                    📱 "Bom dia João! Seu plantão começa às 7h. Lembre de bater o ponto! 📱"
                  </p>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500 dark:border-yellow-600">
                  <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">7h15 (se não bateu):</p>
                  <p className="text-gray-800 dark:text-slate-200 italic">
                    📱 "Oi João, lembre de bater o ponto! 😊"
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Vermelho */}
          <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl p-8 border-2 border-red-200 dark:border-red-800 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-red-500 dark:bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                ⚠
              </div>
              <div>
                <h3 className="text-2xl font-bold text-red-900 dark:text-red-300">🔴 VERMELHO (51-100% de falha) = FALHA SEMPRE</h3>
                <p className="text-red-700 dark:text-red-400">Pessoa precisa de suporte intensivo.</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-red-200 dark:border-red-800">
              <p className="font-semibold text-gray-900 dark:text-slate-100 mb-3">Estratégia: Preventivo com ênfase + alerta de risco</p>
              <p className="text-gray-700 dark:text-slate-300 mb-4">Lembrete preventivo menciona consequências. Dashboard alerta o responsável.</p>
              <div className="space-y-3">
                <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500 dark:border-red-600">
                  <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">6h45 (preventivo):</p>
                  <p className="text-gray-800 dark:text-slate-200">
                    📱 "⚠️ Atenção Pedro! Seu plantão começa às 7h.<br/><br/>
                    <strong>NÃO ESQUEÇA DE BATER O PONTO!</strong><br/><br/>
                    Você já esqueceu 5 vezes este mês. Se falhar mais 2 vezes, perde o prêmio. 💰"
                  </p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500 dark:border-red-600">
                  <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">7h05 (se não bateu):</p>
                  <p className="text-gray-800 dark:text-slate-200 italic">
                    📱 "Pedro! Vi que ainda não bateu o ponto. Bate agora para não perder o prêmio! 🚨"
                  </p>
                </div>
                <div className="bg-red-100 dark:bg-red-900/30 rounded-lg p-4 border-l-4 border-red-600 dark:border-red-700">
                  <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">Dashboard:</p>
                  <p className="text-red-800 dark:text-red-300 font-semibold">
                    🔴 Pedro em risco - 5 falhas este mês
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Personalização por Momento"
        subtitle="ANÁLISE GRANULAR"
        background="white"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border-2 border-purple-200 dark:border-purple-800 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-6">
              O sistema analisa cada momento separadamente
            </h3>
            <p className="text-gray-700 dark:text-slate-300 mb-6">
              Exemplo: Guardião "Ana"
            </p>
            <div className="space-y-3">
              <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-700 dark:text-slate-300">
                  <strong>Entrada 7h:</strong> 0% falha → 🟢 (só corretivo se falhar)
                </p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-700 dark:text-slate-300">
                  <strong>Almoço 12h:</strong> 43% falha → 🟡 (preventivo + corretivo)
                </p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-700 dark:text-slate-300">
                  <strong>Saída 19h:</strong> 14% falha → 🟡 (preventivo + corretivo)
                </p>
              </div>
            </div>
            <p className="text-gray-600 dark:text-slate-400 italic mt-6">
              Ana só recebe lembretes sobre almoço e saída.
            </p>
          </div>
        </div>
      </Section>

      <Section
        title="Framework Reutilizável"
        subtitle="ALÉM DO PONTO"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-xl text-center text-gray-700 mb-8">
            Este não é "apenas para ponto". Funciona para <strong>qualquer expectativa:</strong>
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 text-center shadow-lg border border-gray-200 dark:border-slate-700">
              <p className="text-4xl mb-3">📝</p>
              <p className="font-bold text-gray-900 dark:text-slate-100">Enviar relatório diário</p>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 text-center shadow-lg border border-gray-200 dark:border-slate-700">
              <p className="text-4xl mb-3">✅</p>
              <p className="font-bold text-gray-900 dark:text-slate-100">Confirmar presença em entrevista</p>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 text-center shadow-lg border border-gray-200 dark:border-slate-700">
              <p className="text-4xl mb-3">⭐</p>
              <p className="font-bold text-gray-900 dark:text-slate-100">Responder pesquisa de satisfação</p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Resultados"
        subtitle="IMPACTO MENSURÁVEL"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatsCard
            value="95%+"
            label="Adesão ao ponto"
            trend="Antes: 70%"
          />
          <StatsCard
            value="142/150"
            label="Guardiões com prêmio"
            trend="Antes: 105/150"
          />
          <StatsCard
            value="30min"
            label="Tempo gestão manual/semana"
            trend="Antes: 5h/semana"
          />
        </div>
      </Section>

      <Section background="gray" className="text-center">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">Depende de:</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              API PrimeCare (dados de ponto, escalas)
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              WhatsApp Business API
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              Cálculo de score a cada 6h
            </span>
          </div>
        </div>
      </Section>
    </div>
  )
}
