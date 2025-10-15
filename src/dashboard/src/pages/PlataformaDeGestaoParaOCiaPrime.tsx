import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { ProblemSolutionBlock } from '@/components/ProblemSolutionBlock'
import { BarChart3, Bell, MessageSquare, CheckSquare } from 'lucide-react'

export function PlataformaDeGestaoParaOCiaPrime() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Hero
        subtitle="FASE 1 - FUNDAÇÃO"
        title="Plataforma de Gestão"
        description="Central unificada com 4 módulos reutilizáveis. Todas as 7 soluções se integram a estes módulos. Interface consistente, visão integrada."
        gradient
      />

      <Section background="white">
        <ProblemSolutionBlock
          problem="Cada solução isolada criaria interface própria. Equipe teria que aprender N sistemas diferentes. Impossível ter visão integrada. Notificações fragmentadas em múltiplos canais."
          solution="Plataforma centralizada com 4 módulos reutilizáveis. Todas as 7 soluções se integram a estes módulos. Interface consistente, acesso mobile, visão integrada de todos os KPIs."
        />
      </Section>

      <Section
        title="4 Módulos Principais"
        subtitle="ARQUITETURA UNIFICADA"
        background="gradient"
      >
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Módulo 1: Dashboards */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-primary/20 dark:border-primary-light/30">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">1. 📊 Dashboards</h3>
              </div>
            </div>

            <p className="text-gray-700 dark:text-slate-300 mb-4">
              Visualização de métricas e KPIs, gráficos, filtros, exportação, atualização em tempo real.
            </p>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800 mb-4">
              <p className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Usado por:</p>
              <p className="text-sm text-blue-700 dark:text-blue-400">Todas as soluções para suas métricas específicas</p>
            </div>

            {/* Dashboard Geral Mockup */}
            <div className="bg-white dark:bg-slate-950 rounded-lg p-6 border-2 border-blue-300 dark:border-blue-700">
              <h4 className="text-lg font-bold text-blue-900 dark:text-blue-300 mb-4">📊 DASHBOARD GERAL - 13 DE OUTUBRO DE 2025</h4>

              <div className="space-y-4 text-gray-700 dark:text-slate-300">
                <div>
                  <h5 className="font-bold text-blue-800 dark:text-blue-400 mb-2">🎯 RECRUTAMENTO</h5>
                  <div className="ml-4 space-y-1 text-sm">
                    <div className="flex gap-2"><span>├─ Currículos hoje:</span><span className="font-bold">38</span></div>
                    <div className="flex gap-2"><span>├─ Entrevistas agendadas:</span><span className="font-bold">12</span></div>
                    <div className="flex gap-2"><span>└─ Taxa de conversão:</span><span className="font-bold text-green-600 dark:text-green-400">87% ↗️</span></div>
                  </div>
                </div>

                <div>
                  <h5 className="font-bold text-blue-800 dark:text-blue-400 mb-2">📝 RELATÓRIOS</h5>
                  <div className="ml-4 space-y-1 text-sm">
                    <div className="flex gap-2"><span>├─ Enviados hoje:</span><span className="font-bold">285/300</span></div>
                    <div className="flex gap-2"><span>├─ Aprovação automática:</span><span className="font-bold text-green-600 dark:text-green-400">94%</span></div>
                    <div className="flex gap-2"><span>└─ Aguardando revisão:</span><span className="font-bold text-yellow-600 dark:text-yellow-400">3</span></div>
                  </div>
                </div>

                <div>
                  <h5 className="font-bold text-blue-800 dark:text-blue-400 mb-2">👥 OPERAÇÃO</h5>
                  <div className="ml-4 space-y-1 text-sm">
                    <div className="flex gap-2"><span>├─ Guardiões ativos:</span><span className="font-bold">167</span></div>
                    <div className="flex gap-2"><span>├─ Assistidos ativos:</span><span className="font-bold">81</span></div>
                    <div className="flex gap-2"><span>├─ Escalas hoje:</span><span className="font-bold">145</span></div>
                    <div className="flex gap-2"><span>└─ 🔴 Em risco de perder prêmio:</span><span className="font-bold text-red-600 dark:text-red-400">8</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Módulo 2: Notificações */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-primary/20 dark:border-primary-light/30">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <Bell className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">2. 🔔 Notificações</h3>
              </div>
            </div>

            <p className="text-gray-700 dark:text-slate-300 mb-4">
              Alertas proativos multi-canal (WhatsApp, in-app, email). Priorização: 🔴 Crítica, 🟡 Média, 🟢 Baixa.
            </p>

            {/* Exemplos de Notificações */}
            <div className="space-y-3">
              {/* Crítica */}
              <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-2 border-red-300 dark:border-red-700">
                <p className="font-bold text-red-900 dark:text-red-300 mb-2">🔴 CRÍTICA (ação imediata):</p>
                <ul className="text-sm text-red-800 dark:text-red-400 space-y-1 ml-4">
                  <li>• Candidato score alto aguardando aprovação há 2h</li>
                  <li>• Relatório reprovado 2x pelo validador</li>
                  <li>• Guardião nível vermelho não bateu ponto</li>
                </ul>
              </div>

              {/* Média */}
              <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border border-yellow-300 dark:border-yellow-700">
                <p className="font-bold text-yellow-900 dark:text-yellow-300 mb-2">🟡 MÉDIA (ação em até 30min):</p>
                <div className="text-sm text-yellow-800 dark:text-yellow-400 space-y-2">
                  <p className="font-semibold">Exemplo via WhatsApp:</p>
                  <div className="bg-white dark:bg-slate-900 rounded p-3 border border-yellow-200 dark:border-yellow-800">
                    <p className="font-bold mb-1">⚠️ ALERTA MÉDIO - Relatório</p>
                    <p>Relatório de Dona Maria Silva precisa de atenção urgente.</p>
                    <p className="mt-2 text-xs">Motivo: Omitiu administração de medicação</p>
                    <p className="text-xs">Tentativas automáticas: 2/2 (reprovadas)</p>
                    <p className="mt-2 text-blue-600 dark:text-blue-400">[Revisar Agora] → Fila de aprovações</p>
                    <p className="text-xs mt-1">Tempo para fallback: 28 minutos</p>
                  </div>
                </div>
              </div>

              {/* Baixa */}
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-300 dark:border-green-700">
                <p className="font-bold text-green-900 dark:text-green-300 mb-2">🟢 BAIXA (informativa):</p>
                <ul className="text-sm text-green-800 dark:text-green-400 space-y-1 ml-4">
                  <li>• Novo candidato cadastrado</li>
                  <li>• Relatório semanal disponível</li>
                  <li>• Meta de adesão ao ponto atingida</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Módulo 3: Insights + Chat */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-primary/20 dark:border-primary-light/30">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">3. 💬 Insights + Chat</h3>
              </div>
            </div>

            <p className="text-gray-700 dark:text-slate-300 mb-4">
              Chat em linguagem natural, IA responde perguntas estratégicas, insights proativos diários, histórico.
            </p>

            {/* Exemplos de Conversas */}
            <div className="space-y-4">
              {/* Pergunta Simples */}
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
                <p className="font-semibold text-purple-900 dark:text-purple-300 mb-3">Pergunta simples:</p>
                <div className="space-y-2 text-sm">
                  <div className="bg-white dark:bg-slate-900 rounded p-3 border-l-4 border-blue-500">
                    <p className="text-blue-700 dark:text-blue-400">👤 "Quantos candidatos se inscreveram esta semana?"</p>
                  </div>
                  <div className="bg-white dark:bg-slate-900 rounded p-3 border-l-4 border-purple-500">
                    <p className="text-purple-700 dark:text-purple-400">🤖 "Foram 142 candidatos de segunda a hoje (sexta). Isso representa um aumento de 23% em relação à semana passada (115 candidatos)."</p>
                  </div>
                </div>
              </div>

              {/* Pergunta Complexa */}
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
                <p className="font-semibold text-purple-900 dark:text-purple-300 mb-3">Pergunta complexa:</p>
                <div className="space-y-2 text-sm">
                  <div className="bg-white dark:bg-slate-900 rounded p-3 border-l-4 border-blue-500">
                    <p className="text-blue-700 dark:text-blue-400">👤 "Qual guardião tem melhor taxa de satisfação das famílias nos últimos 3 meses?"</p>
                  </div>
                  <div className="bg-white dark:bg-slate-900 rounded p-3 border-l-4 border-purple-500">
                    <div className="text-purple-700 dark:text-purple-400 space-y-2">
                      <p>🤖 "Analisando os relatórios dos últimos 3 meses:</p>
                      <div className="ml-4">
                        <p>1º João Silva - NPS 9.2 (45 relatórios)</p>
                        <p>2º Ana Costa - NPS 8.9 (38 relatórios)</p>
                        <p>3º Pedro Santos - NPS 8.7 (52 relatórios)</p>
                      </div>
                      <p className="mt-2">Destaques do João:</p>
                      <ul className="ml-4 space-y-1">
                        <li>• 100% de adesão ao ponto</li>
                        <li>• Zero reclamações de famílias</li>
                        <li>• Feedbacks mencionam 'carinhoso' e 'atencioso'"</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Insight Proativo */}
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
                <p className="font-semibold text-purple-900 dark:text-purple-300 mb-3">Insights proativos (notificação matinal):</p>
                <div className="bg-white dark:bg-slate-900 rounded p-3 border-l-4 border-purple-500">
                  <div className="text-purple-700 dark:text-purple-400 text-sm space-y-2">
                    <p className="font-bold">🤖 "Bom dia! Alguns insights de hoje:</p>
                    <div className="ml-4 space-y-1">
                      <p>📈 Recrutamento está 30% acima da média mensal</p>
                      <p>⚠️ Taxa de no-show subiu de 25% para 32% esta semana</p>
                      <p className="ml-4 text-xs">→ Sugestão: Aumentar frequência de lembretes?</p>
                      <p>✅ Satisfação com relatórios: 8.9/10 (recorde!)"</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Módulo 4: Fila de Aprovações */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-primary/20 dark:border-primary-light/30">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <CheckSquare className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">4. ✅ Fila de Aprovações</h3>
              </div>
            </div>

            <p className="text-gray-700 dark:text-slate-300 mb-4">
              Espaço operacional para validação humana. Preview lado a lado, ações rápidas, timer de urgência.
            </p>

            {/* Fila de Aprovações Mockup */}
            <div className="bg-white dark:bg-slate-950 rounded-lg p-6 border-2 border-green-300 dark:border-green-700">
              <h4 className="text-lg font-bold text-green-900 dark:text-green-300 mb-2">✅ FILA DE APROVAÇÕES</h4>
              <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">⚠️ 3 ITENS AGUARDANDO REVISÃO</p>

              <div className="space-y-4">
                {/* Item 1: Urgente */}
                <div className="border-2 border-red-300 dark:border-red-700 rounded-lg p-4 bg-red-50 dark:bg-red-900/20">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="font-bold text-red-900 dark:text-red-300">🔴 URGENTE - 15 min restantes</h5>
                  </div>
                  <div className="space-y-1 text-sm text-gray-700 dark:text-slate-300 mb-3">
                    <p><span className="font-semibold">Tipo:</span> Relatório - Dona Maria Silva</p>
                    <p><span className="font-semibold">Motivo:</span> Omitiu medicação (2 tentativas IA)</p>
                    <p><span className="font-semibold">Guardião:</span> João Oliveira</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-3 py-1 bg-blue-500 text-white rounded text-xs font-semibold">Ver Original</button>
                    <button className="px-3 py-1 bg-blue-500 text-white rounded text-xs font-semibold">Ver Versão IA</button>
                    <button className="px-3 py-1 bg-gray-500 text-white rounded text-xs font-semibold">Editar</button>
                    <button className="px-3 py-1 bg-green-600 text-white rounded text-xs font-semibold">✓ Aprovar</button>
                    <button className="px-3 py-1 bg-red-600 text-white rounded text-xs font-semibold">✗ Rejeitar</button>
                    <button className="px-3 py-1 bg-purple-600 text-white rounded text-xs font-semibold">⟲ Retry IA</button>
                  </div>
                </div>

                {/* Item 2: Médio */}
                <div className="border-2 border-yellow-300 dark:border-yellow-700 rounded-lg p-4 bg-yellow-50 dark:bg-yellow-900/20">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="font-bold text-yellow-900 dark:text-yellow-300">🟡 MÉDIO - 2h restantes</h5>
                  </div>
                  <div className="space-y-1 text-sm text-gray-700 dark:text-slate-300 mb-3">
                    <p><span className="font-semibold">Tipo:</span> Candidato - Pedro Santos</p>
                    <p><span className="font-semibold">Motivo:</span> Score 75% (abaixo de 80%)</p>
                    <p><span className="font-semibold">Currículo:</span> 4 anos experiência, sem certificação</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-3 py-1 bg-blue-500 text-white rounded text-xs font-semibold">Ver Currículo Completo</button>
                    <button className="px-3 py-1 bg-green-600 text-white rounded text-xs font-semibold">✓ Convocar</button>
                    <button className="px-3 py-1 bg-red-600 text-white rounded text-xs font-semibold">✗ Rejeitar</button>
                    <button className="px-3 py-1 bg-purple-600 text-white rounded text-xs font-semibold">💬 Pedir Info</button>
                  </div>
                </div>

                {/* Item 3: Baixo */}
                <div className="border border-gray-300 dark:border-slate-600 rounded-lg p-4 bg-gray-50 dark:bg-slate-800/50">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="font-bold text-gray-900 dark:text-slate-300">🟢 BAIXO - 24h restantes</h5>
                  </div>
                  <div className="space-y-1 text-sm text-gray-700 dark:text-slate-300 mb-3">
                    <p><span className="font-semibold">Tipo:</span> Escala - Conflito de alocação</p>
                    <p><span className="font-semibold">Problema:</span> 2 guardiões agendados mesmo horário</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-3 py-1 bg-blue-500 text-white rounded text-xs font-semibold">Ver Conflito</button>
                    <button className="px-3 py-1 bg-green-600 text-white rounded text-xs font-semibold">Resolver</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Como as Soluções Usam a Plataforma"
        subtitle="MATRIZ DE INTEGRAÇÃO"
        background="white"
      >
        <div className="max-w-6xl mx-auto overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-primary text-white">
                <th className="border border-primary/30 p-4 text-left font-bold">Solução</th>
                <th className="border border-primary/30 p-4 text-center font-bold">📊 Dashboards</th>
                <th className="border border-primary/30 p-4 text-center font-bold">🔔 Notificações</th>
                <th className="border border-primary/30 p-4 text-center font-bold">💬 Chat IA</th>
                <th className="border border-primary/30 p-4 text-center font-bold">✅ Fila</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800">
              <tr className="hover:bg-gray-50 dark:hover:bg-slate-700">
                <td className="border border-gray-200 dark:border-slate-700 p-4 font-semibold text-gray-900 dark:text-slate-100">Recrutamento</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">Funil, no-show</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">Candidato não confirmou</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">"Taxa no-show?"</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">Score &lt;80%</td>
              </tr>
              <tr className="hover:bg-gray-50 dark:hover:bg-slate-700">
                <td className="border border-gray-200 dark:border-slate-700 p-4 font-semibold text-gray-900 dark:text-slate-100">Relatórios</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">Enviados/aprovados</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">Precisa revisão</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">"Guardiões melhor NPS?"</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">Reprovado 2x</td>
              </tr>
              <tr className="hover:bg-gray-50 dark:hover:bg-slate-700">
                <td className="border border-gray-200 dark:border-slate-700 p-4 font-semibold text-gray-900 dark:text-slate-100">Expectativas</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">Adesão ao ponto</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">Guardião em risco</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">"Por que Ana falha?"</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">Exceções</td>
              </tr>
              <tr className="hover:bg-gray-50 dark:hover:bg-slate-700">
                <td className="border border-gray-200 dark:border-slate-700 p-4 font-semibold text-gray-900 dark:text-slate-100">Matching</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">Análises solicitadas</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">Match pronto</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">"Por que 94%?"</td>
                <td className="border border-gray-200 dark:border-slate-700 p-4 text-center text-sm text-gray-700 dark:text-slate-300">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        title="Personas e Casos de Uso"
        subtitle="JORNADAS TÍPICAS"
        background="gradient"
      >
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Persona 1: Responsável pela Administração */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-primary/20 dark:border-primary-light/30">
            <h3 className="text-2xl font-bold text-primary dark:text-primary-light mb-6">Responsável pela Administração</h3>

            <div className="space-y-6">
              {/* Manhã */}
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-bold text-lg text-gray-900 dark:text-slate-100 mb-3">Manhã (08h):</h4>
                <ol className="space-y-2 text-gray-700 dark:text-slate-300 text-sm">
                  <li>1. Abre Dashboard → Vê resumo do dia</li>
                  <li>2. Lê Notificação: "3 candidatos não confirmaram entrevista de hoje"</li>
                  <li>3. Entra na Fila de Aprovações → Cancela horários e libera agenda</li>
                  <li>4. Usa Chat IA: "Qual a taxa de no-show esta semana?"</li>
                </ol>
              </div>

              {/* Tarde */}
              <div className="border-l-4 border-orange-500 pl-4">
                <h4 className="font-bold text-lg text-gray-900 dark:text-slate-100 mb-3">Tarde (14h):</h4>
                <ol className="space-y-2 text-gray-700 dark:text-slate-300 text-sm">
                  <li>1. Recebe Notificação WhatsApp: "Relatório de Dona Maria precisa de revisão"</li>
                  <li>2. Abre Fila de Aprovações → Vê relatório original vs IA</li>
                  <li>3. Edita um parágrafo e aprova</li>
                  <li>4. Volta ao Dashboard → Monitora envios de relatórios do turno</li>
                </ol>
              </div>

              {/* Noite */}
              <div className="border-l-4 border-purple-500 pl-4">
                <h4 className="font-bold text-lg text-gray-900 dark:text-slate-100 mb-3">Noite (19h):</h4>
                <ol className="space-y-2 text-gray-700 dark:text-slate-300 text-sm">
                  <li>1. Insight proativo chega: "Taxa de satisfação com relatórios bateu recorde"</li>
                  <li>2. Usa Chat IA: "Quais guardiões contribuíram para essa melhoria?"</li>
                  <li>3. Agenda reconhecimento para equipe baseado na análise</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Persona 2: Supervisora de Campo */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-primary/20 dark:border-primary-light/30">
            <h3 className="text-2xl font-bold text-primary dark:text-primary-light mb-6">Supervisora de Campo</h3>

            <div className="border-l-4 border-green-500 pl-4">
              <h4 className="font-bold text-lg text-gray-900 dark:text-slate-100 mb-3">Durante o dia:</h4>
              <ol className="space-y-2 text-gray-700 dark:text-slate-300 text-sm">
                <li>1. Usa Dashboard mobile → Monitora guardiões em campo</li>
                <li>2. Recebe Notificação 🔴: "Pedro (nível vermelho) não bateu ponto - em risco de perder prêmio"</li>
                <li>3. Liga para Pedro e registra justificativa</li>
                <li>4. Usa Chat IA: "Pedro já teve problemas com ponto antes?"</li>
                <li>5. Vê no Dashboard: 8 guardiões em nível vermelho hoje</li>
              </ol>
            </div>
          </div>

          {/* Persona 3: Analista Financeiro */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-primary/20 dark:border-primary-light/30">
            <h3 className="text-2xl font-bold text-primary dark:text-primary-light mb-6">Analista Financeiro</h3>

            <div className="border-l-4 border-indigo-500 pl-4">
              <h4 className="font-bold text-lg text-gray-900 dark:text-slate-100 mb-3">Final do mês:</h4>
              <ol className="space-y-2 text-gray-700 dark:text-slate-300 text-sm">
                <li>1. Abre Dashboard Financeiro → KPIs de faturamento</li>
                <li>2. Usa Chat IA: "Qual o custo médio por assistido neste mês?"</li>
                <li>3. Exporta relatório automático para diretoria</li>
                <li>4. Insight proativo: "3 contas vencidas sem notificação enviada"</li>
              </ol>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Acesso"
        subtitle="DISPONIBILIDADE"
        background="gradient"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-2 border-primary/20 dark:border-primary-light/30">
            <div className="space-y-6">
              {/* URL Web */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-2xl">🌐</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-2">URL Web</h3>
                  <p className="text-gray-700 dark:text-slate-300">
                    Acessível de qualquer dispositivo - computador, tablet ou celular.
                  </p>
                  <p className="text-sm text-primary dark:text-primary-light font-semibold mt-2">
                    https://plataforma.ciacuidadores.com.br
                  </p>
                </div>
              </div>

              {/* Login */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-2xl">🔐</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-2">Login</h3>
                  <p className="text-gray-700 dark:text-slate-300">
                    Usuário e senha individuais.
                  </p>
                  <p className="text-sm text-gray-600 dark:text-slate-400 mt-2">
                    Permissões configuráveis por papel: Administração, Supervisão, Financeiro, etc.
                  </p>
                </div>
              </div>

              {/* Mobile PWA */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-2xl">📱</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-2">Mobile</h3>
                  <p className="text-gray-700 dark:text-slate-300">
                    PWA (Progressive Web App) para acesso offline quando necessário.
                  </p>
                  <p className="text-sm text-gray-600 dark:text-slate-400 mt-2">
                    Instale no celular como um app nativo, com notificações push e funcionamento offline.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-slate-700">
              <p className="text-center text-sm text-gray-600 dark:text-slate-400">
                💡 <span className="font-semibold">Dica:</span> Supervisores de campo podem usar a versão mobile para monitorar operações em tempo real de qualquer lugar
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Arquitetura Conceitual"
        subtitle="3 CAMADAS"
        background="gradient"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white dark:bg-slate-950 rounded-2xl p-8 border-2 border-primary/30 dark:border-primary-light/40">
            <h3 className="text-xl font-bold text-center text-primary dark:text-primary-light mb-8">PLATAFORMA DE GESTÃO DO CIAPRIME</h3>

            {/* Camada 3: Fontes de Dados */}
            <div className="mb-8">
              <div className="bg-gradient-to-r text-white rounded-lg p-6 mb-4">
                <h4 className="text-lg font-bold text-center mb-4">FONTES DE DADOS</h4>
                <div className="grid md:grid-cols-3 gap-4 text-center">
                  <div className="bg-white/10 rounded p-3">
                    <p className="font-bold">PrimeCare API</p>
                    <p className="text-xs mt-1 opacity-80">Sistema principal</p>
                  </div>
                  <div className="bg-white/10 rounded p-3">
                    <p className="font-bold">WhatsApp Business</p>
                    <p className="text-xs mt-1 opacity-80">Comunicação</p>
                  </div>
                  <div className="bg-white/10 rounded p-3">
                    <p className="font-bold">Base de Cache</p>
                    <p className="text-xs mt-1 opacity-80">Cache e logs</p>
                  </div>
                </div>
              </div>
              <div className="text-center text-gray-400 dark:text-slate-500 text-2xl">⬇️</div>
            </div>

            {/* Camada 1: Plataforma */}
            <div className="mb-8">
              <div className="bg-gradient-to-r text-white rounded-lg p-6 mb-4">
                <h4 className="text-lg font-bold text-center mb-4">PLATAFORMA DE GESTÃO (Interface Unificada)</h4>
                <div className="grid md:grid-cols-4 gap-4 text-center">
                  <div className="bg-white/10 rounded p-3">
                    <p className="font-bold text-sm">📊 Dashboards</p>
                  </div>
                  <div className="bg-white/10 rounded p-3">
                    <p className="font-bold text-sm">🔔 Notificações</p>
                  </div>
                  <div className="bg-white/10 rounded p-3">
                    <p className="font-bold text-sm">💬 Insights+Chat</p>
                  </div>
                  <div className="bg-white/10 rounded p-3">
                    <p className="font-bold text-sm">✅ Fila de Aprovações</p>
                  </div>
                </div>
              </div>
              <div className="text-center text-gray-400 dark:text-slate-500 text-2xl">⬇️</div>
            </div>

            {/* Camada 2: Soluções */}
            <div className="mb-8">
              <div className="bg-gradient-to-r text-white rounded-lg p-6 mb-4">
                <h4 className="text-lg font-bold text-center mb-4">CAMADA DE INTEGRAÇÃO (7 soluções)</h4>
                <div className="grid md:grid-cols-3 gap-3 text-center text-sm">
                  <div className="bg-white/10 rounded p-2">
                    <p className="font-semibold">Recrutamento Automatizado</p>
                  </div>
                  <div className="bg-white/10 rounded p-2">
                    <p className="font-semibold">Memória de Entrevista</p>
                  </div>
                  <div className="bg-white/10 rounded p-2">
                    <p className="font-semibold">Dashboard Analítico</p>
                  </div>
                  <div className="bg-white/10 rounded p-2">
                    <p className="font-semibold">Chat Analítico com IA</p>
                  </div>
                  <div className="bg-white/10 rounded p-2">
                    <p className="font-semibold">Humanização de Relatórios</p>
                  </div>
                  <div className="bg-white/10 rounded p-2">
                    <p className="font-semibold">Assistente de Expectativas</p>
                  </div>
                  <div className="bg-white/10 rounded p-2">
                    <p className="font-semibold">Matching Inteligente</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-gray-700 dark:text-slate-300 text-center">
                <span className="font-bold">Fluxo:</span> Fontes de dados → 4 módulos da plataforma unificada → 7+ soluções integradas
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Benefícios"
        subtitle="3 PERSPECTIVAS"
        background="white"
      >
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Para a Equipe */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-slate-700">
            <h3 className="text-2xl font-bold text-primary dark:text-primary-light mb-4">Para a Equipe</h3>
            <ul className="space-y-3 text-gray-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">✓</span>
                <span>Um só lugar para tudo</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">✓</span>
                <span>Interface consistente</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">✓</span>
                <span>Acesso mobile</span>
              </li>
            </ul>
          </div>

          {/* Para a Gestão */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-slate-700">
            <h3 className="text-2xl font-bold text-primary dark:text-primary-light mb-4">Para a Gestão</h3>
            <ul className="space-y-3 text-gray-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">✓</span>
                <span>Visão integrada de todos KPIs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">✓</span>
                <span>Auditoria completa</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">✓</span>
                <span>ROI mensurável</span>
              </li>
            </ul>
          </div>

          {/* Para Tecnologia */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-slate-700">
            <h3 className="text-2xl font-bold text-primary dark:text-primary-light mb-4">Para Tecnologia</h3>
            <ul className="space-y-3 text-gray-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">✓</span>
                <span>Componentes reutilizáveis</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">✓</span>
                <span>Reduz redundância</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">✓</span>
                <span>Acelera desenvolvimento</span>
              </li>
            </ul>
          </div>
        </div>
      </Section>
    </div>
  )
}
