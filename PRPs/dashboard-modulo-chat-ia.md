# PRP — Módulo Chat com IA: Insights e Análise Conversacional

## Declaração do Problema

**Objetivo em uma linha:**
Implementar o módulo Chat com IA na rota `/dashboard/chat` com interface conversacional para análise de dados em linguagem natural, insights proativos e geração de gráficos sob demanda.

**Escopo:**
- Interface de chat conversacional na rota `/dashboard/chat`
- Componentes: ChatMessage (user/assistant), ChatInput (textarea expansível), ChatHistory, SuggestedQuestions, ChatDataDisplay
- 2 tipos de mensagens: Perguntas do usuário + Insights proativos da IA (gerados automaticamente)
- Histórico de conversas persistido em localStorage
- Sugestões de perguntas estratégicas clicáveis (ex: "Por que taxa de no-show subiu?")
- Respostas da IA incluem dados formatados: números, porcentagens, listas, tabelas
- Auto-scroll para última mensagem (especialmente importante durante streaming)
- Dados mockados inicialmente (respostas pré-definidas)
- Preparado para integração futura com OpenAI API

**Restrições:**
- Sem backend real inicialmente (mock IA responses baseado em pattern matching)
- Usar stack existente: React + TypeScript + Tailwind + lucide-react
- OpenAI API key opcional (implementar proxy backend quando necessário)
- Não implementar streaming real (simular com setTimeout)

**Premissas:**
- React Router configurado
- Service de dados mockados das soluções disponível (dashboardData, notificações)
- Componentes de visualização (Recharts) disponíveis se necessário incluir gráficos na resposta
- localStorage disponível para persistência

**Critérios de sucesso:**
- Interface de chat funcional com input e histórico de mensagens
- IA responde perguntas sobre métricas (ex: "Quantos candidatos esta semana?" → "142 candidatos")
- Insights proativos aparecem no início da sessão (ex: "Taxa de no-show subiu 30% esta semana")
- Sugestões de perguntas clicáveis aceleram interação
- Histórico persiste entre sessões (localStorage)
- Auto-scroll funciona ao adicionar mensagens
- Respostas formatadas com markdown (negrito, listas, tabelas)
- Dark mode completo
- Performance: renderizar 50+ mensagens < 500ms

**Entregáveis:**
1. Página `ChatPage.tsx` em `/dashboard/chat`
2. Componentes: `ChatMessage`, `ChatInput`, `ChatHistory`, `SuggestedQuestions`, `InsightsPanel`
3. Service mockado: `src/services/mockChatAI.ts` (pattern matching para respostas)
4. Context: `ChatContext` para gerenciar conversas
5. Hook: `useChat`
6. Integração com dados mockados das soluções
7. Persistência em localStorage

---

## Artefatos e Convenções do Projeto

| Caminho | Tipo | Relevância | Notas |
|---------|------|------------|-------|
| `src/dashboard/src/app/App.tsx` | Rotas | Alta | Adicionar rota `/dashboard/chat` |
| `src/dashboard/src/services/mockDashboardData.ts` | Service | **Crítica** | Usar dados mockados para responder perguntas |
| `src/dashboard/src/services/mockNotifications.ts` | Service | Média | Fonte de insights proativos |
| `src/dashboard/src/contexts/ThemeContext.tsx` | Context | Alta | Padrão de Context API para ChatContext |
| `src/dashboard/src/components/MarkdownContent.tsx` | Component | Alta | Reutilizar para renderizar respostas markdown da IA |
| `src/dashboard/tailwind.config.js` | Config | Alta | Dark mode, cores configuradas |
| `docs/atlas/projeto/Plataforma de Gestão para o CiaPrime.md` | Docs | **Crítica** | Especificação módulo Chat (linhas 119-181) |
| `src/dashboard/src/pages/PlataformaDeGestaoParaOCiaPrime.tsx` | Referência | Alta | Mockups de chat (linhas 156-210) |
| `CLAUDE.md` | Convenções | Média | Padrões do projeto |

---

## Exemplos Aplicáveis

| Caminho | Aspecto | Notas de Reutilização |
|---------|---------|----------------------|
| `src/dashboard/src/contexts/ThemeContext.tsx` | Context API pattern | Template para ChatContext |
| `src/dashboard/src/contexts/NotificationContext.tsx` | Context com Provider e hook | **Pattern de estado global aplicável** |
| `src/dashboard/src/components/MarkdownContent.tsx` | Renderização markdown | Reutilizar para formatar respostas da IA |
| `PRPs/dashboard-modulo-notificacoes.md` | Context + Provider pattern | Estrutura similar para ChatContext |

---

## Fontes Externas

