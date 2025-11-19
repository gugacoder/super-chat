/**
 * ChatMessage - Componente de mensagem individual do chat
 * Renderiza mensagens do usuário (direita) e assistente (esquerda)
 * Suporte a Markdown, Mermaid diagrams e imagens inline
 */

import { Message } from '@/types/chat'
import { User, Bot, Copy, Check } from 'lucide-react'
import ReactMarkdown, { defaultUrlTransform } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { useMermaid } from '@/hooks/useMermaid'
import { useState } from 'react'

/**
 * Remove tags XML que não são reconhecidas pelo React
 * (ex: <result>, <think> vindas de respostas de APIs de IA)
 */
function sanitizeMessageContent(content: string): string {
  // Remove tags XML específicas preservando seu conteúdo interno
  return content
    .replace(/<result>/gi, '')
    .replace(/<\/result>/gi, '')
    .replace(/<think>/gi, '')
    .replace(/<\/think>/gi, '')
}

/**
 * Componente para renderizar blocos Mermaid
 */
function MermaidBlock({ code }: { code: string }) {
  const ref = useMermaid(code, 'light') // TODO: detectar tema dark/light do sistema
  return <div ref={ref} className="mermaid-diagram my-4 p-2 bg-white dark:bg-slate-900 rounded border border-gray-200 dark:border-slate-700" />
}

interface ChatMessageProps {
  message: Message
  compact?: boolean // Modo compacto para chat flutuante (oculta avatar do usuário)
}

export function ChatMessage({ message, compact = false }: ChatMessageProps) {
  const isUser = message.role === 'user'
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      // Fallback para navegadores antigos
      const textarea = document.createElement('textarea')
      textarea.value = message.content
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className={`flex gap-3 mb-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar - ocultar avatar do usuário no modo compacto */}
      {!(isUser && compact) && (
        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
          isUser
            ? 'bg-primary dark:bg-primary-light text-white'
            : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300'
        }`}>
          {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
        </div>
      )}

      {/* Message Bubble */}
      <div className={`min-w-0 max-w-[75%] break-words ${isUser ? 'text-right' : 'text-left'}`}>
        <div className={`inline-block rounded-2xl px-4 py-3 break-words ${
          isUser
            ? 'bg-primary dark:bg-primary-light text-white rounded-tr-sm'
            : 'bg-gray-100 dark:bg-slate-800 text-gray-900 dark:text-slate-100 rounded-tl-sm'
        }`}>
          <ReactMarkdown
            className="prose prose-sm dark:prose-invert max-w-none
                       prose-p:my-1 prose-ul:my-2 prose-ol:my-2 prose-li:my-0.5
                       prose-strong:font-bold prose-headings:my-2
                       [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw]}
            urlTransform={(url) => {
              // Permitir data: URIs para imagens base64
              if (url.startsWith('data:')) return url
              return defaultUrlTransform(url)
            }}
            components={{
              // Code blocks - detectar language-mermaid
              code(props) {
                const { node, className, children, ...rest } = props
                const match = /language-(\w+)/.exec(className || '')
                const language = match ? match[1] : ''
                const inline = !className

                // Renderizar Mermaid se for code block com language-mermaid
                if (!inline && language === 'mermaid') {
                  return <MermaidBlock code={String(children).trim()} />
                }

                // Code inline ou outros languages
                return (
                  <code
                    className={`${className || ''} ${isUser ? 'text-white bg-white/20' : 'bg-gray-200 dark:bg-slate-700'} px-1 rounded`}
                    {...rest}
                  >
                    {children}
                  </code>
                )
              },
              // Imagens inline (URLs, base64, quickchart.io, etc)
              img({ src, alt, ...props }) {
                return (
                  <img
                    src={src}
                    alt={alt || 'Chat image'}
                    className="inline-block max-w-full my-2 rounded shadow-sm"
                    loading="lazy"
                    {...props}
                  />
                )
              },
              // Customizar cores para dark mode quando é mensagem do user
              p: ({ children }) => (
                <p className={isUser ? 'text-white' : ''}>{children}</p>
              ),
              strong: ({ children }) => (
                <strong className={isUser ? 'text-white font-bold' : 'font-bold'}>{children}</strong>
              ),
              li: ({ children }) => (
                <li className={isUser ? 'text-white' : ''}>{children}</li>
              ),
              // Headings
              h1: ({ children }) => (
                <h1 className={isUser ? 'text-white font-bold text-lg' : 'font-bold text-lg'}>{children}</h1>
              ),
              h2: ({ children }) => (
                <h2 className={isUser ? 'text-white font-bold text-base' : 'font-bold text-base'}>{children}</h2>
              ),
              h3: ({ children }) => (
                <h3 className={isUser ? 'text-white font-semibold text-sm' : 'font-semibold text-sm'}>{children}</h3>
              )
            }}
          >
            {sanitizeMessageContent(message.content)}
          </ReactMarkdown>
        </div>

        {/* Action Bar: Timestamp + Copy Button */}
        <div className={`flex items-center gap-2 mt-1 px-1 ${isUser ? 'justify-end' : 'justify-start'}`}>
          {/* Para mensagens da IA: botão à esquerda */}
          {!isUser && (
            <button
              onClick={handleCopy}
              title={copied ? 'Copiado!' : 'Copiar'}
              aria-label={copied ? 'Copiado' : 'Copiar mensagem'}
              className="
                p-1 rounded
                text-gray-400 dark:text-slate-500
                hover:text-gray-600 dark:hover:text-slate-300
                hover:bg-gray-100 dark:hover:bg-slate-800
                transition-colors duration-200
              "
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            </button>
          )}

          <span className="text-xs text-gray-500 dark:text-slate-400">
            {formatTimestamp(message.timestamp)}
          </span>

          {/* Para mensagens do usuário: botão à direita */}
          {isUser && (
            <button
              onClick={handleCopy}
              title={copied ? 'Copiado!' : 'Copiar'}
              aria-label={copied ? 'Copiado' : 'Copiar mensagem'}
              className="
                p-1 rounded
                text-gray-400 dark:text-slate-500
                hover:text-gray-600 dark:hover:text-slate-300
                hover:bg-gray-100 dark:hover:bg-slate-800
                transition-colors duration-200
              "
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function formatTimestamp(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)

  if (minutes < 1) return 'Agora'
  if (minutes < 60) return `${minutes}min atrás`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h atrás`

  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  })
}
