/**
 * Tipos para o Web Component de Chat
 */

// Tipos de tema
export type Theme = 'light' | 'dark' | 'auto'

// Tipos de evento SSE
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

// Tipos de conteúdo do streaming
export type StreamContentType = 'thinking' | 'block' | 'event' | 'embed' | 'artifact'

export type EventSeverity =
  | 'trace'
  | 'default'
  | 'information'
  | 'highlight'
  | 'success'
  | 'warning'
  | 'error'
  | 'critical'

export interface StreamChunk {
  type: StreamContentType
  text: string
  href?: string
  status?: 'sent' | 'pending'
  severity?: EventSeverity
}

// Mensagem do chat
export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

// Configuração do componente
export interface CodrChatConfig {
  apiUrl: string
  theme: Theme
  primaryColor: string
}

// Eventos customizados
export interface CodrChatEventMap {
  'codr-chat:unauthorized': CustomEvent<void>
  'codr-chat:message-sent': CustomEvent<{ content: string }>
  'codr-chat:message-received': CustomEvent<{ content: string }>
  'codr-chat:error': CustomEvent<{ error: Error }>
}
