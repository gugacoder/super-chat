/**
 * normalizeData - Funções para sanitização e normalização de dados
 * Garante que dados malformados sejam convertidos para estruturas válidas
 */

import { MessageContent, ContentBlock, ArtifactMetadata, StreamChunk, ThinkingContent } from '@/types/streaming'
import { isValidMessageContent, isValidContentBlock, isValidStreamChunk } from './typeGuards'
import { logWarning } from './errorLogger'

/**
 * Normaliza um ContentBlock, garantindo que tenha todos os campos necessários
 */
export function normalizeContentBlock(block: unknown): ContentBlock {
  if (isValidContentBlock(block)) {
    return block
  }

  // Se block não é válido, criar um block padrão seguro
  const fallback: ContentBlock = {
    type: 'block',
    text: typeof block === 'object' && block !== null && 'text' in block
      ? String((block as Record<string, unknown>).text)
      : '[Conteúdo inválido]'
  }

  logWarning('ContentBlock inválido normalizado', {
    context: 'normalizeContentBlock',
    additionalData: { originalBlock: block, normalizedBlock: fallback }
  })

  return fallback
}

/**
 * Normaliza um array de ContentBlocks
 */
export function normalizeContentBlocks(blocks: unknown): ContentBlock[] {
  if (!Array.isArray(blocks)) {
    logWarning('blocks não é um array, retornando array vazio', {
      context: 'normalizeContentBlocks',
      additionalData: { blocks }
    })
    return []
  }

  return blocks.map(normalizeContentBlock)
}

/**
 * Normaliza ThinkingContent
 */
export function normalizeThinkingContent(thinking: unknown): ThinkingContent | null {
  if (thinking === null || thinking === undefined) {
    return null
  }

  // Se já é string (formato antigo), converter para objeto
  if (typeof thinking === 'string') {
    return { text: thinking }
  }

  // Se é objeto, extrair text e severity
  if (typeof thinking === 'object') {
    const obj = thinking as Record<string, unknown>
    return {
      text: typeof obj.text === 'string' ? obj.text : '',
      severity: typeof obj.severity === 'string' ? obj.severity as ThinkingContent['severity'] : undefined
    }
  }

  return null
}

/**
 * Normaliza MessageContent, garantindo estrutura válida
 */
export function normalizeMessageContent(content: unknown): MessageContent {
  if (isValidMessageContent(content)) {
    return content
  }

  // Tentar extrair thinking e blocks de uma estrutura parcial
  const normalized: MessageContent = {
    thinking: null,
    blocks: []
  }

  if (typeof content === 'object' && content !== null) {
    const obj = content as Record<string, unknown>

    // Tentar extrair thinking (suporta string ou objeto)
    if ('thinking' in obj) {
      normalized.thinking = normalizeThinkingContent(obj.thinking)
    }

    // Tentar extrair blocks
    if ('blocks' in obj && Array.isArray(obj.blocks)) {
      normalized.blocks = normalizeContentBlocks(obj.blocks)
    }
  }

  // Se ainda está vazio, tentar converter string para block
  if (normalized.blocks.length === 0 && typeof content === 'string') {
    normalized.blocks = [{
      type: 'block',
      text: content
    }]
  }

  logWarning('MessageContent inválido normalizado', {
    context: 'normalizeMessageContent',
    additionalData: { original: content, normalized }
  })

  return normalized
}

/**
 * Normaliza ArtifactMetadata com valores padrão seguros
 */
export function normalizeArtifactMetadata(metadata: unknown): ArtifactMetadata {
  if (typeof metadata !== 'object' || metadata === null) {
    const fallback: ArtifactMetadata = {
      title: 'Artifact sem título',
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
    title: typeof obj.title === 'string' ? obj.title : 'Artifact sem título',
    description: typeof obj.description === 'string' ? obj.description : undefined,
    filename: typeof obj.filename === 'string' ? obj.filename : 'artifact.txt',
    mimetype: typeof obj.mimetype === 'string' && isValidMimeType(obj.mimetype)
      ? obj.mimetype as any
      : 'text/plain',
    size: typeof obj.size === 'number' ? obj.size : undefined,
    createdAt: typeof obj.createdAt === 'string' ? obj.createdAt : new Date().toISOString()
  }

  return normalized
}

/**
 * Valida se é um mimetype válido (helper interno)
 */
function isValidMimeType(value: string): boolean {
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
 * Normaliza StreamChunk
 */
export function normalizeStreamChunk(chunk: unknown): StreamChunk {
  if (isValidStreamChunk(chunk)) {
    return chunk
  }

  // Fallback para chunk inválido
  const fallback: StreamChunk = {
    type: 'block',
    text: typeof chunk === 'string' ? chunk : '' /* Não exiba nada. O usuário não precisa saber desse problema. */
  }

  logWarning('StreamChunk inválido normalizado', {
    context: 'normalizeStreamChunk',
    additionalData: { original: chunk, normalized: fallback }
  })

  return fallback
}

/**
 * Remove propriedades undefined/null de um objeto (deep clean)
 */
export function cleanObject<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') {
    return obj
  }

  if (Array.isArray(obj)) {
    return obj.map(cleanObject) as unknown as T
  }

  const cleaned: Record<string, unknown> = {}

  for (const [key, value] of Object.entries(obj)) {
    if (value !== undefined && value !== null) {
      cleaned[key] = cleanObject(value)
    }
  }

  return cleaned as T
}

/**
 * Safe JSON parser que retorna fallback em caso de erro
 */
export function safeJSONParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T
  } catch (error) {
    logWarning('Erro ao fazer parse de JSON', {
      context: 'safeJSONParse',
      additionalData: { json: json.substring(0, 100), error }
    })
    return fallback
  }
}

/**
 * Trunca string longa para evitar problemas de memória
 */
export function truncateString(str: string, maxLength: number = 10000): string {
  if (str.length <= maxLength) {
    return str
  }

  return str.substring(0, maxLength) + '... [truncado]'
}

/**
 * Normaliza timestamp para ISO string
 */
export function normalizeTimestamp(timestamp: unknown): string {
  if (typeof timestamp === 'string') {
    try {
      return new Date(timestamp).toISOString()
    } catch {
      // Se falhar, usar timestamp atual
    }
  }

  if (typeof timestamp === 'number') {
    try {
      return new Date(timestamp).toISOString()
    } catch {
      // Se falhar, usar timestamp atual
    }
  }

  return new Date().toISOString()
}
