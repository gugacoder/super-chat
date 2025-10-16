import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { Layout } from '@/components/Layout'
import { Home } from '@/pages/Home'
import { RecrutamentoAutomatizado } from '@/pages/RecrutamentoAutomatizado'
import { MemoriaDeEntrevista } from '@/pages/MemoriaDeEntrevista'
import { DashboardAnalitico } from '@/pages/DashboardAnalitico'
import { ChatAnaliticoComIA } from '@/pages/ChatAnaliticoComIA'
import { HumanizacaoDeRelatorios } from '@/pages/HumanizacaoDeRelatorios'
import { AssistenteDeExpectativasInteligente } from '@/pages/AssistenteDeExpectativasInteligente'
import { MatchingInteligenteCandidatoAssistido } from '@/pages/MatchingInteligenteCandidatoAssistido'
import { PlataformaDeGestaoParaOCiaPrime } from '@/pages/PlataformaDeGestaoParaOCiaPrime'
import { Agentes } from '@/pages/Agentes'
import { Inventario } from '@/pages/Inventario'
import { AnaliseDeEntrevista } from '@/pages/AnaliseDeEntrevista'
import { AdminLayout } from '@/pages/Admin/AdminLayout'
import { CollectionPage } from '@/pages/Admin/CollectionPage'
import { NotificationsPage } from '@/pages/Dashboard/NotificationsPage'
import { QueuePage } from '@/pages/Dashboard/QueuePage'
import { ChatPage } from '@/pages/Dashboard/ChatPage'
import { ChatWidget } from '@/components/chat/ChatWidget'
import { NextStepWidget } from '@/components/journey/NextStepWidget'
import { JourneyIndexButton } from '@/components/journey/JourneyIndexButton'
import { CompletionBadge } from '@/components/journey/CompletionBadge'
import { SettingsPage } from '@/pages/SettingsPage'

// Lazy load do Dashboard para otimizar performance
const DashboardPage = lazy(() => import('@/pages/Dashboard/DashboardPage').then(m => ({ default: m.DashboardPage })))

/**
 * Componente principal da aplicação com definição de todas as rotas
 */
export function App() {
  return (
    <>
      <Routes>
        {/* Admin Routes - CRUD System */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path=":collection" element={<CollectionPage />} />
        </Route>

        {/* Public Routes - Website */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/recrutamento-automatizado" element={<Layout><RecrutamentoAutomatizado /></Layout>} />
        <Route path="/memoria-de-entrevista" element={<Layout><MemoriaDeEntrevista /></Layout>} />
        <Route path="/dashboard-analitico" element={<Layout><DashboardAnalitico /></Layout>} />
        <Route path="/chat-analitico-com-ia" element={<Layout><ChatAnaliticoComIA /></Layout>} />
        <Route path="/humanizacao-de-relatorios" element={<Layout><HumanizacaoDeRelatorios /></Layout>} />
        <Route path="/assistente-de-expectativas-inteligente" element={<Layout><AssistenteDeExpectativasInteligente /></Layout>} />
        <Route path="/matching-inteligente-candidato-assistido" element={<Layout><MatchingInteligenteCandidatoAssistido /></Layout>} />
        <Route path="/plataforma-de-gestao-para-o-ciaprime" element={<Layout><PlataformaDeGestaoParaOCiaPrime /></Layout>} />
        <Route path="/agentes" element={<Layout><Agentes /></Layout>} />
        <Route path="/inventario" element={<Layout><Inventario /></Layout>} />
        <Route path="/analise-de-entrevista" element={<Layout><AnaliseDeEntrevista /></Layout>} />
        <Route path="/dashboard" element={
          <Layout>
            <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="text-lg">Carregando...</div></div>}>
              <DashboardPage />
            </Suspense>
          </Layout>
        } />
        <Route path="/dashboard/notifications" element={<Layout><NotificationsPage /></Layout>} />
        <Route path="/dashboard/queue" element={<Layout><QueuePage /></Layout>} />
        <Route path="/dashboard/chat" element={<Layout><ChatPage /></Layout>} />
        <Route path="/configuracoes" element={<Layout><SettingsPage /></Layout>} />
      </Routes>

      {/* Widget flutuante de Chat - disponível em todas as páginas */}
      <ChatWidget />

      {/* Widget de próxima etapa da jornada */}
      <NextStepWidget />

      {/* Botão flutuante do índice da jornada */}
      <JourneyIndexButton />

      {/* Modal de conquista 100% */}
      <CompletionBadge />
    </>
  )
}
