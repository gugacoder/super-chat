import { MessageSquare } from 'lucide-react'

/**
 * Botão flutuante minimizado do Chat Widget
 * Exibe badge com contagem de insights não lidos
 */

interface ChatWidgetButtonProps {
  onClick: () => void
  unreadCount: number
}

export function ChatWidgetButton({ onClick, unreadCount }: ChatWidgetButtonProps) {
  return (
    <button
      onClick={onClick}
      className="
        relative w-16 h-16 rounded-full
        bg-blue-600 hover:bg-blue-700
        dark:bg-blue-700 dark:hover:bg-blue-600
        shadow-lg hover:shadow-xl
        transition-all duration-200
        flex items-center justify-center
        group
        focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800
      "
      aria-label="Abrir Chat Analítico"
      title="Chat Analítico com IA"
    >
      {/* Ícone */}
      <MessageSquare className="w-7 h-7 text-white" strokeWidth={2} />

      {/* Badge de insights não lidos */}
      {unreadCount > 0 && (
        <span
          className="
            absolute -top-1 -right-1
            min-w-[24px] h-6 px-1
            bg-red-500
            rounded-full text-white text-xs font-semibold
            flex items-center justify-center
            animate-pulse
            shadow-md
          "
          aria-label={`${unreadCount} insights não lidos`}
        >
          {unreadCount > 9 ? '9+' : unreadCount}
        </span>
      )}

      {/* Tooltip */}
      <div
        className="
          absolute bottom-full right-0 mb-2
          px-3 py-2
          bg-gray-900 dark:bg-gray-700
          text-white text-sm
          rounded-lg
          opacity-0 group-hover:opacity-100
          transition-opacity duration-200
          whitespace-nowrap
          pointer-events-none
          shadow-lg
        "
      >
        Chat Analítico com IA
        <div className="absolute top-full right-4 -mt-1 border-4 border-transparent border-t-gray-900 dark:border-t-gray-700" />
      </div>
    </button>
  )
}
