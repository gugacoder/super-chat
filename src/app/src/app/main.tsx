import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { AuthProvider } from '@/contexts/AuthContext'
import { ToastProvider } from '@/components/admin/Toast'
// import { JourneyProgressProvider } from '@/contexts/JourneyProgressContext'
// import { NextStepWidgetProvider } from '@/contexts/NextStepWidgetContext'
import { NotificationProvider } from '@/contexts/NotificationContext'
import { QueueProvider } from '@/contexts/QueueContext'
import { ChatProvider } from '@/contexts/ChatContext'
import { ScrollToTop } from '@/components/ScrollToTop'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { GlobalErrorFallback } from '@/components/ui/GlobalErrorFallback'
import { initGlobalErrorHandlers } from '@/utils/errorLogger'
import { App } from './App'
import '@/styles/globals.css'

// Auto-update: verifica versão no boot e recarrega se diferente
const LOCAL_BUILD_TIME = __BUILD_TIME__
fetch('/api/version', { cache: 'no-store' })
  .then(r => r.json())
  .then(({ buildTime }) => {
    if (buildTime !== LOCAL_BUILD_TIME && buildTime !== '__DEV__') {
      console.log('🔄 Nova versão detectada, recarregando...')
      location.reload()
    }
  })
  .catch(() => {}) // silencioso se falhar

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
        <ToastProvider>
          <BrowserRouter>
            <AuthProvider>
              {/* <JourneyProgressProvider> */}
                {/* <NextStepWidgetProvider> */}
                  <NotificationProvider>
                    <QueueProvider>
                      <ChatProvider>
                        <ScrollToTop />
                        <App />
                      </ChatProvider>
                    </QueueProvider>
                  </NotificationProvider>
                {/* </NextStepWidgetProvider> */}
              {/* </JourneyProgressProvider> */}
            </AuthProvider>
          </BrowserRouter>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>,
)
