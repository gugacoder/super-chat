/**
 * Tipos TypeScript para Streaming de Chat com n8n
 */

export type StreamEventType = 'begin' | 'item' | 'end'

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
export type StreamContentType = 'thinking' | 'block' | 'event' | 'embed'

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
 * Chunk individual recebido no streaming (formato JSON)
 */
export interface StreamChunk {
  type: StreamContentType
  text: string
  status?: 'sent' | 'pending' // status opcional que pode vir do servidor
  severity?: EventSeverity // severity para events (opcional)
}

/**
 * Bloco de conteúdo renderizável (block, event, embed)
 */
export interface ContentBlock {
  type: 'block' | 'event' | 'embed'
  text: string
  severity?: EventSeverity // severity para events
}

/**
 * Estrutura de conteúdo de uma mensagem do assistant
 * - thinking: pensamento atual (substitui sempre)
 * - blocks: array de blocos de conteúdo (acumula)
 */
export interface MessageContent {
  thinking: string | null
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
