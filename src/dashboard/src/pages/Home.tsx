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
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <Hero
        subtitle="Cia Cuidadores | Transformação Digital"
        title="Automação Inteligente para Home Care"
        description="8 soluções de IA integradas ao PrimeCare que automatizam recrutamento, operação e comunicação"
      >
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#solucoes"
            className="px-8 py-4 bg-white text-primary font-bold text-lg rounded-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            Ver Soluções
          </a>
          <a
            href="#roadmap"
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold text-lg rounded-xl border-2 border-white hover:bg-white/20 transition-all duration-300"
          >
            Roadmap
          </a>
        </div>
      </Hero>

      {/* Stats Section */}
      <Section background="white" className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            value="13 anos"
            label="de experiência"
            icon="🏥"
          />
          <StatsCard
            value="150"
            label="colaboradores"
            icon="👥"
          />
          <StatsCard
            value="3 fases"
            label="em 12 meses"
            icon="📅"
          />
          <StatsCard
            value="8 soluções"
            label="de IA integradas"
            icon="🤖"
          />
        </div>
      </Section>

      {/* Solutions Section */}
      <Section
        id="solucoes"
        title="Nossas Soluções"
        subtitle="8 SOLUÇÕES INTEGRADAS"
        background="gradient"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Link to="/recrutamento-automatizado" className="block">
            <FeatureCard
              icon={Bot}
              title="Recrutamento Automatizado"
              description="Bot no WhatsApp com IA que automatiza toda a jornada do candidato. Reduz no-show de 40% para 12-15%."
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span>Fase 1</span>
                <span className="px-2 py-1 bg-green-500/20 text-green-700 rounded-lg">
                  Quick Win
                </span>
              </div>
            </FeatureCard>
          </Link>

          <Link to="/memoria-de-entrevista" className="block">
            <FeatureCard
              icon={Brain}
              title="Memória de Entrevista"
              description="Grava, transcreve e analisa entrevistas. 100% das informações registradas automaticamente."
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span>Fase 2</span>
                <span className="px-2 py-1 bg-blue-500/20 text-blue-700 rounded-lg">
                  Otimização
                </span>
              </div>
            </FeatureCard>
          </Link>

          <Link to="/dashboard-analitico" className="block">
            <FeatureCard
              icon={BarChart3}
              title="Dashboard Analítico"
              description="10 indicadores críticos atualizados a cada 6 horas. Decisões baseadas em dados reais."
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span>Fase 1</span>
                <span className="px-2 py-1 bg-green-500/20 text-green-700 rounded-lg">
                  Quick Win
                </span>
              </div>
            </FeatureCard>
          </Link>

          <Link to="/chat-analitico-com-ia" className="block">
            <FeatureCard
              icon={MessageSquare}
              title="Chat Analítico com IA"
              description="Análises complexas em 30-60 segundos. IA responde perguntas em linguagem natural."
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span>Fase 2</span>
                <span className="px-2 py-1 bg-blue-500/20 text-blue-700 rounded-lg">
                  Otimização
                </span>
              </div>
            </FeatureCard>
          </Link>

          <Link to="/humanizacao-de-relatorios" className="block">
            <FeatureCard
              icon={FileText}
              title="Humanização de Relatórios"
              description="2 agentes IA reescrevem 300 relatórios/dia com qualidade profissional. Zero erros."
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span>Fase 1</span>
                <span className="px-2 py-1 bg-green-500/20 text-green-700 rounded-lg">
                  Quick Win
                </span>
              </div>
            </FeatureCard>
          </Link>

          <Link to="/assistente-de-expectativas-inteligente" className="block">
            <FeatureCard
              icon={Bell}
              title="Assistente de Expectativas"
              description="Aprende comportamento e adapta comunicação. Aumenta adesão ao ponto de 70% para 95%."
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span>Fase 2</span>
                <span className="px-2 py-1 bg-blue-500/20 text-blue-700 rounded-lg">
                  Otimização
                </span>
              </div>
            </FeatureCard>
          </Link>

          <Link to="/matching-inteligente-candidato-assistido" className="block">
            <FeatureCard
              icon={Users}
              title="Matching Inteligente"
              description="Analisa 4.487 candidatos em 2-5 minutos. Retorna os 5 melhores com score e explicação."
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span>Fase 2</span>
                <span className="px-2 py-1 bg-blue-500/20 text-blue-700 rounded-lg">
                  Otimização
                </span>
              </div>
            </FeatureCard>
          </Link>

          <Link to="/plataforma-de-gestao-para-o-ciaprime" className="block">
            <FeatureCard
              icon={Layers}
              title="Plataforma de Gestão"
              description="Central unificada com 4 módulos reutilizáveis. Interface consistente para todas as soluções."
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span>Fase 1</span>
                <span className="px-2 py-1 bg-green-500/20 text-green-700 rounded-lg">
                  Fundação
                </span>
              </div>
            </FeatureCard>
          </Link>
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
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border-2 border-green-200">
            <div className="inline-block px-4 py-2 bg-green-500 text-white rounded-full font-bold mb-6">
              Fase 1: Meses 1-2
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Quick Wins</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-green-600">✓</span>
                <span>Recrutamento Automatizado</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600">✓</span>
                <span>Humanização de Relatórios</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600">✓</span>
                <span>Dashboard Analítico</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600">✓</span>
                <span>Plataforma (fundação)</span>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-green-200">
              <p className="text-sm font-semibold text-green-700">
                Economia 15-20h/semana
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border-2 border-blue-200">
            <div className="inline-block px-4 py-2 bg-blue-500 text-white rounded-full font-bold mb-6">
              Fase 2: Meses 3-6
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Otimização</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600">✓</span>
                <span>Memória de Entrevista</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">✓</span>
                <span>Chat Analítico com IA</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">✓</span>
                <span>Assistente de Expectativas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">✓</span>
                <span>Matching Inteligente</span>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-blue-200">
              <p className="text-sm font-semibold text-blue-700">
                Adesão ponto 70%→95%
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200">
            <div className="inline-block px-4 py-2 bg-purple-500 text-white rounded-full font-bold mb-6">
              Fase 3: Meses 7-12
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Expansão</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-purple-600">✓</span>
                <span>Automação comercial</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600">✓</span>
                <span>Integração social media</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600">✓</span>
                <span>Treinamento equipe</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600">✓</span>
                <span>Otimização contínua</span>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-purple-200">
              <p className="text-sm font-semibold text-purple-700">
                Consolidação completa
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Tech Stack Section */}
      <Section
        title="Stack Tecnológico"
        subtitle="TECNOLOGIAS"
        background="gray"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'React/Vue.js', category: 'Frontend' },
            { name: 'n8n', category: 'Orquestração' },
            { name: 'Node.js', category: 'Backend' },
            { name: 'GPT-4/Claude', category: 'IA' },
            { name: 'Qdrant', category: 'Busca Vetorial' },
            { name: 'MongoDB', category: 'Cache' },
            { name: 'Redis', category: 'Fila' },
            { name: 'WhatsApp API', category: 'Comunicação' }
          ].map((tech) => (
            <div
              key={tech.name}
              className="bg-white rounded-xl p-6 text-center hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <p className="text-sm text-primary font-semibold mb-2">{tech.category}</p>
              <p className="text-lg font-bold text-gray-900">{tech.name}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-primary to-purple-600 rounded-2xl p-8 text-white text-center">
          <p className="text-lg mb-2">Custo Operacional</p>
          <p className="text-5xl font-bold mb-4">R$ 780/mês</p>
          <p className="text-xl text-purple-100">
            ROI: 11-17x (R$ 9.000-13.000/mês de retorno)
          </p>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="white" className="text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Pronto para começar?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Transforme sua operação com automação inteligente
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#solucoes"
              className="px-8 py-4 bg-primary text-white font-bold text-lg rounded-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              Explorar Soluções
            </a>
          </div>
        </div>
      </Section>
    </div>
  )
}
