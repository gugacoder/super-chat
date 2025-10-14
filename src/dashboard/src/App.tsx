import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout'
import HomePage from './pages/HomePage'

// Placeholder components for now
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
      <p className="text-gray-600">Esta página está em desenvolvimento.</p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* Home */}
          <Route path="/" element={<HomePage />} />

          {/* Projeto */}
          <Route path="/projeto" element={<PlaceholderPage title="Projeto" />} />

          {/* Dores */}
          <Route path="/dores" element={<PlaceholderPage title="Dores e Necessidades" />} />
          <Route path="/dores/recrutamento" element={<PlaceholderPage title="Processo 100% Manual" />} />
          <Route path="/dores/estatisticas" element={<PlaceholderPage title="Falta de Dados e Gestão" />} />
          <Route path="/dores/relatorios" element={<PlaceholderPage title="Relatórios Repetitivos" />} />
          <Route path="/dores/ponto" element={<PlaceholderPage title="Controle de Ponto" />} />
          <Route path="/dores/matching" element={<PlaceholderPage title="Subutilização da Base" />} />

          {/* Soluções */}
          <Route path="/solucoes" element={<PlaceholderPage title="Soluções Propostas" />} />
          <Route path="/solucoes/humanizacao-relatorios" element={<PlaceholderPage title="Humanização de Relatórios" />} />
          <Route path="/solucoes/recrutamento-automatizado" element={<PlaceholderPage title="Recrutamento Automatizado" />} />
          <Route path="/solucoes/dashboard-analitico" element={<PlaceholderPage title="Dashboard Analítico" />} />
          <Route path="/solucoes/matching-inteligente" element={<PlaceholderPage title="Matching Inteligente" />} />
          <Route path="/solucoes/memoria-entrevista" element={<PlaceholderPage title="Memória de Entrevista" />} />
          <Route path="/solucoes/chat-analitico" element={<PlaceholderPage title="Chat Analítico com IA" />} />
          <Route path="/solucoes/assistente-expectativas" element={<PlaceholderPage title="Assistente de Expectativas" />} />
          <Route path="/solucoes/plataforma-gestao" element={<PlaceholderPage title="Plataforma de Gestão" />} />

          {/* Arquitetura */}
          <Route path="/arquitetura" element={<PlaceholderPage title="Arquitetura de Soluções" />} />

          {/* Implementação */}
          <Route path="/implementacao" element={<PlaceholderPage title="Plano de Implementação" />} />

          {/* ROI */}
          <Route path="/roi" element={<PlaceholderPage title="ROI e Custos" />} />

          {/* Demos */}
          <Route path="/demos" element={<PlaceholderPage title="Demos Interativos" />} />
          <Route path="/demos/humanizacao-relatorios" element={<PlaceholderPage title="Demo: Humanização de Relatórios" />} />
          <Route path="/demos/dashboard" element={<PlaceholderPage title="Demo: Dashboard Analítico" />} />
          <Route path="/demos/matching" element={<PlaceholderPage title="Demo: Matching Inteligente" />} />
          <Route path="/demos/recrutamento" element={<PlaceholderPage title="Demo: Recrutamento Automatizado" />} />

          {/* 404 */}
          <Route path="*" element={<PlaceholderPage title="Página Não Encontrada" />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
