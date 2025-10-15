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
