// components/FloatingActionStack.tsx
/**
 * Stack de Botões Flutuantes (Material Design)
 *
 * Empilha 3 botões flutuantes:
 * 1. Chat (principal, sempre visível)
 * 2. Índice da Jornada (secundário, expande ao clicar)
 * 3. Reabrir Guia (secundário, expande ao clicar)
 *
 * Padrão Material Design FAB com menu expansível.
 */

import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { MessageSquare, List, Map } from 'lucide-react'
import { useJourneyProgress } from '@/hooks/useJourneyProgress'
import { useNextStepWidget } from '@/contexts/NextStepWidgetContext'
import { JourneyIndexModal } from './journey/JourneyIndexModal'
import { ChatWidgetPanel } from './chat/ChatWidgetPanel'
import { useChat } from '@/hooks/useChat'
import { useChatWidget, useGlobalChatMessage } from '@/hooks/useChatWidget'

export function FloatingActionStack() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [showIndexModal, setShowIndexModal] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  const { progress, settings } = useJourneyProgress()
  const { toggle: toggleWidget } = useNextStepWidget()
  const { messages, isLoading, sendMessage, cancelMessage, startNewChat, unreadInsightsCount, markInsightsAsRead } = useChat()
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
      sendMessage(message) // Enviar mensagem
    }

    registerListener(handleGlobalMessage)
    return () => unregisterListener()
  }, [registerListener, unregisterListener, sendMessage, setIsMinimized])

  // Não renderizar em mobile
  if (isMobile) {
    return null
  }

  // Não renderizar na página de chat (evitar duplicação)
  if (location.pathname === '/dashboard/chat') {
    return null
  }

  // Verificar se deve mostrar botão de índice
  const showIndexButton = settings.showProgressBar &&
    progress.completionPercentage < 100

  // Verificar se deve mostrar botão de toggle do guia
  const showGuideToggle = settings.showNextStepWidget &&
    progress.completionPercentage < 100

  // Handler para toggle do guia
  const handleToggleGuide = () => {
    toggleWidget()
    setIsExpanded(false)
  }

  // Handler para abrir índice
  const handleOpenIndex = () => {
    setShowIndexModal(true)
    setIsExpanded(false)
  }

  return (
    <>
      {/* Painel do Chat (quando aberto) */}
      {isChatOpen && (
        <div className="fixed bottom-6 right-6 z-50">
          <ChatWidgetPanel
            messages={messages}
            isLoading={isLoading}
            onSend={sendMessage}
            onCancel={cancelMessage}
            onMinimize={() => setIsMinimized(true)}
            onNewChat={startNewChat}
          />
        </div>
      )}

      {/* Stack de FABs (quando minimizado) */}
      {!isChatOpen && (
        <div
          className="fixed bottom-6 right-6 z-50 flex flex-col-reverse items-end gap-3"
          onMouseEnter={() => setIsExpanded(true)}
          onMouseLeave={() => setIsExpanded(false)}
        >
          {/* FAB Principal - Chat */}
          <button
            onClick={toggleMinimize}
            className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 bg-primary hover:bg-primary/90 text-white group relative"
            aria-label="Abrir chat"
          >
            <MessageSquare className="w-6 h-6" />

          {/* Badge de notificação (se houver) */}
          {!isExpanded && unreadInsightsCount > 0 && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
              <span className="text-xs font-bold text-white">{unreadInsightsCount}</span>
            </div>
          )}

          {/* Tooltip */}
          {!isExpanded && !isChatOpen && (
            <div className="absolute right-16 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              <div className="bg-gray-900 dark:bg-slate-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg">
                Chat Analítico
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-0 h-0 border-t-4 border-b-4 border-l-4 border-transparent border-l-gray-900 dark:border-l-slate-700" />
              </div>
            </div>
          )}
        </button>

        {/* FAB Secundário 1 - Índice da Jornada */}
        {showIndexButton && isExpanded && (
          <button
            onClick={handleOpenIndex}
            className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-200 animate-in zoom-in-50 slide-in-from-bottom-2"
            style={{ animationDelay: '50ms' }}
            aria-label="Índice da jornada"
          >
            <List className="w-5 h-5 text-primary dark:text-primary-light" />

            {/* Badge de progresso */}
            <div className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center shadow-md z-10">
              {Math.round(progress.completionPercentage)}
            </div>

            {/* Label */}
            <div className="absolute right-14 bg-gray-900 dark:bg-slate-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap">
              Índice da Jornada
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-0 h-0 border-t-4 border-b-4 border-l-4 border-transparent border-l-gray-900 dark:border-l-slate-700" />
            </div>
          </button>
        )}

        {/* FAB Secundário 2 - Toggle Guia */}
        {showGuideToggle && isExpanded && (
          <button
            onClick={handleToggleGuide}
            className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-200 animate-in zoom-in-50 slide-in-from-bottom-2"
            style={{ animationDelay: '100ms' }}
            aria-label="Toggle guia"
          >
            <Map className="w-5 h-5 text-primary dark:text-primary-light" />

            {/* Label */}
            <div className="absolute right-14 bg-gray-900 dark:bg-slate-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap">
              Guia da Jornada
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-0 h-0 border-t-4 border-b-4 border-l-4 border-transparent border-l-gray-900 dark:border-l-slate-700" />
            </div>
          </button>
        )}
        </div>
      )}

      {/* Modal de Índice */}
      <JourneyIndexModal isOpen={showIndexModal} onClose={() => setShowIndexModal(false)} />
    </>
  )
}
