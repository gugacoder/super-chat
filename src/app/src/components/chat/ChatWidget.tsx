import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ChatWidgetButton } from './ChatWidgetButton'
import { ChatWidgetPanel } from './ChatWidgetPanel'
import { useChat } from '@/hooks/useChat'
import { useModels } from '@/hooks/useModels'
import { useChatWidget, useGlobalChatMessage } from '@/hooks/useChatWidget'

/**
 * Widget flutuante de Chat no canto inferior direito
 * Permite acesso ao chat de qualquer página do dashboard
 *
 * Features:
 * - Botão minimizado com badge de insights não lidos
 * - Painel expandido com histórico e input
 * - Persiste estado minimizado/expandido no localStorage
 * - Responsivo: oculto em telas < 768px
 */

export function ChatWidget() {
  const { messages, isLoading, sendMessage, cancelMessage, startNewChat, unreadInsightsCount, markInsightsAsRead } = useChat()
  const { selectedModel } = useModels()
  const { isMinimized, setIsMinimized } = useChatWidget()
  const { registerListener, unregisterListener } = useGlobalChatMessage()
  const [isMobile, setIsMobile] = useState(false)
  const location = useLocation()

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

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isMinimized ? (
        <ChatWidgetButton
          onClick={() => setIsMinimized(false)}
          unreadCount={unreadInsightsCount}
        />
      ) : (
        <ChatWidgetPanel
          messages={messages}
          isLoading={isLoading}
          onSend={(msg) => sendMessage(msg, selectedModel?.id)}
          onCancel={cancelMessage}
          onMinimize={() => setIsMinimized(true)}
          onNewChat={startNewChat}
        />
      )}
    </div>
  )
}
