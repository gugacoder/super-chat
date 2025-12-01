import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { AuthProvider } from '@/contexts/AuthContext'
import { ToastProvider } from '@/components/admin/Toast'
// import { JourneyProgressProvider } from '@/contexts/JourneyProgressContext'
// import { NextStepWidgetProvider } from '@/contexts/NextStepWidgetContext'
import { NotificationProvider } from '@/contexts/NotificationContext'
import { VersionProvider } from '@/contexts/VersionContext'
import { QueueProvider } from '@/contexts/QueueContext'
import { ChatProvider } from '@/contexts/ChatContext'
import { SessionProvider } from '@/contexts/SessionContext'
import { ScrollToTop } from '@/components/ScrollToTop'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { GlobalErrorFallback } from '@/components/ui/GlobalErrorFallback'
import { initGlobalErrorHandlers } from '@/utils/errorLogger'
import { App } from './App'
import '@/styles/globals.css'

// Inicializar handlers globais de erro
initGlobalErrorHandlers()

/**
 * Entry point da aplicação
 * NOTA: Sistema de jornada desativado temporariamente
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
              {/* <JourneyProgressProvider> */}
                {/* <NextStepWidgetProvider> */}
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
                {/* </NextStepWidgetProvider> */}
              {/* </JourneyProgressProvider> */}
              </AuthProvider>
            </BrowserRouter>
          </ToastProvider>
        </VersionProvider>
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>,
)
