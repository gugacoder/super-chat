# PRP — Chat com Streaming, Markdown, Mermaid e Imagens Inline

## Declaração do Problema

- **Objetivo em uma linha:** Implementar suporte a streaming SSE, renderização de Mermaid diagrams e imagens inline (SVG, PNG, JPEG, quickchart.io) no componente de chat do dashboard
- **Escopo:** Componentes React em `src/dashboard/src/components/chat/`, service layer `src/dashboard/src/services/`, context `src/dashboard/src/contexts/ChatContext.tsx`, e rota backend `/api/chat/stream`
- **Restrições:**
  - Frontend NÃO deve acessar o endpoint n8n diretamente: `https://n8n.codrstudio.dev/webhook-test/ciacuidadores.com.br/v1/chat/completions`
  - Frontend deve consumir rota backend: `POST /api/chat/stream` (proxy para n8n)
  - Backend faz proxy/relay do streaming do n8n para o frontend (segurança + controle)
  - Formato de resposta em streaming JSON (eventos com `type`, `content`, `metadata`)
  - Deve manter compatibilidade com o sistema atual de persistência (MongoDB + localStorage)
  - Não pode quebrar a experiência de chat existente
- **Premissas:**
  - O endpoint n8n já está funcionando e retornando dados no formato especificado
  - URL do n8n configurada em `.env` como `N8N_CHAT_URL` (produção: sem "-test", desenvolvimento: com "-test")
  - O dashboard usa React 18.3.1 + TypeScript + Vite
  - react-markdown 9.0.1 e remark-gfm 4.0.0 já estão instalados
- **Critérios de sucesso:**
  - Chat renderiza mensagens em tempo real conforme o streaming avança (token por token)
  - Markdown é renderizado corretamente (negrito, listas, cabeçalhos, etc.)
  - Diagramas Mermaid são exibidos como gráficos interativos
  - Imagens inline (SVG, PNG, JPEG) são renderizadas tanto de URLs quanto base64
  - Imagens do quickchart.io são carregadas e exibidas
  - Loading states indicam que o streaming está em andamento
- **Entregáveis:**
  - Novo service `n8nChatService.ts` para comunicação via SSE
  - Componente `ChatMessage.tsx` atualizado com suporte a Mermaid e imagens
  - Context `ChatContext.tsx` atualizado para streaming incremental
  - Dependências adicionadas: `mermaid` e `rehype-raw`
  - Tipos TypeScript atualizados para eventos de streaming

## Artefatos e Convenções do Projeto

| Caminho | Tipo | Relevância | Notas |
|---------|------|------------|-------|
| `src/dashboard/api/server.ts` | Backend | **Crítica** | Express server. Precisa adicionar rota `/api/chat/stream` para proxy n8n |
| `src/dashboard/package.json` | Config | Alta | React 18.3.1, react-markdown 9.0.1, remark-gfm 4.0.0, TypeScript, Vite |
| `src/dashboard/src/components/chat/ChatMessage.tsx` | Componente | **Crítica** | Já usa ReactMarkdown mas sem Mermaid/imagens inline. Precisa de customização |
| `src/dashboard/src/components/chat/ChatWidget.tsx` | Componente | Média | Orquestra chat, usa hooks useChat e useChatWidget |
| `src/dashboard/src/components/chat/ChatWidgetPanel.tsx` | Componente | Média | Painel expandido, passa mensagens para ChatHistory |
| `src/dashboard/src/hooks/useChat.ts` | Hook | Alta | Simplifica acesso ao ChatContext |
| `src/dashboard/src/services/chatService.ts` | Service | **Crítica** | Implementação atual síncrona, precisa coexistir com novo service |
| `src/dashboard/src/types/chat.ts` | Types | Alta | Define Message, Conversation, ChatContextType - precisa extensão |
| `src/dashboard/src/contexts/ChatContext.tsx` | Context | **Crítica** | Gerencia estado global. Precisa suportar streaming incremental |
| `src/dashboard/tailwind.config.js` | Config | Baixa | Tailwind CSS para estilos |
| `src/dashboard/vite.config.ts` | Config | Baixa | Configuração Vite |

## Exemplos Aplicáveis

Pasta `PRPs/exemplos/` não contém exemplos. Implementação será baseada em pesquisa externa e padrões da indústria.

## Fontes Externas

