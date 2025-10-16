import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import {
  Workflow,
  MessageSquare,
  Bot,
  BarChart3,
  Bell,
  MessageCircle,
  CheckCircle,
  Layers
} from 'lucide-react'

export function Inventario() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Hero
        subtitle="ROADMAP"
        title="Setup: Mapa de Recursos"
        description="Todos os componentes a serem construídos: 6 processos, 3 assistentes, 6 agentes e 4 módulos de plataforma"
      />

      {/* Processos */}
      <Section
        title="Processos (6)"
        subtitle="AUTOMAÇÕES DE FLUXO DE TRABALHO"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border-2 border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-3 mb-3">
              <Workflow className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <h3 className="font-bold text-gray-900 dark:text-slate-100">1. Recrutamento Automatizado</h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Usado em: Recrutamento Automatizado
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border-2 border-purple-200 dark:border-purple-800">
            <div className="flex items-center gap-3 mb-3">
              <Workflow className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              <h3 className="font-bold text-gray-900 dark:text-slate-100">2. Captura e Processamento de Entrevistas</h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Usado em: Memória de Entrevista
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border-2 border-green-200 dark:border-green-800">
            <div className="flex items-center gap-3 mb-3">
              <Workflow className="w-6 h-6 text-green-600 dark:text-green-400" />
              <h3 className="font-bold text-gray-900 dark:text-slate-100">3. Humanização e Envio de Relatórios</h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Usado em: Humanização de Relatórios
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-xl p-6 border-2 border-orange-200 dark:border-orange-800">
            <div className="flex items-center gap-3 mb-3">
              <Workflow className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              <h3 className="font-bold text-gray-900 dark:text-slate-100">4. Assistente de Expectativas</h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Usado em: Assistente de Expectativas Inteligente
            </p>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20 rounded-xl p-6 border-2 border-cyan-200 dark:border-cyan-800">
            <div className="flex items-center gap-3 mb-3">
              <Workflow className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
              <h3 className="font-bold text-gray-900 dark:text-slate-100">5. Sincronização PrimeCare</h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Usado em: Dashboard Analítico, Chat Analítico
            </p>
          </div>

          <div className="bg-gradient-to-br from-rose-50 to-red-50 dark:from-rose-900/20 dark:to-red-900/20 rounded-xl p-6 border-2 border-rose-200 dark:border-rose-800">
            <div className="flex items-center gap-3 mb-3">
              <Workflow className="w-6 h-6 text-rose-600 dark:text-rose-400" />
              <h3 className="font-bold text-gray-900 dark:text-slate-100">6. Sistema de Notificações Multi-Canal</h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Usado em: Plataforma de Gestão
            </p>
          </div>
        </div>
      </Section>

      {/* Assistentes */}
      <Section
        title="Assistentes (3)"
        subtitle="INTERFACES DE INTERAÇÃO COM USUÁRIO"
        background="gradient"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border-2 border-gray-200 dark:border-slate-700 shadow-sm">
            <MessageSquare className="w-12 h-12 text-primary dark:text-primary-light mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">1. Chat Analítico</h3>
            <p className="text-gray-600 dark:text-slate-400 mb-4">
              Interface conversacional que usa Agente Analista
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border-2 border-gray-200 dark:border-slate-700 shadow-sm">
            <MessageSquare className="w-12 h-12 text-primary dark:text-primary-light mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">2. Assistente de Configuração de Expectativas</h3>
            <p className="text-gray-600 dark:text-slate-400 mb-4">
              Formulário para criar expectativas
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border-2 border-gray-200 dark:border-slate-700 shadow-sm">
            <MessageSquare className="w-12 h-12 text-primary dark:text-primary-light mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">3. Interface de Solicitação de Match</h3>
            <p className="text-gray-600 dark:text-slate-400 mb-4">
              Formulário que usa Agente Matcher
            </p>
          </div>
        </div>
      </Section>

      {/* Agentes */}
      <Section
        title="Agentes (6)"
        subtitle="INTELIGÊNCIAS ARTIFICIAIS ESPECIALIZADAS"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-xl p-6 border-2 border-purple-200 dark:border-purple-800">
            <div className="flex items-center gap-3 mb-3">
              <Bot className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              <span className="text-2xl">🧠</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100 mb-2">1. Estrategista</h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Detecta anomalias e formula perguntas estratégicas
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl p-6 border-2 border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-3 mb-3">
              <Bot className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              <span className="text-2xl">💬</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100 mb-2">2. Analista</h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Responde perguntas com análise profunda de dados
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border-2 border-green-200 dark:border-green-800">
            <div className="flex items-center gap-3 mb-3">
              <Bot className="w-8 h-8 text-green-600 dark:text-green-400" />
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100 mb-2">3. Matcher</h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Analisa 4.487 candidatos e recomenda os 5 melhores
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-xl p-6 border-2 border-orange-200 dark:border-orange-800">
            <div className="flex items-center gap-3 mb-3">
              <Bot className="w-8 h-8 text-orange-600 dark:text-orange-400" />
              <span className="text-2xl">✍️</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100 mb-2">4. Reescritor</h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Transforma relatórios em comunicação humanizada
            </p>
          </div>

          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 rounded-xl p-6 border-2 border-teal-200 dark:border-teal-800">
            <div className="flex items-center gap-3 mb-3">
              <Bot className="w-8 h-8 text-teal-600 dark:text-teal-400" />
              <span className="text-2xl">✅</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100 mb-2">5. Validador</h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Garante qualidade dos relatórios antes do envio
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20 rounded-xl p-6 border-2 border-pink-200 dark:border-pink-800">
            <div className="flex items-center gap-3 mb-3">
              <Bot className="w-8 h-8 text-pink-600 dark:text-pink-400" />
              <span className="text-2xl">🎙️</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100 mb-2">6. Analisador de Entrevistas</h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Extrai dados estruturados e insights de entrevistas
            </p>
          </div>
        </div>
      </Section>

      {/* Plataforma */}
      <Section
        title="Plataforma (4 módulos)"
        subtitle="INFRAESTRUTURA COMPARTILHADA"
        background="gradient"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border-2 border-gray-200 dark:border-slate-700 shadow-sm">
            <BarChart3 className="w-12 h-12 text-primary dark:text-primary-light mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">1. Dashboards 📊</h3>
            <p className="text-gray-600 dark:text-slate-400">
              Visualização de métricas em tempo real
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border-2 border-gray-200 dark:border-slate-700 shadow-sm">
            <Bell className="w-12 h-12 text-primary dark:text-primary-light mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">2. Notificações 🔔</h3>
            <p className="text-gray-600 dark:text-slate-400">
              Alertas multi-canal (WhatsApp, Email, Push)
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border-2 border-gray-200 dark:border-slate-700 shadow-sm">
            <MessageCircle className="w-12 h-12 text-primary dark:text-primary-light mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">3. Insights + Chat 💬</h3>
            <p className="text-gray-600 dark:text-slate-400">
              Interface conversacional com IA
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border-2 border-gray-200 dark:border-slate-700 shadow-sm">
            <CheckCircle className="w-12 h-12 text-primary dark:text-primary-light mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">4. Fila de Aprovações ✅</h3>
            <p className="text-gray-600 dark:text-slate-400">
              Área operacional para validação humana
            </p>
          </div>
        </div>
      </Section>
    </div>
  )
}
