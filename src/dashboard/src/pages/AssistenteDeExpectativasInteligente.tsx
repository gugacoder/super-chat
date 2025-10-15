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
        title="Aprendizado de Comportamento"
        subtitle="ANÁLISE DOS ÚLTIMOS 7 DIAS"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border-2 border-blue-200 dark:border-blue-800 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-6 text-center">
              O sistema analisa os últimos 7 dias e calcula percentual de falha
            </h3>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-blue-200 dark:border-blue-700 mb-6">
              <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-4 text-center text-lg">Cálculo:</h4>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border-2 border-blue-300 dark:border-blue-700">
                <p className="text-center text-xl font-mono font-bold text-blue-900 dark:text-blue-300">
                  % de falha = (vezes que esqueceu / oportunidades totais) × 100
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-blue-200 dark:border-blue-700">
              <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-4">Exemplo Prático:</h4>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-slate-700">
                  <span className="text-gray-700 dark:text-slate-300">Últimos 7 dias:</span>
                  <span className="font-bold text-gray-900 dark:text-slate-100">7 plantões</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-slate-700">
                  <span className="text-gray-700 dark:text-slate-300">Esqueceu de bater entrada:</span>
                  <span className="font-bold text-red-600 dark:text-red-400">3 vezes</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-700 dark:text-slate-300">Score de falha:</span>
                  <span className="font-bold text-2xl text-yellow-600 dark:text-yellow-400">43%</span>
                </div>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500 dark:border-yellow-600">
                <p className="text-sm text-gray-700 dark:text-slate-300">
                  Com 43% de falha, esse guardião é classificado como <strong className="text-yellow-700 dark:text-yellow-400">🟡 AMARELO</strong> e
                  receberá lembretes preventivos + corretivos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Classificação por Comportamento"
        subtitle="3 PERFIS ADAPTATIVOS"
        background="white"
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
        title="Dashboard de Adesão"
        subtitle="VISÃO EM TEMPO REAL"
        background="gradient"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-8 border-2 border-gray-300 dark:border-slate-700 shadow-xl">
            <div className="bg-white dark:bg-slate-950 rounded-lg p-6 border-2 border-gray-400 dark:border-slate-600">
              <div className="border-b-2 border-gray-400 dark:border-slate-600 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100">
                  📋 CONTROLE DE PONTO - 13 DE OUTUBRO
                </h3>
              </div>

              {/* Entrada do Plantão */}
              <div className="mb-6">
                <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-3">ENTRADA DO PLANTÃO (7h-8h)</h4>
                <div className="space-y-2 text-gray-700 dark:text-slate-300 ml-4">
                  <div className="flex gap-2">
                    <span>├─ Esperado:</span>
                    <span className="font-bold">145 registros</span>
                  </div>
                  <div className="flex gap-2">
                    <span>├─ Realizado:</span>
                    <span className="font-bold text-green-600 dark:text-green-400">142 (97.9%) ✅</span>
                  </div>
                  <div>
                    <div className="flex gap-2 mb-2">
                      <span>└─ Pendentes:</span>
                      <span className="font-bold">3</span>
                    </div>
                    <div className="ml-8 space-y-1">
                      <div className="flex gap-2">
                        <span>├─ 🟢 Maria (3%)</span>
                        <span className="text-gray-500 dark:text-slate-400">- Notificada há 10min</span>
                      </div>
                      <div className="flex gap-2">
                        <span>├─ 🟡 João (15%)</span>
                        <span className="text-gray-500 dark:text-slate-400">- Notificado há 5min</span>
                      </div>
                      <div className="flex gap-2">
                        <span>└─ 🔴 Pedro (78%)</span>
                        <span className="text-red-600 dark:text-red-400">- Notificado há 2min</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Em Risco */}
              <div className="mb-6 bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border border-red-200 dark:border-red-800">
                <h4 className="font-bold text-red-900 dark:text-red-300 mb-3">EM RISCO DE PERDER PRÊMIO ESTE MÊS</h4>
                <div className="space-y-2 text-gray-700 dark:text-slate-300 ml-4">
                  <div className="flex gap-2">
                    <span>├─ 🔴 8 guardiões críticos</span>
                  </div>
                  <div className="ml-4 space-y-1 text-sm">
                    <div className="flex gap-2">
                      <span>│   • Pedro Silva</span>
                      <span className="text-red-600 dark:text-red-400">- 5 falhas (limite: 7)</span>
                    </div>
                    <div className="flex gap-2">
                      <span>│   • Ana Costa</span>
                      <span className="text-red-600 dark:text-red-400">- 6 falhas (limite: 7)</span>
                    </div>
                    <div className="text-gray-500 dark:text-slate-400">
                      │   • ... (ver todos)
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span>└─ 🟡 15 guardiões em atenção</span>
                  </div>
                </div>
              </div>

              {/* Distribuição Geral */}
              <div>
                <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-3">DISTRIBUIÇÃO GERAL</h4>
                <div className="space-y-2 text-gray-700 dark:text-slate-300 ml-4">
                  <div className="flex gap-2">
                    <span>├─ 🟢 Verde:</span>
                    <span className="font-bold text-green-600 dark:text-green-400">112 (75%)</span>
                  </div>
                  <div className="flex gap-2">
                    <span>├─ 🟡 Amarelo:</span>
                    <span className="font-bold text-yellow-600 dark:text-yellow-400">30 (20%)</span>
                  </div>
                  <div className="flex gap-2">
                    <span>└─ 🔴 Vermelho:</span>
                    <span className="font-bold text-red-600 dark:text-red-400">8 (5%)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-2 border-blue-200 dark:border-blue-800">
            <p className="text-sm text-gray-700 dark:text-slate-300">
              <strong className="text-blue-900 dark:text-blue-300">Atualização em tempo real:</strong> O dashboard mostra
              quem bateu ponto, quem está pendente e quem foi notificado. Permite ação imediata para casos críticos.
            </p>
          </div>
        </div>
      </Section>

      <Section
        title="Registro de Exceções"
        subtitle="TRATAMENTO INTELIGENTE DE SITUAÇÕES ATÍPICAS"
        background="white"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-8 border-2 border-indigo-200 dark:border-indigo-800 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-6">
              Guardião pode reportar exceções via WhatsApp
            </h3>

            <div className="space-y-4 mb-6">
              <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border-l-4 border-blue-500 dark:border-blue-600">
                <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">Sistema detecta</p>
                <p className="text-gray-900 dark:text-slate-100">João não bateu ponto</p>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500 dark:border-blue-600">
                <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">📱 Sistema envia:</p>
                <p className="text-gray-800 dark:text-slate-200 italic">
                  "Oi João, tudo bem? Vi que não bateu ponto ainda."
                </p>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500 dark:border-green-600">
                <p className="text-sm text-green-600 dark:text-green-400 mb-1">👤 João responde:</p>
                <p className="text-gray-800 dark:text-slate-200 italic">
                  "Não estou trabalhando hoje, troquei com a Ana"
                </p>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500 dark:border-purple-600">
                <p className="text-sm text-purple-600 dark:text-purple-400 mb-2">🤖 Sistema processa:</p>
                <div className="space-y-2 text-sm text-gray-700 dark:text-slate-300 ml-4">
                  <div className="flex gap-2">
                    <span>├─ Remove João do monitoramento hoje</span>
                  </div>
                  <div className="flex gap-2">
                    <span>├─ Não envia mais notificações</span>
                  </div>
                  <div className="flex gap-2">
                    <span>└─ Cria alerta no dashboard:</span>
                  </div>
                  <div className="ml-4 text-orange-700 dark:text-orange-400 font-semibold">
                    "João reportou troca não oficial com Ana"
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-indigo-200 dark:border-indigo-700">
              <p className="text-sm text-gray-700 dark:text-slate-300">
                <strong className="text-indigo-700 dark:text-indigo-400">Resultado:</strong> Responsável pode aprovar
                retroativamente ou registrar oficialmente. João não é penalizado por situação legítima.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Chat IA: Análise de Padrões"
        subtitle="PERGUNTAS EM LINGUAGEM NATURAL"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Exemplo 1 */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-gray-200 dark:border-slate-700">
            <div className="mb-6">
              <p className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
                👤 "Quem está em risco de perder o prêmio este mês?"
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-700">
              <p className="font-semibold text-blue-600 dark:text-blue-400 mb-4">🤖 8 guardiões estão em risco:</p>

              <div className="space-y-4">
                <div>
                  <p className="font-bold text-red-700 dark:text-red-400 mb-2">🔴 CRÍTICO (5+ falhas):</p>
                  <ul className="text-sm text-gray-700 dark:text-slate-300 space-y-1 ml-4">
                    <li>1. Pedro Silva - 5 falhas</li>
                    <li>2. Ana Costa - 6 falhas</li>
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-yellow-700 dark:text-yellow-400 mb-2">🟡 ATENÇÃO (4 falhas):</p>
                  <ul className="text-sm text-gray-700 dark:text-slate-300 space-y-1 ml-4">
                    <li>3. João Santos - 4 falhas</li>
                    <li>...</li>
                  </ul>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-blue-200 dark:border-blue-700 mt-4">
                  <p className="text-sm text-gray-700 dark:text-slate-300">
                    Todos foram notificados. Pedro não respondeu últimas 2 notificações.
                  </p>
                  <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                    [Ver lista completa]
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Exemplo 2 */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-gray-200 dark:border-slate-700">
            <div className="mb-6">
              <p className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
                👤 "Por que a Ana falha tanto no almoço?"
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-700">
              <p className="font-semibold text-purple-600 dark:text-purple-400 mb-4">🤖 Analisando padrão da Ana:</p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between bg-white dark:bg-slate-800 rounded-lg p-3">
                  <span className="text-gray-700 dark:text-slate-300">Entrada:</span>
                  <span className="font-bold text-green-600 dark:text-green-400">100% ✅</span>
                </div>
                <div className="flex items-center justify-between bg-white dark:bg-slate-800 rounded-lg p-3">
                  <span className="text-gray-700 dark:text-slate-300">Almoço:</span>
                  <span className="font-bold text-red-600 dark:text-red-400">43% ❌ (problema aqui)</span>
                </div>
                <div className="flex items-center justify-between bg-white dark:bg-slate-800 rounded-lg p-3">
                  <span className="text-gray-700 dark:text-slate-300">Saída:</span>
                  <span className="font-bold text-green-600 dark:text-green-400">86% ✅</span>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-purple-200 dark:border-purple-700">
                <p className="font-bold text-purple-700 dark:text-purple-400 mb-2">Possíveis causas:</p>
                <ul className="text-sm text-gray-700 dark:text-slate-300 space-y-1 ml-4">
                  <li>- Horário de almoço varia (11h30-13h)</li>
                  <li>- Coincide com momento de alimentar assistido</li>
                </ul>
                <p className="font-bold text-purple-700 dark:text-purple-400 mt-4 mb-2">Sugestão:</p>
                <p className="text-sm text-gray-700 dark:text-slate-300">
                  Lembrete no horário dela especificamente, não genérico ao meio-dia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Fila de Aprovações"
        subtitle="GESTÃO DE EXCEÇÕES"
        background="white"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-2xl p-8 border-2 border-orange-200 dark:border-orange-800 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-6 flex items-center gap-2">
              ⚠️ EXCEÇÕES DE PONTO
            </h3>

            <div className="space-y-4">
              {/* Exceção 1 */}
              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-yellow-200 dark:border-yellow-800 shadow-md">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-slate-100 text-lg mb-1">🟡 João Silva - Troca não oficial</h4>
                    <p className="text-sm text-gray-600 dark:text-slate-400">Reportou: "Troquei plantão com Ana"</p>
                    <p className="text-sm text-gray-600 dark:text-slate-400">Data: 13/10/2025</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors">
                    ✓ Aprovar
                  </button>
                  <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors">
                    ✗ Rejeitar
                  </button>
                </div>
              </div>

              {/* Exceção 2 */}
              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-red-200 dark:border-red-800 shadow-md">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-slate-100 text-lg mb-1">🔴 Pedro Silva - Sem resposta</h4>
                    <p className="text-sm text-gray-600 dark:text-slate-400">3 notificações enviadas (sem resposta)</p>
                    <p className="text-sm text-gray-600 dark:text-slate-400">Status: Não bateu ponto hoje</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                    📞 Ligar
                  </button>
                  <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors">
                    ✉️ Email
                  </button>
                  <button className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors">
                    ⏸️ Aguardar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Notificações para Gestão"
        subtitle="ALERTAS AUTOMÁTICOS PARA RESPONSÁVEIS"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Alerta Crítico */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-red-200 dark:border-red-800">
            <h4 className="font-bold text-red-700 dark:text-red-400 mb-4 flex items-center gap-2 text-lg">
              🔴 CRÍTICA (ação imediata)
            </h4>

            <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-xl p-6 border border-red-200 dark:border-red-700">
              <p className="text-sm text-gray-600 dark:text-slate-400 mb-2">📱 WhatsApp</p>

              <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border-l-4 border-red-600 dark:border-red-500">
                <p className="font-bold text-red-700 dark:text-red-400 text-lg mb-3">⚠️ ALERTA CRÍTICO - Ponto</p>
                <p className="text-gray-800 dark:text-slate-200 mb-3">
                  Pedro Silva não bateu ponto e está em risco de perder prêmio (5 falhas este mês)
                </p>
                <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
                  Última notificação: Há 15 min (sem resposta)
                </p>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                    [Ver Dashboard]
                  </button>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-colors">
                    [Ligar para Pedro]
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Alerta Médio */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-yellow-200 dark:border-yellow-800">
            <h4 className="font-bold text-yellow-700 dark:text-yellow-400 mb-4 flex items-center gap-2 text-lg">
              🟡 MÉDIA (informativa)
            </h4>

            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-xl p-6 border border-yellow-200 dark:border-yellow-700">
              <p className="text-sm text-gray-600 dark:text-slate-400 mb-2">📱 WhatsApp</p>

              <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border-l-4 border-yellow-600 dark:border-yellow-500">
                <p className="font-bold text-yellow-700 dark:text-yellow-400 text-lg mb-3">ℹ️ RELATÓRIO DIÁRIO - Ponto</p>
                <p className="text-gray-800 dark:text-slate-200 mb-2">Hoje: 3 guardiões não bateram ponto</p>
                <ul className="text-sm text-gray-700 dark:text-slate-300 mb-3 ml-4 space-y-1">
                  <li>- 2 reportaram troca de plantão</li>
                  <li>- 1 não respondeu (João Silva)</li>
                </ul>
                <p className="text-sm text-gray-700 dark:text-slate-300 mb-4">
                  <strong>Adesão do dia: 97%</strong>
                </p>
                <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg text-sm hover:bg-yellow-700 transition-colors">
                  [Ver Detalhes]
                </button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Framework Reutilizável"
        subtitle="ALÉM DO PONTO"
        background="white"
      >
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center mb-8">
            <p className="text-xl text-gray-700 dark:text-slate-300 mb-2">
              Este não é "apenas para ponto". É um <strong>framework de expectativas</strong> aplicável a qualquer ação esperada.
            </p>
            <p className="text-lg text-gray-600 dark:text-slate-400">
              <strong>Expectativa</strong> = Ação esperada em um contexto específico
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 text-center shadow-lg border-2 border-blue-200 dark:border-blue-800">
              <p className="text-4xl mb-3">📝</p>
              <p className="font-bold text-gray-900 dark:text-slate-100 mb-2">Enviar relatório diário</p>
              <div className="text-sm text-gray-600 dark:text-slate-400 text-left mt-4">
                <p>├─ Gatilho: Fim do plantão</p>
                <p>├─ Janela: 30 minutos</p>
                <p>└─ Estratégias: Verde/Amarelo/Vermelho</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 text-center shadow-lg border-2 border-green-200 dark:border-green-800">
              <p className="text-4xl mb-3">✅</p>
              <p className="font-bold text-gray-900 dark:text-slate-100 mb-2">Confirmar presença em entrevista</p>
              <div className="text-sm text-gray-600 dark:text-slate-400 text-left mt-4">
                <p>├─ Gatilho: 24h antes</p>
                <p>├─ Janela: 2 horas</p>
                <p>└─ Estratégias: Verde/Amarelo/Vermelho</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 text-center shadow-lg border-2 border-purple-200 dark:border-purple-800">
              <p className="text-4xl mb-3">⭐</p>
              <p className="font-bold text-gray-900 dark:text-slate-100 mb-2">Responder pesquisa de satisfação</p>
              <div className="text-sm text-gray-600 dark:text-slate-400 text-left mt-4">
                <p>├─ Gatilho: Início do mês</p>
                <p>├─ Janela: 7 dias</p>
                <p>└─ Estratégias: Verde/Amarelo/Vermelho</p>
              </div>
            </div>
          </div>

          {/* Interface de Configuração */}
          <div className="bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-8 border-2 border-gray-300 dark:border-slate-700 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-6">Configuração Simples</h3>
            <p className="text-gray-700 dark:text-slate-300 mb-6">
              Criar nova expectativa é <strong>parametrizar, não programar</strong>:
            </p>

            <div className="bg-white dark:bg-slate-950 rounded-lg p-6 border-2 border-gray-400 dark:border-slate-600 text-sm space-y-4">
              <div>
                <label className="text-gray-600 dark:text-slate-400 block mb-1">Nome:</label>
                <input type="text" value="Registrar entrada do plantão" className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100" readOnly />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-600 dark:text-slate-400 block mb-1">Gatilho:</label>
                  <div className="flex gap-2">
                    <select className="flex-1 px-3 py-2 border border-gray-300 dark:border-slate-600 rounded bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100">
                      <option>Início da escala</option>
                    </select>
                    <span className="flex items-center">+</span>
                    <input type="number" value="0" className="w-20 px-3 py-2 border border-gray-300 dark:border-slate-600 rounded bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100" readOnly />
                    <span className="flex items-center">minutos</span>
                  </div>
                </div>

                <div>
                  <label className="text-gray-600 dark:text-slate-400 block mb-1">Tolerância:</label>
                  <div className="flex gap-2">
                    <input type="number" value="15" className="w-20 px-3 py-2 border border-gray-300 dark:border-slate-600 rounded bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100" readOnly />
                    <span className="flex items-center">minutos</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-gray-600 dark:text-slate-400 block mb-2">Notificação Preventiva:</label>
                <div className="ml-4 space-y-2">
                  <div className="flex gap-2 items-center">
                    <span>├─ Enviar</span>
                    <input type="number" value="15" className="w-16 px-2 py-1 border border-gray-300 dark:border-slate-600 rounded bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100" readOnly />
                    <span>minutos antes</span>
                  </div>
                  <div className="flex gap-2 items-center">
                    <span>└─ Apenas para: [🟡 Amarelo] [🔴 Vermelho]</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-gray-600 dark:text-slate-400 block mb-2">Notificação Corretiva:</label>
                <div className="ml-4 space-y-2">
                  <div className="flex gap-2 items-center">
                    <span>├─ Delays: [5, 15, 30] minutos</span>
                  </div>
                  <div className="flex gap-2 items-center">
                    <span>└─ Para todos os níveis</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-300 dark:border-slate-600">
                <div className="flex gap-4">
                  <button className="px-6 py-2 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors">
                    [Salvar]
                  </button>
                  <button className="px-6 py-2 bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-slate-100 rounded-lg font-bold hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors">
                    [Testar]
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Fluxo Completo"
        subtitle="12 ETAPAS DO PROCESSO"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-slate-700">
            <ol className="space-y-4">
              {[
                "Sistema monitora expectativas (entrada, almoço, saída)",
                "Calcula % de falha dos últimos 7 dias por guardião",
                "Classifica em verde, amarelo ou vermelho",
                "Envia lembretes diferenciados por classificação",
                "Verde: só corretivo se falhar",
                "Amarelo: preventivo + corretivo",
                "Vermelho: preventivo com ênfase + corretivo rápido + alerta dashboard",
                "Guardião pode reportar exceções via WhatsApp",
                "Sistema remove do monitoramento e notifica responsável",
                "Responsável aprova ou registra oficialmente",
                "Dashboard mostra adesão em tempo real",
                "Chat IA responde perguntas sobre padrões"
              ].map((step, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <span className="flex-shrink-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                    {i + 1}
                  </span>
                  <span className="text-gray-700 dark:text-slate-300 pt-2">{step}</span>
                </li>
              ))}
            </ol>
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
