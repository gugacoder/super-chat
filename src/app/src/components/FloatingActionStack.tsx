// components/FloatingActionStack.tsx
/**
 * Stack de Botões Flutuantes (Material Design)
 *
 * Botão flutuante de Chat (sistema de jornada desativado temporariamente)
 *
 * Anteriormente empilhava 3 botões:
 * 1. Chat (principal, sempre visível)
 * 2. Índice da Jornada (desativado)
 * 3. Reabrir Guia (desativado)
 *
 * Padrão Material Design FAB.
 */

import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { MessageSquare } from 'lucide-react'
// import { List, Map } from 'lucide-react'
// import { useJourneyProgress } from '@/hooks/useJourneyProgress'
// import { useNextStepWidget } from '@/contexts/NextStepWidgetContext'
// import { JourneyIndexModal } from './journey/JourneyIndexModal'
import { ChatWidgetPanel } from './chat/ChatWidgetPanel'
import { useChat } from '@/hooks/useChat'
import { useModels } from '@/hooks/useModels'
import { useChatWidget, useGlobalChatMessage } from '@/hooks/useChatWidget'

export function FloatingActionStack() {
  // const [isExpanded, setIsExpanded] = useState(false)
  // const [showIndexModal, setShowIndexModal] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Sistema de jornada desativado temporariamente
  // const { progress, settings } = useJourneyProgress()
  // const { toggle: toggleWidget } = useNextStepWidget()
  const { messages, isLoading, sendMessage, cancelMessage, startNewChat, unreadInsightsCount, markInsightsAsRead } = useChat()
  const { selectedModel } = useModels()
  const { isMinimized, setIsMinimized, toggleMinimize } = useChatWidget()
  const { registerListener, unregisterListener } = useGlobalChatMessage()
  const location = useLocation()

  const isChatOpen = !isMinimized

  // Detectar mobile (< 768px)
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)

    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Marcar insights como lidos quando expandir
  useEffect(() => {
    if (!isMinimized && unreadInsightsCount > 0) {
      markInsightsAsRead()
    }
  }, [isMinimized, unreadInsightsCount, markInsightsAsRead])

  // Registrar listener para mensagens globais
  useEffect(() => {
    const handleGlobalMessage = (message: string) => {
      setIsMinimized(false) // Expandir widget
      sendMessage(message, selectedModel?.id) // Enviar mensagem com modelo atual
    }

    registerListener(handleGlobalMessage)
    return () => unregisterListener()
  }, [registerListener, unregisterListener, sendMessage, setIsMinimized, selectedModel])

  // Não renderizar em mobile
  if (isMobile) {
    return null
  }

  // Não renderizar na página de chat (evitar duplicação)
  if (location.pathname === '/dashboard/chat') {
    return null
  }

  // Sistema de jornada desativado temporariamente
  // const showIndexButton = settings.showProgressBar &&
  //   progress.completionPercentage < 100
  // const showGuideToggle = settings.showNextStepWidget &&
  //   progress.completionPercentage < 100
  // const handleToggleGuide = () => {
  //   toggleWidget()
  //   setIsExpanded(false)
  // }
  // const handleOpenIndex = () => {
  //   setShowIndexModal(true)
  //   setIsExpanded(false)
  // }

  return (
    <>
      {/* Painel do Chat (quando aberto) */}
      {isChatOpen && (
        <div className="fixed bottom-6 right-6 z-50">
          <ChatWidgetPanel
            messages={messages}
            isLoading={isLoading}
            onSend={(msg) => sendMessage(msg, selectedModel?.id)}
            onCancel={cancelMessage}
            onMinimize={() => setIsMinimized(true)}
            onNewChat={startNewChat}
          />
        </div>
      )}

      {/* FAB Principal - Chat (sistema de jornada desativado) */}
      {!isChatOpen && (
        <div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={toggleMinimize}
            className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 bg-primary hover:bg-primary/90 text-white group relative"
            aria-label="Abrir chat"
          >
            <MessageSquare className="w-6 h-6" />

            {/* Badge de notificação (se houver) */}
            {unreadInsightsCount > 0 && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-xs font-bold text-white">{unreadInsightsCount}</span>
              </div>
            )}

            {/* Tooltip */}
            {!isChatOpen && (
              <div className="absolute right-16 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                <div className="bg-gray-900 dark:bg-slate-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg">
                  Chat Analítico
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-0 h-0 border-b-4 border-transparent border-l-gray-900 dark:border-l-slate-700" />
                </div>
              </div>
            )}
          </button>
        </div>
      )}

      {/* Sistema de jornada desativado temporariamente */}
      {/* <JourneyIndexModal isOpen={showIndexModal} onClose={() => setShowIndexModal(false)} /> */}
    </>
  )
}