| Título | URL | Publicador | Principal Aprendizado | Aplicabilidade |
|--------|-----|------------|----------------------|----------------|
| Automatic Scrolling for Chat App in 1 Line of Code | https://dev.to/deepcodes/automatic-scrolling-for-chat-app-in-1-line-of-code-react-hook-3lm1 | DEV Community | useRef + useEffect, scrollIntoView({ behavior: 'smooth' }), custom hook useScrollToBottom | **Crítica** - auto-scroll essencial |
| Full-Stack React.js AI Chat with OpenAI API | https://www.robinwieruch.de/react-ai-chat/ | Robin Wieruch | Pattern completo: API routes, streaming, chat history, message types | **Alta** - arquitetura de referência |
| Integrating OpenAI API with React Application | https://dev.to/jehnz/integrating-openai-api-with-a-react-application-3378 | DEV Community | Nunca hardcode API keys, usar backend proxy, env variables, axios pattern | **Alta** - segurança e futuro |
| NLUX OpenAI React | https://www.npmjs.com/package/@nlux/openai-react | NLUX | Biblioteca pronta para chat AI, composable primitives, pre-built UI | **Média** - alternativa se quiser lib pronta |
| Streaming Chat Scroll to Bottom with React | https://davelage.com/posts/chat-scroll-react/ | Dave Lage | Auto-scroll durante streaming: watch value, update ref, scrollIntoView on change | **Alta** - streaming scroll pattern |
| React Chat Template Tailwind | https://purecode.ai/components/tailwind/chat-ui | PureCode AI | Chat bubbles, message threads, avatars, timestamps, dark mode ready | **Média** - componentes UI de referência |

---

## Plano Passo a Passo

### 1. Criar Tipos TypeScript para Chat
**Propósito:** Definir interfaces para mensagens e conversas
**Entradas:** Especificação de campos
**Saída:** `src/types/chat.ts` com interfaces: Message, MessageRole, Conversation, ChatContextType
**Verificação:** Types compilam, enums exportados

### 2. Implementar Service de IA Mockada
**Propósito:** Gerar respostas baseadas em pattern matching
**Entradas:** Pergunta do usuário (string)
**Saída:** `src/services/mockChatAI.ts` com função `generateAIResponse(question: string): string`, padrões de perguntas (regex), insights proativos
**Verificação:** Função retorna respostas relevantes para perguntas conhecidas, fallback para perguntas desconhecidas

### 3. Criar ChatContext e Provider
**Propósito:** Estado global de conversas
**Entradas:** Messages array, localStorage
**Saída:** `src/contexts/ChatContext.tsx` com state: messages[], isLoading, actions: sendMessage, clearHistory, loadHistory
**Verificação:** Provider envolve App, context acessível, localStorage persiste mensagens

### 4. Criar Hook useChat
**Propósito:** Simplificar acesso ao context
**Entradas:** ChatContext
**Saída:** `src/hooks/useChat.ts` exportando `useChat()` hook
**Verificação:** Hook retorna { messages, sendMessage, isLoading, clearHistory }

### 5. Implementar ChatMessage Component
**Propósito:** Renderizar mensagem individual (user ou assistant)
**Entradas:** Message object (role, content, timestamp)
**Saída:** `src/components/chat/ChatMessage.tsx` com bubble style, alinhamento por role (user: right, assistant: left), avatar/ícone, timestamp, markdown rendering
**Verificação:** Renderiza ambos roles, markdown funciona (negrito, listas), dark mode aplicado

### 6. Implementar ChatInput Component
**Propósito:** Textarea expansível para enviar mensagens
**Entradas:** onSend callback
**Saída:** `src/components/chat/ChatInput.tsx` com textarea auto-resize, botão enviar (disabled se vazio ou loading), shortcut Enter (sem Shift), clear após envio
**Verificação:** Textarea expande ao digitar, Enter envia, Shift+Enter quebra linha, botão desabilitado quando loading

### 7. Implementar ChatHistory Component
**Propósito:** Lista de mensagens com auto-scroll
**Entradas:** messages array
**Saída:** `src/components/chat/ChatHistory.tsx` com map de ChatMessage, useRef para container, useEffect para auto-scroll, loading indicator (3 dots)
**Verificação:** Auto-scroll funciona ao adicionar mensagem, scroll manual funciona, loading indicator aparece

### 8. Implementar SuggestedQuestions Component
**Propósito:** Botões clicáveis com perguntas estratégicas
**Entradas:** Lista de sugestões
**Saída:** `src/components/chat/SuggestedQuestions.tsx` com grid de botões, onClick envia pergunta ao chat
**Verificação:** Clicar em sugestão adiciona mensagem ao chat automaticamente

### 9. Implementar InsightsPanel Component (Opcional)
**Propósito:** Painel lateral com insights proativos destacados
**Entradas:** Insights gerados pela IA
**Saída:** `src/components/chat/InsightsPanel.tsx` com cards de insights, ícones de alerta, CTA para fazer pergunta relacionada
**Verificação:** Insights aparecem, clicar navega para chat ou abre pergunta

### 10. Criar Página ChatPage
**Propósito:** Página principal do módulo
**Entradas:** Componentes implementados
**Saída:** `src/pages/Dashboard/ChatPage.tsx` com layout 2 colunas (chat history + input à esquerda, sugestões à direita no desktop, mobile: apenas chat), header com título e botão "Limpar conversa"
**Verificação:** Layout responsivo, componentes integrados, botão limpar funciona

