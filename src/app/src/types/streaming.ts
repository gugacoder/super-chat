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
 * Mantido para retrocompatibilidade com dados legados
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
 * Regex para detectar e extrair conteúdo de qualquer <details>
 * Versão simplificada em 3 partes para maior robustez
 */
const DETAILS_REGEX = /<details([^>]*)>([\s\S]*?)<\/details>/gi
const CLASS_REGEX = /class=["']([^"']+)["']/i
const SUMMARY_REGEX = /<summary([^>]*)>([\s\S]*?)<\/summary>/i

/**
 * Regex para detectar e extrair conteúdo de <thinking> (tag inválida enviada pelo servidor)
 * Tratamos como equivalente a <details class="thinking">
 */
const THINKING_TAG_REGEX = /<thinking>([\s\S]*?)<\/thinking>/gi

/**
 * Resultado do parsing de <details> com roteamento para thinking ou event
 */
export interface ParsedDetails {
  type: 'thinking' | 'event'  // Tipo de bloco a criar
  className: string            // Classe extraída (vazio se não houver)
  summary: string              // Conteúdo do <summary> (vazio se não houver)
  text: string                 // Conteúdo principal
  severity: EventSeverity      // Severity mapeada da classe
  remainingText: string        // Texto após o </details>
}

/**
 * Mapeia nome de classe para EventSeverity
 * Usado para determinar cor/ícone de eventos baseado na classe do <details>
 */
export function mapClassToSeverity(className: string): EventSeverity {
  if (!className) return 'default'

  const normalized = className.toLowerCase().trim()
  const severityMap: Record<string, EventSeverity> = {
    'thinking': 'default',
    'trace': 'trace',
    'info': 'information',
    'information': 'information',
    'highlight': 'highlight',
    'success': 'success',
    'warning': 'warning',
    'error': 'error',
    'critical': 'critical'
  }

  return severityMap[normalized] || 'default'
}

/**
 * Extrai e processa um bloco <thinking>...</thinking> (tag inválida do servidor)
 * Trata como equivalente a <details class="thinking">
 * Retorna ParsedDetails ou null se não encontrar
 */
export function parseThinkingTag(htmlText: string): ParsedDetails | null {
  // Reset regex lastIndex para garantir busca desde o início
  THINKING_TAG_REGEX.lastIndex = 0

  const match = THINKING_TAG_REGEX.exec(htmlText)
  if (!match) return null

  const content = match[1]?.trim() || ''
  if (!content) return null

  // Limpar tags HTML internas (p, ol, li, ul, strong, etc.) e extrair apenas o texto
  const cleanText = content
    .replace(/<[^>]+>/g, ' ')  // Remove todas as tags HTML
    .replace(/\s+/g, ' ')       // Normaliza espaços
    .trim()

  if (!cleanText) return null

  // Texto restante após remover o <thinking> completo
  const remainingText = htmlText.replace(match[0], '').trim()

  return {
    type: 'thinking',
    className: 'thinking',
    summary: '',
    text: cleanText,
    severity: 'default',
    remainingText
  }
}

/**
 * Extrai e processa um bloco <details> completo
 * Retorna ParsedDetails com type, className, summary, text e severity
 * Usa novo sistema de roteamento: thinking vs event
 */
export function parseDetailsBlock(htmlText: string): ParsedDetails | null {
  // Reset regex lastIndex para garantir busca desde o início
  DETAILS_REGEX.lastIndex = 0

  const match = DETAILS_REGEX.exec(htmlText)
  if (!match) return null

  const detailsAttrs = match[1] || ''
  const fullContent = match[2] || ''

  // Tentar extrair <summary> do conteúdo
  const summaryMatch = SUMMARY_REGEX.exec(fullContent)

  // Extrair classe (prioridade: summary > details)
  let className = ''
  if (summaryMatch) {
    const summaryAttrs = summaryMatch[1]
    const summaryClassMatch = CLASS_REGEX.exec(summaryAttrs)
    className = summaryClassMatch?.[1]?.trim() || ''
  }
  if (!className) {
    const detailsClassMatch = CLASS_REGEX.exec(detailsAttrs)
    className = detailsClassMatch?.[1]?.trim() || ''
  }

  // Extrair summary (removendo emojis comuns)
  const summaryText = summaryMatch?.[2]?.trim().replace(/^[💭⚠️✅❌🚨ℹ️⭐🔍]\s*/, '') || ''

  // Extrair conteúdo (removendo o <summary> se existir)
  let content = summaryMatch
    ? fullContent.replace(summaryMatch[0], '').trim()
    : fullContent.trim()

  // Remover emojis comuns do conteúdo também
  content = content.replace(/^[💭⚠️✅❌🚨ℹ️⭐🔍]\s*/, '')

  // Decidir qual texto usar (conteúdo ou summary se não houver conteúdo)
  const text = content || summaryText
  if (!text) return null

  // Texto restante após remover o <details> completo
  const remainingText = htmlText.replace(match[0], '').trim()

  // Determinar tipo e severity baseado na classe
  const isThinking = !className || className.toLowerCase() === 'thinking'
  const severity = mapClassToSeverity(className)

  return {
    type: isThinking ? 'thinking' : 'event',
    className,
    summary: isThinking ? '' : summaryText,  // Events usam summary, thinking não
    text,
    severity,
    remainingText
  }
}