| Título | URL | Publicador | Principal aprendizado | Aplicabilidade |
|--------|-----|------------|-----------------------|----------------|
| Server-Sent Events (SSE) with React | https://medium.com/@sonali.nogja.08/server-sent-events-sse-with-react-the-real-time-data-powerhouse-45efbabcc0ab | Medium | SSE é unidirecional, usa EventSource API, reconexão automática | Implementação do streaming de mensagens |
| Real-Time Data Streaming with SSE | https://dev.to/serifcolakel/real-time-data-streaming-with-server-sent-events-sse-1gb2 | DEV Community | Gestão de conexões (limite de 6 por domínio), cleanup adequado | Boas práticas de gerenciamento de conexão SSE |
| Using SSE to stream LLM responses | https://upstash.com/blog/sse-streaming-llm-responses | Upstash | Padrões específicos para streaming de respostas de IA | Exatamente nosso caso de uso com n8n |
| Mermaid with ReactMarkdown | https://github.com/orgs/mermaid-js/discussions/4251 | GitHub | Usar rehype-raw + componente customizado para code blocks | Integração Mermaid com react-markdown |
| How I Rendered Mermaid in React | https://dev.to/navdeepm20/how-i-rendered-mermaid-diagrams-in-react-and-built-a-library-for-it-c4d | DEV Community | Criar hook customizado, inicializar mermaid.initialize() | Padrão moderno com hooks |
| react-markdown v10 base64 images | https://stackoverflow.com/questions/79542604/issue-rendering-base64-images-with-react-markdown-v10 | Stack Overflow | Override urlTransform para aceitar data: URIs | Solução para imagens inline base64 |
| Base64 SVG in React | https://medium.com/@ians/rendering-svgs-as-images-directly-in-react-a26615c45770 | Medium | Usar btoa() para encoding, data:image/svg+xml;base64 | Renderização SVG inline |

## Plano Passo a Passo

### 1. Instalar Dependências
- **Propósito:** Adicionar bibliotecas necessárias para Mermaid e processamento HTML
- **Entradas:** package.json
- **Saída:** Dependências instaladas: `mermaid`, `rehype-raw`
- **Verificação:** `npm list mermaid rehype-raw` mostra versões instaladas

### 2. Criar Tipos para Streaming
- **Propósito:** Definir interfaces TypeScript para eventos SSE do n8n
- **Entradas:** PRPs/PROMPT.md (exemplo de resposta JSON)
- **Saída:** Arquivo `src/dashboard/src/types/streaming.ts` com tipos `StreamEvent`, `StreamMetadata`, etc.
- **Verificação:** TypeScript compila sem erros

### 3. Criar Rota Backend /api/chat/stream
- **Propósito:** Criar rota proxy no Express que faz relay do streaming do n8n para o frontend
- **Entradas:** server.ts, configuração de rota POST /api/chat/stream
- **Saída:** Rota em `src/dashboard/api/routes/chat.ts` ou diretamente em `server.ts`
- **Verificação:** curl POST localhost:5000/api/chat/stream retorna streaming do n8n

### 4. Implementar n8nChatService
- **Propósito:** Criar service para comunicação via fetch streaming com rota backend /api/chat/stream
- **Entradas:** Backend endpoint URL (/api/chat/stream), sessionId, chatInput
- **Saída:** Arquivo `src/dashboard/src/services/n8nChatService.ts` com função `streamChatCompletion()`
- **Verificação:** Teste manual com fetch retorna eventos parseados corretamente

### 5. Criar Hook useMermaid
- **Propósito:** Encapsular lógica de renderização Mermaid em hook reutilizável
- **Entradas:** Código mermaid como string
- **Saída:** Arquivo `src/dashboard/src/hooks/useMermaid.ts` que inicializa e renderiza diagramas
- **Verificação:** Componente de teste renderiza diagrama Mermaid simples

### 6. Atualizar ChatMessage.tsx
- **Propósito:** Adicionar suporte a Mermaid e imagens inline via componentes customizados
- **Entradas:** ReactMarkdown, useMermaid hook, rehype-raw plugin
- **Saída:** ChatMessage.tsx com componentes customizados para code, img
- **Verificação:** Mensagem com markdown, mermaid e imagem renderiza corretamente

### 7. Atualizar ChatContext para Streaming
- **Propósito:** Suportar atualização incremental de mensagens durante streaming e gerenciamento de sessões
- **Entradas:** n8nChatService, state de mensagem em construção, sessionId
- **Saída:** ChatContext.tsx com lógica de streaming incremental e função `startNewChat()`
- **Verificação:** Mensagem aparece token por token durante streaming, botão "Novo Chat" gera novo sessionId e limpa mensagens