### 11. Implementar Lógica de Resposta Mockada
**Propósito:** Pattern matching para perguntas comuns
**Entradas:** Pergunta do usuário
**Saída:** Lógica em mockChatAI.ts: regex patterns (ex: /quantos candidatos/i → buscar dados mocakdos), respostas estruturadas, fallback genérico
**Verificação:** Perguntas conhecidas retornam dados corretos, perguntas desconhecidas retornam "Não tenho essa informação ainda"

### 12. Implementar Persistência em localStorage
**Propósito:** Salvar e recuperar histórico
**Entradas:** messages array
**Saída:** Funções em ChatContext: saveToLocalStorage, loadFromLocalStorage, chave `chatHistory`
**Verificação:** Recarregar página mantém histórico, limpar histórico remove do localStorage

### 13. Implementar Insights Proativos
**Propósito:** IA sugere perguntas ao abrir chat
**Entradas:** Dados mockados das soluções
**Saída:** Função `generateProactiveInsights()` em mockChatAI.ts, adicionar como primeira mensagem assistant se histórico vazio
**Verificação:** Ao abrir chat pela primeira vez, IA envia insight (ex: "Taxa de no-show subiu 30%. Quer saber por quê?")

### 14. Aplicar Dark Mode e Polimento
**Propósito:** Tema escuro e ajustes finais
**Entradas:** Todos componentes
**Saída:** Classes dark: aplicadas, transições, ajustes de contraste
**Verificação:** Dark mode funciona em todos componentes de chat

---

## Requisitos

### Funcionais

**RF01** - Interface de chat exibe histórico de mensagens (user à direita, assistant à esquerda)
**RF02** - ChatInput permite enviar mensagem via botão ou Enter (Shift+Enter quebra linha)
**RF03** - IA responde perguntas sobre métricas das soluções (ex: "Quantos relatórios foram enviados hoje?" → "285 de 300 esperados")
**RF04** - Sugestões de perguntas clicáveis aceleram interação (ex: "Por que taxa de no-show subiu?")
**RF05** - Insights proativos aparecem automaticamente ao abrir chat (se histórico vazio ou periodicamente)
**RF06** - Respostas da IA incluem markdown formatado (negrito, listas, tabelas quando relevante)
**RF07** - Histórico de conversas persiste em localStorage entre sessões
**RF08** - Botão "Limpar conversa" remove histórico (com confirmação)
**RF09** - Auto-scroll para última mensagem ao adicionar nova
**RF10** - Loading indicator (3 dots) enquanto IA está "pensando"
**RF11** - Empty state quando não há mensagens (sugestões iniciais visíveis)
**RF12** - Respostas incluem dados numéricos atualizados dos mockados

### Não Funcionais

**RNF01** - Performance: Renderizar 50+ mensagens em < 500ms
**RNF02** - Responsividade: Layout funcional em mobile (chat full-width, sugestões embaixo), tablet, desktop (2 colunas)
**RNF03** - Acessibilidade: Textarea com label, botões com aria-labels, navegação por teclado
**RNF04** - Dark Mode: Suporte completo com bubbles contrastantes
**RNF05** - UX: Auto-scroll não interrompe se usuário scrollou manualmente para cima (detectar posição)
**RNF06** - Extensibilidade: Preparado para trocar mock por OpenAI API (abstração de service)
**RNF07** - Manutenibilidade: Context API bem estruturado, componentes desacoplados

---

## Notas de Implementação

### Estrutura de Diretórios

```
src/dashboard/src/
├── pages/
│   └── Dashboard/
│       └── ChatPage.tsx
├── components/
│   └── chat/
│       ├── ChatMessage.tsx
│       ├── ChatInput.tsx
│       ├── ChatHistory.tsx
│       ├── SuggestedQuestions.tsx
│       ├── InsightsPanel.tsx
│       └── README.md
├── contexts/
│   └── ChatContext.tsx
├── hooks/
│   ├── useChat.ts
│   └── useAutoScroll.ts
├── services/
│   └── mockChatAI.ts
└── types/
    └── chat.ts
```

### TypeScript Types

```typescript
// src/types/chat.ts

export type MessageRole = 'user' | 'assistant'

export interface Message {
  id: string
  role: MessageRole
  content: string
  timestamp: Date
}

export interface Conversation {
  id: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

export interface ChatContextType {
  messages: Message[]
  isLoading: boolean
  sendMessage: (content: string) => Promise<void>
  clearHistory: () => void
  loadHistory: () => void
}

export interface ProactiveInsight {
  message: string
  suggestedQuestion?: string
}
```

### Mock Chat AI Service

