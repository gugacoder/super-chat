/**
 * Página de Chat
 * Demonstra o uso do Web Component <codr-chat>
 */

import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'

// URL do backbone
const BACKBONE_URL = import.meta.env.VITE_BACKBONE_PREFIX || 'https://n8n.cia.codr.studio/webhook/api/v1'

export function ChatPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const chatRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const chatElement = chatRef.current
    if (!chatElement) return

    // Listener para evento de não autorizado
    const handleUnauthorized = () => {
      console.log('[Demo] Sessão expirada - redirecionando para login')
      logout()
      navigate('/login')
    }

    // Listener para mensagens enviadas
    const handleMessageSent = (e: Event) => {
      const detail = (e as CustomEvent).detail
      console.log('[Demo] Mensagem enviada:', detail.content)
    }

    // Listener para respostas recebidas
    const handleMessageReceived = (e: Event) => {
      const detail = (e as CustomEvent).detail
      console.log('[Demo] Resposta recebida:', detail.content.substring(0, 100) + '...')
    }

    // Listener para erros
    const handleError = (e: Event) => {
      const detail = (e as CustomEvent).detail
      console.error('[Demo] Erro no chat:', detail.error)
    }

    chatElement.addEventListener('codr-chat:unauthorized', handleUnauthorized)
    chatElement.addEventListener('codr-chat:message-sent', handleMessageSent)
    chatElement.addEventListener('codr-chat:message-received', handleMessageReceived)
    chatElement.addEventListener('codr-chat:error', handleError)

    return () => {
      chatElement.removeEventListener('codr-chat:unauthorized', handleUnauthorized)
      chatElement.removeEventListener('codr-chat:message-sent', handleMessageSent)
      chatElement.removeEventListener('codr-chat:message-received', handleMessageReceived)
      chatElement.removeEventListener('codr-chat:error', handleError)
    }
  }, [logout, navigate])

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <div>
            <h1 className="font-semibold text-gray-900">CODR Chat Demo</h1>
            <p className="text-sm text-gray-500">Web Component Integration</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">{user?.name}</p>
            <p className="text-xs text-gray-500">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Sair
          </button>
        </div>
      </header>

      {/* Chat Container */}
      <main className="flex-1 p-6 flex items-center justify-center">
        <div className="w-full max-w-xl h-[600px] bg-white rounded-2xl shadow-2xl overflow-hidden">
          <codr-chat
            ref={chatRef}
            api-url={BACKBONE_URL}
            theme="auto"
            primary-color="#8053BA"
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t px-6 py-3 text-center text-sm text-gray-500">
        <code className="bg-gray-100 px-2 py-1 rounded text-xs">
          {'<codr-chat api-url="' + BACKBONE_URL + '" theme="auto" />'}
        </code>
      </footer>
    </div>
  )
}
