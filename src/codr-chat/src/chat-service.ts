/**
 * Serviço de Chat com Streaming SSE
 * Baseado em src/app/src/services/n8nChatService.ts
 */

import { StreamEvent } from './types'

/**
 * Stream de mensagens do chat usando fetch + ReadableStream
 * Implementa AsyncGenerator para consumo via for await
 */
export async function* streamChatCompletion(
  apiUrl: string,
  sessionId: string,
  chatInput: string,
  model: string = 'assistente',
  signal?: AbortSignal
): AsyncGenerator<StreamEvent, void, unknown> {
  const streamUrl = `${apiUrl}/chat/completions`

  try {
    const response = await fetch(streamUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include', // Envia cookies automaticamente (http-only)
      body: JSON.stringify({
        sessionId,
        chatInput,
        model
      }),
      signal
    })

    // Tratar 401 - não autorizado
    if (response.status === 401) {
      throw new UnauthorizedError('Sessão expirada ou não autenticado')
    }

    if (!response.ok) {
      throw new Error(`Stream error: ${response.status} ${response.statusText}`)
    }

    const reader = response.body?.getReader()
    if (!reader) {
      throw new Error('Response body is not readable')
    }

    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''

      for (const line of lines) {
        if (line.trim()) {
          try {
            // SSE format: "data: {...}" - remove prefix if present
            const jsonStr = line.startsWith('data: ') ? line.slice(6) : line
            const event = JSON.parse(jsonStr) as StreamEvent
            // Ignora heartbeat pings
            if (event.type === 'ping') {
              continue
            }
            yield event
          } catch (e) {
            console.warn('[codr-chat] Failed to parse SSE event:', line, e)
          }
        }
      }
    }
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      console.log('[codr-chat] Stream aborted by user')
    } else {
      throw error
    }
  }
}

/**
 * Erro customizado para 401
 */
export class UnauthorizedError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'UnauthorizedError'
  }
}

/**
 * Extrai texto do content de um StreamEvent
 *
 * O servidor pode enviar content em diferentes formatos:
 * - String pura: "texto"
 * - JSON com output: {"output": "texto"}  (formato n8n)
 * - JSON com text: {"text": "texto", "type": "block"}
 */
export function extractTextFromContent(content: string): string {
  // Content vazio
  if (!content) return ''

  try {
    const parsed = JSON.parse(content)
    if (typeof parsed === 'object') {
      // Formato n8n: {"output": "..."}
      if ('output' in parsed && typeof parsed.output === 'string') {
        return parsed.output
      }
      // Formato alternativo: {"text": "...", "type": "..."}
      if ('text' in parsed && typeof parsed.text === 'string') {
        return parsed.text
      }
    }
    // Se não conseguiu extrair, retorna o content original
    return content
  } catch {
    // Não é JSON, retorna como string pura
    return content
  }
}

/**
 * Corrige callouts concatenados (padrão Obsidian)
 *
 * O servidor envia callouts separados por apenas uma quebra de linha:
 *   "> [!info]\n> texto\n> [!warning]\n> outro"
 *
 * Mas o Markdown precisa de duas quebras (parágrafo) para renderizar como blocos separados:
 *   "> [!info]\n> texto\n\n> [!warning]\n> outro"
 *
 * Isso ocorre porque são processos diferentes emitindo mensagens sem conhecimento um do outro.
 */
export function fixCallouts(text: string): string {
  // Regex: encontra \n seguido de "> [!" (callout após quebra simples)
  // Substitui por \n\n> [! (adiciona quebra extra para separar os blocos)
  return text.replace(/\n(> \[!)/g, '\n\n$1')
}

/**
 * Gera UUID v4 simples para sessionId
 */
export function generateSessionId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0
    const v = c === 'x' ? r : (r & 0x3 | 0x8)
    return v.toString(16)
  })
}

/**
 * Regex para detectar e extrair conteúdo de <details class="thinking">
 */
const THINKING_DETAILS_REGEX = /<details[^>]*class="thinking"[^>]*>\s*<summary>[^<]*<\/summary>\s*([\s\S]*?)\s*<\/details>/g

/**
 * Resultado do parsing de thinking
 */
export interface ParsedThinking {
  isThinking: boolean
  text: string
  remainingText: string
}

/**
 * Extrai texto de um bloco <details class="thinking">
 */
export function parseThinkingBlock(text: string): ParsedThinking | null {
  THINKING_DETAILS_REGEX.lastIndex = 0
  const match = THINKING_DETAILS_REGEX.exec(text)
  if (!match) return null

  return {
    isThinking: true,
    text: match[1].trim(),
    remainingText: text.replace(match[0], '').trim()
  }
}

/**
 * Verifica se o texto contém início de <details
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
 * Gera ID único para ThinkingBlock
 */
export function generateThinkingBlockId(): string {
  return `thinking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}