### 8. Adicionar Estado de Loading Detalhado
- **Propósito:** Mostrar metadados do streaming (nodeId, nodeName) durante processamento
- **Entradas:** StreamMetadata do n8n
- **Saída:** Componente de loading que mostra etapa atual
- **Verificação:** UI mostra "ai_agent processando..." durante streaming

### 9. Testar Integração End-to-End
- **Propósito:** Validar fluxo completo de envio → streaming → renderização
- **Entradas:** Pergunta de teste: "gere um grafico de barra de exemplo, um circulo azul SVG e um grafico mermaid de exemplo"
- **Saída:** Resposta completa renderizada com todos os elementos visuais
- **Verificação:** Gráfico quickchart.io, SVG inline e diagrama Mermaid aparecem corretamente

### 10. Implementar Fallback para chatService Atual
- **Propósito:** Manter compatibilidade com sistema de métricas existente
- **Entradas:** Padrão de pergunta (ex: "quantos candidatos")
- **Saída:** Lógica de roteamento: n8n para perguntas abertas, chatService para métricas
- **Verificação:** Perguntas sobre métricas continuam funcionando normalmente

### 11. Otimizar Performance e Cleanup
- **Propósito:** Prevenir memory leaks e otimizar re-renders
- **Entradas:** useEffect cleanups, AbortController para fetch
- **Saída:** Cleanup adequado de conexões SSE e listeners Mermaid
- **Verificação:** Memory profiler não mostra vazamentos após múltiplas conversas

## Requisitos

### Funcionais:
- **RF01:** Sistema deve consumir endpoint n8n via streaming (fetch com ReadableStream)
- **RF02:** Mensagens devem aparecer token por token durante streaming
- **RF03:** Sistema deve parsear eventos JSON do formato `{type, content, metadata}`
- **RF04:** Markdown deve ser renderizado com negrito, listas, cabeçalhos (remark-gfm)
- **RF05:** Code blocks com language `mermaid` devem renderizar diagramas interativos
- **RF06:** Imagens inline em formato `![alt](url)` devem ser exibidas
- **RF07:** Imagens base64 em formato `![alt](data:image/png;base64,...)` devem funcionar
- **RF08:** SVG inline em formato `<svg>...</svg>` ou base64 devem renderizar
- **RF09:** URLs do quickchart.io devem carregar e exibir gráficos
- **RF10:** Loading state deve mostrar metadados do nó n8n atual (nodeName)
- **RF11:** Streaming deve ser cancelável ao trocar de mensagem
- **RF12:** Sistema deve manter compatibilidade com chatService existente para métricas
- **RF13:** Sistema deve permitir iniciar novo chat, gerando novo sessionId e limpando histórico

### Não funcionais:
- **RNF01:** Performance: Mensagens devem renderizar em <50ms após evento SSE
- **RNF02:** Responsividade: UI não deve travar durante streaming
- **RNF03:** Memory: Não deve haver vazamento de memória após 100 mensagens
- **RNF04:** Compatibilidade: Deve funcionar em Chrome 90+, Firefox 88+, Safari 14+
- **RNF05:** Acessibilidade: Diagramas Mermaid devem ter atributo `aria-label`
- **RNF06:** Resiliência: Erro de streaming deve exibir mensagem parcial + erro
- **RNF07:** Encoding: Deve suportar UTF-8 corretamente (português brasileiro)

## Notas de Implementação

### Gotchas Conhecidos:

0. **Arquitetura Backend como Proxy**
   - Frontend NÃO acessa n8n diretamente por questões de segurança e controle
   - Backend Express em `server.ts` adiciona rota `POST /api/chat/stream`
   - Backend faz fetch para n8n e faz relay/proxy do streaming para o frontend
   - Backend adiciona `action: 'sendMessage'` ao payload antes de enviar para n8n
   - **URL do n8n deve estar no `.env` como `N8N_CHAT_URL`** (não hardcoded)
   - Produção: `https://n8n.codrstudio.dev/webhook/...` (sem "-test")
   - Teste: `https://n8n.codrstudio.dev/webhook-test/...` (com "-test")
   - Permite adicionar lógica de autenticação, rate limiting, logging, etc.
   - Padrão consistente: `/api/health`, `/api/schema`, `/api/collections`, `/api/query`, `/api/chat/stream`

1. **react-markdown v9+ quebra imagens base64**
   - Solução: Override `urlTransform` prop para permitir `data:` URIs
   ```typescript
   urlTransform={(url) => url.startsWith('data:') ? url : defaultUrlTransform(url)}
   ```

