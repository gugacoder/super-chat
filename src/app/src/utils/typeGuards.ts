/**
 * typeGuards - Funções de validação de tipos em runtime
 * Previne erros ao validar estruturas de dados antes de usá-las
 */

import {
  MessageContent,
  ContentBlock,
  ArtifactMetadata,
  EventSeverity,
  ArtifactMimeType,
  StreamChunk
} from '@/types/streaming'

/**
 * Valida se um valor é um EventSeverity válido
 */
export function isValidEventSeverity(value: unknown): value is EventSeverity {
  const validSeverities: EventSeverity[] = [
    'trace',
    'default',
    'information',
    'highlight',
    'success',
    'warning',
    'error',
    'critical'
  ]
  return typeof value === 'string' && validSeverities.includes(value as EventSeverity)
}

/**
 * Valida se um valor é um ArtifactMimeType válido
 */
export function isValidArtifactMimeType(value: unknown): value is ArtifactMimeType {
  const validMimeTypes: ArtifactMimeType[] = [
    'text/plain',
    'text/markdown',
    'text/csv',
    'text/html',
    'application/pdf',
    'image/svg+xml',
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/gif'
  ]
  return typeof value === 'string' && validMimeTypes.includes(value as ArtifactMimeType)
}

/**
 * Valida se um objeto é ArtifactMetadata válido
 */
export function isValidArtifactMetadata(value: unknown): value is ArtifactMetadata {
  if (typeof value !== 'object' || value === null) return false

  const metadata = value as Record<string, unknown>

  // Campos obrigatórios
  if (typeof metadata.title !== 'string') return false
  if (typeof metadata.filename !== 'string') return false
  if (!isValidArtifactMimeType(metadata.mimetype)) return false
  if (typeof metadata.createdAt !== 'string') return false

  // Campos opcionais (se presentes, validar tipo)
  if (metadata.id !== undefined && typeof metadata.id !== 'string') return false
  if (metadata.description !== undefined && typeof metadata.description !== 'string') return false
  if (metadata.size !== undefined && typeof metadata.size !== 'number') return false

  return true
}

/**
 * Valida se um objeto é ContentBlock válido
 */
export function isValidContentBlock(value: unknown): value is ContentBlock {
  if (typeof value !== 'object' || value === null) return false

  const block = value as Record<string, unknown>

  // Validar type
  const validTypes = ['block', 'event', 'embed', 'artifact']
  if (typeof block.type !== 'string' || !validTypes.includes(block.type)) return false

  // Validar text (obrigatório)
  if (typeof block.text !== 'string') return false

  // Campos opcionais (se presentes, validar tipo)
  if (block.href !== undefined && typeof block.href !== 'string') return false
  if (block.severity !== undefined && !isValidEventSeverity(block.severity)) return false
  if (block.metadata !== undefined && !isValidArtifactMetadata(block.metadata)) return false

  return true
}

/**
 * Valida se um objeto é ThinkingContent válido
 */
export function isValidThinkingContent(value: unknown): boolean {
  if (value === null) return true

  // Suporta formato antigo (string)
  if (typeof value === 'string') return true

  // Novo formato (objeto com text e severity opcional)
  if (typeof value === 'object' && value !== null) {
    const thinking = value as Record<string, unknown>
    if (typeof thinking.text !== 'string') return false
    if (thinking.severity !== undefined && !isValidEventSeverity(thinking.severity)) return false
    return true
  }

  return false
}

/**
 * Valida se um objeto é MessageContent válido
 */
export function isValidMessageContent(value: unknown): value is MessageContent {
  if (typeof value !== 'object' || value === null) return false

  const content = value as Record<string, unknown>

  // Validar thinking (pode ser null, string, ou ThinkingContent)
  if (!isValidThinkingContent(content.thinking)) return false

  // Validar blocks (obrigatório e deve ser array)
  if (!Array.isArray(content.blocks)) return false

  // Validar cada block individualmente
  for (const block of content.blocks) {
    if (!isValidContentBlock(block)) return false
  }

  return true
}

/**
 * Valida se um objeto é StreamChunk válido
 */
export function isValidStreamChunk(value: unknown): value is StreamChunk {
  if (typeof value !== 'object' || value === null) return false

  const chunk = value as Record<string, unknown>

  // Validar type
  const validTypes = ['thinking', 'block', 'event', 'embed', 'artifact']
  if (typeof chunk.type !== 'string' || !validTypes.includes(chunk.type)) return false

  // Validar text (obrigatório)
  if (typeof chunk.text !== 'string') return false

  // Campos opcionais (se presentes, validar tipo)
  if (chunk.href !== undefined && typeof chunk.href !== 'string') return false
  if (chunk.status !== undefined && chunk.status !== 'sent' && chunk.status !== 'pending') return false
  if (chunk.severity !== undefined && !isValidEventSeverity(chunk.severity)) return false
  if (chunk.metadata !== undefined && !isValidArtifactMetadata(chunk.metadata)) return false

  return true
}

/**
 * Validação de array de ContentBlocks
 */
export function isValidContentBlockArray(value: unknown): value is ContentBlock[] {
  if (!Array.isArray(value)) return false
  return value.every(isValidContentBlock)
}

/**
 * Verifica se um valor é string não-vazia
 */
export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0
}

/**
 * Verifica se um valor é um object não-null
 */
export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

/**
 * Safe parser para MessageContent - retorna null se inválido
 */
export function safeParseMessageContent(value: unknown): MessageContent | null {
  if (!isValidMessageContent(value)) {
    return null
  }
  return value
}

/**
 * Safe parser para ContentBlock - retorna null se inválido
 */
export function safeParseContentBlock(value: unknown): ContentBlock | null {
  if (!isValidContentBlock(value)) {
    return null
  }
  return value
}

/**
 * Safe parser para StreamChunk - retorna null se inválido
 */
export function safeParseStreamChunk(value: unknown): StreamChunk | null {
  if (!isValidStreamChunk(value)) {
    return null
  }
  return value
}