```typescript
// src/services/mockChatAI.ts

import { getRecruitmentMetrics, getReportsMetrics, getOperationMetrics } from './mockDashboardData'

const QUESTION_PATTERNS = [
  {
    regex: /quantos? candidatos?|currículos?/i,
    handler: () => {
      const data = getRecruitmentMetrics('semana')
      return `Foram **${data.curriculosHoje} candidatos** que se inscreveram esta semana. Isso representa um aumento em relação à semana anterior.`
    }
  },
  {
    regex: /relatórios?.*enviados?|quantos? relatórios?/i,
    handler: () => {
      const data = getReportsMetrics('hoje')
      return `Hoje foram enviados **${data.enviadosHoje} de ${data.totalEsperados} relatórios** esperados. A taxa de aprovação automática está em **${data.aprovacaoAutomatica}%**. ${data.aguardandoRevisao} relatórios aguardam revisão humana.`
    }
  },
  {
    regex: /guardiões?.*ativos?|quantos? guardiões?/i,
    handler: () => {
      const data = getOperationMetrics()
      return `No momento temos **${data.guardioesAtivos} guardiões ativos** cuidando de **${data.assistidosAtivos} assistidos**. Há **${data.escalasHoje} escalas** programadas para hoje.`
    }
  },
  {
    regex: /taxa.*conversão|conversão/i,
    handler: () => {
      const data = getRecruitmentMetrics('semana')
      return `A taxa de conversão está em **${data.taxaConversao}%** esta semana. Isso significa que de cada 100 candidatos, ${data.taxaConversao} chegam até a entrevista.`
    }
  },
  {
    regex: /no-show|não compareceram|faltaram/i,
    handler: () => {
      return `A taxa de no-show subiu de **25% para 32%** esta semana. Principais causas identificadas:\n\n1. **Lembretes não enviados** (falha no sistema) - 12 das 15 faltas\n2. **Chuva forte segunda-feira** - entrevistas presenciais tiveram 40% de falta\n3. **Horários 15h-17h** - sempre apresentam +25% de falta\n\n💡 **Recomendação:** Aumentar frequência de lembretes e evitar horários de pico de falta.`
    }
  },
  {
    regex: /em risco|perder prêmio/i,
    handler: () => {
      const data = getOperationMetrics()
      return `Atualmente **${data.emRisco} guardiões** estão em risco de perder o prêmio mensal por não baterem o ponto no horário. A maioria está no nível vermelho (falhas recorrentes).`
    }
  }
]

const FALLBACK_RESPONSE = "Desculpe, ainda não tenho essa informação. Posso ajudar com dados sobre candidatos, relatórios, guardiões ou métricas operacionais. 📊"

export function generateAIResponse(question: string): string {
  const normalizedQuestion = question.toLowerCase().trim()

  for (const pattern of QUESTION_PATTERNS) {
    if (pattern.regex.test(normalizedQuestion)) {
      return pattern.handler()
    }
  }

  return FALLBACK_RESPONSE
}

export function generateProactiveInsights(): ProactiveInsight[] {
  return [
    {
      message: "Bom dia! 👋 Alguns insights de hoje:\n\n📈 Recrutamento está **30% acima** da média mensal\n⚠️ Taxa de no-show subiu de **25% para 32%** esta semana\n✅ Satisfação com relatórios: **8.9/10** (recorde!)",
      suggestedQuestion: "Por que a taxa de no-show aumentou?"
    }
  ]
}

export const SUGGESTED_QUESTIONS = [
  "Quantos candidatos se inscreveram esta semana?",
  "Qual a taxa de conversão atual?",
  "Por que a taxa de no-show subiu?",
  "Quantos relatórios foram enviados hoje?",
  "Quantos guardiões estão em risco?",
  "Qual guardião tem melhor NPS?"
]
```

### ChatContext Pattern

```typescript
// src/contexts/ChatContext.tsx

import React, { createContext, useState, useEffect, ReactNode } from 'react'
import { Message, ChatContextType } from '@/types/chat'
import { generateAIResponse, generateProactiveInsights } from '@/services/mockChatAI'

export const ChatContext = createContext<ChatContextType | undefined>(undefined)

const STORAGE_KEY = 'chatHistory'

interface Props {
  children: ReactNode
}

export function ChatProvider({ children }: Props) {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    loadHistory()
  }, [])

  useEffect(() => {
    saveToLocalStorage()
  }, [messages])

  const loadHistory = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        setMessages(parsed.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) })))
      } else {
        // Se vazio, adicionar insight proativo
        const insights = generateProactiveInsights()
        if (insights.length > 0) {
          addMessage('assistant', insights[0].message)
        }
      }
    } catch (error) {
      console.error('Error loading chat history:', error)
    }
  }

  const saveToLocalStorage = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    } catch (error) {
      console.error('Error saving chat history:', error)
    }
  }

  const clearHistory = () => {
    setMessages([])
    localStorage.removeItem(STORAGE_KEY)
  }

  const addMessage = (role: 'user' | 'assistant', content: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}-${Math.random()}`,
      role,
      content,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, newMessage])
  }

  const sendMessage = async (content: string) => {
    if (!content.trim()) return

    // Adicionar mensagem do usuário
    addMessage('user', content)

    // Simular delay de "pensamento"
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000)) // 1-2s

    // Gerar resposta da IA
    const aiResponse = generateAIResponse(content)
    addMessage('assistant', aiResponse)

    setIsLoading(false)
  }

  return (
    <ChatContext.Provider value={{
      messages,
      isLoading,
      sendMessage,
      clearHistory,
      loadHistory
    }}>
      {children}
    </ChatContext.Provider>
  )
}
```

### ChatMessage Component

```typescript
// src/components/chat/ChatMessage.tsx

import { Message } from '@/types/chat'
import { User, Bot } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

interface Props {
  message: Message
}

