/**
 * ChatMessage - Componente de mensagem individual do chat
 * Renderiza mensagens do usuário (direita) e assistente (esquerda)
 * Suporte a Markdown, Mermaid diagrams, thinking widget, events e embeds
 */

import { Message } from '@/types/chat'
import { MessageContent } from '@/types/streaming'
import { User, Copy, Check, AlertTriangle, RotateCcw, ChevronDown, ChevronUp, Printer } from 'lucide-react'
import ReactMarkdown, { defaultUrlTransform } from 'react-markdown'
import { DocPreviewModal } from './DocPreviewModal'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { useMermaid } from '@/hooks/useMermaid'
import { useState, useRef, useEffect, Component, ReactNode } from 'react'
import { InlineThinkingWidget } from './InlineThinkingWidget'
import { TableWithViewButton } from './TableWithViewButton'
import { EventBlock } from './EventBlock'
import { EmbedBlock } from './EmbedBlock'
import { QuickChartImage, isValidChartUrl } from './QuickChartImage'
import { ChartModal } from './ChartModal'
import { ArtifactBadge } from './artifacts/ArtifactBadge'
import { useModels } from '@/hooks/useModels'
import { ModelIcon } from '@/components/ui/ModelIcon'
import { convertMessageContentToHTML, createPrintWindow, formatTimestamp as formatTimestampForPrint } from '@/lib/printUtils'

/**
 * Error Boundary para capturar erros de renderização de blocos individuais
 * Evita que um bloco com erro quebre toda a mensagem
 */
class BlockErrorBoundary extends Component<
  { children: ReactNode; blockIndex: number },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: ReactNode; blockIndex: number }) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error(`Erro ao renderizar bloco ${this.props.blockIndex}:`, error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center gap-2 p-3 my-2 bg-semantic-warning-bg rounded-lg text-semantic-warning-text">
          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
          <div className="text-sm">
            <strong>Erro ao renderizar conteúdo:</strong>
            <p className="text-xs mt-1 opacity-80">{this.state.error?.message || 'Erro desconhecido'}</p>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

/**
 * Converte [[wikilinks]] em spans HTML clicáveis
 * Suporta formatos:
 * - [[NomeArquivo]] - link simples
 * - [[NomeArquivo|Display]] - link com texto de exibição
 * - [[NomeArquivo|^alias]] - link com alias (^ é removido)
 */
function preprocessWikilinks(content: string): string {
  if (typeof content !== 'string') return String(content || '')

  // Regex para capturar [[target]] ou [[target|display]]
  const wikiLinkRegex = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g

  return content.replace(wikiLinkRegex, (_match, target: string, display?: string) => {
    const targetName = target.trim()
    let displayText = display?.trim() || targetName

    // Remove ^ do início se for alias (ex: |^alias -> alias)
    if (displayText.startsWith('^')) {
      displayText = displayText.slice(1)
    }

    // Determina o tipo pelo prefixo para estilização
    let docType = 'doc'
    if (targetName.startsWith('Regra')) docType = 'regra'
    else if (targetName.startsWith('Tabela')) docType = 'tabela'
    else if (targetName.startsWith('Índice')) docType = 'mapa'

    // Retorna um span com data attributes que serão processados pelo componente
    return `<span class="chat-wikilink" data-target="${targetName}" data-type="${docType}">${displayText}</span>`
  })
}

/**
 * Remove tags XML que não são reconhecidas pelo React
 * (ex: <result>, <think>, <thinking> vindas de respostas de APIs de IA)
 * Também converte [[wikilinks]] em elementos clicáveis
 */
function sanitizeMessageContent(content: string): string {
  // Remove tags XML específicas preservando seu conteúdo interno
  // Converte \n literal (escapado) em quebra de linha real
  let sanitized = content
    .replace(/\\n/g, '\n')
    .replace(/<result>/gi, '')
    .replace(/<\/result>/gi, '')
    .replace(/<think>/gi, '')
    .replace(/<\/think>/gi, '')
    .replace(/<thinking>/gi, '')
    .replace(/<\/thinking>/gi, '')
    // Remove tags <details> e <summary> que devem ter sido processadas antes
    .replace(/<details[^>]*>/gi, '')
    .replace(/<\/details>/gi, '')
    .replace(/<summary[^>]*>/gi, '')
    .replace(/<\/summary>/gi, '')

  // Converte [[wikilinks]] em spans clicáveis
  return preprocessWikilinks(sanitized)
}

/**
 * Verifica se content é MessageContent (novo formato) ou string (legacy)
 */
function isMessageContent(content: MessageContent | string): content is MessageContent {
  return typeof content === 'object' && 'blocks' in content
}

/**
 * Converte MessageContent para string plana (para copiar)
 */
function messageContentToString(content: MessageContent): string {
  let result = ''

  if (content.thinking) {
    result += `[Pensamento: ${content.thinking.text}]\n\n`
  }

  // Validar se blocks existe e é um array antes de processar
  if (content.blocks && Array.isArray(content.blocks)) {
    result += content.blocks.map(block => block.text || '').join('\n\n')
  }

  return result || '[Conteúdo vazio]'
}

/**
 * Conta número de linhas no conteúdo (para preview colapsado)
 */
function getLineCount(content: MessageContent | string): number {
  const text = isMessageContent(content)
    ? content.blocks.map(b => b.text || '').join('\n')
    : content
  return text.split('\n').length
}

/**
 * Componente para renderizar blocos Mermaid
 */
function MermaidBlock({ code }: { code: string }) {
  const ref = useMermaid(code, 'light') // TODO: detectar tema dark/light do sistema
  return <div ref={ref} className="mermaid-diagram my-4 p-2 bg-surface-base rounded border-surface-border" />
}

/**
 * Componente para renderizar WikiLinks no chat como superscript
 * Abre modal de preview ao clicar (não navega para fora do chat)
 */
function ChatWikiLink({
  target,
  children,
  onOpenDoc
}: {
  target: string
  children: React.ReactNode
  onOpenDoc: (docName: string) => void
}) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onOpenDoc(target)
  }

  return (
    <sup>
      <button
        type="button"
        onClick={handleClick}
        className="text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer text-[0.7em] font-medium"
        title={`Ver: ${target}`}
      >
        [{children}]
      </button>
    </sup>
  )
}

