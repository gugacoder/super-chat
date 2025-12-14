/**
 * n8n Chat Service - Streaming SSE para chat com IA
 * Consome rota backend /api/chat/stream que faz proxy para n8n
 */

import { StreamEvent } from '@/types/streaming'

const BACKEND_STREAM_URL = '/api/chat/stream'

/**
 * Normaliza espaçamento em markdown
 * Corrige casos como "###📊" → "### 📊"
 */
function normalizeMarkdownSpacing(text: string): string {
  // Adiciona espaço entre # (1 ou mais) e emoji
  return text.replace(/(#+)(\p{Emoji})/gu, '$1 $2')
}

/**
 * Stream de mensagens do chat usando fetch + ReadableStream
 * Retorna StreamEvent (envelope) que contém o conteúdo no campo 'content'
 * Implementa AsyncGenerator para consumo via for await
 */
export async function* streamChatCompletion(
  sessionId: string,
  chatInput: string,
  model: string,
  signal?: AbortSignal
): AsyncGenerator<StreamEvent, void, unknown> {
  try {
    const response = await fetch(BACKEND_STREAM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include', // Envia cookies automaticamente (incluindo token de auth)
      body: JSON.stringify({
        sessionId,
        chatInput,
        model
      }),
      signal
    })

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
            // Parse do envelope StreamEvent
            const event = JSON.parse(jsonStr) as StreamEvent
            // Ignora heartbeat pings (mantém conexão viva durante processamentos longos)
            if (event.type === 'ping') {
              continue
            }
            yield event
          } catch (e) {
            console.warn('Failed to parse SSE event:', line, e)
          }
        }
      }
    }
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      console.log('Stream aborted by user')
    } else {
      console.error('Streaming error:', error)
      throw error
    }
  }
}

/**
 * Valida se o conteúdo do evento é válido (não é undefined/empty)
 */
export function isValidContent(content: string | undefined): boolean {
  return content !== undefined && content !== 'undefined' && content.trim() !== ''
}

/**
 * Extrai StreamChunk do content de um StreamEvent
 * Suporta tanto JSON estruturado quanto texto puro
 * Texto puro é tratado como block de texto (streaming contínuo)
 *
 * Também lida com bug do servidor que envia {"content":"..."} ao invés de texto puro
 */
export function extractStreamChunk(content: string): any {
  // Se começa com { é provavelmente JSON estruturado
  if (content.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(content)

      // Bug do servidor: envia {"content":"..."} ou {"output":"..."} ao invés de texto puro
      // Desencapsular e tratar o conteúdo interno como block
      if (parsed.content !== undefined && !parsed.type) {
        return {
          type: 'block',
          text: normalizeMarkdownSpacing(parsed.content)
        }
      }

      // Também suporta {"output":"..."} (formato alternativo do n8n)
      if (parsed.output !== undefined && !parsed.type) {
        return {
          type: 'block',
          text: normalizeMarkdownSpacing(parsed.output)
        }
      }

      return parsed
    } catch (e) {
      // JSON inválido - tratar como texto
    }
  }

  // Texto puro ou JSON inválido - retorna como block
  return {
    type: 'block',
    text: normalizeMarkdownSpacing(content)
  }
}