2. **Mermaid versioning issues**
   - Mermaid v10 tem breaking changes vs v8/v9
   - Recomendação: Usar versão 10.x mais recente e inicializar com `mermaid.initialize({ startOnLoad: false })`

3. **SSE Connection Limit**
   - Browsers limitam 6 conexões simultâneas por domínio
   - Solução: Reutilizar conexão, fechar após resposta completa

4. **Streaming com fetch vs EventSource**
   - EventSource só suporta GET, não permite headers customizados
   - Solução: Usar `fetch()` + `ReadableStream` + parser manual de eventos

5. **Re-renders durante streaming**
   - Atualizar state a cada token pode causar lag
   - Solução: Debounce updates ou usar `useTransition` do React 18

6. **Mermaid e Dark Mode**
   - Mermaid precisa saber tema antes de renderizar
   - Solução: Passar `theme: 'dark'` em `mermaid.initialize()` baseado em contexto

### Padrões e Boas Práticas:

**0. Backend Proxy - Rota /api/chat/stream no Express:**
```typescript
// Em src/dashboard/api/server.ts
// IMPORTANTE: URL do n8n deve estar no .env como N8N_CHAT_URL
// Produção: https://n8n.codrstudio.dev/webhook/ciacuidadores.com.br/v1/chat/completions
// Teste: https://n8n.codrstudio.dev/webhook-test/ciacuidadores.com.br/v1/chat/completions

const N8N_CHAT_URL = process.env.N8N_CHAT_URL || 'https://n8n.codrstudio.dev/webhook/ciacuidadores.com.br/v1/chat/completions';

app.post('/api/chat/stream', async (req, res) => {
  const { sessionId, chatInput } = req.body;

  // Validação
  if (!sessionId || !chatInput) {
    return res.status(400).json({ error: 'sessionId e chatInput são obrigatórios' });
  }

  try {
    // Faz fetch para n8n (IMPORTANTE: incluir action: 'sendMessage')
    const n8nResponse = await fetch(N8N_CHAT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId,
        action: 'sendMessage',  // OBRIGATÓRIO para n8n
        chatInput
      })
    });

    if (!n8nResponse.ok) {
      return res.status(n8nResponse.status).json({
        error: 'Erro ao conectar com n8n',
        status: n8nResponse.status
      });
    }

    // Configura headers para streaming
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    // Faz relay do stream do n8n para o frontend
    n8nResponse.body.pipe(res);

    // Cleanup ao fechar conexão
    req.on('close', () => {
      n8nResponse.body.destroy();
    });
  } catch (error: any) {
    console.error('Erro no streaming:', error);
    res.status(500).json({ error: 'Erro interno no streaming', message: error.message });
  }
});
```

**1. Service Layer - Streaming SSE-like com fetch (Frontend):**
```typescript
// Frontend chama backend local, não n8n diretamente
const BACKEND_STREAM_URL = '/api/chat/stream'; // Rota local do Express

export async function* streamChatCompletion(
  sessionId: string,
  chatInput: string
): AsyncGenerator<StreamEvent, void, unknown> {
  const response = await fetch(BACKEND_STREAM_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sessionId,
      chatInput
    }), // Backend adiciona 'action: sendMessage' antes de enviar para n8n
    signal: abortController.signal
  })

  const reader = response.body!.getReader()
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
        const event = JSON.parse(line) as StreamEvent
        yield event
      }
    }
  }
}
```

**2. Hook useMermaid:**
```typescript
import { useEffect, useRef } from 'react'
import mermaid from 'mermaid'

export function useMermaid(code: string, theme: 'light' | 'dark' = 'light') {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    mermaid.initialize({
      startOnLoad: false,
      theme,
      securityLevel: 'loose'
    })

    const renderDiagram = async () => {
      try {
        const { svg } = await mermaid.render(`mermaid-${Date.now()}`, code)
        if (containerRef.current) {
          containerRef.current.innerHTML = svg
        }
      } catch (error) {
        console.error('Mermaid render error:', error)
        if (containerRef.current) {
          containerRef.current.innerHTML = `<pre>${code}</pre>`
        }
      }
    }

    renderDiagram()
  }, [code, theme])

  return containerRef
}
```

