/**
 * typeGuards - Funções de validação de tipos em runtime
 * Previne erros ao validar estruturas de dados antes de usá-las
 */

import {
  EventSeverity,
  ArtifactMimeType,
  ArtifactMetadata,
  StreamChunk
} from '@/types/streaming'

/**
 * Valida se um valor é um EventSeverity válido
 */
function isValidEventSeverity(value: unknown): value is EventSeverity {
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
function isValidArtifactMimeType(value: unknown): value is ArtifactMimeType {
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
function isValidArtifactMetadata(value: unknown): value is ArtifactMetadata {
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
