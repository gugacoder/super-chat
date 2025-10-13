import React from 'react'
import { useNavigate } from 'react-router-dom'

const deliverables = [
  {
    id: 1,
    icon: 'chat',
    title: 'AUTOMAÇÃO WHATSAPP RECRUTAMENTO',
    description: 'Bot inteligente para triagem automática de candidatos via WhatsApp',
    priority: 'P1',
    impact: 'Alto',
    complexity: 'Baixa',
    color: 'border-l-4 border-l-primary',
    route: '/whatsapp-recruitment'
  },
  {
    id: 2,
    icon: 'article',
    title: 'HUMANIZAÇÃO DE RELATÓRIOS',
    description: 'IA reescreve relatórios técnicos em linguagem natural para familiares',
    priority: 'P2',
    impact: 'Alto',
    complexity: 'Baixa',
    color: 'border-l-4 border-l-accent',
    route: '/report-humanization'
  },
  {
    id: 3,
    icon: 'access_time',
    title: 'ASSISTENTE DE PONTO INTELIGENTE',
    description: 'Lembretes automáticos e inteligentes para registro de ponto',
    priority: 'P3',
    impact: 'Médio',
    complexity: 'Baixa',
    color: 'border-l-4 border-l-info',
    route: '/attendance-assistant'
  },
  {
    id: 4,
    icon: 'dashboard',
    title: 'DASHBOARD ANALÍTICO PRIMECARE',
    description: 'Visualização de dados operacionais com insights inteligentes',
    priority: 'P4',
    impact: 'Alto',
    complexity: 'Média',
    color: 'border-l-4 border-l-success',
    route: '/analytics-dashboard'
  },
  {
    id: 5,
    icon: 'psychology',
    title: 'SISTEMA DE MATCHING INTELIGENTE',
    description: 'Algoritmo de IA para combinar cuidadores e assistidos por compatibilidade',
    priority: 'P5',
    impact: 'Muito Alto',
    complexity: 'Média',
    color: 'border-l-4 border-l-primary',
    route: '/matching-system'
  },
  {
    id: 6,
    icon: 'school',
    title: 'TREINAMENTO EQUIPE IA',
    description: 'Capacitação da equipe para utilizar as novas ferramentas de IA',
    status: 'Planejado',
    phase: 'Contínua',
    color: 'border-l-4 border-l-warning',
    route: '/training'
  },
]

function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-medium text-primary">Projeto Cia Cuidadores</h1>
              <p className="text-sm text-gray-600 mt-1">por CODR Studio</p>
            </div>
            <img
              src="https://ciacuidadores.com.br/wp-content/themes/naitech_ciacuidadores/img/logo.svg"
              alt="Cia Cuidadores"
              className="h-12"
            />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-purple-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-medium mb-4 text-white">Automatizando o Cuidado com Inteligência</h2>
          <p className="text-xl font-light mb-8 text-white">Soluções de IA para otimizar operações</p>
          <button className="btn-primary">
            Conheça as Soluções
          </button>
        </div>
      </section>

      {/* Deliverables Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="space-y-6">
          {deliverables.map((item) => (
            <button
              key={item.id}
              className={`card ${item.color} w-full text-left cursor-pointer`}
              onClick={() => navigate(item.route)}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <span className="material-icons text-5xl text-primary">
                    {item.icon}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-grow">
                  <h3 className="text-xl font-medium text-gray-800 mb-2">
                    {item.id}. {item.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {item.description}
                  </p>

                  {/* Metadata */}
                  <div className="flex flex-wrap gap-3">
                    {item.priority && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary text-white">
                        Prioridade: {item.priority}
                      </span>
                    )}
                    {item.impact && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent text-gray-800">
                        Impacto: {item.impact}
                      </span>
                    )}
                    {item.complexity && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-200 text-gray-800">
                        Complexidade: {item.complexity}
                      </span>
                    )}
                    {item.status && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-info text-white">
                        Status: {item.status}
                      </span>
                    )}
                    {item.phase && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-200 text-gray-800">
                        Fase: {item.phase}
                      </span>
                    )}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex-shrink-0">
                  <span className="flex items-center gap-1 text-primary group-hover:text-purple-800 font-medium transition-colors">
                    Ver Detalhes
                    <span className="material-icons text-sm">arrow_forward</span>
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm">
            © 2025 Cia Cuidadores | Desenvolvido por <span className="text-accent font-medium">CODR Studio</span>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