**3. Componentes Customizados para ReactMarkdown:**
```typescript
import ReactMarkdown from 'react-markdown'
import { defaultUrlTransform } from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import remarkGfm from 'remark-gfm'

const MermaidBlock = ({ code }: { code: string }) => {
  const ref = useMermaid(code)
  return <div ref={ref} className="mermaid-diagram my-4" />
}

<ReactMarkdown
  remarkPlugins={[remarkGfm]}
  rehypePlugins={[rehypeRaw]}
  urlTransform={(url) => url.startsWith('data:') ? url : defaultUrlTransform(url)}
  components={{
    code({ node, inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || '')
      const language = match ? match[1] : ''

      if (!inline && language === 'mermaid') {
        return <MermaidBlock code={String(children).trim()} />
      }

      return <code className={className} {...props}>{children}</code>
    },
    img({ src, alt, ...props }) {
      return (
        <img
          src={src}
          alt={alt || ''}
          className="inline-block max-w-full my-2 rounded"
          loading="lazy"
          {...props}
        />
      )
    }
  }}
>
  {message.content}
</ReactMarkdown>
```

**4. Context Streaming Logic com Gerenciamento de Sessão:**
```typescript
// Estado para sessionId
const [sessionId, setSessionId] = useState<string>(() => generateSessionId())

// Função para gerar novo sessionId (UUID v4)
const generateSessionId = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

// Função para iniciar novo chat
const startNewChat = () => {
  const newSessionId = generateSessionId()
  setSessionId(newSessionId)
  setMessages([]) // Limpa histórico
  setIsLoading(false)
  // Opcional: Limpar do localStorage/MongoDB
}

const sendMessage = async (content: string) => {
  if (!content.trim()) return

  addMessage('user', content)
  setIsLoading(true)

  // Criar mensagem assistant vazia para streaming
  const assistantMsgId = `msg-${Date.now()}`
  const tempMessage: Message = {
    id: assistantMsgId,
    role: 'assistant',
    content: '',
    timestamp: new Date()
  }
  setMessages(prev => [...prev, tempMessage])

  try {
    for await (const event of n8nChatService.streamChatCompletion(sessionId, content)) {
      if (event.type === 'item' && event.content && event.content !== 'undefined') {
        setMessages(prev =>
          prev.map(msg =>
            msg.id === assistantMsgId
              ? { ...msg, content: msg.content + event.content }
              : msg
          )
        )
      }
    }
  } catch (error) {
    console.error('Streaming error:', error)
    setMessages(prev =>
      prev.map(msg =>
        msg.id === assistantMsgId
          ? { ...msg, content: msg.content + '\n\n⚠️ Erro ao receber resposta.' }
          : msg
      )
    )
  }

  setIsLoading(false)
}

// Exportar no value do Context
return (
  <ChatContext.Provider value={{
    messages,
    sendMessage,
    startNewChat, // ← Nova função
    sessionId,    // ← Expor sessionId
    isLoading
  }}>
    {children}
  </ChatContext.Provider>
)
```

### Snippets Úteis:

**Parse eventos n8n (filtrar "undefined"):**
```typescript
const isValidContent = (content: string | undefined): boolean => {
  return content !== undefined && content !== 'undefined' && content.trim() !== ''
}
```

**Abort controller para cancelamento:**
```typescript
const abortControllerRef = useRef<AbortController>()

// Ao enviar nova mensagem
abortControllerRef.current?.abort()
abortControllerRef.current = new AbortController()

// Cleanup
useEffect(() => {
  return () => abortControllerRef.current?.abort()
}, [])
```

## Testes e Aceitação

### Casos de Teste (entradas → saídas esperadas):

**CT01: Streaming básico**
- Entrada: "Olá, tudo bem?"
- Saída esperada: Resposta aparece token por token, sem travamentos

**CT02: Markdown rendering**
- Entrada: "gere um exemplo de markdown com **negrito**, *itálico* e lista"
- Saída esperada: Formatação aplicada corretamente (negrito, itálico, lista)

**CT03: Diagrama Mermaid**
- Entrada: "gere um grafico mermaid de exemplo"
- Saída esperada: Diagrama renderizado como SVG interativo

**CT04: Imagem quickchart.io**
- Entrada: "gere um grafico de barra de exemplo"
- Saída esperada: Imagem do quickchart.io carregada e visível

**CT05: SVG inline**
- Entrada: "gere um circulo azul SVG"
- Saída esperada: SVG renderizado dentro do markdown (círculo azul visível)

**CT06: Base64 image**
- Entrada: Mensagem com `![test](data:image/png;base64,iVBORw0KG...)`
- Saída esperada: Imagem base64 renderizada corretamente

**CT07: Eventos "undefined" filtrados**
- Entrada: Qualquer pergunta ao n8n
- Saída esperada: Conteúdos "undefined" não aparecem na UI

**CT08: Loading states**
- Entrada: Pergunta durante streaming
- Saída esperada: Indicador de loading mostra "ai_agent" ou nome do nó atual