export function ChatMessage({ message }: Props) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex gap-3 mb-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isUser
          ? 'bg-primary text-white'
          : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300'
      }`}>
        {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
      </div>

      {/* Message Bubble */}
      <div className={`flex-1 max-w-[70%] ${isUser ? 'text-right' : 'text-left'}`}>
        <div className={`inline-block rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-primary text-white rounded-tr-sm'
            : 'bg-gray-100 dark:bg-slate-800 text-gray-900 dark:text-slate-100 rounded-tl-sm'
        }`}>
          <ReactMarkdown
            className="prose prose-sm dark:prose-invert max-w-none
                       prose-p:my-1 prose-ul:my-1 prose-ol:my-1
                       prose-strong:text-inherit prose-strong:font-bold"
          >
            {message.content}
          </ReactMarkdown>
        </div>

        {/* Timestamp */}
        <p className="text-xs text-gray-500 dark:text-slate-400 mt-1 px-1">
          {formatTimestamp(message.timestamp)}
        </p>
      </div>
    </div>
  )
}

function formatTimestamp(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)

  if (minutes < 1) return 'Agora'
  if (minutes < 60) return `${minutes}min atrás`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h atrás`

  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
}
```

### Auto-Scroll Hook

```typescript
// src/hooks/useAutoScroll.ts

import { useRef, useEffect } from 'react'

export function useAutoScroll<T>(dependency: T) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
    }
  }, [dependency])

  return ref
}
```

### ChatHistory with Auto-Scroll

```typescript
// src/components/chat/ChatHistory.tsx

import { Message } from '@/types/chat'
import { ChatMessage } from './ChatMessage'
import { useAutoScroll } from '@/hooks/useAutoScroll'

interface Props {
  messages: Message[]
  isLoading: boolean
}

export function ChatHistory({ messages, isLoading }: Props) {
  const scrollRef = useAutoScroll(messages.length)

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.map(message => (
        <ChatMessage key={message.id} message={message} />
      ))}

      {isLoading && (
        <div className="flex gap-3">
          <div className="w-8 h-8 bg-gray-200 dark:bg-slate-700 rounded-full flex items-center justify-center">
            <span className="text-xs">🤖</span>
          </div>
          <div className="bg-gray-100 dark:bg-slate-800 rounded-2xl px-4 py-3 rounded-tl-sm">
            <div className="flex gap-1">
              <span className="w-2 h-2 bg-gray-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-2 h-2 bg-gray-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-2 h-2 bg-gray-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          </div>
        </div>
      )}

      {/* Scroll anchor */}
      <div ref={scrollRef} />
    </div>
  )
}
```

### ChatInput Component

```typescript
// src/components/chat/ChatInput.tsx

import { useState, KeyboardEvent } from 'react'
import { Send } from 'lucide-react'

interface Props {
  onSend: (message: string) => void
  isDisabled: boolean
}

