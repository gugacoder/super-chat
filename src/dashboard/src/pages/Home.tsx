import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { FeatureCard } from '@/components/FeatureCard'
import { StatsCard } from '@/components/StatsCard'
import { Link } from 'react-router-dom'
import {
  Bot,
  Brain,
  BarChart3,
  MessageSquare,
  FileText,
  Bell,
  Users,
  Layers
} from 'lucide-react'

export function Home() {
  return (
    <div id="home" className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero Section */}
      <Hero
        subtitle="Cia Cuidadores | Transformação Digital"
        title="Proposta de Automação Inteligente para a Cia Cuidadores"
        description="8 soluções de IA integradas ao PrimeCare que automatizam recrutamento, operação e comunicação — apenas para começar 😉"
      >
        {/*
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#solucoes"
            className="px-8 py-4 bg-white dark:bg-primary-light text-primary dark:text-white font-bold text-lg rounded-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            Ver Soluções
          </a>
          <a
            href="/#roadmap"
            className="px-8 py-4 bg-white/10 dark:bg-slate-700 backdrop-blur-sm text-white font-bold text-lg rounded-xl border-2 border-white dark:border-slate-600 hover:bg-white/20 dark:hover:bg-slate-600 transition-all duration-300"
          >
            Roadmap
          </a>
        </div>
        */}
      </Hero>

      {/* How We Implement AI Section */}
      <Section
        id="metodologia"
        title="Como Implementamos IA?"
        subtitle="TRÊS NÍVEIS DE AUTOMAÇÃO"
        background="white"
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-700 dark:text-slate-300 mb-8 text-center">
            Estamos propondo que a implementação da IA na Cia Cuidadores seja feita em três níveis: <strong>Processos</strong>, <strong>Assistentes</strong> e <strong>Agentes</strong>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-800 dark:to-slate-700 rounded-xl p-6 border border-slate-200 dark:border-slate-600">
              <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">Processos</h3>
              <p className="text-gray-700 dark:text-slate-300 text-sm leading-relaxed">
                Mapeamentos da realidade operacional do negócio — como o recrutamento funciona hoje, como os relatórios são gerados, como candidatos são alocados. Eles servem de base para identificar onde a IA pode agregar valor.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">Assistentes</h3>
              <p className="text-gray-700 dark:text-slate-300 text-sm leading-relaxed">
                Sistemas que agem mediante instrução. Um chat que responde perguntas sobre dados, uma interface que busca candidatos, uma ferramenta que sugere ações. Eles amplificam a capacidade da equipe, mas sempre dependem de um comando humano para agir.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">Agentes</h3>
              <p className="text-gray-700 dark:text-slate-300 text-sm leading-relaxed">
                Sistemas autônomos que rodam sozinhos, disparados por horário ou por eventos do sistema. Eles executam tarefas repetitivas com consistência e velocidade — reescrever relatórios, enviar lembretes personalizados, analisar entrevistas gravadas.
              </p>
            </div>
          </div>

          <p className="text-center text-gray-600 dark:text-slate-400 italic">
            As 8 soluções que apresentamos a seguir combinam assistentes e agentes, sempre fundamentadas no mapeamento dos processos reais da Cia Cuidadores.
          </p>
        </div>
      </Section>

      {/* Solutions Section */}
      <Section
        id="solucoes"
        title="Nossas Idéias"
        subtitle="8 SOLUÇÕES EM 3 FASES"
        background="gradient"
      >
        {/* Fase 1: Quick Wins */}
        <div className="mb-16">
          <div className="mb-8 text-center">
            <div className="inline-block px-6 py-3 bg-green-500 dark:bg-green-600 text-white rounded-full font-bold mb-4">
              FASE 1: QUICK WINS (Meses 1-2)
            </div>
            <p className="text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
              Soluções de impacto imediato que economizam 15-20h/semana e estabelecem a fundação tecnológica
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link to="/plataforma-de-gestao-para-o-ciaprime" className="block">
              <FeatureCard
                icon={Layers}
                title="1. Plataforma de Gestão"
                description="Central unificada com 4 módulos reutilizáveis. Interface consistente para todas as soluções."
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span>Fase 1</span>
                  <span className="px-2 py-1 bg-green-500/20 text-green-700 dark:text-green-400 rounded-lg">
                    Fundação
                  </span>
                </div>
              </FeatureCard>
            </Link>

            <Link to="/recrutamento-automatizado" className="block">
              <FeatureCard
                icon={Bot}
                title="2. Recrutamento Automatizado"
                description="Bot no WhatsApp com IA que automatiza toda a jornada do candidato. Reduz no-show de 40% para 12-15%."
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span>Fase 1</span>
                  <span className="px-2 py-1 bg-green-500/20 text-green-700 dark:text-green-400 rounded-lg">
                    Quick Win
                  </span>
                </div>
              </FeatureCard>
            </Link>

            <Link to="/humanizacao-de-relatorios" className="block">
              <FeatureCard
                icon={FileText}
                title="3. Humanização de Relatórios"
                description="2 agentes IA reescrevem 300 relatórios/dia com qualidade profissional. Zero erros."
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span>Fase 1</span>
                  <span className="px-2 py-1 bg-green-500/20 text-green-700 dark:text-green-400 rounded-lg">
                    Quick Win
                  </span>
                </div>
              </FeatureCard>
            </Link>

            <Link to="/dashboard-analitico" className="block">
              <FeatureCard
                icon={BarChart3}
                title="4. Dashboard Analítico"
                description="10 indicadores críticos atualizados a cada 6 horas. Decisões baseadas em dados reais."
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span>Fase 1</span>
                  <span className="px-2 py-1 bg-green-500/20 text-green-700 dark:text-green-400 rounded-lg">
                    Quick Win
                  </span>
                </div>
              </FeatureCard>
            </Link>
          </div>
        </div>

        {/* Fase 2: Otimização */}
        <div className="mb-16">
          <div className="mb-8 text-center">
            <div className="inline-block px-6 py-3 bg-blue-500 dark:bg-blue-600 text-white rounded-full font-bold mb-4">
              FASE 2: OTIMIZAÇÃO (Meses 3-6)
            </div>
            <p className="text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
              Soluções avançadas com IA que aumentam adesão ao ponto de 70% para 95% e otimizam operação
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link to="/memoria-de-entrevista" className="block">
              <FeatureCard
                icon={Brain}
                title="5. Memória de Entrevista"
                description="Grava, transcreve e analisa entrevistas. 100% das informações registradas automaticamente."
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span>Fase 2</span>
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-700 dark:text-blue-400 rounded-lg">
                    Otimização
                  </span>
                </div>
              </FeatureCard>
            </Link>

            <Link to="/chat-analitico-com-ia" className="block">
              <FeatureCard
                icon={MessageSquare}
                title="6. Chat Analítico com IA"
                description="Análises complexas em 30-60 segundos. IA responde perguntas em linguagem natural."
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span>Fase 2</span>
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-700 dark:text-blue-400 rounded-lg">
                    Otimização
                  </span>
                </div>
              </FeatureCard>
            </Link>

            <Link to="/assistente-de-expectativas-inteligente" className="block">
              <FeatureCard
                icon={Bell}
                title="7. Assistente de Expectativas"
                description="Aprende comportamento e adapta comunicação. Aumenta adesão ao ponto de 70% para 95%."
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span>Fase 2</span>
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-700 dark:text-blue-400 rounded-lg">
                    Otimização
                  </span>
                </div>
              </FeatureCard>
            </Link>

            <Link to="/matching-inteligente-candidato-assistido" className="block">
              <FeatureCard
                icon={Users}
                title="8. Matching Inteligente"
                description="Analisa 4.487 candidatos em 2-5 minutos. Retorna os 5 melhores com score e explicação."
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span>Fase 2</span>
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-700 dark:text-blue-400 rounded-lg">
                    Otimização
                  </span>
                </div>
              </FeatureCard>
            </Link>
          </div>
        </div>

        {/* Fase 3: Preview */}
        <div>
          <div className="mb-8 text-center">
            <div className="inline-block px-6 py-3 bg-purple-500 dark:bg-purple-600 text-white rounded-full font-bold mb-4">
              FASE 3: EXPANSÃO (Meses 7-12)
            </div>
            <p className="text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
              Automação comercial, integração com redes sociais e consolidação completa do ecossistema
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-12 border-2 border-purple-200 dark:border-purple-800 text-center">
            <p className="text-lg text-gray-700 dark:text-slate-300 mb-4">
              Soluções em planejamento para automação comercial, integração com social media e otimização contínua
            </p>
            <p className="text-sm text-purple-700 dark:text-purple-400 font-semibold">
              Detalhes serão revelados conforme avançamos nas fases anteriores
            </p>
          </div>
        </div>
      </Section>

      {/* Roadmap Section */}
      <Section
        id="roadmap"
        title="Roadmap de Implementação"
        subtitle="3 FASES EM 12 MESES"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8 border-2 border-green-200 dark:border-green-800">
            <div className="inline-block px-4 py-2 bg-green-500 dark:bg-green-600 text-white rounded-full font-bold mb-6">
              Fase 1: Meses 1-2
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">Quick Wins</h3>
            <ul className="space-y-3 text-gray-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-green-600 dark:text-green-400">✓</span>
                <span>Recrutamento Automatizado</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 dark:text-green-400">✓</span>
                <span>Humanização de Relatórios</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 dark:text-green-400">✓</span>
                <span>Dashboard Analítico</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 dark:text-green-400">✓</span>
                <span>Plataforma (fundação)</span>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-green-200 dark:border-green-800">
              <p className="text-sm font-semibold text-green-700 dark:text-green-400">
                Economia 15-20h/semana
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border-2 border-blue-200 dark:border-blue-800">
            <div className="inline-block px-4 py-2 bg-blue-500 dark:bg-blue-600 text-white rounded-full font-bold mb-6">
              Fase 2: Meses 3-6
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">Otimização</h3>
            <ul className="space-y-3 text-gray-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400">✓</span>
                <span>Memória de Entrevista</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400">✓</span>
                <span>Chat Analítico com IA</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400">✓</span>
                <span>Assistente de Expectativas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400">✓</span>
                <span>Matching Inteligente</span>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-blue-200 dark:border-blue-800">
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                Adesão ponto 70%→95%
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 border-2 border-purple-200 dark:border-purple-800">
            <div className="inline-block px-4 py-2 bg-purple-500 dark:bg-purple-600 text-white rounded-full font-bold mb-6">
              Fase 3: Meses 7-12
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">Expansão</h3>
            <ul className="space-y-3 text-gray-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 dark:text-purple-400">✓</span>
                <span>Automação comercial</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 dark:text-purple-400">✓</span>
                <span>Integração social media</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 dark:text-purple-400">✓</span>
                <span>Treinamento equipe</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 dark:text-purple-400">✓</span>
                <span>Otimização contínua</span>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-purple-200 dark:border-purple-800">
              <p className="text-sm font-semibold text-purple-700 dark:text-purple-400">
                Consolidação completa
              </p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}
