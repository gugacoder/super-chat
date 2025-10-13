import React from 'react'

function TrainingPage() {
  const modules = [
    {
      id: 1,
      title: 'Fundamentos de IA para Cuidados',
      duration: '4 horas',
      format: 'Presencial',
      topics: [
        'O que é Inteligência Artificial',
        'IA no setor de cuidados domiciliares',
        'Casos de uso e exemplos práticos',
        'Ética e LGPD no uso de IA'
      ],
      icon: 'lightbulb'
    },
    {
      id: 2,
      title: 'Automação WhatsApp e Comunicação',
      duration: '3 horas',
      format: 'Presencial',
      topics: [
        'Como funciona o chatbot de recrutamento',
        'Melhores práticas de comunicação',
        'Interpretação de respostas automáticas',
        'Quando e como intervir manualmente'
      ],
      icon: 'chat_bubble'
    },
    {
      id: 3,
      title: 'Dashboard e Análise de Dados',
      duration: '3 horas',
      format: 'Presencial',
      topics: [
        'Navegação no dashboard analítico',
        'Leitura de KPIs e métricas',
        'Geração de relatórios personalizados',
        'Tomada de decisão baseada em dados'
      ],
      icon: 'analytics'
    },
    {
      id: 4,
      title: 'Sistema de Matching Inteligente',
      duration: '2 horas',
      format: 'Presencial',
      topics: [
        'Como funciona o algoritmo de matching',
        'Interpretação de scores de compatibilidade',
        'Ajuste de preferências e filtros',
        'Feedback para melhoria contínua'
      ],
      icon: 'psychology'
    },
    {
      id: 5,
      title: 'Operação Diária e Troubleshooting',
      duration: '4 horas',
      format: 'Hands-on',
      topics: [
        'Fluxos de trabalho automatizados',
        'Monitoramento de processos',
        'Resolução de problemas comuns',
        'Quando solicitar suporte'
      ],
      icon: 'settings'
    }
  ]

  const benefits = [
    {
      icon: 'rocket_launch',
      title: 'Autonomia Operacional',
      description: 'Equipe capacitada para operar as ferramentas de IA sem dependência externa'
    },
    {
      icon: 'speed',
      title: 'Ganho de Produtividade',
      description: 'Redução de até 15h/semana em tarefas manuais repetitivas'
    },
    {
      icon: 'psychology_alt',
      title: 'Mindset Data-Driven',
      description: 'Decisões embasadas em dados e insights inteligentes'
    },
    {
      icon: 'trending_up',
      title: 'Identificação de Oportunidades',
      description: 'Capacidade de detectar novas áreas para automação'
    },
    {
      icon: 'support_agent',
      title: 'Suporte Contínuo',
      description: 'Acesso permanente a documentação, vídeos e canal de suporte'
    },
    {
      icon: 'verified',
      title: 'Certificação',
      description: 'Certificado de conclusão para todos os participantes'
    }
  ]

  const deliverables = [
    {
      icon: 'description',
      title: 'Documentação Completa',
      items: ['Manual do usuário detalhado', 'Guias rápidos (quick reference)', 'FAQ e troubleshooting']
    },
    {
      icon: 'video_library',
      title: 'Biblioteca de Vídeos',
      items: ['Tutoriais passo a passo', 'Demonstrações de casos de uso', 'Atualizações e novidades']
    },
    {
      icon: 'headset_mic',
      title: 'Suporte Dedicado',
      items: ['Canal prioritário de atendimento', 'Sessões de follow-up mensais', 'Atualizações e treinamentos adicionais']
    }
  ]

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
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-6">
            <span className="material-icons text-6xl">school</span>
            <div>
              <h2 className="text-5xl font-medium text-white">Treinamento Equipe IA</h2>
              <p className="text-xl font-light text-white mt-2">Capacitação completa para uso efetivo das ferramentas de automação</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <span className="material-icons text-4xl mb-2">schedule</span>
              <h3 className="text-2xl font-medium mb-1">16 horas</h3>
              <p className="text-sm opacity-90">Treinamento intensivo presencial</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <span className="material-icons text-4xl mb-2">groups</span>
              <h3 className="text-2xl font-medium mb-1">Até 10 pessoas</h3>
              <p className="text-sm opacity-90">Turma reduzida para máximo aproveitamento</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <span className="material-icons text-4xl mb-2">workspace_premium</span>
              <h3 className="text-2xl font-medium mb-1">Certificação</h3>
              <p className="text-sm opacity-90">Certificado de conclusão oficial</p>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-medium text-gray-800 mb-4">Objetivos do Treinamento</h2>
          <p className="text-xl text-gray-600">Transformar sua equipe em especialistas no uso de IA aplicada a cuidados domiciliares</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <div key={benefit.icon} className="card border-l-4 border-l-primary">
              <span className="material-icons text-5xl text-primary mb-4">{benefit.icon}</span>
              <h3 className="text-xl font-medium text-gray-800 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-medium text-gray-800 mb-4">Currículo Completo</h2>
            <p className="text-xl text-gray-600">5 módulos práticos distribuídos em 2 dias de treinamento presencial</p>
          </div>

          <div className="space-y-6">
            {modules.map((module, index) => (
              <div key={module.id} className="card border-l-4 border-l-accent">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <span className="material-icons text-3xl text-white">{module.icon}</span>
                    </div>
                  </div>

                  <div className="flex-grow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-medium text-gray-800 mb-1">
                          Módulo {module.id}: {module.title}
                        </h3>
                        <div className="flex gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <span className="material-icons text-sm">schedule</span>
                            {module.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="material-icons text-sm">location_on</span>
                            {module.format}
                          </span>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-primary text-white">
                        Dia {index <= 2 ? '1' : '2'}
                      </span>
                    </div>

                    <ul className="space-y-2">
                      {module.topics.map((topic, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="material-icons text-sm text-accent mt-1">check_circle</span>
                          <span className="text-gray-700">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-medium text-gray-800 mb-4">Material de Apoio</h2>
          <p className="text-xl text-gray-600">Recursos completos para consulta e aprendizado contínuo</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {deliverables.map((item) => (
            <div key={item.icon} className="card text-center">
              <span className="material-icons text-6xl text-primary mb-4">{item.icon}</span>
              <h3 className="text-xl font-medium text-gray-800 mb-4">{item.title}</h3>
              <ul className="space-y-2 text-left">
                {item.items.map((subitem, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="material-icons text-sm text-success mt-1">check</span>
                    <span className="text-gray-600">{subitem}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-purple-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-medium mb-4">Pronto para Transformar sua Equipe?</h2>
          <p className="text-xl mb-8 opacity-90">
            Invista no futuro da sua empresa com capacitação em IA e automação
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Agendar Treinamento
            </button>
            <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-3 rounded-pill font-medium hover:bg-white/20 transition-all">
              Ver Cronograma Detalhado
            </button>
          </div>

          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-sm opacity-75 mb-2">Fase 3 - Expansão (Meses 7-12)</p>
            <p className="text-lg">Incluído na implementação completa do projeto</p>
          </div>
        </div>
      </section>

      {/* Back Button */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-primary hover:text-purple-800 font-medium transition-colors"
        >
          <span className="material-icons">arrow_back</span>
          Voltar para Home
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm">
            © 2025 Cia Cuidadores | Desenvolvido por <span className="text-accent font-medium">CODR Studio</span>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default TrainingPage
