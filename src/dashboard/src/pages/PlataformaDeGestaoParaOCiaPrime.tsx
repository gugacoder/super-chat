import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { ProblemSolutionBlock } from '@/components/ProblemSolutionBlock'
import { BarChart3, Bell, MessageSquare, CheckSquare } from 'lucide-react'

export function PlataformaDeGestaoParaOCiaPrime() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Hero
        subtitle="FASE 1 - FUNDAÇÃO"
        title="Plataforma de Gestão para o CiaDemo"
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

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
              <p className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Usado por:</p>
              <p className="text-sm text-blue-700 dark:text-blue-400">Todas as soluções para suas métricas específicas</p>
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

            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 border border-orange-200 dark:border-orange-800">
              <p className="text-sm text-orange-900 dark:text-orange-300 mb-2">Exemplo:</p>
              <p className="text-sm text-gray-700 dark:text-slate-300">
                ⚠️ ALERTA MÉDIO - Relatório<br/>
                Relatório precisa de atenção urgente.<br/>
                Tentativas: 2/2 (reprovadas)<br/>
                [Revisar Agora]
              </p>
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

            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
              <p className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Exemplos:</p>
              <p className="text-sm text-purple-700 dark:text-purple-400">
                • "Por que no-show aumentou?"<br/>
                • "Quais candidatos Alzheimer?"<br/>
                • "ROI Instagram vs Facebook?"
              </p>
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

            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800 font-mono text-sm">
              <p className="text-green-900 dark:text-green-300 mb-2">FILA - 3 ITENS:</p>
              <p className="text-red-700 dark:text-red-400">🔴 URGENTE - Relatório (15min)</p>
              <p className="text-yellow-700 dark:text-yellow-400">🟡 MÉDIO - Candidato Score 75%</p>
              <p className="text-gray-700 dark:text-slate-300">🟢 BAIXO - Escala (conflito)</p>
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
        title="Benefícios"
        subtitle="3 PERSPECTIVAS"
        background="gradient"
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

      <Section background="white" className="text-center">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">Depende de:</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              React/Vue.js (frontend)
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              n8n (orquestração)
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              Node.js (backend)
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              MongoDB, Redis
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              PrimeCare API
            </span>
          </div>
        </div>
      </Section>
    </div>
  )
}
