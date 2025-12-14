// components/FloatingActionStack.tsx
/**
 * Stack de Botões Flutuantes (Material Design)
 *
 * Empilha 3 botões:
 * 1. Chat (principal, sempre visível)
 * 2. Índice da Jornada
 * 3. Reabrir Guia
 *
 * Padrão Material Design FAB.
 */

import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { MessageSquare, List, Map, HelpCircle, BookOpen } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useJourneyProgress } from '@/hooks/useJourneyProgress'
import { useCurrentJourneyStep } from '@/hooks/useCurrentJourneyStep'
import { useNextStepWidget } from '@/contexts/NextStepWidgetContext'
import { JourneyIndexModal } from './journey/JourneyIndexModal'
import { JourneyDocsDrawer } from './journey/JourneyDocsDrawer'
import { ChatWidgetPanel } from './chat/ChatWidgetPanel'
import { useChat } from '@/hooks/useChat'
import { useChatWidget, useGlobalChatMessage } from '@/hooks/useChatWidget'

export function FloatingActionStack() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [showIndexModal, setShowIndexModal] = useState(false)
  const [showDocsDrawer, setShowDocsDrawer] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  const { isAuthenticated } = useAuth()
  const { progress, undismissWidget } = useJourneyProgress()
  const { currentStep } = useCurrentJourneyStep()
  const { show: showNextStepWidget } = useNextStepWidget()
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
      sendMessage(message) // Modelo vem do contexto automaticamente
    }

    registerListener(handleGlobalMessage)
    return () => unregisterListener()
  }, [registerListener, unregisterListener, sendMessage, setIsMinimized])

  // Não renderizar em mobile ou se não autenticado
  if (isMobile || !isAuthenticated) {
    return null
  }

  // Verificar se estamos na página de chat
  const isOnChatPage = location.pathname === '/dashboard/chat'

  // Mostrar botões da jornada enquanto não estiver 100% completa
  const showJourneyButtons = progress.completionPercentage < 100

  const handleToggleGuide = () => {
    undismissWidget()
    showNextStepWidget()
    setIsExpanded(false)
  }
  const handleOpenIndex = () => {
    setShowIndexModal(true)
    setIsExpanded(false)
  }
  const handleOpenDocs = () => {
    setShowDocsDrawer(true)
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

      {/* FAB Stack - Speed Dial */}
      {(!isChatOpen || isOnChatPage) && (
        <div
          className="fixed bottom-6 right-6 z-50 flex flex-col-reverse items-center gap-3 group/fab"
          onMouseEnter={() => setIsExpanded(true)}
          onMouseLeave={() => setIsExpanded(false)}
        >
          {/* FAB Principal - Chat ou Help (na página de chat) */}
          {isOnChatPage ? (
            <button
              className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 bg-gray-400 dark:bg-gray-500 hover:bg-gray-500 dark:hover:bg-slate-400 text-white relative cursor-default"
              aria-label="Ajuda da Jornada"
            >
              <HelpCircle className="w-6 h-6" />
            </button>
          ) : (
            <button
              onClick={toggleMinimize}
              className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 bg-primary hover:bg-primary/90 text-white relative"
              aria-label="Abrir chat"
            >
              <MessageSquare className="w-6 h-6" />

              {/* Badge de notificação (se houver) */}
              {unreadInsightsCount > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
                  <span className="text-xs font-bold text-white">{unreadInsightsCount}</span>
                </div>
              )}
            </button>
          )}

          {/* FAB Secundário - Documentação do Aplicativo (sempre visível) */}
          <button
            onClick={handleOpenDocs}
            className={`w-11 h-11 rounded-full shadow-md flex items-center justify-center bg-amber-600 hover:bg-amber-700 text-white group relative transition-all duration-200 ${
              isExpanded
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-4 scale-75 pointer-events-none'
            }`}
            aria-label="Documentação do Aplicativo"
            tabIndex={isExpanded ? 0 : -1}
          >
            <BookOpen className="w-5 h-5" />
            <div className="absolute right-14 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              <div className="bg-gray-900 dark:bg-surface-muted text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg">
                Documentação do Aplicativo
              </div>
            </div>
          </button>

          {/* FABs Secundários - aparecem no hover */}
          {showJourneyButtons && (
            <button
              onClick={handleOpenIndex}
              className={`w-11 h-11 rounded-full shadow-md flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white group relative transition-all duration-200 ${
                isExpanded
                  ? 'opacity-100 translate-y-0 scale-100 delay-75'
                  : 'opacity-0 translate-y-4 scale-75 pointer-events-none'
              }`}
              aria-label="Índice da Jornada"
              tabIndex={isExpanded ? 0 : -1}
            >
              <List className="w-5 h-5" />
              <div className="absolute right-14 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                <div className="bg-gray-900 dark:bg-surface-muted text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg">
                  Índice da Jornada
                </div>
              </div>
            </button>
          )}

          {showJourneyButtons && (
            <button
              onClick={handleToggleGuide}
              className={`w-11 h-11 rounded-full shadow-md flex items-center justify-center bg-green-600 hover:bg-green-700 text-white group relative transition-all duration-200 ${
                isExpanded
                  ? 'opacity-100 translate-y-0 scale-100 delay-100'
                  : 'opacity-0 translate-y-4 scale-75 pointer-events-none'
              }`}
              aria-label="Reabrir Guia"
              tabIndex={isExpanded ? 0 : -1}
            >
              <Map className="w-5 h-5" />
              <div className="absolute right-14 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                <div className="bg-gray-900 dark:bg-surface-muted text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg">
                  Reabrir Guia
                </div>
              </div>
            </button>
          )}
        </div>
      )}

      {/* Modal do Índice da Jornada */}
      <JourneyIndexModal isOpen={showIndexModal} onClose={() => setShowIndexModal(false)} />

      {/* Drawer de Documentação do Aplicativo */}
      <JourneyDocsDrawer
        isOpen={showDocsDrawer}
        onClose={() => setShowDocsDrawer(false)}
        initialStepId={currentStep?.id}
      />
    </>
  )
}
