import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { ToastProvider } from '@/components/admin/Toast'
import { NotificationProvider } from '@/contexts/NotificationContext'
import { QueueProvider } from '@/contexts/QueueContext'
import { ChatProvider } from '@/contexts/ChatContext'
import { ScrollToTop } from '@/components/ScrollToTop'
import { App } from './App'
import '@/styles/globals.css'

/**
 * Entry point da aplicação
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <NotificationProvider>
          <QueueProvider>
            <ChatProvider>
              <BrowserRouter>
                <ScrollToTop />
                <App />
              </BrowserRouter>
            </ChatProvider>
          </QueueProvider>
        </NotificationProvider>
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>,
)