/**
 * Verifica se o texto contém início de tag <details ou <thinking (para buffering)
 */
export function hasThinkingStart(text: string): boolean {
  return text.includes('<details') || text.includes('<thinking')
}

/**
 * Verifica se o texto termina com um prefixo potencial de <details ou <thinking
 * Usado para detectar fragmentação extrema como "<" ou "<d" ou "<det" ou "<th" etc
 */
export function endsWithPartialDetailsTag(text: string): boolean {
  const tags = ['<details', '<thinking']
  // Verificar se termina com qualquer prefixo de <details ou <thinking
  for (const tag of tags) {
    for (let i = 1; i <= tag.length; i++) {
      const prefix = tag.substring(0, i)
      if (text.endsWith(prefix)) {
        return true
      }
    }
  }
  return false
}

/**
 * Verifica se o texto contém fechamento de </details> ou </thinking>
 */
export function hasThinkingEnd(text: string): boolean {
  return text.includes('</details>') || text.includes('</thinking>')
}

/**
 * Gera um ID único para ThinkingBlock
 */
export function generateThinkingBlockId(): string {
  return `thinking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Processa texto e extrai todos os <details> e <thinking> como ThinkingBlocks ou EventBlocks
 * Usado para migrar conteúdo do histórico
 */
export function parseContentWithDetails(text: string): ContentBlock[] {
  const blocks: ContentBlock[] = []
  let remaining = text

  while (remaining) {
    // Encontrar próximo <details> ou <thinking> (o que vier primeiro)
    const detailsStart = remaining.indexOf('<details')
    const thinkingTagStart = remaining.indexOf('<thinking')

    // Determinar qual tag vem primeiro
    let tagStart = -1
    let isThinkingTag = false

    if (detailsStart === -1 && thinkingTagStart === -1) {
      // Não há mais tags, adicionar texto restante como bloco
      if (remaining.trim()) {
        blocks.push({ type: 'block', text: remaining })
      }
      break
    } else if (detailsStart === -1) {
      tagStart = thinkingTagStart
      isThinkingTag = true
    } else if (thinkingTagStart === -1) {
      tagStart = detailsStart
      isThinkingTag = false
    } else {
      // Ambas existem, usar a que vem primeiro
      if (thinkingTagStart < detailsStart) {
        tagStart = thinkingTagStart
        isThinkingTag = true
      } else {
        tagStart = detailsStart
        isThinkingTag = false
      }
    }

    // Texto antes da tag
    const beforeTag = remaining.substring(0, tagStart)
    if (beforeTag.trim()) {
      blocks.push({ type: 'block', text: beforeTag })
    }

    // Tentar parsear a tag
    const parsed = isThinkingTag
      ? parseThinkingTag(remaining.substring(tagStart))
      : parseDetailsBlock(remaining.substring(tagStart))

    if (!parsed) {
      // Tag incompleta ou malformada, adicionar resto como bloco
      if (remaining.substring(tagStart).trim()) {
        blocks.push({ type: 'block', text: remaining.substring(tagStart) })
      }
      break
    }

    // Rotear baseado no tipo
    if (parsed.type === 'thinking') {
      // ThinkingBlock
      blocks.push({
        type: 'thinking',
        text: '',
        thinkingBlock: {
          id: generateThinkingBlockId(),
          thoughts: [parsed.text],
          isActive: false, // Histórico = inativo
          severity: parsed.severity === 'default' ? undefined : parsed.severity
        }
      })
    } else {
      // EventBlock
      const eventText = parsed.summary
        ? `**${parsed.summary}**\n\n${parsed.text}`
        : parsed.text

      blocks.push({
        type: 'event',
        text: eventText,
        severity: parsed.severity
      })
    }

    remaining = parsed.remainingText
  }

  // Se não encontrou nenhum bloco, retornar texto original
  if (blocks.length === 0 && text.trim()) {
    return [{ type: 'block', text }]
  }

  return blocks
}
