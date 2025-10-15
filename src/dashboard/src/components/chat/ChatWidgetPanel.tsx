import { Bot, X, Maximize2, RefreshCw, GripHorizontal, GripVertical } from 'lucide-react'
import { ChatHistory } from './ChatHistory'
import { ChatInput } from './ChatInput'
import { Message } from '@/types/chat'
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * Painel expandido do Chat Widget
 * Exibe histórico de mensagens e input em formato compacto
 * Suporta botão "Novo Chat" para reiniciar sessão
 */

interface ChatWidgetPanelProps {
  messages: Message[]
  isLoading: boolean
  onSend: (content: string) => Promise<void>
  onMinimize: () => void
  onNewChat?: () => void
}

export function ChatWidgetPanel({
  messages,
  isLoading,
  onSend,
  onMinimize,
  onNewChat
}: ChatWidgetPanelProps) {
  const [isConfirmingNewChat, setIsConfirmingNewChat] = useState(false)
  const [height, setHeight] = useState('75vh')
  const [width, setWidth] = useState('28rem') // 448px
  const [isDragging, setIsDragging] = useState(false)
  const [isDraggingWidth, setIsDraggingWidth] = useState(false)
  const dragStartY = useRef(0)
  const dragStartHeight = useRef(0)
  const dragStartX = useRef(0)
  const dragStartWidth = useRef(0)
  const navigate = useNavigate()

  const handleOpenFullScreen = () => {
    onMinimize() // Minimiza o widget antes de navegar
    navigate('/dashboard/chat')
  }

  const handleNewChat = () => {
    // Se já tem mensagens, pedir confirmação
    if (messages.length > 1 && !isConfirmingNewChat) {
      setIsConfirmingNewChat(true)
      setTimeout(() => setIsConfirmingNewChat(false), 3000) // Reset após 3s
      return
    }

    // Executar novo chat
    if (onNewChat) {
      onNewChat()
      setIsConfirmingNewChat(false)
    }
  }

  // Handlers de redimensionamento
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsDragging(true)
    dragStartY.current = e.clientY

    // Converter altura atual para pixels se estiver em vh
    const currentHeight = height.includes('vh')
      ? (parseFloat(height) / 100) * window.innerHeight
      : parseFloat(height)

    dragStartHeight.current = currentHeight
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return

    // Calcular nova altura (invertido porque drag up = aumenta altura)
    const deltaY = dragStartY.current - e.clientY
    const newHeight = dragStartHeight.current + deltaY

    // Aplicar constraints: min 400px, max 90vh
    const maxHeight = window.innerHeight * 0.9
    const clampedHeight = Math.max(400, Math.min(newHeight, maxHeight))

    setHeight(`${clampedHeight}px`)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  // Handlers de redimensionamento horizontal (largura)
  const handleMouseDownWidth = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsDraggingWidth(true)
    dragStartX.current = e.clientX

    // Converter largura atual para pixels se estiver em rem
    const currentWidth = width.includes('rem')
      ? parseFloat(width) * 16 // 1rem = 16px
      : parseFloat(width)

    dragStartWidth.current = currentWidth
  }

  const handleMouseMoveWidth = (e: MouseEvent) => {
    if (!isDraggingWidth) return

    // Calcular nova largura (drag left = aumenta largura)
    const deltaX = dragStartX.current - e.clientX
    const newWidth = dragStartWidth.current + deltaX

    // Aplicar constraints: min 320px, max 600px
    const clampedWidth = Math.max(320, Math.min(newWidth, 600))

    setWidth(`${clampedWidth}px`)
  }

  const handleMouseUpWidth = () => {
    if (isDraggingWidth) {
      setIsDraggingWidth(false)
      // Salvar largura no localStorage
      localStorage.setItem('chatWidgetWidth', width)
    }
  }

  // Event listeners globais para drag vertical (altura)
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)

      // Prevenir seleção de texto durante drag
      document.body.style.userSelect = 'none'
      document.body.style.cursor = 'ns-resize'

      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
        document.body.style.userSelect = ''
        document.body.style.cursor = ''
      }
    }
  }, [isDragging])

  // Event listeners globais para drag horizontal (largura)
  useEffect(() => {
    if (isDraggingWidth) {
      document.addEventListener('mousemove', handleMouseMoveWidth)
      document.addEventListener('mouseup', handleMouseUpWidth)

      // Prevenir seleção de texto durante drag
      document.body.style.userSelect = 'none'
      document.body.style.cursor = 'ew-resize'

      return () => {
        document.removeEventListener('mousemove', handleMouseMoveWidth)
        document.removeEventListener('mouseup', handleMouseUpWidth)
        document.body.style.userSelect = ''
        document.body.style.cursor = ''
      }
    }
  }, [isDraggingWidth, width])

  // Carregar largura do localStorage na inicialização
  useEffect(() => {
    const savedWidth = localStorage.getItem('chatWidgetWidth')
    if (savedWidth) {
      setWidth(savedWidth)
    }
  }, [])

  return (
    <div
      style={{ height, width }}
      className="
        bg-white dark:bg-gray-800
        rounded-2xl shadow-2xl
        flex flex-col overflow-hidden
        border border-gray-200 dark:border-gray-700
        animate-in slide-in-from-bottom-4 duration-300
        relative
      "
    >
      {/* Resize Handle - Vertical (Altura) */}
      <div
        onMouseDown={handleMouseDown}
        className={`
          absolute top-0 left-0 right-0 h-3
          cursor-ns-resize
          flex items-center justify-center
          transition-colors
          z-10
          ${isDragging ? 'bg-blue-400/30' : 'hover:bg-blue-400/20'}
        `}
        title="Arraste para redimensionar altura"
      >
        <div className={`
          transition-opacity
          ${isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
        `}>
          <GripHorizontal className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
      </div>

      {/* Resize Handle - Horizontal (Largura) */}
      <div
        onMouseDown={handleMouseDownWidth}
        className={`
          absolute top-0 bottom-0 left-0 w-3
          cursor-ew-resize
          flex items-center justify-center
          transition-colors
          z-10
          ${isDraggingWidth ? 'bg-blue-400/30' : 'hover:bg-blue-400/20'}
        `}
        title="Arraste para redimensionar largura"
      >
        <div className={`
          transition-opacity
          ${isDraggingWidth ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
        `}>
          <GripVertical className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
      </div>

      {/* Header */}
      <div
        className="
          flex items-center justify-between
          px-4 py-3
          bg-blue-600 dark:bg-blue-700
          text-white
          border-b border-blue-700 dark:border-blue-800
        "
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">Chat Analítico</h3>
            <p className="text-xs text-blue-100">IA de Métricas</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {/* Botão Novo Chat */}
          {onNewChat && messages.length > 1 && (
            <button
              onClick={handleNewChat}
              className={`
                p-2 rounded transition-colors
                focus:outline-none focus:ring-2 focus:ring-white/50
                ${isConfirmingNewChat
                  ? 'bg-red-600 hover:bg-red-700 animate-pulse'
                  : 'hover:bg-blue-700 dark:hover:bg-blue-600'
                }
              `}
              title={isConfirmingNewChat ? 'Clique novamente para confirmar' : 'Novo Chat'}
              aria-label="Iniciar novo chat"
            >
              <RefreshCw className={`w-4 h-4 ${isConfirmingNewChat ? 'animate-spin' : ''}`} />
            </button>
          )}

          {/* Botão para abrir em tela cheia */}
          <button
            onClick={handleOpenFullScreen}
            className="
              p-2 hover:bg-blue-700 dark:hover:bg-blue-600
              rounded transition-colors
              focus:outline-none focus:ring-2 focus:ring-white/50
            "
            title="Abrir em tela cheia"
            aria-label="Abrir chat em tela cheia"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          {/* Botão fechar */}
          <button
            onClick={onMinimize}
            className="
              p-2 hover:bg-blue-700 dark:hover:bg-blue-600
              rounded transition-colors
              focus:outline-none focus:ring-2 focus:ring-white/50
            "
            title="Fechar"
            aria-label="Fechar chat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Chat History (scrollável) */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-gray-900">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mb-4">
              <Bot className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Chat Analítico com IA
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Faça perguntas sobre métricas, candidatos, relatórios e operações.
            </p>
          </div>
        ) : (
          <ChatHistory messages={messages} isLoading={isLoading} />
        )}
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 dark:border-gray-700">
        <ChatInput
          onSend={onSend}
          isDisabled={isLoading}
          compact={true}
        />
      </div>
    </div>
  )
}
