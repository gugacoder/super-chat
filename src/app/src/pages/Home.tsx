import { Link } from 'react-router-dom'
import { MessageSquare, Sparkles, Zap, Brain, BookOpen, FileText, Scale, Table } from 'lucide-react'
import { ThemeAwareLogo } from '@/components/ui/ThemeAwareLogo'

export function Home() {
  return (
    <div className="min-h-screen bg-surface-subtle">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo/Ícone */}
          <div className="flex justify-center mb-4">
            <ThemeAwareLogo
              variant="auto"
              alt="Super Chat"
              className="w-52 h-52 object-contain rounded-[20px]"
            />
          </div>

          {/* Título */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-slate-100 mb-6">
            Chat Inteligente
          </h1>

          {/* Subtítulo */}
          <p className="text-xl md:text-2xl text-gray-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto">
            Converse com seus dados em linguagem natural
          </p>

          {/* CTA Principal - Grid de 2 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Card Chat */}
            <Link to="/dashboard/chat">
              <div className="group relative h-full bg-surface-elevated rounded-2xl p-8 shadow-2xl border-2 border-primary/20 dark:border-primary-light/20 hover:border-primary dark:hover:border-primary-light transition-all duration-300 hover:scale-105 hover:shadow-3xl cursor-pointer">
                <div className="absolute inset-0 bg-primary/5 dark:bg-primary-light/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <MessageSquare className="w-8 h-8 text-primary dark:text-primary-light" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
                      Chat com IA
                    </h2>
                  </div>
                  <p className="text-gray-600 dark:text-slate-400 mb-6 text-sm">
                    Faça perguntas sobre métricas e analise tendências através de uma conversa inteligente
                  </p>
                  <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-primary/80 dark:from-primary-light dark:to-primary-light/80 text-white rounded-xl font-semibold group-hover:shadow-xl transition-shadow text-sm">
                    <span>Iniciar Chat</span>
                    <Sparkles className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Card Documentação */}
            <Link to="/dashboard/docs">
              <div className="group relative h-full bg-surface-elevated rounded-2xl p-8 shadow-2xl border-2 border-semantic-success/20 hover:border-semantic-success transition-all duration-300 hover:scale-105 hover:shadow-3xl cursor-pointer">
                <div className="absolute inset-0 bg-semantic-success/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <BookOpen className="w-8 h-8 text-semantic-success" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
                      Documentação
                    </h2>
                  </div>
                  <p className="text-gray-600 dark:text-slate-400 mb-6 text-sm">
                    Explore mapas temáticos, regras e tabelas de referência da base de conhecimento
                  </p>
                  <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-semantic-success text-white rounded-xl font-semibold group-hover:shadow-xl transition-shadow text-sm">
                    <span>Explorar</span>
                    <BookOpen className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-slate-100 mb-12">
            Recursos principais
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-surface-elevated rounded-xl p-6 shadow-lg border border-surface-border">
              <div className="w-14 h-14 bg-semantic-info rounded-xl flex items-center justify-center mb-4">
                <MessageSquare className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">
                Linguagem Natural
              </h3>
              <p className="text-gray-600 dark:text-slate-400">
                Faça perguntas em português como faria com um analista humano. Sem queries, sem códigos.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-surface-elevated rounded-xl p-6 shadow-lg border border-surface-border">
              <div className="w-14 h-14 bg-primary dark:bg-primary-light rounded-xl flex items-center justify-center mb-4">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">
                Insights Inteligentes
              </h3>
              <p className="text-gray-600 dark:text-slate-400">
                IA analisa padrões, identifica tendências e sugere ações estratégicas automaticamente.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-surface-elevated rounded-xl p-6 shadow-lg border border-surface-border">
              <div className="w-14 h-14 bg-semantic-success rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">
                Respostas Instantâneas
              </h3>
              <p className="text-gray-600 dark:text-slate-400">
                Obtenha análises complexas em segundos. Tome decisões mais rápidas baseadas em dados reais.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Exemplos de perguntas */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-slate-100 mb-8">
            Exemplos de perguntas
          </h2>

          <div className="space-y-4">
            {[
              "Quantos candidatos estão em processo de entrevista?",
              "Qual a taxa de conversão do recrutamento este mês?",
              "Mostre um resumo financeiro do último trimestre",
              "Quais são os principais indicadores operacionais hoje?",
            ].map((question, idx) => (
              <div
                key={idx}
                className="bg-surface-elevated rounded-xl p-4 shadow-md border border-transparent hover:border-primary dark:hover:border-primary-light transition-colors"
              >
                <div className="flex items-start gap-3">
                  <MessageSquare className="w-5 h-5 text-primary dark:text-primary-light flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700 dark:text-slate-300">
                    "{question}"
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/dashboard/chat"
              className="inline-flex items-center gap-2 text-primary dark:text-primary-light font-semibold hover:underline"
            >
              <span>Experimente agora</span>
              <Sparkles className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Seção Base de Conhecimento */}
      <div className="container mx-auto px-4 py-16 border-t border-surface-border">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="w-8 h-8 text-semantic-success" />
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-slate-100">
              Base de Conhecimento
            </h2>
          </div>
          <p className="text-center text-gray-600 dark:text-slate-400 mb-8">
            Explore nossa documentação completa com navegação inteligente
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {/* Mapas */}
            <div className="bg-surface-elevated rounded-xl p-5 shadow-md border border-semantic-info-border">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-semantic-info-bg rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-semantic-info" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-slate-100">Mapas</h3>
              </div>
              <p className="text-sm text-gray-600 dark:text-slate-400">
                Índices temáticos que organizam e conectam o conhecimento
              </p>
            </div>

            {/* Regras */}
            <div className="bg-surface-elevated rounded-xl p-5 shadow-md border border-semantic-warning-border">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-semantic-warning-bg rounded-lg flex items-center justify-center">
                  <Scale className="w-5 h-5 text-semantic-warning" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-slate-100">Regras</h3>
              </div>
              <p className="text-sm text-gray-600 dark:text-slate-400">
                Diretrizes, políticas e procedimentos operacionais
              </p>
            </div>

            {/* Tabelas */}
            <div className="bg-surface-elevated rounded-xl p-5 shadow-md border border-semantic-success-border">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-semantic-success-bg rounded-lg flex items-center justify-center">
                  <Table className="w-5 h-5 text-semantic-success" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-slate-100">Tabelas</h3>
              </div>
              <p className="text-sm text-gray-600 dark:text-slate-400">
                Dados estruturados e referências rápidas
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/dashboard/docs"
              className="inline-flex items-center gap-2 px-6 py-3 bg-semantic-success text-white rounded-xl font-semibold hover:shadow-xl transition-shadow"
            >
              <span>Acessar Documentação</span>
              <BookOpen className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
