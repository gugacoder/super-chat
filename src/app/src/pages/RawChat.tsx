/**
 * RawChat - Página de debug para visualizar streaming raw
 * Acesso: /dashboard/chat-raw
 * Não tem entrada no menu - só para debug
 */

import { useState, useRef, useEffect } from 'react'
import { Send, Trash2 } from 'lucide-react'

const BACKEND_STREAM_URL = '/api/chat/stream'

export function RawChat() {
  const [input, setInput] = useState('')
  const [rawOutput, setRawOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [sessionId] = useState(() => crypto.randomUUID())
  const outputRef = useRef<HTMLDivElement>(null)
  const abortControllerRef = useRef<AbortController | null>(null)

  // Auto-scroll
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [rawOutput])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const message = input.trim()
    setInput('')
    setIsLoading(true)
    abortControllerRef.current = new AbortController()

    // Marca visual da mensagem do usuário
    setRawOutput(prev => prev + `\n>>> ${message}\n`)

    try {
      const response = await fetch(BACKEND_STREAM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          sessionId,
          chatInput: message,
          model: 'analista'
        }),
        signal: abortControllerRef.current.signal
      })

      if (!response.ok) {
        setRawOutput(prev => prev + `[ERROR] ${response.status} ${response.statusText}\n`)
        return
      }

      const reader = response.body?.getReader()
      if (!reader) {
        setRawOutput(prev => prev + '[ERROR] Response body not readable\n')
        return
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
          if (!line.trim()) continue
          try {
            const event = JSON.parse(line)
            if (event.type === 'item' && event.content) {
              setRawOutput(prev => prev + event.content)
            }
          } catch {
            // não é JSON válido, ignora
          }
        }
      }


    } catch {
      // silencioso
    } finally {
      setIsLoading(false)
      abortControllerRef.current = null
    }
  }

  const handleCancel = () => {
    abortControllerRef.current?.abort()
  }

  const handleClear = () => {
    setRawOutput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="h-screen flex flex-col bg-gray-900 text-gray-100">
      {/* Header */}
      <div className="bg-gray-800 px-4 py-3 flex items-center justify-between border-b border-gray-700">
        <div>
          <h1 className="text-lg font-mono font-bold text-green-400">RAW CHAT DEBUG</h1>
          <p className="text-xs text-gray-500 font-mono">Session: {sessionId.slice(0, 8)}...</p>
        </div>
        <button
          onClick={handleClear}
          className="p-2 hover:bg-gray-700 rounded text-gray-400 hover:text-white"
          title="Limpar"
        >
          <Trash2 size={20} />
        </button>
      </div>

      {/* Output */}
      <div
        ref={outputRef}
        className="flex-1 overflow-auto p-4 font-mono text-sm whitespace-pre-wrap bg-gray-900"
      >
        {rawOutput ? rawOutput.split('\n').map((line, i) => (
          line.startsWith('>>>')
            ? <div key={i} className="text-cyan-400 bg-cyan-950/30 px-2 py-1 my-2 rounded border-l-2 border-cyan-500">{line}</div>
            : <span key={i}>{line}{'\n'}</span>
        )) : <span className="text-gray-600">Envie uma mensagem para ver o streaming raw...</span>}
      </div>

      {/* Input */}
      <div className="bg-gray-800 p-4 border-t border-gray-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Digite sua mensagem..."
            disabled={isLoading}
            className="flex-1 bg-gray-700 text-white px-4 py-2 rounded font-mono text-sm
                       border border-gray-600 focus:border-green-500 focus:outline-none
                       disabled:opacity-50"
          />
          <button
            onClick={isLoading ? handleCancel : handleSend}
            disabled={!isLoading && !input.trim()}
            className={`px-4 py-2 rounded font-mono text-sm font-bold
                       ${isLoading
                         ? 'bg-red-600 hover:bg-red-700 text-white'
                         : 'bg-green-600 hover:bg-green-700 text-white disabled:opacity-50 disabled:cursor-not-allowed'
                       }`}
          >
            {isLoading ? 'STOP' : <Send size={20} />}
          </button>
        </div>
      </div>
    </div>
  )
}
