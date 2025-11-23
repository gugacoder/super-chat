/**
 * n8n Chat Service - Streaming SSE para chat com IA
 * Consome rota backend /api/chat/stream que faz proxy para n8n
 */

import { StreamEvent } from '@/types/streaming'

const BACKEND_STREAM_URL = '/api/chat/stream'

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
            // Parse do envelope StreamEvent
            const event = JSON.parse(line) as StreamEvent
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
 * O content é uma string JSON que precisa ser parseada
 */
export function extractStreamChunk(content: string): any {
  try {
    return JSON.parse(content)
  } catch (e) {
    console.warn('Failed to parse stream chunk from content:', content, e)
    // Fallback: retorna como block de texto plano
    return {
      type: 'block',
      text: content
    }
  }
}
