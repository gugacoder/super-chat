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
import { App } from './App'
import '@/styles/globals.css'

/**
 * Entry point da aplicação
 * NOTA: Sistema de jornada desativado temporariamente
 * AuthProvider deve estar dentro do BrowserRouter para usar useNavigate
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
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
  </StrictMode>,
)