export function ChatInput({ onSend, isDisabled }: Props) {
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (input.trim() && !isDisabled) {
      onSend(input)
      setInput('')
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="border-t border-gray-200 dark:border-slate-700 p-4 bg-white dark:bg-slate-800">
      <div className="flex gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Digite sua pergunta... (Enter para enviar, Shift+Enter para nova linha)"
          disabled={isDisabled}
          className="flex-1 resize-none border border-gray-300 dark:border-slate-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:border-primary bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100 disabled:opacity-50"
          rows={1}
          style={{ minHeight: '42px', maxHeight: '120px' }}
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isDisabled}
          className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-semibold"
        >
          <Send className="w-4 h-4" />
          Enviar
        </button>
      </div>
      <p className="text-xs text-gray-500 dark:text-slate-400 mt-2">
        Pressione Enter para enviar, Shift+Enter para nova linha
      </p>
    </div>
  )
}
```

### Gotchas

1. **localStorage e SSR:** Se usar Next.js no futuro, localStorage causa erro no server-side. Verificar `typeof window !== 'undefined'`.

2. **Auto-Scroll User Experience:** Se usuário scrollou manualmente para cima (ler mensagens antigas), não deve auto-scroll ao chegar nova mensagem. Detectar posição do scroll antes de aplicar.

3. **Markdown XSS:** Sempre sanitizar markdown se vier de API externa. Com ReactMarkdown, é seguro por padrão.

4. **Textarea Auto-Resize:** CSS `resize-none` + controlar height via JavaScript ou usar biblioteca como `react-textarea-autosize`.

5. **OpenAI API Keys:** Nunca hardcode. Usar variáveis de ambiente (`VITE_OPENAI_API_KEY`) e backend proxy em produção.

6. **Message IDs:** Usar timestamp + random para garantir unicidade mesmo com múltiplas mensagens rápidas.

---

## Testes e Aceitação

### Casos de Teste

**TC01 - Enviar mensagem adiciona ao histórico**
- **Entrada:** Digite "Quantos candidatos esta semana?" e pressione Enter
- **Saída esperada:** Mensagem do user aparece à direita, seguida de loading (3 dots), então resposta da IA à esquerda
- **Verificação:** Ambas mensagens visíveis, resposta contém número correto (142)

**TC02 - Perguntas com pattern matching funcionam**
- **Entrada:** "Quantos relatórios foram enviados hoje?"
- **Saída esperada:** IA responde "Hoje foram enviados **285 de 300 relatórios**..."
- **Verificação:** Resposta contém dados mockados corretos

**TC03 - Pergunta desconhecida retorna fallback**
- **Entrada:** "Qual a previsão do tempo?"
- **Saída esperada:** IA responde "Desculpe, ainda não tenho essa informação..."
- **Verificação:** Mensagem de fallback aparece

**TC04 - Sugestões clicáveis funcionam**
- **Entrada:** Clicar em botão "Por que a taxa de no-show subiu?"
- **Saída esperada:** Pergunta adicionada como mensagem user, IA responde automaticamente
- **Verificação:** Fluxo completo funciona como se usuário tivesse digitado

**TC05 - Auto-scroll funciona**
- **Entrada:** Enviar 10 mensagens rapidamente
- **Saída esperada:** Scroll desce automaticamente para última mensagem
- **Verificação:** Última mensagem sempre visível

**TC06 - Histórico persiste em localStorage**
- **Entrada:** Enviar 3 mensagens, recarregar página
- **Saída esperada:** 3 mensagens ainda visíveis após reload
- **Verificação:** localStorage contém array de mensagens

**TC07 - Limpar histórico funciona**
- **Entrada:** Clicar botão "Limpar conversa", confirmar
- **Saída esperada:** Todas mensagens removidas, localStorage vazio, insight proativo reaparece
- **Verificação:** Chat resetado, storage limpo

**TC08 - Insight proativo aparece em novo chat**
- **Entrada:** Limpar histórico ou primeira vez
- **Saída esperada:** IA envia mensagem com insights do dia
- **Verificação:** Primeira mensagem é do assistant com insights

**TC09 - Markdown renderiza corretamente**
- **Entrada:** IA responde com **negrito**, listas, números
- **Saída esperada:** Formatação aplicada (negrito visível, listas com bullets)
- **Verificação:** Markdown parser funciona

**TC10 - Dark mode aplicado**
- **Entrada:** Toggle dark mode
- **Saída esperada:** Bubbles invertem cores, texto legível, contraste adequado
- **Verificação:** User bubble permanece com cor primary, assistant adapta

### Critérios de Aceitação

✅ **Essenciais:**
1. Chat funcional com input e histórico de mensagens
2. IA responde perguntas conhecidas com dados mockados corretos
3. Pattern matching funciona para 5+ tipos de perguntas
4. Histórico persiste em localStorage
5. Auto-scroll funciona ao adicionar mensagens

✅ **Desejáveis:**
6. Sugestões clicáveis aceleram interação
7. Insights proativos aparecem em novo chat
8. Markdown renderiza corretamente (negrito, listas)
9. Loading indicator (3 dots) durante "pensamento"
10. Dark mode completo e polido

### Comandos Reproduzíveis

```bash
# 1. Desenvolvimento
cd src/dashboard
npm run dev

# 2. Acessar chat
# http://localhost:5173/dashboard/chat

# 3. Testar perguntas
# Digite: "Quantos candidatos esta semana?"
# Verificar resposta: "142 candidatos"

# 4. Testar sugestões
# Clicar em botão de sugestão
# Verificar que pergunta é enviada automaticamente

# 5. Testar persistência
# Enviar 3 mensagens
# Recarregar página (F5)
# Verificar que mensagens ainda aparecem

# 6. Testar limpar histórico
# Clicar "Limpar conversa", confirmar
# Verificar que chat resetou

# 7. Testar dark mode
# Toggle tema
# Verificar bubbles contrastam

# 8. Testar responsividade
# DevTools → Device Toolbar → iPhone SE (375px)
# Verificar layout adapta (chat full-width)

# 9. Inspecionar localStorage
# DevTools → Application → Local Storage
# Verificar chave "chatHistory" existe e contém messages

