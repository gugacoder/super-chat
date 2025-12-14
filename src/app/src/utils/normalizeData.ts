/**
 * normalizeData - Funções para sanitização e normalização de dados
 * Garante que dados malformados sejam convertidos para estruturas válidas
 */

import { ArtifactMetadata, StreamChunk } from '@/types/streaming'
import { isValidStreamChunk } from './typeGuards'
import { logWarning } from './errorLogger'

/**
 * Valida se é um mimetype válido
 */
function isValidMimeType(value: string): value is ArtifactMetadata['mimetype'] {
  const validMimeTypes = [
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
  return validMimeTypes.includes(value)
}

/**
 * Normaliza ArtifactMetadata com valores padrão seguros
 */
export function normalizeArtifactMetadata(metadata: unknown): ArtifactMetadata {
  if (typeof metadata !== 'object' || metadata === null) {
    const fallback: ArtifactMetadata = {
      title: 'Artefato sem título',
      filename: 'artifact.txt',
      mimetype: 'text/plain',
      createdAt: new Date().toISOString()
    }

    logWarning('ArtifactMetadata inválido normalizado', {
      context: 'normalizeArtifactMetadata',
      additionalData: { original: metadata, normalized: fallback }
    })

    return fallback
  }

  const obj = metadata as Record<string, unknown>

  const normalized: ArtifactMetadata = {
    id: typeof obj.id === 'string' ? obj.id : undefined,
    title: typeof obj.title === 'string' ? obj.title : 'Artefato sem título',
    description: typeof obj.description === 'string' ? obj.description : undefined,
    filename: typeof obj.filename === 'string' ? obj.filename : 'artifact.txt',
    mimetype: typeof obj.mimetype === 'string' && isValidMimeType(obj.mimetype)
      ? obj.mimetype
      : 'text/plain',
    size: typeof obj.size === 'number' ? obj.size : undefined,
    createdAt: typeof obj.createdAt === 'string' ? obj.createdAt : new Date().toISOString()
  }

  return normalized
}

/**
 * Normaliza StreamChunk
 */
export function normalizeStreamChunk(chunk: unknown): StreamChunk {
  if (isValidStreamChunk(chunk)) {
    return chunk
  }

  // Fallback para chunk inválido
  const fallback: StreamChunk = {
    type: 'block',
    text: typeof chunk === 'string' ? chunk : ''
  }

  logWarning('StreamChunk inválido normalizado', {
    context: 'normalizeStreamChunk',
    additionalData: { original: chunk, normalized: fallback }
  })

  return fallback
}