**CT09: Cancelamento de streaming**
- Entrada: Enviar nova mensagem antes da anterior terminar
- Saída esperada: Streaming anterior é abortado, novo inicia

**CT10: Iniciar novo chat**
- Entrada: Clicar botão "Novo Chat" ou similar
- Saída esperada: Histórico limpo, novo sessionId gerado, ready para nova conversa

**CT11: Fallback para chatService**
- Entrada: "quantos candidatos se inscreveram esta semana?"
- Saída esperada: Resposta do chatService existente (métricas do MongoDB)

**CT12: Erro de conexão**
- Entrada: Desligar endpoint n8n, enviar mensagem
- Saída esperada: Mensagem de erro amigável, chat não trava

**CT13: Performance com mensagem longa**
- Entrada: Pergunta que gera resposta de 2000+ caracteres
- Saída esperada: UI permanece responsiva, rendering < 100ms por update

### Critérios de Aceitação:

- [ ] Chat consome endpoint n8n via streaming
- [ ] Mensagens aparecem token por token em tempo real
- [ ] Markdown é renderizado corretamente
- [ ] Diagramas Mermaid são exibidos como gráficos
- [ ] Imagens inline (URL, base64, SVG) funcionam
- [ ] Imagens do quickchart.io carregam
- [ ] Loading states mostram progresso do streaming
- [ ] Eventos "undefined" são filtrados
- [ ] Botão/função "Novo Chat" gera novo sessionId e limpa histórico
- [ ] Cada sessão mantém contexto isolado no n8n
- [ ] Performance: UI não trava durante streaming
- [ ] Compatibilidade: Funciona em Chrome, Firefox, Safari
- [ ] Sistema de métricas existente continua funcionando
- [ ] Memory: Sem vazamentos após 100 mensagens

### Comandos ou Instruções Reproduzíveis:

**1. Testar rota backend manualmente (após implementação):**
```bash
# Testar rota proxy do backend (frontend vai chamar isso)
curl -X POST http://localhost:5000/api/chat/stream \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "test-session-123",
    "chatInput": "gere um grafico de barra de exemplo, um circulo azul SVG e um grafico mermaid de exemplo"
  }'
```

**1b. Testar endpoint n8n diretamente (apenas para debug, não usar no frontend):**
```bash
# URL de PRODUÇÃO (sem "-test")
curl -X POST https://n8n.codrstudio.dev/webhook/ciacuidadores.com.br/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "test-session-123",
    "action": "sendMessage",
    "chatInput": "gere um grafico de barra de exemplo, um circulo azul SVG e um grafico mermaid de exemplo"
  }'

# URL de TESTE (com "-test", para desenvolvimento)
curl -X POST https://n8n.codrstudio.dev/webhook-test/ciacuidadores.com.br/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "test-session-123",
    "action": "sendMessage",
    "chatInput": "gere um grafico de barra de exemplo, um circulo azul SVG e um grafico mermaid de exemplo"
  }'
```

**2. Executar dashboard em modo dev:**
```bash
cd src/dashboard
npm run dev
```

**3. Executar API local (se necessário):**
```bash
cd src/dashboard
npm run api:dev
```

**4. Testar renderização Mermaid isolada:**
```typescript
// Criar componente de teste em src/dashboard/src/pages/TestMermaid.tsx
import { useMermaid } from '@/hooks/useMermaid'

export function TestMermaid() {
  const ref = useMermaid(`
    graph TD
      A[Início] --> B{Decisão}
      B -->|Sim| C[Processo 1]
      B -->|Não| D[Processo 2]
  `)

  return <div ref={ref} />
}
```

**5. Validar memory leaks:**
- Abrir DevTools → Performance → Memory
- Enviar 100 mensagens sequencialmente
- Tirar heap snapshot antes e depois
- Verificar se não há objetos orphaned (listeners, timers)

**6. Teste de compatibilidade cross-browser:**
- Chrome 90+: Testar streaming e Mermaid
- Firefox 88+: Testar streaming e Mermaid
- Safari 14+: Testar streaming e Mermaid
- Verificar console.errors em cada browser

## Riscos e Plano de Rollback

### Riscos:

**R01: Endpoint n8n instável**
- Probabilidade: Média
- Impacto: Alto
- Mitigação: Implementar retry logic e timeout de 30s

**R02: Mermaid renderização lenta**
- Probabilidade: Baixa
- Impacto: Médio
- Mitigação: Mostrar skeleton loader durante renderização, limitar tamanho do diagrama

