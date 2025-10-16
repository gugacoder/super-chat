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
  Layers,
  CheckSquare,
  Database,
  Smartphone,
  Zap,
  Plug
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

      {/* Proposta Section */}
      <Section
        id="proposta"
        title="Fundação em Três Camadas de Automação Inteligente"
        subtitle="NOSSA PROPOSTA"
        background="gradient"
      >
        <div className="max-w-5xl mx-auto">
          <p className="text-lg text-gray-700 dark:text-slate-300 mb-12 text-center">
            Nossa solução integra <strong>conhecimento</strong>, <strong>inteligência</strong> e <strong>automação de processos</strong>,
            orquestrados pela IA, geridos em uma plataforma unificada e com poder efetivo de ler e transacionar o sistema da empresa.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Camada 1: Orquestração */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-8 border-2 border-green-200 dark:border-green-800">
              <div className="w-12 h-12 bg-green-500 dark:bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">1. Orquestração de Agentes Inteligentes</h3>
              <p className="text-gray-700 dark:text-slate-300 text-sm leading-relaxed mb-4">
                Serviços que contemplam três conceitos fundamentais:
              </p>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 mt-1">•</span>
                  <span><strong>Processos</strong>: Mapeamentos operacionais do negócio</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 mt-1">•</span>
                  <span><strong>Assistentes</strong>: Chatbots e ações acionadas por prompts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 mt-1">•</span>
                  <span><strong>Agentes</strong>: Algoritmos autônomos que executam tarefas independentemente</span>
                </li>
              </ul>
            </div>

            {/* Camada 2: Plataforma */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-8 border-2 border-blue-200 dark:border-blue-800">
              <div className="w-12 h-12 bg-blue-500 dark:bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Layers className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">2. Plataforma de Trabalho</h3>
              <p className="text-gray-700 dark:text-slate-300 text-sm leading-relaxed mb-4">
                Interface unificada composta por quatro áreas integradas:
              </p>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>Dashboard</strong>: Visualização e análise de dados em tempo real</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>Chat Inteligente</strong>: Conversação com assistentes e agentes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>Notificações</strong>: Alertas contextuais e prioritários</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>Tarefas</strong>: Gestão de ações e follow-ups</span>
                </li>
              </ul>
            </div>

            {/* Camada 3: API */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-xl p-8 border-2 border-orange-200 dark:border-orange-800">
              <div className="w-12 h-12 bg-orange-500 dark:bg-orange-600 rounded-lg flex items-center justify-center mb-4">
                <Plug className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">3. PrimeCare API</h3>
              <p className="text-gray-700 dark:text-slate-300 text-sm leading-relaxed mb-4">
                Camada de integração que conecta a IA ao sistema existente:
              </p>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 dark:text-orange-400 mt-1">•</span>
                  <span><strong>Consulta</strong>: Acesso em tempo real aos dados do PrimeCare</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 dark:text-orange-400 mt-1">•</span>
                  <span><strong>Operação</strong>: Capacidade de transacionar e atualizar informações</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 dark:text-orange-400 mt-1">•</span>
                  <span><strong>Sincronização</strong>: Integração bidirecional com o sistema da empresa</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 dark:text-slate-400 italic">
              Essas três camadas trabalham em conjunto para criar um ecossistema completo de automação inteligente,
              onde dados, decisões e ações fluem de forma natural e eficiente.
            </p>
          </div>
        </div>
      </Section>

      {/* Solutions Section */}
      <Section
        id="solucoes"
        title="Nossas Ideias"
        subtitle="8 EXEMPLOS DO POTENCIAL DA FUNDAÇÃO"
        background="white"
      >
        <div className="max-w-6xl mx-auto">
          <p className="text-lg text-gray-700 dark:text-slate-300 mb-12 text-center max-w-4xl mx-auto">
            Apresentamos <strong>8 ideias concretas</strong> que já resolvem <strong>dores reais e atuais</strong> da Cia Cuidadores.
            Elas são o <strong>ponto de partida</strong> de um <strong>imenso potencial</strong> que a fundação oferece
            para automação inteligente e transformação digital do negócio.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <Link to="/recrutamento-automatizado" className="block">
              <FeatureCard
                icon={Bot}
                title="1. Recrutamento Automatizado"
                description="Bot no WhatsApp com IA que automatiza toda a jornada do candidato, reduzindo significativamente o no-show nas entrevistas."
              />
            </Link>

            <Link to="/humanizacao-de-relatorios" className="block">
              <FeatureCard
                icon={FileText}
                title="2. Humanização de Relatórios"
                description="Agentes IA reescrevem grande volume de relatórios diários com qualidade profissional e consistência."
              />
            </Link>

            <Link to="/dashboard-analitico" className="block">
              <FeatureCard
                icon={BarChart3}
                title="3. Dashboard Analítico"
                description="Indicadores críticos do negócio atualizados regularmente. Decisões baseadas em dados reais e consolidados."
              />
            </Link>

            <Link to="/memoria-de-entrevista" className="block">
              <FeatureCard
                icon={Brain}
                title="4. Memória de Entrevista"
                description="Grava, transcreve e analisa entrevistas automaticamente, registrando todas as informações importantes sem perda de contexto."
              />
            </Link>

            <Link to="/chat-analitico-com-ia" className="block">
              <FeatureCard
                icon={MessageSquare}
                title="5. Chat Analítico com IA"
                description="Análises gerais e insights sobre o negócio — como questões financeiras, operacionais e estratégicas — através de conversação em linguagem natural."
              />
            </Link>

            <Link to="/assistente-de-expectativas-inteligente" className="block">
              <FeatureCard
                icon={Bell}
                title="6. Assistente de Expectativas"
                description="Aprende o comportamento dos cuidadores e adapta a comunicação, melhorando significativamente a adesão ao ponto eletrônico."
              />
            </Link>

            <Link to="/matching-inteligente-candidato-assistido" className="block">
              <FeatureCard
                icon={Users}
                title="7. Matching Inteligente"
                description="Analisa toda a base de candidatos rapidamente e retorna os melhores perfis com score de compatibilidade e explicação detalhada."
              />
            </Link>
          </div>
        </div>
      </Section>

      {/* Orquestração Section */}
      <Section
        id="orquestracao"
        title="Orquestração de Agentes Inteligentes"
        subtitle="PRIMEIRA CAMADA DA FUNDAÇÃO"
        background="gradient"
      >
        <div className="max-w-6xl mx-auto">
          {/* Ícone destacado da seção */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-green-500 dark:bg-green-600 rounded-2xl flex items-center justify-center shadow-xl">
              <Bot className="w-10 h-10 text-white" />
            </div>
          </div>

          <p className="text-lg text-gray-700 dark:text-slate-300 mb-12 text-center max-w-4xl mx-auto">
            A <strong>orquestração</strong> é o coração da automação inteligente. Ela integra <strong>processos</strong> mapeados do negócio,
            <strong> assistentes</strong> acionados por comandos humanos e <strong>agentes autônomos</strong> que executam tarefas independentemente.
            Tudo isso coordenado em workflows inteligentes que trabalham 24/7.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Coluna esquerda: 3 conceitos */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-800 dark:to-slate-700 rounded-xl p-6 border-2 border-slate-200 dark:border-slate-600">
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">📋 Processos</h3>
                <p className="text-gray-700 dark:text-slate-300 text-sm leading-relaxed">
                  Mapeamentos da realidade operacional do negócio — como o recrutamento funciona hoje, como os relatórios são gerados, como candidatos são alocados.
                  Eles servem de base para identificar onde a IA pode agregar valor e guiam a construção dos workflows.
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border-2 border-blue-200 dark:border-blue-800">
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">💬 Assistentes</h3>
                <p className="text-gray-700 dark:text-slate-300 text-sm leading-relaxed">
                  Sistemas que agem mediante instrução. Um chat que responde perguntas sobre dados, uma interface que busca candidatos, uma ferramenta que sugere ações.
                  Eles amplificam a capacidade da equipe, mas sempre dependem de um comando humano para agir.
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border-2 border-green-200 dark:border-green-800">
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">🤖 Agentes</h3>
                <p className="text-gray-700 dark:text-slate-300 text-sm leading-relaxed">
                  Sistemas autônomos que rodam sozinhos, disparados por horário ou por eventos do sistema.
                  Eles executam tarefas repetitivas com consistência e velocidade — reescrever relatórios, enviar lembretes personalizados, analisar entrevistas gravadas.
                </p>
              </div>
            </div>

            {/* Coluna direita: imagem n8n */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-green-200 dark:border-green-700 flex flex-col">
              <h3 className="text-xl font-bold text-green-900 dark:text-green-300 mb-4 text-center">
                ⚙️ Exemplo de Workflow Real
              </h3>
              <p className="text-sm text-gray-600 dark:text-slate-400 mb-4 text-center">
                Workflow orquestrando múltiplos agentes, APIs e processos em paralelo.<br/>
                Cada nó representa uma ação inteligente coordenada pelo sistema.
              </p>
              <div className="flex-1 flex items-center justify-center bg-[#2E2E2E] rounded-lg overflow-hidden">
                <img
                  src="/n8n.jpg"
                  alt="Workflow n8n mostrando orquestração de agentes inteligentes"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-slate-500 mt-3 text-center italic">
                A complexidade da orquestração fica invisível para o usuário final, que vê apenas resultados automáticos e precisos.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-8 border-2 border-green-200 dark:border-green-800">
            <p className="text-center text-gray-700 dark:text-slate-300 text-lg">
              💡 As <strong>8 soluções</strong> que apresentamos combinam assistentes e agentes orquestrados,
              sempre fundamentadas no mapeamento dos <strong>processos reais</strong> da Cia Cuidadores.
            </p>
          </div>
        </div>
      </Section>

      {/* Plataforma de Trabalho Section */}
      <Section
        id="plataforma"
        title="Plataforma de Trabalho"
        subtitle="SEGUNDA CAMADA DA FUNDAÇÃO"
        background="white"
      >
        <div className="max-w-6xl mx-auto">
          {/* Ícone destacado da seção */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-blue-500 dark:bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
              <Layers className="w-10 h-10 text-white" />
            </div>
          </div>

          <p className="text-lg text-gray-700 dark:text-slate-300 mb-12 text-center max-w-4xl mx-auto">
            A <strong>Plataforma de Trabalho</strong> é onde a equipe interage com a automação inteligente.
            Quatro módulos integrados que tornam <strong>invisível a complexidade</strong> e entregam uma
            <strong> experiência fluida e consistente</strong> para todas as soluções.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Módulo 1: Dashboards */}
            <Link to="/plataforma-de-gestao-para-o-ciaprime" className="block group">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-500 transition-all hover:shadow-xl">
                {/* Mockup Visual */}
                <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900/20 rounded-lg p-4 mb-4 border border-blue-200 dark:border-blue-800">
                  {/* Header com ícone em destaque */}
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-blue-300 dark:border-blue-700">
                    <div className="relative">
                      <div className="absolute inset-0 bg-blue-400 blur-md opacity-50"></div>
                      <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400 relative z-10" />
                    </div>
                    <div className="flex-1 h-3 bg-blue-200 dark:bg-blue-800 rounded w-24"></div>
                  </div>
                  {/* Gráficos simbólicos */}
                  <div className="space-y-2">
                    <div className="flex items-end gap-1 h-16">
                      <div className="flex-1 bg-blue-300 dark:bg-blue-700 rounded-t" style={{height: '60%'}}></div>
                      <div className="flex-1 bg-blue-400 dark:bg-blue-600 rounded-t" style={{height: '85%'}}></div>
                      <div className="flex-1 bg-blue-300 dark:bg-blue-700 rounded-t" style={{height: '45%'}}></div>
                      <div className="flex-1 bg-blue-500 dark:bg-blue-500 rounded-t" style={{height: '100%'}}></div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-blue-200 dark:bg-blue-800 rounded h-2"></div>
                      <div className="bg-blue-300 dark:bg-blue-700 rounded h-2"></div>
                      <div className="bg-blue-200 dark:bg-blue-800 rounded h-2"></div>
                    </div>
                  </div>
                </div>
                {/* Texto */}
                <h3 className="text-xl font-bold text-blue-900 dark:text-blue-300 mb-2">📊 Dashboards</h3>
                <p className="text-sm text-gray-600 dark:text-slate-400">
                  Visualização em tempo real de métricas e KPIs de todas as soluções em um só lugar.
                </p>
              </div>
            </Link>

            {/* Módulo 2: Notificações */}
            <Link to="/plataforma-de-gestao-para-o-ciaprime" className="block group">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-500 transition-all hover:shadow-xl">
                {/* Mockup Visual */}
                <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900/20 rounded-lg p-4 mb-4 border border-blue-200 dark:border-blue-800">
                  {/* Header com ícone em destaque */}
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-blue-300 dark:border-blue-700">
                    <div className="relative">
                      <div className="absolute inset-0 bg-orange-400 blur-md opacity-50"></div>
                      <Bell className="w-5 h-5 text-orange-600 dark:text-orange-400 relative z-10" />
                    </div>
                    <div className="flex-1 h-3 bg-blue-200 dark:bg-blue-800 rounded w-24"></div>
                  </div>
                  {/* Alertas simbólicos */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 p-2 bg-red-100 dark:bg-red-900/30 border-l-4 border-red-500 rounded">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <div className="flex-1 h-2 bg-red-300 dark:bg-red-700 rounded"></div>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-yellow-100 dark:bg-yellow-900/30 border-l-4 border-yellow-500 rounded">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <div className="flex-1 h-2 bg-yellow-300 dark:bg-yellow-700 rounded"></div>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-green-100 dark:bg-green-900/30 border-l-4 border-green-500 rounded">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1 h-2 bg-green-300 dark:bg-green-700 rounded"></div>
                    </div>
                  </div>
                </div>
                {/* Texto */}
                <h3 className="text-xl font-bold text-blue-900 dark:text-blue-300 mb-2">🔔 Notificações</h3>
                <p className="text-sm text-gray-600 dark:text-slate-400">
                  Alertas priorizados (crítica, média, baixa) em múltiplos canais com ações contextuais.
                </p>
              </div>
            </Link>

            {/* Módulo 3: Chat IA */}
            <Link to="/plataforma-de-gestao-para-o-ciaprime" className="block group">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-500 transition-all hover:shadow-xl">
                {/* Mockup Visual */}
                <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900/20 rounded-lg p-4 mb-4 border border-blue-200 dark:border-blue-800">
                  {/* Header com ícone em destaque */}
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-blue-300 dark:border-blue-700">
                    <div className="relative">
                      <div className="absolute inset-0 bg-purple-400 blur-md opacity-50"></div>
                      <MessageSquare className="w-5 h-5 text-purple-600 dark:text-purple-400 relative z-10" />
                    </div>
                    <div className="flex-1 h-3 bg-blue-200 dark:bg-blue-800 rounded w-24"></div>
                  </div>
                  {/* Chat simbólico */}
                  <div className="space-y-2">
                    <div className="flex justify-end">
                      <div className="w-3/4 h-3 bg-blue-500 dark:bg-blue-600 rounded-lg"></div>
                    </div>
                    <div className="flex justify-start">
                      <div className="w-4/5 space-y-1">
                        <div className="h-3 bg-purple-300 dark:bg-purple-700 rounded-lg"></div>
                        <div className="h-3 bg-purple-300 dark:bg-purple-700 rounded-lg w-3/4"></div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="w-2/3 h-3 bg-blue-500 dark:bg-blue-600 rounded-lg"></div>
                    </div>
                  </div>
                </div>
                {/* Texto */}
                <h3 className="text-xl font-bold text-blue-900 dark:text-blue-300 mb-2">💬 Chat Inteligente</h3>
                <p className="text-sm text-gray-600 dark:text-slate-400">
                  Análises e insights em linguagem natural. A IA responde perguntas estratégicas sobre o negócio.
                </p>
              </div>
            </Link>

            {/* Módulo 4: Fila de Aprovações (Kanban) */}
            <Link to="/plataforma-de-gestao-para-o-ciaprime" className="block group">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-500 transition-all hover:shadow-xl">
                {/* Mockup Visual */}
                <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900/20 rounded-lg p-4 mb-4 border border-blue-200 dark:border-blue-800">
                  {/* Header com ícone em destaque */}
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-blue-300 dark:border-blue-700">
                    <div className="relative">
                      <div className="absolute inset-0 bg-green-400 blur-md opacity-50"></div>
                      <CheckSquare className="w-5 h-5 text-green-600 dark:text-green-400 relative z-10" />
                    </div>
                    <div className="flex-1 h-3 bg-blue-200 dark:bg-blue-800 rounded w-24"></div>
                  </div>
                  {/* Kanban simbólico */}
                  <div className="grid grid-cols-3 gap-2">
                    {/* Coluna 1 */}
                    <div className="space-y-1">
                      <div className="h-2 bg-blue-300 dark:bg-blue-700 rounded"></div>
                      <div className="p-2 bg-red-100 dark:bg-red-900/30 border-l-2 border-red-500 rounded space-y-1">
                        <div className="h-1 bg-red-300 dark:bg-red-700 rounded"></div>
                        <div className="h-1 bg-red-200 dark:bg-red-800 rounded w-2/3"></div>
                      </div>
                      <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 border-l-2 border-yellow-500 rounded space-y-1">
                        <div className="h-1 bg-yellow-300 dark:bg-yellow-700 rounded"></div>
                      </div>
                    </div>
                    {/* Coluna 2 */}
                    <div className="space-y-1">
                      <div className="h-2 bg-blue-300 dark:bg-blue-700 rounded"></div>
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/30 border-l-2 border-blue-500 rounded space-y-1">
                        <div className="h-1 bg-blue-300 dark:bg-blue-700 rounded"></div>
                      </div>
                    </div>
                    {/* Coluna 3 */}
                    <div className="space-y-1">
                      <div className="h-2 bg-blue-300 dark:bg-blue-700 rounded"></div>
                      <div className="p-2 bg-green-100 dark:bg-green-900/30 border-l-2 border-green-500 rounded space-y-1">
                        <div className="h-1 bg-green-300 dark:bg-green-700 rounded"></div>
                        <div className="h-1 bg-green-200 dark:bg-green-800 rounded w-3/4"></div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Texto */}
                <h3 className="text-xl font-bold text-blue-900 dark:text-blue-300 mb-2">✅ Fila de Aprovações</h3>
                <p className="text-sm text-gray-600 dark:text-slate-400">
                  Gestão visual de itens pendentes com priorização automática e ações rápidas.
                </p>
              </div>
            </Link>
          </div>

          <div className="mt-12 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-8 border-2 border-blue-200 dark:border-blue-800">
            <p className="text-center text-gray-700 dark:text-slate-300 text-lg">
              💡 Esses 4 módulos são <strong>reutilizados por todas as 8 soluções</strong>, criando uma
              <strong> experiência consistente</strong> e reduzindo drasticamente a curva de aprendizado da equipe.
            </p>
          </div>
        </div>
      </Section>

      {/* PrimeCare API Section */}
      <Section
        id="api"
        title="PrimeCare API"
        subtitle="TERCEIRA CAMADA DA FUNDAÇÃO"
        background="gradient"
      >
        <div className="max-w-6xl mx-auto">
          {/* Ícone destacado da seção */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-orange-500 dark:bg-orange-600 rounded-2xl flex items-center justify-center shadow-xl">
              <Plug className="w-10 h-10 text-white" />
            </div>
          </div>

          <p className="text-lg text-gray-700 dark:text-slate-300 mb-12 text-center max-w-4xl mx-auto">
            A <strong>PrimeCare API</strong> é a ponte entre a inteligência artificial e o sistema real da empresa.
            Ela permite que os agentes <strong>consultem dados</strong> para gerar insights e
            <strong> executem ações</strong> que impactam diretamente a operação.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Lado esquerdo: Diagrama visual */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-xl p-8 border-2 border-orange-200 dark:border-orange-700">
              <h3 className="text-xl font-bold text-orange-900 dark:text-orange-300 mb-6 text-center">
                🔌 Fluxo de Integração
              </h3>

              <div className="relative">
                {/* Coluna esquerda: Base de dados + App */}
                <div className="space-y-8">
                  {/* Base de dados */}
                  <div className="relative">
                    <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border-2 border-orange-400 dark:border-orange-600 shadow-lg">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className="absolute inset-0 bg-orange-400 blur-md opacity-50"></div>
                          <Database className="w-8 h-8 text-orange-600 dark:text-orange-400 relative z-10" />
                        </div>
                        <div>
                          <p className="font-bold text-orange-900 dark:text-orange-300 text-sm">Sistema PrimeCare</p>
                          <p className="text-xs text-gray-600 dark:text-slate-400">Base de dados</p>
                        </div>
                      </div>
                    </div>
                    {/* Linha horizontal para a direita */}
                    <div className="absolute top-1/2 -right-8 w-8 h-0.5 bg-orange-400 dark:bg-orange-600"></div>
                  </div>

                  {/* App */}
                  <div className="relative">
                    <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border-2 border-orange-400 dark:border-orange-600 shadow-lg">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className="absolute inset-0 bg-orange-400 blur-md opacity-50"></div>
                          <Smartphone className="w-8 h-8 text-orange-600 dark:text-orange-400 relative z-10" />
                        </div>
                        <div>
                          <p className="font-bold text-orange-900 dark:text-orange-300 text-sm">Plataforma Web/Mobile</p>
                          <p className="text-xs text-gray-600 dark:text-slate-400">Interface da equipe</p>
                        </div>
                      </div>
                    </div>
                    {/* Linha horizontal para a direita */}
                    <div className="absolute top-1/2 -right-8 w-8 h-0.5 bg-orange-400 dark:bg-orange-600"></div>
                  </div>
                </div>

                {/* Hub central (API) - posicionado à direita */}
                <div className="absolute top-1/2 right-0 -translate-y-1/2">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-500 dark:from-orange-600 dark:to-amber-600 rounded-xl p-6 shadow-xl border-2 border-orange-300 dark:border-orange-500">
                    <div className="text-center">
                      <Zap className="w-10 h-10 text-white mx-auto mb-2" />
                      <p className="font-bold text-white text-sm">API</p>
                      <p className="text-xs text-orange-100">Gateway</p>
                    </div>
                  </div>
                  {/* Linha horizontal para a direita (para o robô) */}
                  <div className="absolute top-1/2 -right-24 w-24 h-0.5 bg-orange-400 dark:bg-orange-600"></div>
                </div>

                {/* Robô - bem à direita */}
                <div className="absolute top-1/2 -right-40 -translate-y-1/2">
                  <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border-2 border-orange-400 dark:border-orange-600 shadow-lg">
                    <div className="flex flex-col items-center gap-2">
                      <div className="relative">
                        <div className="absolute inset-0 bg-green-400 blur-md opacity-50"></div>
                        <Bot className="w-8 h-8 text-green-600 dark:text-green-400 relative z-10" />
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-gray-900 dark:text-slate-100 text-sm">Agentes IA</p>
                        <p className="text-xs text-gray-600 dark:text-slate-400">Automação</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-32 pt-6 border-t border-orange-300 dark:border-orange-700">
                <p className="text-xs text-center text-orange-800 dark:text-orange-400 italic">
                  Fluxo bidirecional: leitura de dados e execução de ações
                </p>
              </div>
            </div>

            {/* Lado direito: Texto explicativo */}
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-orange-200 dark:border-orange-700">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 bg-orange-500 dark:bg-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">📖</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-orange-900 dark:text-orange-300 text-lg mb-2">Consulta e Insights</h4>
                    <p className="text-gray-700 dark:text-slate-300 text-sm">
                      Os agentes <strong>leem a base de dados</strong> do PrimeCare em tempo real:
                      buscam candidatos, analisam históricos, calculam métricas e geram <strong>insights inteligentes</strong> sobre a operação.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-orange-200 dark:border-orange-700">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 bg-orange-500 dark:bg-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">⚡</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-orange-900 dark:text-orange-300 text-lg mb-2">Execução e Transação</h4>
                    <p className="text-gray-700 dark:text-slate-300 text-sm">
                      Mas não param na análise: os agentes <strong>executam ações reais</strong> no sistema —
                      atualizam status de candidatos, registram entrevistas, enviam notificações e
                      <strong> criam impacto direto</strong> na operação do negócio.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-orange-200 dark:border-orange-700">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 bg-orange-500 dark:bg-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">🔄</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-orange-900 dark:text-orange-300 text-lg mb-2">Sincronização Bidirecional</h4>
                    <p className="text-gray-700 dark:text-slate-300 text-sm">
                      A API mantém <strong>sincronia perfeita</strong> entre PrimeCare, Plataforma e Agentes IA.
                      Dados fluem nos dois sentidos, garantindo que <strong>humanos e máquinas</strong> sempre trabalhem
                      com informações atualizadas.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-xl p-8 border-2 border-orange-200 dark:border-orange-700">
            <p className="text-center text-gray-700 dark:text-slate-300 text-lg">
              💡 Sem a PrimeCare API, os agentes seriam <strong>apenas observadores</strong>. Com ela, tornam-se
              <strong> executores autônomos</strong> que transformam insights em ações reais no sistema da empresa.
            </p>
          </div>
        </div>
      </Section>

      {/* Roadmap Section */}
      <Section
        id="roadmap"
        title="Jornada de Transformação"
        subtitle="3 FASES DE EVOLUÇÃO"
        background="white"
      >
        <div className="max-w-6xl mx-auto">
          <p className="text-lg text-gray-700 dark:text-slate-300 mb-12 text-center max-w-4xl mx-auto">
            A implementação segue uma <strong>progressão natural</strong> — começamos construindo a fundação,
            depois ativamos a inteligência autônoma e, por fim, transformamos completamente o negócio.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Fase 1: SETUP */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8 border-2 border-green-200 dark:border-green-800">
              <div className="inline-block px-4 py-2 bg-green-500 dark:bg-green-600 text-white rounded-full font-bold mb-6">
                2-4 meses
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">🏗️ SETUP</h3>
              <p className="text-gray-600 dark:text-slate-400 text-sm mb-6 italic">
                Construir a fundação com processos no nível setup
              </p>

              <ul className="space-y-3 text-gray-700 dark:text-slate-300 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 mt-1">•</span>
                  <span>Implementar as <strong>3 camadas da fundação</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 mt-1">•</span>
                  <span>Tornar as <strong>ideias em sistemas reais</strong> e operantes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 mt-1">•</span>
                  <span><strong>Foco:</strong> Captação de candidatos + Recrutamento</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 mt-1">•</span>
                  <span>Agente analista gerando <strong>insights experimentais</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 mt-1">•</span>
                  <span>Primeiros <strong>processos orquestrados</strong> funcionando</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 mt-1">•</span>
                  <span>Time <strong>experimentando e aprendendo</strong></span>
                </li>
              </ul>

              <div className="mt-6 pt-6 border-t border-green-200 dark:border-green-800">
                <p className="text-center text-green-800 dark:text-green-300 font-semibold text-sm">
                  ✨ Fundação sólida construída
                </p>
              </div>
            </div>

            {/* Fase 2: OPERAÇÃO */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border-2 border-blue-200 dark:border-blue-800">
              <div className="inline-block px-4 py-2 bg-blue-500 dark:bg-blue-600 text-white rounded-full font-bold mb-6">
                3-6 meses
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">🧠 OPERAÇÃO</h3>
              <p className="text-gray-600 dark:text-slate-400 text-sm mb-6 italic">
                Ativação do segundo cérebro da empresa
              </p>

              <ul className="space-y-3 text-gray-700 dark:text-slate-300 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Time <strong>no comando</strong>, explorando possibilidades</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>Calibrar e dar autonomia</strong> aos agentes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>Foco:</strong> Agentes estrategistas e analistas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Gerar <strong>insights profundos</strong>, pensar, analisar</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span className="font-bold">Operação no centro do fluxo:</span>
                </li>
              </ul>

              <div className="mt-4 bg-white dark:bg-slate-800 rounded-lg p-4 border border-blue-300 dark:border-blue-700">
                <p className="text-center text-blue-900 dark:text-blue-300 font-mono text-sm">
                  Candidatos ← <strong>Operação</strong> → Famílias
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-blue-200 dark:border-blue-800">
                <p className="text-center text-blue-800 dark:text-blue-300 font-semibold text-sm">
                  🧠 Segundo cérebro ativo e autônomo
                </p>
              </div>
            </div>

            {/* Fase 3: EXPANSÃO */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 border-2 border-purple-200 dark:border-purple-800">
              <div className="inline-block px-4 py-2 bg-purple-500 dark:bg-purple-600 text-white rounded-full font-bold mb-6">
                6+ meses
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">🚀 EXPANSÃO</h3>
              <p className="text-gray-600 dark:text-slate-400 text-sm mb-6 italic">
                Inteligência aplicada ao mercado
              </p>

              <ul className="space-y-3 text-gray-700 dark:text-slate-300 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 dark:text-purple-400 mt-1">•</span>
                  <span>Negócio <strong>realmente transformado</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 dark:text-purple-400 mt-1">•</span>
                  <span><strong>Foco:</strong> Inteligência aplicada ao mercado</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 dark:text-purple-400 mt-1">•</span>
                  <span><strong>Captação de famílias</strong> (lado comercial)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 dark:text-purple-400 mt-1">•</span>
                  <span>Fluxo completo otimizado:</span>
                </li>
              </ul>

              <div className="mt-4 bg-white dark:bg-slate-800 rounded-lg p-4 border border-purple-300 dark:border-purple-700">
                <p className="text-center text-purple-900 dark:text-purple-300 font-mono text-sm">
                  Candidatos ← <strong>Operação</strong> → Famílias
                </p>
              </div>

              <ul className="space-y-3 text-gray-700 dark:text-slate-300 text-sm mt-4">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 dark:text-purple-400 mt-1">•</span>
                  <span><strong>Marketing e vendas</strong> inteligentes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 dark:text-purple-400 mt-1">•</span>
                  <span>Automação comercial completa</span>
                </li>
              </ul>

              <div className="mt-6 pt-6 border-t border-purple-200 dark:border-purple-800">
                <p className="text-center text-purple-800 dark:text-purple-300 font-semibold text-sm">
                  🚀 Transformação digital completa
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 dark:text-slate-400 italic text-sm">
              Cada fase se constrói sobre a anterior. Não há pressa — a transformação é <strong>progressiva</strong> e <strong>sustentável</strong>.
            </p>
          </div>
        </div>
      </Section>
    </div>
  )
}