/**
 * Detecta se uma URL é de um serviço de chart suportado
 * (QuickChart.io ou chart.codrstudio.dev)
 */
function isChartUrl(url?: string): boolean {
  if (!url) return false
  return isValidChartUrl(url)
}

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  onExpandChart?: (src: string, alt: string) => void
}

/**
 * Componente de imagem com tratamento de erro de carregamento
 * Detecta automaticamente URLs de chart services e usa componente especializado
 */
function SafeImage({ src, alt, onExpandChart, ...props }: SafeImageProps) {
  // Se for URL de chart service, usar componente especializado
  if (isChartUrl(src)) {
    return <QuickChartImage src={src!} alt={alt} onExpand={onExpandChart} />
  }

  // Para outras imagens, usar fallback genérico
  const [hasError, setHasError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  if (hasError) {
    return (
      <div className="flex items-start gap-2 p-3 my-2 bg-semantic-warning-bg rounded-lg text-semantic-warning-text">
        <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <div className="text-sm flex-1">
          <strong>Erro ao carregar imagem</strong>
          <p className="text-xs mt-1 opacity-80 break-all">{alt || 'Sem descrição'}</p>
          {src && (
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs underline mt-1 inline-block hover:opacity-80 max-w-full overflow-hidden text-ellipsis"
              title={src}
            >
              Tentar abrir em nova aba
            </a>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="relative inline-block my-2">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-surface-elevated rounded min-h-[100px]">
          <div className="w-6 h-6 border-2 border-t-gray-600 dark:border-t-slate-300 rounded-full animate-spin" />
        </div>
      )}
      <img
        src={src}
        alt={alt || 'Chat image'}
        className="inline-block max-w-full rounded shadow-sm"
        loading="lazy"
        onLoad={() => {
          console.log('✅ Imagem carregada:', src?.substring(0, 100) + '...')
          setIsLoading(false)
        }}
        onError={(e) => {
          console.error('❌ Erro ao carregar imagem:', {
            src: src?.substring(0, 200),
            error: e,
            alt
          })
          setHasError(true)
          setIsLoading(false)
        }}
        {...props}
      />
    </div>
  )
}

interface ChatMessageProps {
  message: Message
  compact?: boolean // Modo compacto para chat flutuante (oculta avatar do usuário)
  isStreaming?: boolean // Se a mensagem está em streaming (para ThinkingWidget)
  onOpenArtifact?: (artifactId: string) => void // Callback para abrir artifact no painel
  onCreateArtifact?: (artifact: import('@/types/streaming').ContentBlock) => void // Callback para criar artifact dinâmico
  onResend?: (text: string) => void // Callback para reenviar mensagem do usuário
}

export function ChatMessage({ message, compact = false, isStreaming = false, onOpenArtifact, onCreateArtifact, onResend }: ChatMessageProps) {
  const isUser = message.role === 'user'
  const [copied, setCopied] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)

  // Estado para modal de preview de documentação
  const [docPreviewOpen, setDocPreviewOpen] = useState(false)
  const [docPreviewName, setDocPreviewName] = useState('')

  // Estado para modal de gráfico expandido
  const [chartModalOpen, setChartModalOpen] = useState(false)
  const [chartModalData, setChartModalData] = useState<{ src: string; alt: string } | null>(null)

  // Handler para abrir documento no modal
  const handleOpenDoc = (docName: string) => {
    setDocPreviewName(docName)
    setDocPreviewOpen(true)
  }

  // Handler para expandir gráfico no modal
  const handleExpandChart = (src: string, alt: string) => {
    setChartModalData({ src, alt })
    setChartModalOpen(true)
  }

  // ✅ Contador para múltiplas tabelas na mesma mensagem
  const tableCounterRef = useRef(0)

  // ⚠️ Reset counter on message change
  useEffect(() => {
    tableCounterRef.current = 0
  }, [message.id])

  // Buscar o modelo que gerou esta mensagem específica
  const { models } = useModels()
  // Usar o modelId da mensagem (se existir) ou um modelo padrão para compatibilidade
  const messageModelId = message.modelId || 'assistente' // fallback para mensagens antigas
  const currentModel = models.find(m => m.id === messageModelId)

  // Determinar se usa novo formato ou legacy
  const content = message.content
  const isNewFormat = isMessageContent(content)
  const textToCopy = isNewFormat ? messageContentToString(content) : content

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      // Fallback para navegadores antigos
      const textarea = document.createElement('textarea')
      textarea.value = textToCopy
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

  const handlePrint = () => {
    // Validar conteúdo
    if (!content || (isNewFormat && content.blocks.length === 0)) {
      alert('Esta mensagem está vazia e não pode ser impressa.')
      return
    }

    // Converter para HTML (excludeThinking = true)
    const htmlContent = convertMessageContentToHTML(content, true)

    // Verificar se sobrou conteúdo
    if (!htmlContent || htmlContent.trim().length === 0) {
      alert('Esta mensagem não possui conteúdo visível para impressão.')
      return
    }

    const title = `Resposta IA - ${formatTimestampForPrint(message.timestamp, 'short')}`
    const fullHTML = `
      <div class="message-block message-assistant">
        ${htmlContent}
        <div class="message-timestamp">
          ${formatTimestampForPrint(message.timestamp, 'full')}
        </div>
      </div>
    `

    createPrintWindow(fullHTML, title)
  }

  const handleResend = () => {
    if (onResend) {
      onResend(textToCopy)
    }
  }

  return (
    <div className={`flex gap-3 mb-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar - ocultar avatar do usuário no modo compacto */}
      {!(isUser && compact) && (
        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${isUser
          ? 'bg-primary dark:bg-primary-light text-white'
          : 'bg-gray-200 dark:bg-surface-muted text-gray-700 dark:text-slate-300'
          }`}>
          {isUser ? (
            <User className="w-5 h-5" />
          ) : (
            <ModelIcon
              iconArray={currentModel?.metadata?.icon}
              size={20}
              className="text-gray-700 dark:text-slate-300"
            />
          )}
        </div>
      )}

      {/* Message Bubble */}
      <div className={`flex-1 min-w-0 overflow-hidden break-words ${isUser ? 'text-right' : 'text-left'}`}>
        {/* Renderizar balão apenas se houver conteúdo */}
        {((isNewFormat && content.blocks.length > 0) || (!isNewFormat && content)) && (
          <div className={`relative rounded-2xl py-3 break-words overflow-hidden ${isUser
            ? 'bg-primary/10 dark:bg-primary/20 text-gray-900 dark:text-slate-100 rounded-tr-sm inline-block ml-auto text-left pl-4 pr-8'
            : 'bg-gray-100 dark:bg-surface-elevated text-gray-900 dark:text-slate-100 rounded-tl-sm pl-4 pr-8'
            }`}>
            {/* Botão collapse/expand - não mostrar durante streaming */}
            {!isStreaming && (
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                title={isCollapsed ? 'Expandir' : 'Colapsar'}
                aria-label={isCollapsed ? 'Expandir mensagem' : 'Colapsar mensagem'}
                className="absolute top-2 right-2 p-1 rounded
                  text-gray-400 dark:text-slate-500
                  hover:text-gray-600 dark:hover:text-slate-300
                  hover:bg-interactive-hover
                  transition-colors duration-200"
              >
                {isCollapsed ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
              </button>
            )}

            {/* Indicador de streaming (três pontos) no início se não houver conteúdo ainda */}
            {isStreaming && (!isNewFormat || content.blocks.length === 0) && (
              <div className="flex gap-1.5 py-1">
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}

            {/* Renderizar conteúdo baseado no formato */}
            {isCollapsed ? (
              // Preview colapsado: mostrar número de linhas (clicável para expandir)
              <button
                onClick={() => setIsCollapsed(false)}
                className="w-full text-sm text-gray-600 dark:text-slate-300 italic pr-6 py-1
                  bg-gray-200/50 dark:bg-surface-muted/50 rounded-lg
                  hover:bg-interactive-hover
                  transition-colors duration-200 cursor-pointer text-left"
              >
                {getLineCount(content)} linhas
              </button>
            ) : isUser ? (
              // Mensagem do usuário: texto puro sem processamento Markdown
              <div className="whitespace-pre-wrap">
                {isNewFormat
                  ? content.blocks.map(block => block.text || '').join('\n\n')
                  : content
                }
              </div>
            ) : isNewFormat ? (
              // Novo formato: iterar sobre blocks
              content.blocks.map((block, index) => {
                if (block.type === 'block') {
                  // Renderizar markdown normal com Error Boundary
                  return (
                    <BlockErrorBoundary key={index} blockIndex={index}>
                      <div className="my-3 overflow-hidden">
                        <ReactMarkdown
                          className="prose prose-sm dark:prose-invert max-w-none
                                     prose-p:mt-1 prose-p:mb-2 prose-ul:my-2 prose-ol:my-2 prose-li:my-0.5
                                     prose-strong:font-bold prose-headings:my-2
                                     [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
                          remarkPlugins={[remarkGfm]}
                          rehypePlugins={[rehypeRaw]}
                          urlTransform={(url) => {
                            if (url.startsWith('data:')) return url
                            return defaultUrlTransform(url)
                          }}
                          components={{
                            // Wrapper para tabelas com scroll horizontal e botão de view
                            table: ({ children, ...props }) => {
                              // Se onCreateArtifact não disponível, fallback para table normal
                              if (!onCreateArtifact) {
                                return (
                                  <div className="overflow-x-auto max-w-full">
                                    <table {...props}>{children}</table>
                                  </div>
                                )
                              }

                              // ✅ Incrementar contador para ID único
                              const tableIndex = tableCounterRef.current++

                              // Com botão de view
                              return (
                                <TableWithViewButton
                                  tableIndex={tableIndex}
                                  messageId={message.id}
                                  onCreateArtifact={onCreateArtifact}
                                >
                                  <div className="overflow-x-auto max-w-full">
                                    <table {...props}>{children}</table>
                                  </div>
                                </TableWithViewButton>
                              )
                            },
                            pre(props) {
                              const { children, ...rest } = props
                              return (
                                <pre
                                  className={`${isUser ? 'bg-white/10 text-white' : 'bg-gray-200 dark:bg-surface-muted text-gray-900 dark:text-slate-100'} p-3 rounded-lg overflow-x-auto`}
                                  {...rest}
                                >
                                  {children}
                                </pre>
                              )
                            },
                            code(props) {
                              const { node, className, children, ...rest } = props
                              const match = /language-(\w+)/.exec(className || '')
                              const language = match ? match[1] : ''
                              const inline = !className

                              if (!inline && language === 'mermaid') {
                                return <MermaidBlock code={String(children).trim()} />
                              }

                              return (
                                <code
                                  className={`${className || ''} ${isUser ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-surface-muted text-gray-900 dark:text-slate-100'} px-1 rounded`}
                                  {...rest}
                                >
                                  {children}
                                </code>
                              )
                            },
                            img({ src, alt, ...props }) {
                              return <SafeImage src={src} alt={alt} onExpandChart={handleExpandChart} {...props} />
                            },
                            p: ({ children, node }) => {
                              // Se o parágrafo contém uma imagem de chart, usar div para evitar
                              // erro de HTML inválido (<div> dentro de <p>)
                              const hasChartImage = node?.children?.some(
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                (child: any) => child.tagName === 'img' && isChartUrl(child.properties?.src)
                              )
                              if (hasChartImage) {
                                return <div className={isUser ? 'text-white' : ''}>{children}</div>
                              }
                              return <p className={isUser ? 'text-white' : ''}>{children}</p>
                            },
                            strong: ({ children }) => (
                              <strong className={isUser ? 'text-white font-bold' : 'font-bold'}>{children}</strong>
                            ),
                            li: ({ children }) => (
                              <li className={isUser ? 'text-white' : ''}>{children}</li>
                            ),
                            h1: ({ children }) => (
                              <h1 className={isUser ? 'text-white font-bold text-lg' : 'font-bold text-lg'}>{children}</h1>
                            ),
                            h2: ({ children }) => (
                              <h2 className={isUser ? 'text-white font-bold text-base' : 'font-bold text-base'}>{children}</h2>
                            ),
                            h3: ({ children }) => (
                              <h3 className={isUser ? 'text-white font-semibold text-sm' : 'font-semibold text-sm'}>{children}</h3>
                            ),
                            // WikiLinks - spans com classe especial
                            span: ({ children, className, ...props }) => {
                              if (className === 'chat-wikilink') {
                                const target = (props as { 'data-target'?: string })['data-target'] || ''
                                return (
                                  <ChatWikiLink target={target} onOpenDoc={handleOpenDoc}>
                                    {children}
                                  </ChatWikiLink>
                                )
                              }
                              return <span className={className} {...props}>{children}</span>
                            }
                          }}
                        >
                          {sanitizeMessageContent(block.text)}
                        </ReactMarkdown>
                      </div>
                    </BlockErrorBoundary>
                  )
                } else if (block.type === 'event') {
                  return (
                    <BlockErrorBoundary key={index} blockIndex={index}>
                      <EventBlock text={block.text} severity={block.severity} />
                    </BlockErrorBoundary>
                  )
                } else if (block.type === 'artifact') {
                  // Renderizar badge de artifact (clicável para abrir painel)
                  return (
                    <BlockErrorBoundary key={index} blockIndex={index}>
                      {onOpenArtifact && (
                        <ArtifactBadge artifact={block} onClick={onOpenArtifact} />
                      )}
                    </BlockErrorBoundary>
                  )
                } else if (block.type === 'embed') {
                  return (
                    <BlockErrorBoundary key={index} blockIndex={index}>
                      <EmbedBlock text={block.text} />
                    </BlockErrorBoundary>
                  )
                } else if (block.type === 'thinking' && block.thinkingBlock) {
                  // Renderizar ThinkingWidget inline
                  return (
                    <BlockErrorBoundary key={index} blockIndex={index}>
                      <InlineThinkingWidget
                        thoughts={block.thinkingBlock.thoughts}
                        isActive={block.thinkingBlock.isActive}
                        isStreaming={isStreaming}
                        severity={block.thinkingBlock.severity}
                      />
                    </BlockErrorBoundary>
                  )
                }
                return null
              })
            ) : (
              // Formato legacy: renderizar string diretamente com Error Boundary
              <BlockErrorBoundary blockIndex={0}>
                <div className="my-3 overflow-hidden">
                  <ReactMarkdown
                    className="prose prose-sm dark:prose-invert max-w-none
                             prose-p:mt-1 prose-p:mb-2 prose-ul:my-2 prose-ol:my-2 prose-li:my-0.5
                             prose-strong:font-bold prose-headings:my-2
                             [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeRaw]}
                    urlTransform={(url) => {
                      if (url.startsWith('data:')) return url
                      return defaultUrlTransform(url)
                    }}
                    components={{
                      // Wrapper para tabelas com scroll horizontal
                      table: ({ children, ...props }) => (
                        <div className="overflow-x-auto max-w-full">
                          <table {...props}>{children}</table>
                        </div>
                      ),
                      pre(props) {
                        const { children, ...rest } = props
                        return (
                          <pre
                            className={`${isUser ? 'bg-white/10 text-white' : 'bg-gray-200 dark:bg-surface-muted text-gray-900 dark:text-slate-100'} p-3 rounded-lg overflow-x-auto`}
                            {...rest}
                          >
                            {children}
                          </pre>
                        )
                      },
                      code(props) {
                        const { node, className, children, ...rest } = props
                        const match = /language-(\w+)/.exec(className || '')
                        const language = match ? match[1] : ''
                        const inline = !className

                        if (!inline && language === 'mermaid') {
                          return <MermaidBlock code={String(children).trim()} />
                        }

                        return (
                          <code
                            className={`${className || ''} ${isUser ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-surface-muted text-gray-900 dark:text-slate-100'} px-1 rounded`}
                            {...rest}
                          >
                            {children}
                          </code>
                        )
                      },
                      img({ src, alt, ...props }) {
                        return <SafeImage src={src} alt={alt} onExpandChart={handleExpandChart} {...props} />
                      },
                      p: ({ children, node }) => {
                        // Se o parágrafo contém uma imagem de chart, usar div para evitar
                        // erro de HTML inválido (<div> dentro de <p>)
                        const hasChartImage = node?.children?.some(
                          // eslint-disable-next-line @typescript-eslint/no-explicit-any
                          (child: any) => child.tagName === 'img' && isChartUrl(child.properties?.src)
                        )
                        if (hasChartImage) {
                          return <div className={isUser ? 'text-white' : ''}>{children}</div>
                        }
                        return <p className={isUser ? 'text-white' : ''}>{children}</p>
                      },
                      strong: ({ children }) => (
                        <strong className={isUser ? 'text-white font-bold' : 'font-bold'}>{children}</strong>
                      ),
                      li: ({ children }) => (
                        <li className={isUser ? 'text-white' : ''}>{children}</li>
                      ),
                      h1: ({ children }) => (
                        <h1 className={isUser ? 'text-white font-bold text-lg' : 'font-bold text-lg'}>{children}</h1>
                      ),
                      h2: ({ children }) => (
                        <h2 className={isUser ? 'text-white font-bold text-base' : 'font-bold text-base'}>{children}</h2>
                      ),
                      h3: ({ children }) => (
                        <h3 className={isUser ? 'text-white font-semibold text-sm' : 'font-semibold text-sm'}>{children}</h3>
                      ),
                      // WikiLinks - spans com classe especial
                      span: ({ children, className, ...props }) => {
                        if (className === 'chat-wikilink') {
                          const target = (props as { 'data-target'?: string })['data-target'] || ''
                          return (
                            <ChatWikiLink target={target} onOpenDoc={handleOpenDoc}>
                              {children}
                            </ChatWikiLink>
                          )
                        }
                        return <span className={className} {...props}>{children}</span>
                      }
                    }}
                  >
                    {sanitizeMessageContent(content)}
                  </ReactMarkdown>
                </div>
              </BlockErrorBoundary>
            )}

            {/* Indicador de streaming (três pontos) no rodapé quando há conteúdo */}
            {!isCollapsed && isStreaming && isNewFormat && content.blocks.length > 0 && (
              <div className="flex gap-1.5 mt-2 pt-2 border-t border-surface-border/30">
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}
          </div>
        )}

        {/* Action Bar: Timestamp + Copy Button (apenas quando não está em streaming) */}
        {!isStreaming && (
          <div className={`flex items-center gap-2 mt-1 px-1 ${isUser ? 'justify-end' : 'justify-start'}`}>
            {/* Para mensagens da IA: botões à esquerda */}
            {!isUser && (
              <>
                <button
                  onClick={handleCopy}
                  title={copied ? 'Copiado!' : 'Copiar'}
                  aria-label={copied ? 'Copiado' : 'Copiar mensagem'}
                  className="p-1 rounded
                    text-gray-400 dark:text-slate-500
                    hover:text-gray-600 dark:hover:text-slate-300
                    hover:bg-interactive-hover
                    transition-colors duration-200"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                </button>
                <button
                  onClick={handlePrint}
                  title="Imprimir resposta"
                  aria-label="Imprimir resposta"
                  className="p-1 rounded
                    text-gray-400 dark:text-slate-500
                    hover:text-gray-600 dark:hover:text-slate-300
                    hover:bg-interactive-hover
                    transition-colors duration-200"
                >
                  <Printer className="w-3 h-3" />
                </button>
              </>
            )}

            <span className="text-xs text-gray-500 dark:text-slate-400">
              {formatTimestamp(message.timestamp)}
            </span>

            {/* Para mensagens do usuário: botões à direita */}
            {isUser && (
              <>
                <button
                  onClick={handleCopy}
                  title={copied ? 'Copiado!' : 'Copiar'}
                  aria-label={copied ? 'Copiado' : 'Copiar mensagem'}
                  className="p-1 rounded
                    text-gray-400 dark:text-slate-500
                    hover:text-gray-600 dark:hover:text-slate-300
                    hover:bg-interactive-hover
                    transition-colors duration-200
                  "
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                </button>
                {onResend && (
                  <button
                    onClick={handleResend}
                    title="Repetir mensagem"
                    aria-label="Repetir mensagem"
                    className="p-1 rounded
                      text-gray-400 dark:text-slate-500
                      hover:text-gray-600 dark:hover:text-slate-300
                      hover:bg-interactive-hover
                      transition-colors duration-200
                    "
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {/* Modal de preview de documentação */}
      <DocPreviewModal
        isOpen={docPreviewOpen}
        onClose={() => setDocPreviewOpen(false)}
        docName={docPreviewName}
      />

      {/* Modal de gráfico expandido */}
      <ChartModal
        isOpen={chartModalOpen}
        onClose={() => {
          setChartModalOpen(false)
          setChartModalData(null)
        }}
        src={chartModalData?.src || ''}
        alt={chartModalData?.alt}
      />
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
