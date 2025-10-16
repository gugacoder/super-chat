import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { ProblemSolutionBlock } from '@/components/ProblemSolutionBlock'
import { StatsCard } from '@/components/StatsCard'
import { MessageSquare, Lightbulb, Sparkles } from 'lucide-react'
import { useGlobalChatMessage } from '@/hooks/useChatWidget'

export function ChatAnaliticoComIA() {
  const { sendGlobalMessage } = useGlobalChatMessage()

  const handleTestQuestion = (question: string) => {
    sendGlobalMessage(question)
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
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
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-primary/20 dark:border-primary-light/30">
            <div className="flex items-center gap-3 mb-6">
              <Lightbulb className="w-10 h-10 text-yellow-500 dark:text-yellow-400" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Modo 1: Proativo</h3>
            </div>
            <p className="text-gray-700 dark:text-slate-300 mb-6">
              Todo dia às 8h, a IA analisa todas as métricas e identifica anomalias.
              Envia 3-5 perguntas estratégicas ranqueadas por urgência.
            </p>
            <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-xl p-6 border border-red-200 dark:border-red-800">
              <p className="text-sm font-semibold text-red-700 dark:text-red-400 mb-2">🔴 URGENTE</p>
              <p className="text-gray-800 dark:text-slate-200 font-medium mb-3">"Por que a taxa de no-show subiu 30% esta semana?"</p>
              <button className="px-4 py-2 bg-red-600 dark:bg-red-700 text-white rounded-lg text-sm font-semibold hover:bg-red-700 dark:hover:bg-red-800 transition">
                Analisar
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-primary/20 dark:border-primary-light/30">
            <div className="flex items-center gap-3 mb-6">
              <MessageSquare className="w-10 h-10 text-primary dark:text-primary-light" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Modo 2: Reativo</h3>
            </div>
            <p className="text-gray-700 dark:text-slate-300 mb-6">
              Você digita qualquer pergunta em português. A IA consulta o banco de dados,
              calcula estatísticas e responde com dados + recomendações.
            </p>
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
              <p className="text-gray-800 dark:text-slate-200 mb-3">
                💬 <strong>Você:</strong> "Qual canal tem melhor custo-benefício?"
              </p>
              <p className="text-gray-700 dark:text-slate-300 text-sm">
                🤖 <strong>IA:</strong> "Instagram: R$ 12,50/candidato com 9% conversão [Melhor]..."
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Arquitetura: Dois Agentes de IA"
        subtitle="ESPECIALISTAS AUTÔNOMOS"
        background="white"
      >
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Agente 1 */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-purple-200 dark:border-purple-800">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">
              Agente 1: Especialista Estrategista
            </h3>
            <p className="text-purple-600 dark:text-purple-400 font-semibold mb-4">
              Roda automaticamente todo dia às 8h da manhã
            </p>

            <div className="space-y-3 text-gray-700 dark:text-slate-300 mb-6">
              <p className="font-semibold text-gray-900 dark:text-slate-100">O que faz:</p>
              <ol className="space-y-2 text-sm">
                <li>1. Analisa todas as métricas do dashboard</li>
                <li>2. Compara com histórico e valores normais</li>
                <li>3. Identifica anomalias e padrões incomuns</li>
                <li>4. Formula perguntas estratégicas baseadas nos achados</li>
                <li>5. Rankeia as perguntas por relevância e urgência</li>
                <li>6. Salva as 3 a 5 perguntas mais importantes</li>
              </ol>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
              <p className="text-xs font-semibold text-purple-700 dark:text-purple-400 mb-2">Exemplo de perguntas que formula:</p>
              <ul className="space-y-1 text-sm text-gray-700 dark:text-slate-300">
                <li>• "Por que a taxa de no-show subiu 30% esta semana?"</li>
                <li>• "Instagram parou de converter - o que mudou?"</li>
                <li>• "Contratações caíram 40% este mês - o que aconteceu?"</li>
              </ul>
            </div>
          </div>

          {/* Agente 2 */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-blue-200 dark:border-blue-800">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">
              Agente 2: Analista Assistente
            </h3>
            <p className="text-blue-600 dark:text-blue-400 font-semibold mb-4">
              Interface de chat conversacional disponível o tempo todo
            </p>

            <div className="space-y-3 text-gray-700 dark:text-slate-300 mb-6">
              <p className="font-semibold text-gray-900 dark:text-slate-100">O que faz:</p>
              <ol className="space-y-2 text-sm">
                <li>1. Recebe perguntas em linguagem natural</li>
                <li>2. Decide quais ferramentas usar para responder</li>
                <li>3. Consulta banco de dados histórico</li>
                <li>4. Calcula estatísticas e correlações</li>
                <li>5. Compara períodos diferentes</li>
                <li>6. Identifica padrões e outliers</li>
                <li>7. Gera visualizações quando necessário</li>
                <li>8. Responde com análise contextualizada e recomendações</li>
              </ol>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 mb-2">Ferramentas disponíveis:</p>
              <ul className="space-y-1 text-sm text-gray-700 dark:text-slate-300">
                <li>• Consultar banco de dados</li>
                <li>• Calcular estatísticas e correlações</li>
                <li>• Comparar períodos</li>
                <li>• Gerar gráficos</li>
                <li>• Simular cenários</li>
                <li>• Buscar candidatos específicos</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Exemplo de Análise Profunda"
        subtitle="RESPOSTA EM 60 SEGUNDOS"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-slate-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-8 border-2 border-gray-200 dark:border-slate-700 shadow-xl">
            <div className="mb-6">
              <p className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
                👤 "Por que a taxa de no-show subiu 30% esta semana?"
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700">
              <p className="font-semibold text-primary dark:text-primary-light mb-4">🤖 Identifiquei 3 fatores principais:</p>

              <div className="space-y-4 text-gray-700 dark:text-slate-300">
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

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-slate-700">
                <p className="font-semibold text-green-700 dark:text-green-400 mb-3">💡 RECOMENDAÇÕES:</p>
                <ul className="space-y-2 text-gray-700 dark:text-slate-300">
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
        title="Mais Exemplos de Análises"
        subtitle="CASOS REAIS"
        background="white"
      >
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Exemplo 2: Comparação */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border-2 border-blue-200 dark:border-blue-800 shadow-xl">
            <div className="mb-6">
              <p className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
                👤 "Instagram vs Facebook - qual compensa mais?"
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-blue-200 dark:border-blue-700">
              <p className="font-semibold text-blue-600 dark:text-blue-400 mb-4">🤖 Comparação últimos 3 meses:</p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <p className="font-bold text-gray-900 dark:text-slate-100">INSTAGRAM:</p>
                  <ul className="text-sm text-gray-700 dark:text-slate-300 space-y-1">
                    <li>• 267 candidatos captados</li>
                    <li>• 24 contratações</li>
                    <li>• Taxa conversão: <strong>9.0%</strong></li>
                    <li>• Custo por candidato: R$ 12,50</li>
                    <li>• Custo por contratação: <strong>R$ 139</strong></li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="font-bold text-gray-900 dark:text-slate-100">FACEBOOK:</p>
                  <ul className="text-sm text-gray-700 dark:text-slate-300 space-y-1">
                    <li>• 126 candidatos captados</li>
                    <li>• 9 contratações</li>
                    <li>• Taxa conversão: 7.1%</li>
                    <li>• Custo por candidato: R$ 18,30</li>
                    <li>• Custo por contratação: R$ 256</li>
                  </ul>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
                <p className="font-bold text-green-700 dark:text-green-400 mb-2">VENCEDOR: Instagram</p>
                <ul className="text-sm text-gray-700 dark:text-slate-300 space-y-1">
                  <li>• 27% mais conversão</li>
                  <li>• 46% mais barato por contratação</li>
                  <li>• Recomendação: Alocar 70% do budget para Instagram</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Exemplo 3: Exploração */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 border-2 border-purple-200 dark:border-purple-800 shadow-xl">
            <div className="mb-6">
              <p className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
                👤 "Existe correlação entre no-show e dia da semana?"
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-purple-200 dark:border-purple-700">
              <p className="font-semibold text-purple-600 dark:text-purple-400 mb-4">🤖 Análise de 240 entrevistas nos últimos 2 meses:</p>

              <div className="space-y-3 mb-6">
                <p className="font-bold text-gray-900 dark:text-slate-100">TAXA DE NO-SHOW POR DIA:</p>
                <div className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                  <div className="flex justify-between items-center bg-green-50 dark:bg-green-900/20 px-3 py-2 rounded">
                    <span>Segunda:</span>
                    <span className="font-bold">12% (18 de 150 entrevistas)</span>
                  </div>
                  <div className="flex justify-between items-center bg-yellow-50 dark:bg-yellow-900/20 px-3 py-2 rounded">
                    <span>Terça:</span>
                    <span className="font-bold">15% (9 de 60 entrevistas)</span>
                  </div>
                  <div className="flex justify-between items-center bg-orange-50 dark:bg-orange-900/20 px-3 py-2 rounded">
                    <span>Quarta:</span>
                    <span className="font-bold">18% (6 de 33 entrevistas)</span>
                  </div>
                  <div className="flex justify-between items-center bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded">
                    <span>Quinta:</span>
                    <span className="font-bold">28% (8 de 28 entrevistas)</span>
                  </div>
                  <div className="flex justify-between items-center bg-red-100 dark:bg-red-900/30 px-3 py-2 rounded">
                    <span>Sexta:</span>
                    <span className="font-bold">35% (7 de 20 entrevistas)</span>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
                <p className="font-bold text-purple-700 dark:text-purple-400 mb-2">PADRÃO IDENTIFICADO:</p>
                <p className="text-sm text-gray-700 dark:text-slate-300 mb-3">Quanto mais próximo do fim de semana, maior o no-show.</p>
                <p className="font-bold text-purple-700 dark:text-purple-400 mb-2">RECOMENDAÇÃO:</p>
                <ul className="text-sm text-gray-700 dark:text-slate-300 space-y-1">
                  <li>• Concentrar entrevistas em segunda e terça-feira</li>
                  <li>• Evitar sexta-feira sempre que possível</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Exemplo 4: Predição */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8 border-2 border-green-200 dark:border-green-800 shadow-xl">
            <div className="mb-6">
              <p className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
                👤 "Se eu investir 30% a mais em Instagram, qual o retorno esperado?"
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-green-200 dark:border-green-700">
              <p className="font-semibold text-green-600 dark:text-green-400 mb-4">🤖 Baseado no histórico dos últimos 6 meses:</p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="font-bold text-gray-900 dark:text-slate-100 mb-2">INVESTIMENTO ATUAL:</p>
                  <ul className="text-sm text-gray-700 dark:text-slate-300 space-y-1">
                    <li>• R$ 1.000/mês em Instagram</li>
                    <li>• 80 candidatos/mês</li>
                    <li>• 7 contratações/mês</li>
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-gray-900 dark:text-slate-100 mb-2">COM AUMENTO DE 30%:</p>
                  <ul className="text-sm text-gray-700 dark:text-slate-300 space-y-1">
                    <li>• R$ 1.300/mês em Instagram</li>
                    <li>• ~104 candidatos/mês (projeção)</li>
                    <li>• ~9 contratações/mês (projeção)</li>
                  </ul>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
                <p className="font-bold text-green-700 dark:text-green-400 mb-2">RETORNO:</p>
                <ul className="text-sm text-gray-700 dark:text-slate-300 space-y-1 mb-3">
                  <li>• +2 contratações por mês</li>
                  <li>• Custo adicional: R$ 300</li>
                  <li>• Custo por contratação extra: R$ 150</li>
                  <li>• ROI: <strong className="text-green-700 dark:text-green-400">133%</strong></li>
                </ul>
                <p className="font-bold text-green-700 dark:text-green-400">RECOMENDAÇÃO: Vale a pena investir.</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Tipos de Perguntas que Você Pode Fazer"
        subtitle="5 CATEGORIAS"
        background="gradient"
      >
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Diagnóstico */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3 flex items-center gap-2">
              <span className="text-2xl">🔍</span> Diagnóstico
            </h3>
            <p className="text-gray-600 dark:text-slate-400 mb-3 text-sm">Perguntas sobre o que está acontecendo e por quê.</p>
            <div className="space-y-2">
              {[
                "Por que estou contratando menos este mês?",
                "Qual etapa do funil está mais fraca?",
                "O que mudou em relação ao mês passado?",
                "Por que a taxa de no-show subiu?"
              ].map((q, i) => (
                <div key={i} className="flex items-center justify-between gap-3 text-sm text-gray-700 dark:text-slate-300 bg-gray-50 dark:bg-slate-900 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
                  <span>• {q}</span>
                  <button
                    onClick={() => handleTestQuestion(q)}
                    className="flex-shrink-0 px-3 py-1 bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                    title="Testar esta pergunta no chat"
                  >
                    <Sparkles className="w-3 h-3" />
                    Testar
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Comparação */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3 flex items-center gap-2">
              <span className="text-2xl">⚖️</span> Comparação
            </h3>
            <p className="text-gray-600 dark:text-slate-400 mb-3 text-sm">Perguntas que comparam diferentes opções ou períodos.</p>
            <div className="space-y-2">
              {[
                "Instagram vs Facebook - qual compensa mais?",
                "Manhã vs tarde - quando agendar entrevistas?",
                "Este ano vs ano passado - estamos melhorando?",
                "Candidatos da zona sul vs zona norte - qual converte melhor?"
              ].map((q, i) => (
                <div key={i} className="flex items-center justify-between gap-3 text-sm text-gray-700 dark:text-slate-300 bg-gray-50 dark:bg-slate-900 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
                  <span>• {q}</span>
                  <button
                    onClick={() => handleTestQuestion(q)}
                    className="flex-shrink-0 px-3 py-1 bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                    title="Testar esta pergunta no chat"
                  >
                    <Sparkles className="w-3 h-3" />
                    Testar
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Exploração */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3 flex items-center gap-2">
              <span className="text-2xl">🔎</span> Exploração
            </h3>
            <p className="text-gray-600 dark:text-slate-400 mb-3 text-sm">Perguntas para descobrir padrões nos dados.</p>
            <div className="space-y-2">
              {[
                "Qual perfil de candidato tem melhor resultado?",
                "Existe correlação entre no-show e dia da semana?",
                "Em qual horário os candidatos mais respondem no WhatsApp?",
                "Que tipo de experiência anterior indica maior permanência?"
              ].map((q, i) => (
                <div key={i} className="flex items-center justify-between gap-3 text-sm text-gray-700 dark:text-slate-300 bg-gray-50 dark:bg-slate-900 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
                  <span>• {q}</span>
                  <button
                    onClick={() => handleTestQuestion(q)}
                    className="flex-shrink-0 px-3 py-1 bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                    title="Testar esta pergunta no chat"
                  >
                    <Sparkles className="w-3 h-3" />
                    Testar
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Predição */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3 flex items-center gap-2">
              <span className="text-2xl">📈</span> Predição
            </h3>
            <p className="text-gray-600 dark:text-slate-400 mb-3 text-sm">Perguntas sobre o futuro e simulações.</p>
            <div className="space-y-2">
              {[
                "Quantos candidatos vou precisar no próximo trimestre?",
                "Se eu investir 30% a mais em Instagram, qual o retorno esperado?",
                "Qual a probabilidade de cumprir meta de 48h com o funil atual?",
                "Se mudar horários para manhã, quanto reduz no-show?"
              ].map((q, i) => (
                <div key={i} className="flex items-center justify-between gap-3 text-sm text-gray-700 dark:text-slate-300 bg-gray-50 dark:bg-slate-900 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
                  <span>• {q}</span>
                  <button
                    onClick={() => handleTestQuestion(q)}
                    className="flex-shrink-0 px-3 py-1 bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                    title="Testar esta pergunta no chat"
                  >
                    <Sparkles className="w-3 h-3" />
                    Testar
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Recomendação */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3 flex items-center gap-2">
              <span className="text-2xl">💡</span> Recomendação
            </h3>
            <p className="text-gray-600 dark:text-slate-400 mb-3 text-sm">Perguntas sobre o que fazer para melhorar.</p>
            <div className="space-y-2">
              {[
                "Como reduzir tempo de contratação para 3 dias?",
                "Quais ações têm maior impacto na conversão?",
                "Vale a pena investir mais em indicações?",
                "Como aumentar taxa de comparecimento em entrevistas?"
              ].map((q, i) => (
                <div key={i} className="flex items-center justify-between gap-3 text-sm text-gray-700 dark:text-slate-300 bg-gray-50 dark:bg-slate-900 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
                  <span>• {q}</span>
                  <button
                    onClick={() => handleTestQuestion(q)}
                    className="flex-shrink-0 px-3 py-1 bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                    title="Testar esta pergunta no chat"
                  >
                    <Sparkles className="w-3 h-3" />
                    Testar
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Como Funciona a Análise"
        subtitle="PROCESSO EM 9 PASSOS"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-slate-700">
            <ol className="space-y-4">
              {[
                "Você faz uma pergunta em português simples",
                "A IA interpreta o que você quer saber",
                "Decide quais ferramentas usar para responder",
                "Consulta banco de dados histórico",
                "Calcula estatísticas e correlações necessárias",
                "Compara períodos quando relevante",
                "Identifica padrões e anomalias",
                "Gera visualizações se necessário",
                "Monta resposta com: Contexto do problema, Dados de suporte, Insights identificados, Recomendações priorizadas"
              ].map((step, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <span className="flex-shrink-0 w-8 h-8 bg-primary dark:bg-primary-light text-white dark:text-slate-900 rounded-full flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </span>
                  <span className="text-gray-700 dark:text-slate-300 pt-1">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-center text-primary dark:text-primary-light font-semibold">
              ⚡ Toda a análise acontece em segundos
            </p>
          </div>
        </div>
      </Section>

      <Section
        title="Perguntas de Follow-up"
        subtitle="CONVERSAÇÃO CONTEXTUAL"
        background="white"
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-gray-700 dark:text-slate-300 mb-6 text-center">
            Depois de receber uma resposta, você pode continuar a conversa. O chat mantém contexto da conversa.
          </p>

          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-8 border-2 border-indigo-200 dark:border-indigo-800 shadow-xl">
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
                <p className="text-sm font-semibold text-gray-600 dark:text-slate-400 mb-1">Pergunta inicial:</p>
                <p className="text-gray-900 dark:text-slate-100">"Por que no-show subiu?"</p>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
                <p className="text-sm font-semibold text-primary dark:text-primary-light mb-2">🤖 Resposta:</p>
                <p className="text-sm text-gray-700 dark:text-slate-300">(análise completa com 3 fatores identificados...)</p>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-700">
                <p className="text-sm font-semibold text-purple-600 dark:text-purple-400 mb-2">💬 Follow-up possível:</p>
                <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                  <li>• "Mostre dados de no-show dos últimos 6 meses"</li>
                  <li>• "Como implementar lembretes mais efetivos?"</li>
                  <li>• "Qual seria o impacto de mudar todos horários para manhã?"</li>
                  <li>• "Me dê lista dos 20 candidatos aprovados para reativar"</li>
                </ul>
              </div>

              <div className="text-center text-sm text-gray-600 dark:text-slate-400 italic">
                A IA entende que você está se referindo ao assunto anterior.
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Frequência e Acesso"
        subtitle="SEMPRE DISPONÍVEL"
        background="gradient"
      >
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Frequência */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4 flex items-center gap-2">
              <span className="text-2xl">⏰</span> Modo Proativo
            </h3>
            <p className="text-gray-700 dark:text-slate-300 mb-4">
              O Agente Especialista roda automaticamente:
            </p>
            <ul className="space-y-2 text-gray-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-primary dark:text-primary-light">•</span>
                <span>Todo dia às 8h da manhã</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary dark:text-primary-light">•</span>
                <span>Sempre que uma métrica ultrapassa threshold crítico</span>
              </li>
            </ul>
            <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-gray-700 dark:text-slate-300">
                Você abre o dashboard e vê os insights detectados nas últimas 24 horas.
              </p>
            </div>
          </div>

          {/* Acesso */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4 flex items-center gap-2">
              <span className="text-2xl">💬</span> Como Acessar
            </h3>
            <p className="text-gray-700 dark:text-slate-300 mb-4">
              O chat está sempre disponível no dashboard:
            </p>
            <ul className="space-y-2 text-gray-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-primary dark:text-primary-light">•</span>
                <span>Botão flutuante visível em todas as páginas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary dark:text-primary-light">•</span>
                <span>Clica e o chat abre instantaneamente</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary dark:text-primary-light">•</span>
                <span>Histórico de conversas salvo por sessão</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary dark:text-primary-light">•</span>
                <span>Exportar análises em PDF ou texto</span>
              </li>
            </ul>
            <div className="mt-6 bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
              <p className="text-sm text-gray-700 dark:text-slate-300">
                <strong className="text-green-700 dark:text-green-400">Disponível 24/7</strong> - Sempre pronto para responder suas perguntas.
              </p>
            </div>
          </div>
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
          <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">Depende de:</h3>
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
