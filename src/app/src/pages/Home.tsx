import { Link } from 'react-router-dom'
import { MessageSquare, Sparkles, Zap, Brain } from 'lucide-react'

export function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo/Ícone */}
          <div className="flex justify-center mb-8">
            <div className="relative w-48 h-48">
              {/* Logo light - visível apenas no tema claro */}
              <img
                src="/logo-light.png"
                alt="Cia Prime Care"
                className="absolute inset-0 w-full h-full object-contain dark:hidden"
              />
              {/* Logo dark - visível apenas no tema escuro */}
              <img
                src="/logo-dark.png"
                alt="Cia Prime Care"
                className="absolute inset-0 w-full h-full object-contain hidden dark:block"
              />
            </div>
          </div>

          {/* Título */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-slate-100 mb-6">
            Chat Analítico com IA
          </h1>

          {/* Subtítulo */}
          <p className="text-xl md:text-2xl text-gray-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto">
            Converse com seus dados em linguagem natural e obtenha insights instantâneos sobre seu negócio
          </p>

          {/* CTA Principal - Card do Chat */}
          <Link to="/dashboard/chat">
            <div className="group relative max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-2xl border-2 border-primary/20 dark:border-primary-light/20 hover:border-primary dark:hover:border-primary-light transition-all duration-300 hover:scale-105 hover:shadow-3xl cursor-pointer">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-blue-500/10 dark:from-primary-light/10 dark:to-blue-400/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <MessageSquare className="w-8 h-8 text-primary dark:text-primary-light" />
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-100">
                    Iniciar Chat
                  </h2>
                </div>

                <p className="text-gray-600 dark:text-slate-400 mb-6">
                  Faça perguntas sobre métricas, analise tendências e descubra oportunidades através de uma conversa inteligente
                </p>

                <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary/80 dark:from-primary-light dark:to-primary-light/80 text-white rounded-xl font-semibold group-hover:shadow-xl transition-shadow">
                  <span>Começar agora</span>
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
            </div>
          </Link>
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
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-slate-700">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-400 dark:to-blue-500 rounded-xl flex items-center justify-center mb-4">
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
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-slate-700">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 dark:from-purple-400 dark:to-purple-500 rounded-xl flex items-center justify-center mb-4">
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
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-slate-700">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 dark:from-green-400 dark:to-green-500 rounded-xl flex items-center justify-center mb-4">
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
                className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-slate-700 hover:border-primary dark:hover:border-primary-light transition-colors"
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
    </div>
  )
}
