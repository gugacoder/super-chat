import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { StatsCard } from '@/components/StatsCard'
import { Brain, MessageSquare, Target, FileEdit, CheckCircle, Mic } from 'lucide-react'

export function Agentes() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Hero
        subtitle="INTELIGÊNCIA ARTIFICIAL APLICADA"
        title="Agentes Inteligentes"
        description="6 agentes de IA com autonomia, raciocínio complexo e capacidade de usar ferramentas. Diferente de automações simples, eles pensam, decidem e agem."
        gradient
      />

      <Section
        title="O que são Agentes"
        subtitle="ALÉM DA AUTOMAÇÃO TRADICIONAL"
        background="white"
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-700 dark:text-slate-300 text-center mb-8">
            Agentes são componentes de IA com <strong>autonomia</strong>, <strong>raciocínio complexo</strong> e <strong>capacidade de usar ferramentas</strong>.
            Diferente de automações simples com regras fixas, agentes pensam, decidem e agem de forma inteligente.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'LLMs Avançados', desc: 'GPT-4, Claude 3.5 Sonnet' },
              { title: 'Function Calling', desc: 'Uso de ferramentas e APIs' },
              { title: 'Contexto e Memória', desc: 'Mantém histórico e aprende' },
              { title: 'Raciocínio Multi-Etapa', desc: 'Pensa em múltiplos passos' },
              { title: 'Explicações Humanizadas', desc: 'Comunica decisões claramente' },
              { title: 'Autonomia', desc: 'Age sem intervenção humana' }
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-700 dark:text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        title="Os 6 Agentes do Sistema"
        subtitle="CADA UM COM SUA ESPECIALIDADE"
        background="gradient"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Brain, emoji: '🧠', title: 'ESTRATEGISTA', desc: 'Formula perguntas estratégicas proativamente' },
            { icon: MessageSquare, emoji: '💬', title: 'ANALISTA', desc: 'Responde perguntas com análise profunda' },
            { icon: Target, emoji: '🎯', title: 'MATCHER', desc: 'Recomenda melhores candidatos para cada caso' },
            { icon: FileEdit, emoji: '✍️', title: 'REESCRITOR', desc: 'Humaniza relatórios com qualidade profissional' },
            { icon: CheckCircle, emoji: '✅', title: 'VALIDADOR', desc: 'Garante qualidade antes do envio' },
            { icon: Mic, emoji: '🎙️', title: 'ANALISADOR', desc: 'Extrai insights de transcrições' }
          ].map((agent, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border-2 border-purple-200 dark:border-purple-800 hover:scale-105 transition-transform">
              <div className="flex items-center gap-3 mb-4">
                <agent.icon className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                <span className="text-2xl">{agent.emoji}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-2">{i + 1}. {agent.title}</h3>
              <p className="text-sm text-gray-700 dark:text-slate-300">{agent.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Agente 1: Estrategista */}
      <Section
        title="🧠 1. Estrategista"
        subtitle="IDENTIFICAÇÃO PROATIVA DE ANOMALIAS"
        background="white"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Função</h4>
              <p className="text-gray-700 dark:text-slate-300 mb-6">
                Identifica anomalias nos dados e formula perguntas estratégicas proativamente.
              </p>

              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Usado em</h4>
              <div className="inline-block px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-lg font-medium">
                Chat Analítico com IA
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Quando roda</h4>
              <ul className="space-y-2 text-gray-700 dark:text-slate-300">
                <li>• Todo dia às 8h da manhã</li>
                <li>• Semanalmente</li>
                <li>• Quando métrica ultrapassa threshold configurado</li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 border-2 border-purple-200 dark:border-purple-800">
            <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Como funciona</h4>
            <ol className="space-y-3 text-gray-700 dark:text-slate-300 mb-6">
              <li>1. Consulta métricas do dashboard</li>
              <li>2. Compara com histórico e baseline</li>
              <li>3. Identifica anomalias (variações &gt;15%)</li>
              <li>4. Formula perguntas estratégicas via LLM</li>
              <li>5. Rankeia por urgência/relevância</li>
              <li>6. Salva top 3-5 perguntas</li>
            </ol>

            <div className="bg-white dark:bg-slate-800 rounded-lg p-6 font-mono text-sm">
              <p className="text-gray-500 dark:text-slate-400 mb-2">// Exemplo de saída:</p>
              <pre className="text-gray-800 dark:text-slate-200 overflow-x-auto">
{`{
  "perguntas": [
    {
      "urgencia": "alta",
      "pergunta": "Por que taxa de no-show subiu 30%?",
      "contexto": "No-show passou de 18% para 28%",
      "sugestao_acao": "Verificar sistema de lembretes"
    }
  ]
}`}
              </pre>
            </div>
          </div>

          <div className="mt-8 bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
            <h4 className="font-bold text-green-700 dark:text-green-400 mb-3">Resultado para o usuário</h4>
            <p className="text-gray-700 dark:text-slate-300">
              Ao abrir o dashboard pela manhã, Raquel vê um card com <strong>3 insights urgentes</strong> detectados automaticamente.
              Clica em "Analisar" e o chat já abre com a pergunta carregada.
            </p>
          </div>
        </div>
      </Section>

      {/* Agente 2: Analista */}
      <Section
        title="💬 2. Analista"
        subtitle="ANÁLISE PROFUNDA EM LINGUAGEM NATURAL"
        background="gradient"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Função</h4>
              <p className="text-gray-700 dark:text-slate-300 mb-6">
                Responde perguntas em linguagem natural com análise profunda de dados.
              </p>

              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Ferramentas disponíveis</h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300 font-mono">
                <li>• consultar_banco_dados()</li>
                <li>• calcular_estatisticas()</li>
                <li>• comparar_periodos()</li>
                <li>• gerar_grafico()</li>
                <li>• simular_cenario()</li>
                <li>• buscar_candidatos()</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Fluxo de trabalho</h4>
              <ol className="space-y-2 text-gray-700 dark:text-slate-300">
                <li>1. Usuário faz pergunta em português</li>
                <li>2. LLM interpreta intenção</li>
                <li>3. LLM decide quais ferramentas usar</li>
                <li>4. Executa ferramentas sequencialmente</li>
                <li>5. Sintetiza resposta com insights</li>
              </ol>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border-2 border-blue-200 dark:border-blue-800 shadow-xl">
            <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Exemplo prático</h4>

            <div className="mb-6">
              <p className="text-sm text-gray-500 dark:text-slate-400 mb-2">Pergunta:</p>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                <p className="text-gray-800 dark:text-slate-200 italic">
                  "Por que a taxa de no-show subiu 30% esta semana?"
                </p>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-500 dark:text-slate-400 mb-2">Resposta do agente:</p>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg p-6 border border-green-200 dark:border-green-800">
                <p className="text-gray-800 dark:text-slate-200 font-semibold mb-4">Identifiquei 3 fatores principais:</p>
                <div className="space-y-4 text-sm text-gray-700 dark:text-slate-300">
                  <div>
                    <p className="font-semibold">1. Lembretes de WhatsApp não foram enviados segunda e terça (falha no sistema)</p>
                    <p className="ml-4">→ 12 das 15 faltas foram nesses dias</p>
                  </div>
                  <div>
                    <p className="font-semibold">2. Chuva forte segunda-feira</p>
                    <p className="ml-4">→ Entrevistas presenciais: 40% falta</p>
                    <p className="ml-4">→ Entrevistas online: apenas 8% falta</p>
                  </div>
                  <div>
                    <p className="font-semibold">3. Horários concentrados 15h-17h</p>
                    <p className="ml-4">→ Esse horário sempre tem +25% de falta</p>
                    <p className="ml-4">→ Melhor horário: 9h-11h (12% falta)</p>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded p-4 border-l-4 border-blue-500 mt-4">
                    <p className="font-semibold text-blue-700 dark:text-blue-400 mb-2">RECOMENDAÇÕES:</p>
                    <ul className="space-y-1">
                      <li>• Verificar sistema de lembretes (urgente)</li>
                      <li>• Priorizar entrevistas online em dias de chuva</li>
                      <li>• Realocar entrevistas para período da manhã</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-sm text-gray-600 dark:text-slate-400">
              <strong>Tecnologia:</strong> GPT-4 com function calling ou Claude 3.5 | LangChain | Tempo: 30-60s
            </div>
          </div>
        </div>
      </Section>

      {/* Agente 3: Matcher */}
      <Section
        title="🎯 3. Matcher"
        subtitle="MATCHING INTELIGENTE CANDIDATO-ASSISTIDO"
        background="white"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Função</h4>
              <p className="text-gray-700 dark:text-slate-300 mb-6">
                Recomendar top 5 candidatos ideais para cada assistido baseado em análise inteligente.
              </p>

              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Critérios de Score (0-100%)</h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                <li>• 30% Experiência Relevante</li>
                <li>• 20% Proximidade Geográfica</li>
                <li>• 15% Disponibilidade Horário</li>
                <li>• 15% Habilidades Técnicas</li>
                <li>• 10% Histórico de Sucesso (NPS)</li>
                <li>• 10% Soft Skills</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Como funciona</h4>
              <ol className="space-y-2 text-gray-700 dark:text-slate-300">
                <li>1. Filtra 4.487 candidatos por critérios eliminatórios</li>
                <li>2. Calcula score com 6 critérios ponderados</li>
                <li>3. Gera explicação humanizada para cada um</li>
                <li>4. Rankeia por score final</li>
                <li>5. Retorna top 5 com explicações</li>
              </ol>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8 border-2 border-green-200 dark:border-green-800 shadow-xl">
            <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Exemplo de recomendação</h4>

            <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h5 className="text-lg font-bold text-gray-900 dark:text-slate-100">Maria Santos</h5>
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">94%</div>
              </div>

              <p className="text-gray-700 dark:text-slate-300 mb-4">
                <strong>Por que é boa opção:</strong> 3 anos de experiência com Alzheimer (NPS 9.2 no último caso),
                mora a 2km de distância, disponível para plantão 24h a partir de hoje. Família anterior a recomenda fortemente.
                Demonstrou paciência e empatia excepcionais em casos de demência.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded p-3">
                  <p className="text-gray-600 dark:text-slate-400">Experiência</p>
                  <p className="font-bold text-blue-700 dark:text-blue-400">30/30</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded p-3">
                  <p className="text-gray-600 dark:text-slate-400">Proximidade</p>
                  <p className="font-bold text-blue-700 dark:text-blue-400">20/20</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded p-3">
                  <p className="text-gray-600 dark:text-slate-400">Disponibilidade</p>
                  <p className="font-bold text-blue-700 dark:text-blue-400">15/15</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded p-3">
                  <p className="text-gray-600 dark:text-slate-400">Habilidades</p>
                  <p className="font-bold text-blue-700 dark:text-blue-400">15/15</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded p-3">
                  <p className="text-gray-600 dark:text-slate-400">Histórico NPS</p>
                  <p className="font-bold text-blue-700 dark:text-blue-400">8/10</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded p-3">
                  <p className="text-gray-600 dark:text-slate-400">Soft Skills</p>
                  <p className="font-bold text-blue-700 dark:text-blue-400">6/10</p>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
              <p className="text-sm text-green-700 dark:text-green-400">
                <strong>Resultado:</strong> Em 2-5 minutos, Raquel recebe notificação: "Match pronto! Top score: 94%"
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Agente 4: Reescritor */}
      <Section
        title="✍️ 4. Reescritor"
        subtitle="HUMANIZAÇÃO DE RELATÓRIOS"
        background="gradient"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Função</h4>
              <p className="text-gray-700 dark:text-slate-300">
                Transformar relatórios mecânicos do PrimeCare em comunicação humanizada e profissional.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Características especiais</h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                <li>• Template flexível: varia vocabulário</li>
                <li>• Adapta tom ao contexto do dia</li>
                <li>• Personalização por assistido</li>
                <li>• Usa histórico de relatórios anteriores</li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-6 border-2 border-red-200 dark:border-red-800">
              <h4 className="text-xl font-bold text-red-700 dark:text-red-400 mb-3 flex items-center gap-2">
                <span>❌</span> ANTES: Texto mecânico
              </h4>
              <p className="text-gray-700 dark:text-slate-300 font-mono">
                "paciente almoçou bem tomou remedio assistiu tv"
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-8 border-2 border-green-200 dark:border-green-800 shadow-xl">
              <h4 className="text-xl font-bold text-green-700 dark:text-green-400 mb-4 flex items-center gap-2">
                <span>✅</span> DEPOIS: Mensagem humanizada
              </h4>
              <div className="text-gray-800 dark:text-slate-200 leading-relaxed">
                <p className="mb-3">Boa tarde, família! 🌤️</p>
                <p className="mb-3">
                  A Dona Maria teve uma tarde muito agradável. Pela manhã, ela acordou bem disposta e colaborou bastante durante o banho.
                  No almoço, saboreou o frango com legumes que tanto gosta e comeu praticamente tudo - sinal de que está se alimentando muito bem!
                </p>
                <p className="mb-3">
                  Às 14h administrei os medicamentos conforme a prescrição, sem nenhuma dificuldade. Durante a tarde, ela aproveitou para
                  assistir sua novela favorita, bem tranquila e confortável na poltrona.
                </p>
                <p className="mb-3">Ela está descansando agora. Foi um dia muito positivo! ❤️</p>
                <p className="font-semibold">Com carinho,<br/>João Oliveira<br/>Cia Cuidadores</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Agente 5: Validador */}
      <Section
        title="✅ 5. Validador"
        subtitle="GARANTIA DE QUALIDADE"
        background="white"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Função</h4>
              <p className="text-gray-700 dark:text-slate-300 mb-6">
                Garantir qualidade dos relatórios reescritos antes de enviar às famílias.
              </p>

              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Critérios de Aprovação</h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                <li>✅ Completude: todas informações presentes</li>
                <li>✅ Acurácia: zero alucinação</li>
                <li>✅ Tom adequado: profissional mas caloroso</li>
                <li>✅ Português correto: zero erros</li>
                <li>✅ Coerência temporal e lógica</li>
                <li>✅ Não expõe dados sensíveis</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Estratégia Híbrida</h4>
              <div className="space-y-4">
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
                  <p className="font-semibold text-green-700 dark:text-green-400 mb-1">Fase 1: Retry Automático</p>
                  <p className="text-sm text-gray-700 dark:text-slate-300">Resolve 94% dos casos</p>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border border-yellow-200 dark:border-yellow-800">
                  <p className="font-semibold text-yellow-700 dark:text-yellow-400 mb-1">Fase 2: Intervenção Humana</p>
                  <p className="text-sm text-gray-700 dark:text-slate-300">Notifica responsável (30 min)</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                  <p className="font-semibold text-blue-700 dark:text-blue-400 mb-1">Fase 3: Fallback</p>
                  <p className="text-sm text-gray-700 dark:text-slate-300">Envia PDF técnico + mensagem padrão</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl p-8 border-2 border-red-200 dark:border-red-800">
            <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Exemplo de feedback ao Reescritor</h4>
            <div className="bg-white dark:bg-slate-800 rounded-lg p-6 font-mono text-sm">
              <pre className="text-gray-800 dark:text-slate-200">
{`{
  "aprovado": false,
  "motivo": "Omitiu administração de medicação às 14h",
  "sugestao": "Incluir parágrafo sobre medicação",
  "severidade": "alta"
}`}
              </pre>
            </div>
            <div className="mt-4 text-sm text-gray-700 dark:text-slate-300">
              <p>O Reescritor recebe esse feedback e <strong>regenera o relatório automaticamente</strong>.</p>
              <p className="mt-2"><strong>Taxa de aprovação:</strong> 94%+ na 1ª tentativa</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Agente 6: Analisador de Entrevistas */}
      <Section
        title="🎙️ 6. Analisador de Entrevistas"
        subtitle="EXTRAÇÃO INTELIGENTE DE INSIGHTS"
        background="gradient"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Função</h4>
              <p className="text-gray-700 dark:text-slate-300 mb-6">
                Extrair dados estruturados e insights de transcrições de entrevistas.
              </p>

              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">O que extrai</h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                <li>• Experiências detalhadas (duração, condição)</li>
                <li>• Habilidades técnicas e soft skills</li>
                <li>• Disponibilidade real</li>
                <li>• Motivação e valores</li>
                <li>• Red flags e green flags</li>
                <li>• Perfil ideal para qual tipo de caso</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Antes vs Depois</h4>
              <div className="space-y-4">
                <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border border-red-200 dark:border-red-800">
                  <p className="font-semibold text-red-700 dark:text-red-400 mb-1">ANTES (manual)</p>
                  <p className="text-sm text-gray-700 dark:text-slate-300">Raquel assiste 45 min de gravação e toma notas. Tempo: 1-2 horas</p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
                  <p className="font-semibold text-green-700 dark:text-green-400 mb-1">DEPOIS (com agente)</p>
                  <p className="text-sm text-gray-700 dark:text-slate-300">Recebe resumo estruturado completo. Tempo: 2 minutos para revisar</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border-2 border-purple-200 dark:border-purple-800 shadow-xl">
            <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-6">Exemplo de análise estruturada</h4>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-bold text-gray-900 dark:text-slate-100 mb-3">Experiências</h5>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-sm">
                  <p className="font-semibold text-blue-700 dark:text-blue-400">Alzheimer - 36 meses</p>
                  <p className="text-gray-700 dark:text-slate-300 mt-1">
                    Cuidou de Dona Ana por 3 anos. Caso avançado com agitação. Família considera parte da família.
                  </p>
                </div>
              </div>

              <div>
                <h5 className="font-bold text-gray-900 dark:text-slate-100 mb-3">Soft Skills</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 rounded p-2">
                    <span className="text-gray-700 dark:text-slate-300">Empatia</span>
                    <span className="font-bold text-green-600 dark:text-green-400">Alta</span>
                  </div>
                  <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 rounded p-2">
                    <span className="text-gray-700 dark:text-slate-300">Paciência</span>
                    <span className="font-bold text-green-600 dark:text-green-400">Alta</span>
                  </div>
                  <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-900/20 rounded p-2">
                    <span className="text-gray-700 dark:text-slate-300">Comunicação</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">Boa</span>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="font-bold text-green-700 dark:text-green-400 mb-3">Green Flags</h5>
                <ul className="space-y-1 text-sm text-gray-700 dark:text-slate-300">
                  <li>✅ Caso de sucesso de 3 anos</li>
                  <li>✅ Família recomenda fortemente</li>
                  <li>✅ Demonstrou empatia genuína</li>
                  <li>✅ Desenvolveu técnicas próprias</li>
                </ul>
              </div>

              <div>
                <h5 className="font-bold text-gray-900 dark:text-slate-100 mb-3">Perfil Ideal Para</h5>
                <div className="flex flex-wrap gap-2">
                  {['Alzheimer', 'Demência', 'Idosos agitados'].map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-sm font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
              <p className="font-semibold text-purple-700 dark:text-purple-400 mb-2">Resumo Executivo</p>
              <p className="text-sm text-gray-700 dark:text-slate-300">
                Candidata com 8 anos de experiência total, especializada em Alzheimer e demência. Alta empatia e paciência comprovadas
                em caso de longa duração. Desenvolveu técnicas próprias para lidar com agitação. Fortemente recomendada para casos de demência.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Comparação Antes vs Depois */}
      <Section
        title="Antes vs Depois"
        subtitle="IMPACTO REAL DA IA"
        background="white"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {[
            {
              title: 'Análise de Dados',
              before: { text: '2-4 horas para analisar métricas', subtext: 'Insights críticos passam despercebidos' },
              after: { text: 'Insights em 60 segundos', subtext: 'IA detecta anomalias automaticamente' }
            },
            {
              title: 'Relatórios às Famílias',
              before: { text: '70% com erros de português', subtext: '15% das famílias reclamam' },
              after: { text: '0% com erros', subtext: '4-5% reclamações (70% redução)' }
            },
            {
              title: 'Matching Candidato-Assistido',
              before: { text: 'Análise manual de currículos', subtext: 'Tempo: 2-5 dias' },
              after: { text: 'IA analisa 4.487 candidatos', subtext: 'Tempo: 2-5 minutos' }
            },
            {
              title: 'Processamento de Entrevistas',
              before: { text: 'Assiste 45 min de gravação', subtext: 'Tempo: 1-2 horas' },
              after: { text: 'Resumo estruturado pronto', subtext: 'Tempo: 2 minutos' }
            }
          ].map((item, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-slate-700">
              <h4 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-6">{item.title}</h4>

              <div className="space-y-4">
                <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500">
                  <p className="text-sm text-red-700 dark:text-red-400 font-semibold mb-1">❌ ANTES</p>
                  <p className="text-gray-800 dark:text-slate-200 font-medium">{item.before.text}</p>
                  <p className="text-sm text-gray-600 dark:text-slate-400 mt-1">{item.before.subtext}</p>
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500">
                  <p className="text-sm text-green-700 dark:text-green-400 font-semibold mb-1">✅ DEPOIS</p>
                  <p className="text-gray-800 dark:text-slate-200 font-medium">{item.after.text}</p>
                  <p className="text-sm text-gray-600 dark:text-slate-400 mt-1">{item.after.subtext}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Impacto Mensurável */}
      <Section
        title="Impacto Mensurável"
        subtitle="RESULTADOS CONCRETOS"
        background="gradient"
      >
        <div className="max-w-6xl mx-auto space-y-8">
          <div>
            <h3 className="text-2xl font-bold text-center text-gray-900 dark:text-slate-100 mb-6">Economia de Tempo</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                value="90%"
                label="Análise de dados"
                trend="De 2-4h para 30min/semana"
              />
              <StatsCard
                value="90%"
                label="Revisão de relatórios"
                trend="De 5h para 30min/semana"
              />
              <StatsCard
                value="99%"
                label="Matching manual"
                trend="De 2-5 dias para 2-5 minutos"
              />
              <StatsCard
                value="98%"
                label="Resumir entrevistas"
                trend="De 1-2h para 2min cada"
              />
            </div>
            <div className="mt-8 text-center">
              <div className="inline-block bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl px-8 py-6 shadow-2xl">
                <p className="text-sm font-semibold mb-2">ECONOMIA TOTAL</p>
                <p className="text-4xl font-bold mb-1">~60 horas/semana</p>
                <p className="text-2xl font-bold">R$ 19.200/mês</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-center text-gray-900 dark:text-slate-100 mb-6">Melhoria de Qualidade</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                value="100%"
                label="Relatórios com erros"
                trend="De 70% para 0%"
              />
              <StatsCard
                value="70%"
                label="Reclamações famílias"
                trend="De 15% para 4-5%"
              />
              <StatsCard
                value="94%"
                label="Insights perdidos"
                trend="De ~80% para ~5%"
              />
              <StatsCard
                value="75%"
                label="Matches subótimos"
                trend="De ~60% para ~15%"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Tecnologias */}
      <Section
        title="Tecnologias"
        subtitle="STACK MODERNO DE IA"
        background="white"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border-2 border-blue-200 dark:border-blue-800">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-6">LLMs Utilizados</h3>

            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-blue-700 dark:text-blue-400 mb-3">GPT-4 (OpenAI)</h4>
                <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                  <li>• Reescritor (relatórios)</li>
                  <li>• Analisador de Entrevistas</li>
                  <li>• Matcher (explicações)</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-purple-700 dark:text-purple-400 mb-3">Claude 3.5 Sonnet (Anthropic)</h4>
                <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                  <li>• Validador (melhor em validação)</li>
                  <li>• Estrategista + Analista</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 border-2 border-purple-200 dark:border-purple-800">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-6">Framework & Infraestrutura</h3>

            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-800 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-2">LangChain</h4>
                <p className="text-sm text-gray-700 dark:text-slate-300">Orquestração de agents e tools</p>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-2">Qdrant</h4>
                <p className="text-sm text-gray-700 dark:text-slate-300">RAG: Busca vetorial para contexto</p>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-2">n8n</h4>
                <p className="text-sm text-gray-700 dark:text-slate-300">Orquestração de workflows</p>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-2">MongoDB + Redis</h4>
                <p className="text-sm text-gray-700 dark:text-slate-300">Cache de dados + Filas assíncronas</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Próximos Passos */}
      <Section
        title="Próximos Passos"
        subtitle="ROADMAP DE IMPLEMENTAÇÃO"
        background="gradient"
      >
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-8 border-2 border-green-200 dark:border-green-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="px-4 py-2 bg-green-600 dark:bg-green-700 text-white rounded-full font-bold">Fase 1</div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Implementação Base (4 semanas)</h3>
            </div>
            <ul className="space-y-2 text-gray-700 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <span className="text-green-600 dark:text-green-400">✓</span>
                <span><strong>Reescritor + Validador</strong> (Humanização de Relatórios)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600 dark:text-green-400">✓</span>
                <span><strong>Estrategista + Analista</strong> (Chat Analítico)</span>
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-8 border-2 border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-full font-bold">Fase 2</div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Inteligência Avançada (4 semanas)</h3>
            </div>
            <ul className="space-y-2 text-gray-700 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <span className="text-blue-600 dark:text-blue-400">✓</span>
                <span><strong>Analisador de Entrevistas</strong> (Memória de Entrevista)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600 dark:text-blue-400">✓</span>
                <span><strong>Matcher</strong> (Matching Inteligente)</span>
              </li>
            </ul>
          </div>

          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-2xl p-8 border-2 border-purple-200 dark:border-purple-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="px-4 py-2 bg-purple-600 dark:bg-purple-700 text-white rounded-full font-bold">Fase 3</div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Otimização (2 semanas)</h3>
            </div>
            <ul className="space-y-2 text-gray-700 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <span className="text-purple-600 dark:text-purple-400">✓</span>
                <span><strong>Fine-tuning de prompts</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-purple-600 dark:text-purple-400">✓</span>
                <span><strong>Aprendizado contínuo</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-purple-600 dark:text-purple-400">✓</span>
                <span><strong>Feedback loops</strong></span>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section background="gray" className="text-center">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-6">
            IA que pensa, decide e age
          </h3>
          <p className="text-lg text-gray-700 dark:text-slate-300 mb-8">
            Não são apenas automações. São agentes inteligentes que transformam a operação da Cia Cuidadores
            economizando 60 horas/semana e melhorando radicalmente a qualidade de todos os processos.
          </p>
          <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl px-8 py-4 shadow-2xl">
            <p className="text-2xl font-bold">6 Agentes = Transformação Completa</p>
          </div>
        </div>
      </Section>
    </div>
  )
}
