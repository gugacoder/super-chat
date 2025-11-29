/**
 * Tipos TypeScript para Streaming de Chat com n8n
 */

export type StreamEventType = 'begin' | 'item' | 'end' | 'ping'

export interface StreamMetadata {
  nodeId: string
  nodeName: string
  itemIndex: number
  runIndex: number
  timestamp: number
}

export interface StreamEvent {
  type: StreamEventType
  content?: string
  metadata: StreamMetadata
}

export interface StreamingMessage {
  id: string
  content: string
  isComplete: boolean
  currentNode?: string
}

/**
 * Tipos de conteúdo que podem chegar no streaming
 */
export type StreamContentType = 'thinking' | 'block' | 'event' | 'embed' | 'artifact'

/**
 * Níveis de severidade para eventos
 */
export type EventSeverity =
  | 'trace'
  | 'default'
  | 'information'
  | 'highlight'
  | 'success'
  | 'warning'
  | 'error'
  | 'critical'

/**
 * Tipos MIME suportados para artifacts
 */
export type ArtifactMimeType =
  | 'text/plain'
  | 'text/markdown'
  | 'text/csv'
  | 'text/html'
  | 'application/pdf'
  | 'image/svg+xml'
  | 'image/png'
  | 'image/jpeg'
  | 'image/webp'
  | 'image/gif'

/**
 * Metadata de um artifact
 */
export interface ArtifactMetadata {
  id?: string // UUID único do artifact (gerado automaticamente se não fornecido)
  title: string // Título/nome do artifact (ex: "Relatório Mensal.pdf")
  description?: string // Descrição opcional
  filename: string // Nome do arquivo (ex: "relatorio-mensal.pdf")
  mimetype: ArtifactMimeType // Tipo MIME do conteúdo
  size?: number // Tamanho em bytes (opcional)
  createdAt: string // ISO timestamp
}

/**
 * Chunk individual recebido no streaming (formato JSON)
 */
export interface StreamChunk {
  type: StreamContentType
  text: string
  href?: string // URL para artifacts com referência externa
  status?: 'sent' | 'pending' // status opcional que pode vir do servidor
  severity?: EventSeverity // severity para events (opcional)
  metadata?: ArtifactMetadata // metadata para artifacts (opcional)
}

/**
 * Bloco de conteúdo renderizável (block, event, embed, artifact, thinking)
 */
export interface ContentBlock {
  type: 'block' | 'event' | 'embed' | 'artifact' | 'thinking'
  text: string
  href?: string // URL para artifacts com referência externa
  severity?: EventSeverity // severity para events
  metadata?: ArtifactMetadata // metadata para artifacts
  thinkingBlock?: ThinkingBlock // dados do bloco de pensamentos inline
}

/**
 * Estrutura do pensamento com severity opcional
 * @deprecated Use ThinkingBlock para pensamentos inline
 */
export interface ThinkingContent {
  text: string
  severity?: EventSeverity
}

/**
 * Bloco de pensamentos inline (acumula múltiplos pensamentos consecutivos)
 * Usado quando o servidor envia <details class="thinking">...</details>
 */
export interface ThinkingBlock {
  id: string
  thoughts: string[]        // Array de pensamentos acumulados
  isActive: boolean         // Se ainda está recebendo pensamentos
  severity?: EventSeverity
}

/**
 * Estrutura de conteúdo de uma mensagem do assistant
 * - thinking: pensamento antigo (deprecated, manter para retrocompatibilidade)
 * - blocks: array de blocos de conteúdo (acumula) - agora inclui 'thinking' inline
 */
export interface MessageContent {
  thinking: ThinkingContent | null
  blocks: ContentBlock[]
}

/**
 * Helper para detectar se um chunk é JSON válido
 */
export function isJsonChunk(chunk: string): boolean {
  try {
    const parsed = JSON.parse(chunk)
    return typeof parsed === 'object' && 'type' in parsed && 'text' in parsed
  } catch {
    return false
  }
}

/**
 * Parser de chunk para StreamChunk
 * Retorna StreamChunk se for JSON válido, ou converte texto plano para block
 */
export function parseStreamChunk(chunk: string): StreamChunk {
  if (isJsonChunk(chunk)) {
    return JSON.parse(chunk) as StreamChunk
  }
  // Fallback: texto plano vira block
  return {
    type: 'block',
    text: chunk
  }
}

/**
 * Regex para detectar e extrair conteúdo de <details class="thinking">
 * Captura o texto entre <summary>...</summary> e </details>
 */
const THINKING_DETAILS_REGEX = /<details[^>]*class="thinking"[^>]*>\s*<summary>[^<]*<\/summary>\s*([\s\S]*?)\s*<\/details>/g

/**
 * Resultado do parsing de thinking
 */
export interface ParsedThinking {
  isThinking: boolean
  text: string
  remainingText: string  // Texto que sobrou após remover o thinking
}

/**
 * Extrai texto de um bloco <details class="thinking">
 * Retorna null se não encontrar o padrão
 */
export function parseThinkingBlock(text: string): ParsedThinking | null {
  // Reset regex lastIndex para garantir busca desde o início
  THINKING_DETAILS_REGEX.lastIndex = 0

  const match = THINKING_DETAILS_REGEX.exec(text)
  if (!match) {
    return null
  }

  const thinkingText = match[1].trim()
  const remainingText = text.replace(match[0], '').trim()

  return {
    isThinking: true,
    text: thinkingText,
    remainingText
  }
}

/**
 * Verifica se o texto contém início de tag <details (para buffering)
 */
export function hasThinkingStart(text: string): boolean {
  return text.includes('<details')
}

/**
 * Verifica se o texto contém fechamento de </details>
 */
export function hasThinkingEnd(text: string): boolean {
  return text.includes('</details>')
}

/**
 * Gera um ID único para ThinkingBlock
 */
export function generateThinkingBlockId(): string {
  return `thinking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}