# 10. Build
npm run build
npm run preview
```

---

## Riscos e Plano de Rollback

### Riscos

1. **R01 - localStorage cheio (quota exceeded)**
   - **Probabilidade:** Baixa
   - **Impacto:** Médio (histórico não salva)
   - **Mitigação:** Limitar histórico a 100 mensagens mais recentes, comprimir JSON
   - **Rollback:** Desabilitar persistência, chat session-only (memória)

2. **R02 - Auto-scroll interrompe leitura de usuário**
   - **Probabilidade:** Média
   - **Impacto:** Baixo (UX ruim)
   - **Mitigação:** Detectar se usuário scrollou para cima, desabilitar auto-scroll nesse caso
   - **Rollback:** Remover auto-scroll, adicionar botão "Ir para última mensagem"

3. **R03 - Pattern matching não cobre perguntas**
   - **Probabilidade:** Alta (usuários criativos)
   - **Impacto:** Médio (IA não responde corretamente)
   - **Mitigação:** Fallback claro, sugestões guiam usuário para perguntas conhecidas
   - **Rollback:** Mostrar lista de perguntas suportadas em vez de chat livre

4. **R04 - Performance com 100+ mensagens**
   - **Probabilidade:** Baixa
   - **Impacto:** Médio
   - **Mitigação:** Virtualização com react-window, limitar histórico exibido
   - **Rollback:** Limitar a 50 mensagens, botão "Carregar mais antigas"

5. **R05 - Markdown parsing causando layout issues**
   - **Probabilidade:** Baixa
   - **Impacto:** Baixo
   - **Mitigação:** CSS limitando max-width, overflow-wrap: break-word
   - **Rollback:** Desabilitar markdown, exibir texto plain

### Plano de Rollback

**Se localStorage não funcionar:**
- Chat session-only (apenas memória durante sessão)
- Mensagem ao usuário: "Histórico não persistirá"

**Se Pattern matching falhar muito:**
- Lista fixa de perguntas com respostas (FAQ style)
- Remover input livre, apenas botões clicáveis

**Se Auto-scroll causar problemas:**
- Remover auto-scroll automático
- Adicionar botão floating "Ir para última mensagem" (aparece quando não está no bottom)

**Se Performance for crítica:**
- Limitar histórico visível a 30 mensagens
- Implementar paginação/virtualização

---

## Referências

### 1. Artefatos do projeto

- `src/dashboard/src/services/mockDashboardData.ts` — Dados mockados das soluções
- `src/dashboard/src/contexts/NotificationContext.tsx` — Pattern de Context + Provider
- `src/dashboard/src/components/MarkdownContent.tsx` — Renderização markdown
- `docs/atlas/projeto/Plataforma de Gestão para o CiaPrime.md` — Especificação do módulo Chat

### 2. Exemplos

- `PRPs/dashboard-modulo-notificacoes.md` — Context API pattern similar
- `src/dashboard/src/contexts/ThemeContext.tsx` — Template de Context

### 3. Fontes externas

- **Auto-Scroll Chat**: https://dev.to/deepcodes/automatic-scrolling-for-chat-app-in-1-line-of-code-react-hook-3lm1 - Custom hook essencial
- **Full-Stack React AI Chat**: https://www.robinwieruch.de/react-ai-chat/ - Arquitetura completa
- **OpenAI API Integration**: https://dev.to/jehnz/integrating-openai-api-with-a-react-application-3378 - Segurança e patterns
- **Streaming Chat Scroll**: https://davelage.com/posts/chat-scroll-react/ - Auto-scroll durante streaming
- **React Chat Template**: https://purecode.ai/components/tailwind/chat-ui - Componentes UI de referência

---

## Checklist de Execução

### Setup

- [x] Criar diretório: `src/components/chat/`
- [x] Criar diretório: `src/pages/Dashboard/ChatPage/`
- [x] Criar arquivo: `src/types/chat.ts`
- [x] Criar arquivo: `src/hooks/useChat.ts`
- [x] Criar arquivo: `src/hooks/useAutoScroll.ts`

### Service e Context

- [x] Criar `src/services/mockChatAI.ts`
  - [x] Array QUESTION_PATTERNS com 6+ patterns (regex + handler)
  - [x] Função `generateAIResponse(question: string)`
  - [x] Função `generateProactiveInsights()` retornando insights iniciais
  - [x] Array SUGGESTED_QUESTIONS com 6+ perguntas
  - [x] Handlers acessam mockDashboardData para responder com dados reais
- [x] Criar `src/contexts/ChatContext.tsx`
  - [x] State: messages[], isLoading
  - [x] Funções: sendMessage, clearHistory, loadHistory, saveToLocalStorage
  - [x] useEffect para carregar histórico ao montar
  - [x] useEffect para salvar ao atualizar messages
  - [x] Adicionar insight proativo se histórico vazio
- [x] Criar hook `src/hooks/useChat.ts`
  - [x] useContext(ChatContext) com error handling
- [x] Criar hook `src/hooks/useAutoScroll.ts`
  - [x] useRef + useEffect dependendo de messages.length
  - [x] scrollIntoView({ behavior: 'smooth' })
- [x] Envolver App.tsx com ChatProvider

### Componentes Base

- [x] Criar `src/components/chat/ChatMessage.tsx`
  - [x] Props: message (Message type)
  - [x] Flex row-reverse se user, row normal se assistant
  - [x] Avatar: User icon (primary bg) se user, Bot icon (gray bg) se assistant
  - [x] Bubble: primary bg se user, gray bg se assistant
  - [x] ReactMarkdown para renderizar content
  - [x] Timestamp formatado (função formatTimestamp)
  - [x] Dark mode classes
- [x] Criar `src/components/chat/ChatInput.tsx`
  - [x] Props: onSend callback, isDisabled boolean
  - [x] Textarea com value, onChange, onKeyDown
  - [x] Enter envia (sem Shift), Shift+Enter quebra linha
  - [x] Botão Send com ícone lucide-react
  - [x] Disabled quando loading ou vazio
  - [x] Clear input após envio
  - [x] Placeholder com dica de atalhos
- [x] Criar `src/components/chat/ChatHistory.tsx`
  - [x] Props: messages array, isLoading
  - [x] Map messages para ChatMessage
  - [x] useAutoScroll hook para scroll automático
  - [x] Ref anchor no final da lista
  - [x] Loading indicator (3 dots animados) se isLoading
  - [x] Overflow-y-auto para scroll
- [x] Criar `src/components/chat/SuggestedQuestions.tsx`
  - [x] Props: questions array, onSelect callback
  - [x] Grid de botões (2 colunas em desktop, 1 em mobile)
  - [x] onClick chama onSelect(question)
  - [x] Estilo: border, hover, ícone de pergunta
- [ ] (Opcional) Criar `src/components/chat/InsightsPanel.tsx`
  - [ ] Props: insights array
  - [ ] Cards com ícones de alerta, mensagem, CTA
  - [ ] Click envia pergunta relacionada

### Página Principal

- [x] Criar `src/pages/Dashboard/ChatPage.tsx`
  - [x] Usar useChat hook
  - [x] Layout 2 colunas desktop (chat + sugestões), 1 coluna mobile
  - [x] Header: título "Chat Analítico" + botão "Limpar conversa"
  - [x] ChatHistory com messages e isLoading
  - [x] ChatInput com onSend={sendMessage} e isDisabled={isLoading}
  - [x] SuggestedQuestions à direita (desktop) ou embaixo (mobile)
  - [x] Botão limpar com confirmação (confirm())
  - [x] Empty state se sem mensagens (mostrar sugestões)

### Integração com Projeto

- [x] Atualizar `src/app/App.tsx`
  - [x] Importar ChatProvider e envolver Routes
  - [x] Adicionar rota: `<Route path="/dashboard/chat" element={<ChatPage />} />`
- [ ] (Opcional) Adicionar link no Header ou Sidebar para `/dashboard/chat`

### Persistência

- [x] Implementar saveToLocalStorage em ChatContext
  - [x] Chave: 'chatHistory'
  - [x] JSON.stringify(messages)
  - [x] Try-catch para quota exceeded
- [x] Implementar loadFromLocalStorage em ChatContext
  - [x] localStorage.getItem('chatHistory')
  - [x] JSON.parse, converter timestamps de string para Date
  - [x] Se vazio, adicionar insight proativo
- [x] Implementar clearHistory
  - [x] setMessages([])
  - [x] localStorage.removeItem('chatHistory')

### Pattern Matching AI

- [x] Adicionar pattern para "candidatos"
  - [x] Regex: /quantos? candidatos?|currículos?/i
  - [x] Handler busca getRecruitmentMetrics('semana')
  - [x] Resposta formatada com markdown
- [x] Adicionar pattern para "relatórios"
  - [x] Regex: /relatórios?.*enviados?/i
  - [x] Handler busca getReportsMetrics('hoje')
- [x] Adicionar pattern para "guardiões"
  - [x] Regex: /guardiões?.*ativos?/i
  - [x] Handler busca getOperationMetrics()
- [x] Adicionar pattern para "no-show"
  - [x] Regex: /no-show|não compareceram/i
  - [x] Resposta com análise de causas (mockada)
- [x] Adicionar pattern para "em risco"
  - [x] Regex: /em risco|perder prêmio/i
  - [x] Handler busca getOperationMetrics().emRisco
- [x] Implementar fallback para perguntas desconhecidas

### Dark Mode

- [x] Aplicar classes dark: em ChatMessage (bubbles, avatars, timestamps)
- [x] Aplicar classes dark: em ChatInput (textarea, botão)
- [x] Aplicar classes dark: em ChatHistory (container)
- [x] Aplicar classes dark: em SuggestedQuestions (botões)
- [x] Testar contraste de user bubble (primary) em ambos temas

### Testes

- [ ] Testar enviar mensagem user → resposta assistant
- [ ] Testar perguntas com pattern matching (6+ perguntas)
- [ ] Testar pergunta desconhecida → fallback
- [ ] Testar sugestões clicáveis enviam pergunta
- [ ] Testar auto-scroll ao adicionar mensagens
- [ ] Testar persistência: enviar mensagens, reload, verificar histórico
- [ ] Testar limpar histórico: confirmar, verificar localStorage vazio
- [ ] Testar insight proativo em novo chat
- [ ] Testar markdown rendering (negrito, listas)
- [ ] Testar loading indicator (3 dots)
- [ ] Testar dark mode em todos componentes
- [ ] Testar Enter envia, Shift+Enter quebra linha
- [ ] Testar responsividade mobile (375px) - layout adapta
- [ ] Testar performance com 50+ mensagens (criar loop de envio)

### Documentação

- [ ] Adicionar JSDoc em ChatContext
- [ ] Adicionar JSDoc em useChat hook
- [ ] Adicionar JSDoc em mockChatAI service
- [ ] Criar `src/components/chat/README.md`
  - [ ] Explicar uso de cada componente
  - [ ] Exemplo de adicionar novo pattern de pergunta
  - [ ] Documentar como trocar mock por OpenAI API no futuro
- [ ] Documentar tipos em chat.ts

---

**Nível de confiança: 4/5 — justificativa: Pattern matching bem definido, Context API consolidado, componentes de chat têm padrões estabelecidos; risco mitigável está em coverage de perguntas (usuários criativos podem fugir dos patterns) e performance com histórico grande, mas ambos têm mitigações claras (fallback + limite de mensagens).**
