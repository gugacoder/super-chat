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
 */
export function extractTextFromContent(content: string): string {
  try {
    const parsed = JSON.parse(content)
    if (typeof parsed === 'object' && 'text' in parsed) {
      return parsed.text
    }
    return content
  } catch {
    return content
  }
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
