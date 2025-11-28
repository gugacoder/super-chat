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
 * Bloco de conteúdo renderizável (block, event, embed, artifact)
 */
export interface ContentBlock {
  type: 'block' | 'event' | 'embed' | 'artifact'
  text: string
  href?: string // URL para artifacts com referência externa
  severity?: EventSeverity // severity para events
  metadata?: ArtifactMetadata // metadata para artifacts
}

/**
 * Estrutura do pensamento com severity opcional
 */
export interface ThinkingContent {
  text: string
  severity?: EventSeverity
}

/**
 * Estrutura de conteúdo de uma mensagem do assistant
 * - thinking: pensamento atual (substitui sempre)
 * - blocks: array de blocos de conteúdo (acumula)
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
