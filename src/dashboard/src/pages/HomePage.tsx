import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Transformação Digital com IA
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Projeto de automação inteligente para otimizar recrutamento, operações e
            comunicação na Cia Cuidadores
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/demos"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Explorar Demos
            </Link>
            <Link
              to="/projeto"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-colors"
            >
              Sobre o Projeto
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">8</div>
            <div className="text-gray-600">Soluções de IA</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">4</div>
            <div className="text-gray-600">Demos Interativos</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">3</div>
            <div className="text-gray-600">Fases de Implementação</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl font-bold text-orange-600 mb-2">150</div>
            <div className="text-gray-600">Funcionários Impactados</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Principais Soluções
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            to="/solucoes/humanizacao-relatorios"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
          >
            <div className="text-3xl mb-4">📝</div>
            <h3 className="text-xl font-semibold mb-2">Humanização de Relatórios</h3>
            <p className="text-gray-600 text-sm">
              IA para transformar relatórios técnicos em textos humanizados para
              famílias
            </p>
          </Link>

          <Link
            to="/solucoes/dashboard-analitico"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
          >
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Dashboard Analítico</h3>
            <p className="text-gray-600 text-sm">
              Visualização de dados e métricas operacionais em tempo real
            </p>
          </Link>

          <Link
            to="/solucoes/matching-inteligente"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
          >
            <div className="text-3xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold mb-2">Matching Inteligente</h3>
            <p className="text-gray-600 text-sm">
              Algoritmo de correspondência entre cuidadores e assistidos
            </p>
          </Link>

          <Link
            to="/solucoes/recrutamento-automatizado"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
          >
            <div className="text-3xl mb-4">💬</div>
            <h3 className="text-xl font-semibold mb-2">Recrutamento Automatizado</h3>
            <p className="text-gray-600 text-sm">
              Bot WhatsApp para automação do processo de recrutamento
            </p>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Pronto para ver as soluções em ação?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Explore nossos demos interativos e veja como a IA pode transformar
            operações de cuidados
          </p>
          <Link
            to="/demos"
            className="inline-block bg-yellow-400 text-blue-900 px-8 py-3 rounded-lg font-bold hover:bg-yellow-300 transition-colors shadow-lg text-lg"
          >
            Acessar Demos Interativos →
          </Link>
        </div>
      </section>
    </div>
  )
}