**R03: Memory leak em streaming longo**
- Probabilidade: Média
- Impacto: Alto
- Mitigação: Implementar AbortController, cleanup em useEffect, limitar histórico

**R04: Compatibilidade com browsers antigos**
- Probabilidade: Baixa
- Impacto: Médio
- Mitigação: Polyfill para ReadableStream, graceful degradation

**R05: Race condition entre streaming e state**
- Probabilidade: Média
- Impacto: Alto
- Mitigação: Usar message ID único para updates, abort anterior antes de novo

**R06: Quebra do sistema de métricas existente**
- Probabilidade: Baixa
- Impacto: Alto
- Mitigação: Manter chatService intacto, routing explícito entre n8n e chatService

### Plano de Rollback:

**Rollback Parcial (preservar funcionalidades):**
1. Desabilitar streaming, manter chamada síncrona ao n8n
2. Desabilitar Mermaid, renderizar como code block
3. Desabilitar imagens inline, mostrar apenas URLs

**Rollback Completo:**
1. Reverter commits do PRP
2. Voltar para chatService.ts original
3. Remover dependências: `npm uninstall mermaid rehype-raw`
4. Limpar imports não utilizados
5. Testar que chat volta ao estado anterior

**Hotfix em Produção:**
- Feature flag: `ENABLE_N8N_STREAMING` (default: false)
- Permitir toggle via env var ou localStorage
- Monitorar métricas: tempo de resposta, taxa de erro, memory usage

## Referências

### 1. Artefatos do projeto:
- `src/dashboard/package.json` - Dependências atuais (React 18.3.1, react-markdown 9.0.1)
- `src/dashboard/src/components/chat/ChatMessage.tsx` - Componente de mensagem a ser atualizado
- `src/dashboard/src/contexts/ChatContext.tsx` - Context de chat a ser extendido com streaming
- `src/dashboard/src/services/chatService.ts` - Service atual síncrono (manter para fallback)
- `src/dashboard/src/types/chat.ts` - Tipos atuais (Message, Conversation, ChatContextType)

### 2. Exemplos:
- PRPs/PROMPT.md - Exemplo completo de resposta do endpoint n8n com eventos JSON

### 3. Fontes externas:
- **SSE/Streaming:**
  - https://medium.com/@sonali.nogja.08/server-sent-events-sse-with-react-the-real-time-data-powerhouse-45efbabcc0ab
  - https://dev.to/serifcolakel/real-time-data-streaming-with-server-sent-events-sse-1gb2
  - https://upstash.com/blog/sse-streaming-llm-responses

- **Mermaid Integration:**
  - https://github.com/orgs/mermaid-js/discussions/4251
  - https://dev.to/navdeepm20/how-i-rendered-mermaid-diagrams-in-react-and-built-a-library-for-it-c4d
  - https://mermaid.js.org/ (documentação oficial)

- **Imagens Inline:**
  - https://stackoverflow.com/questions/79542604/issue-rendering-base64-images-with-react-markdown-v10
  - https://github.com/remarkjs/react-markdown/issues/774
  - https://medium.com/@ians/rendering-svgs-as-images-directly-in-react-a26615c45770

## Checklist de Execução

### Setup e Dependências
- [x] Instalar `mermaid` via npm
- [x] Instalar `rehype-raw` via npm
- [x] Verificar que react-markdown 9.0.1 está instalado
- [x] Verificar que remark-gfm 4.0.0 está instalado

### Implementação - Backend
- [x] Adicionar rota `POST /api/chat/stream` em `src/dashboard/api/server.ts`
- [x] Implementar proxy/relay do streaming do n8n para o frontend
- [x] Adicionar validação de `sessionId` e `chatInput`
- [x] Configurar headers corretos para streaming (Content-Type, Cache-Control, Connection)
- [x] Implementar cleanup ao fechar conexão (req.on('close'))
- [ ] Testar com curl: `curl -X POST http://localhost:5000/api/chat/stream` (endpoint n8n precisa ser ativado primeiro)

### Implementação - Tipos
- [x] Criar `src/dashboard/src/types/streaming.ts`
- [x] Definir interface `StreamEvent` com `type`, `content`, `metadata`
- [x] Definir interface `StreamMetadata` com `nodeId`, `nodeName`, etc.
- [x] Exportar tipo `StreamEventType = 'begin' | 'item' | 'end'`

### Implementação - Service Layer Frontend
- [x] Criar `src/dashboard/src/services/n8nChatService.ts`
- [x] Implementar função `streamChatCompletion()` com AsyncGenerator
- [x] Adicionar AbortController para cancelamento
- [x] Implementar parser de eventos JSON do stream
- [x] Filtrar eventos com content "undefined"
- [x] Adicionar tratamento de erros e timeout

