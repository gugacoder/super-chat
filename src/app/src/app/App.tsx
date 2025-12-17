import { Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { LoginPage } from '@/components/auth/LoginPage'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { Home } from '@/pages/Home'
import { Inventario } from '@/pages/Inventario'
import { NotificationsPage } from '@/pages/Dashboard/NotificationsPage'
import { QueuePage } from '@/pages/Dashboard/QueuePage'
import { ChatPage } from '@/pages/Dashboard/ChatPage'
import { DocsPage } from '@/pages/Dashboard/DocsPage'
import { SetupPage } from '@/pages/Dashboard/SetupPage'
import { RawChat } from '@/pages/RawChat'
import { NextStepWidget } from '@/components/journey/NextStepWidget'
import { SettingsPage } from '@/pages/SettingsPage'
import { useThemeFavicon } from '@/hooks/useThemeFavicon'
import { NOTIFICATIONS_ENABLED, JOURNEY_ENABLED } from '@/lib/featureFlags'

/**
 * Componente principal da aplicacao com definicao de todas as rotas
 * Sistema de jornada controlado via VITE_JOURNEY_ENABLED
 */
export function App() {
  // Hook para atualizar favicon baseado no tema
  useThemeFavicon()

  return (
    <>
      <Routes>
        {/* Login Route - Public */}
        <Route path="/login" element={<LoginPage />} />

        {/* Public Routes - Website */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/inventario" element={<Layout><Inventario /></Layout>} />

        {/* Dashboard Routes - Protected */}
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

        {/* Documentation Explorer - LYT with semantic URLs */}
        {/* /wiki -> selector de bibliotecas */}
        <Route path="/wiki" element={
          <ProtectedRoute>
            <Layout><DocsPage /></Layout>
          </ProtectedRoute>
        } />
        {/* /wiki/:library/* -> documento especifico */}
        <Route path="/wiki/:library/*" element={
          <ProtectedRoute>
            <Layout><DocsPage /></Layout>
          </ProtectedRoute>
        } />
        {/* Legacy routes - redirect to new URL structure */}
        <Route path="/dashboard/docs" element={<Navigate to="/wiki" replace />} />
        <Route path="/docs/*" element={<Navigate to="/wiki" replace />} />

        {/* Debug: Raw Chat - sem menu, so para debug */}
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
        {/* Setup Page - Restricted to Setup Admins */}
        <Route path="/setup" element={
          <ProtectedRoute requireSetupAdmin>
            <Layout><SetupPage /></Layout>
          </ProtectedRoute>
        } />
      </Routes>

      {/* Widget da Jornada de Onboarding - controlado via VITE_JOURNEY_ENABLED */}
      {JOURNEY_ENABLED && <NextStepWidget />}
    </>
  )
}
