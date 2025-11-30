import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { Layout } from '@/components/Layout'
import { LoginPage } from '@/components/auth/LoginPage'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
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
import { RawChat } from '@/pages/RawChat'
// import { FloatingActionStack } from '@/components/FloatingActionStack'
// import { NextStepWidget } from '@/components/journey/NextStepWidget'
// import { CompletionBadge } from '@/components/journey/CompletionBadge'
import { SettingsPage } from '@/pages/SettingsPage'

// Lazy load do Dashboard para otimizar performance
const DashboardPage = lazy(() => import('@/pages/Dashboard/DashboardPage').then(m => ({ default: m.DashboardPage })))

// Feature flag para sistema de notificações (código legado)
const NOTIFICATIONS_ENABLED = import.meta.env.VITE_NOTIFICATIONS_ENABLED === 'true'

/**
 * Componente principal da aplicação com definição de todas as rotas
 * NOTA: Sistema de jornada desativado temporariamente
 */
export function App() {
  return (
    <>
      <Routes>
        {/* Login Route - Public */}
        <Route path="/login" element={<LoginPage />} />

        {/* Admin Routes - Protected */}
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }>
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
        {/* Dashboard Routes - Protected */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Layout>
              <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="text-lg">Carregando...</div></div>}>
                <DashboardPage />
              </Suspense>
            </Layout>
          </ProtectedRoute>
        } />
        {NOTIFICATIONS_ENABLED && (
          <Route path="/dashboard/notifications" element={
            <ProtectedRoute>
              <Layout><NotificationsPage /></Layout>
            </ProtectedRoute>
          } />
        )}
        <Route path="/dashboard/queue" element={
          <ProtectedRoute>
            <Layout><QueuePage /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/dashboard/chat" element={
          <ProtectedRoute>
            <Layout><ChatPage /></Layout>
          </ProtectedRoute>
        } />
        {/* Debug: Raw Chat - sem menu, só para debug */}
        <Route path="/dashboard/chat/raw" element={
          <ProtectedRoute>
            <RawChat />
          </ProtectedRoute>
        } />
        <Route path="/configuracoes" element={
          <ProtectedRoute>
            <Layout><SettingsPage /></Layout>
          </ProtectedRoute>
        } />
      </Routes>

      {/* Stack de botões flutuantes - DESATIVADO */}
      {/* <FloatingActionStack /> */}

      {/* Sistema de jornada desativado temporariamente */}
      {/* <NextStepWidget /> */}
      {/* <CompletionBadge /> */}
    </>
  )
}