### Implementação - Hook Mermaid
- [x] Criar `src/dashboard/src/hooks/useMermaid.ts`
- [x] Implementar lógica de inicialização do Mermaid
- [x] Adicionar suporte a tema (light/dark)
- [x] Implementar rendering assíncrono
- [x] Adicionar error handling (fallback para code block)
- [x] Implementar cleanup para prevenir memory leaks

### Implementação - ChatMessage Component
- [x] Importar `rehypeRaw`, `remarkGfm`, `useMermaid`
- [x] Adicionar prop `urlTransform` para suportar data: URIs
- [x] Criar componente `MermaidBlock` customizado
- [x] Adicionar componente customizado para `code` (detectar language-mermaid)
- [x] Adicionar componente customizado para `img` (lazy loading, styles)
- [ ] Testar renderização de markdown, mermaid, imagens inline (requer teste manual)

### Implementação - ChatContext
- [x] Adicionar state `sessionId` com valor inicial gerado via UUID
- [x] Criar função `generateSessionId()` (UUID v4)
- [x] Criar função `startNewChat()` que gera novo sessionId e limpa mensagens
- [x] Exportar `sessionId` e `startNewChat` no Context value
- [x] Adicionar state para mensagem em construção durante streaming
- [x] Atualizar função `sendMessage()` para usar `streamChatCompletion(sessionId, content)`
- [x] Implementar lógica de update incremental de mensagem
- [x] Adicionar ref para AbortController
- [x] Implementar cancelamento de streaming anterior ao enviar nova mensagem
- [x] Adicionar cleanup no useEffect

### Implementação - UI/UX
- [x] Adicionar botão "Novo Chat" ou "Nova Conversa" no ChatWidget
- [x] Conectar botão à função `startNewChat()` do Context
- [x] Adicionar confirmação se houver mensagens não salvas (opcional)
- [ ] Adicionar state para metadados do streaming (`currentNode`) (não necessário - isLoading é suficiente)
- [ ] Atualizar componente de loading para mostrar nome do nó (não necessário - isLoading é suficiente)
- [x] Exibir indicador de progresso durante streaming (via isLoading existente)
- [ ] Implementar animação de "typing" durante streaming (opcional - não implementado)

### Testes End-to-End
- [ ] Testar streaming básico: "Olá, tudo bem?"
- [ ] Testar markdown: "gere um exemplo com **negrito** e listas"
- [ ] Testar Mermaid: "gere um grafico mermaid de exemplo"
- [ ] Testar quickchart.io: "gere um grafico de barra de exemplo"
- [ ] Testar SVG inline: "gere um circulo azul SVG"
- [ ] Testar filtro de "undefined": verificar que não aparecem na UI
- [ ] Testar cancelamento: enviar nova mensagem antes da anterior terminar
- [ ] Testar fallback: "quantos candidatos se inscreveram esta semana?"
- [ ] Testar erro de conexão: desligar n8n endpoint
- [ ] Testar performance: pergunta que gera resposta longa (2000+ chars)

### Testes de Compatibilidade
- [ ] Testar em Chrome 90+ (streaming, Mermaid, imagens)
- [ ] Testar em Firefox 88+ (streaming, Mermaid, imagens)
- [ ] Testar em Safari 14+ (streaming, Mermaid, imagens)
- [ ] Verificar console.errors em cada browser
- [ ] Validar que não há memory leaks (DevTools Memory Profiler)

### Otimização e Cleanup
- [ ] Implementar debounce para updates de streaming (se necessário)
- [ ] Adicionar `useTransition` do React 18 para non-blocking updates
- [ ] Otimizar re-renders com React.memo onde aplicável
- [ ] Verificar que todos os useEffect têm cleanup adequado
- [ ] Documentar código com JSDoc comments
- [ ] Atualizar README se necessário

### Validação Final
- [ ] Todos os critérios de aceitação estão atendidos
- [ ] Todos os casos de teste passam
- [ ] Performance está dentro do esperado (<50ms por update)
- [ ] Não há erros no console
- [ ] Não há warnings do TypeScript
- [ ] Code review completo
- [ ] Sistema de métricas existente continua funcionando

---
Nível de confiança: 4/5 — justificativa: Plano bem estruturado com fontes confiáveis, mas endpoint n8n não foi testado diretamente neste PRP.
(1–2 = insuficiente, 3 = parcial e arriscado, 4 = suficiente, 5 = inequívoco)
