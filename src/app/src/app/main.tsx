import { StrictMode, ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { AuthProvider } from '@/contexts/AuthContext'
import { ToastProvider } from '@/components/ui/Toast'
import { JourneyProgressProvider } from '@/contexts/JourneyProgressContext'
import { NextStepWidgetProvider } from '@/contexts/NextStepWidgetContext'
import { NotificationProvider } from '@/contexts/NotificationContext'
import { VersionProvider } from '@/contexts/VersionContext'
import { QueueProvider } from '@/contexts/QueueContext'
import { ChatProvider } from '@/contexts/ChatContext'
import { SessionProvider } from '@/contexts/SessionContext'
import { ScrollToTop } from '@/components/ScrollToTop'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { GlobalErrorFallback } from '@/components/ui/GlobalErrorFallback'
import { initGlobalErrorHandlers } from '@/utils/errorLogger'
import { JOURNEY_ENABLED } from '@/lib/featureFlags'
import { App } from './App'
import '@/styles/globals.css'

// Inicializar handlers globais de erro
initGlobalErrorHandlers()

/**
 * Wrapper condicional para providers de jornada
 * Renderiza os providers apenas se VITE_JOURNEY_ENABLED=true
 */
function JourneyProviders({ children }: { children: ReactNode }) {
  if (!JOURNEY_ENABLED) {
    return <>{children}</>
  }
  return (
    <JourneyProgressProvider>
      <NextStepWidgetProvider>
        {children}
      </NextStepWidgetProvider>
    </JourneyProgressProvider>
  )
}

/**
 * Entry point da aplicação
 * Sistema de jornada controlado via VITE_JOURNEY_ENABLED
 * AuthProvider deve estar dentro do BrowserRouter para usar useNavigate
 *
 * Error Boundary Global envolve toda a aplicação para capturar erros não tratados
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary
      fallback={<GlobalErrorFallback />}
      context="Global Application"
    >
      <ThemeProvider>
        <VersionProvider>
          <ToastProvider>
            <BrowserRouter>
              <AuthProvider>
                <JourneyProviders>
                  <NotificationProvider>
                    <QueueProvider>
                      <SessionProvider>
                        <ChatProvider>
                          <ScrollToTop />
                          <App />
                        </ChatProvider>
                      </SessionProvider>
                    </QueueProvider>
                  </NotificationProvider>
                </JourneyProviders>
              </AuthProvider>
            </BrowserRouter>
          </ToastProvider>
        </VersionProvider>
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>,
)
