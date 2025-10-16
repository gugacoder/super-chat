# PRP — Botão de Cancelamento para Chat com IA

## Declaração do Problema

- **Objetivo em uma linha:** Permitir ao usuário cancelar/abortar a resposta da IA em andamento transformando o botão "Enviar" em um botão "Parar" durante o streaming
- **Escopo:**
  - Componente `ChatInput.tsx` (botão de envio/parar)
  - Contexto `ChatContext.tsx` (expor método de cancelamento)
  - Tipo `ChatContextType` (adicionar método `cancelMessage`)
  - Interface de usuário (toggle visual do botão)
- **Restrições:**
  - Não pode quebrar o streaming SSE existente
  - Deve usar o AbortController já implementado no ChatContext
  - Não pode afetar o widget de chat flutuante
  - Deve funcionar tanto em desktop quanto mobile
  - Não pode introduzir race conditions
- **Premissas:**
  - AbortController já está implementado no ChatContext (linha 36)
  - Sistema usa streaming SSE via n8nChatService
  - Hook `useChat` já dá acesso ao contexto
  - TailwindCSS e lucide-react estão disponíveis
- **Critérios de sucesso:**
  - Botão "Enviar" transforma-se em "Parar" quando `isLoading === true`
  - Ao clicar em "Parar", requisição é abortada imediatamente
  - Ícone muda de `Send` para `X` ou `StopCircle`
  - Mensagem parcial permanece no histórico
  - Estado `isLoading` volta para `false` após abortar
  - Nenhum erro não tratado aparece no console
- **Entregáveis:**
  - Método `cancelMessage()` no ChatContext
  - Atualização do tipo `ChatContextType`
  - Botão toggle no `ChatInput.tsx` com lógica condicional
  - Tratamento de erro para AbortError

## Artefatos e Convenções do Projeto

| Caminho | Tipo | Relevância | Notas |
|---------|------|------------|-------|
| `src/dashboard/src/contexts/ChatContext.tsx` | Context Provider | ⭐⭐⭐ Crítico | Já possui `abortControllerRef` (linha 36) e lógica de abort no `startNewChat` |
| `src/dashboard/src/components/chat/ChatInput.tsx` | Componente React | ⭐⭐⭐ Crítico | Botão de envio que precisa virar toggle |
| `src/dashboard/src/types/chat.ts` | TypeScript Types | ⭐⭐⭐ Crítico | Interface `ChatContextType` precisa incluir `cancelMessage` |
| `src/dashboard/src/hooks/useChat.ts` | Hook | ⭐⭐ Moderado | Hook que expõe contexto, não precisa modificar |
| `src/dashboard/src/services/n8nChatService.ts` | Service | ⭐⭐ Moderado | Serviço de streaming que recebe AbortSignal |
| `src/dashboard/src/services/chatService.ts` | Service | ⭐ Baixo | Não precisa modificar, apenas dados |
| `src/dashboard/package.json` | Config | ⭐ Baixo | React 18.3.1, lucide-react 0.545.0 disponíveis |

## Exemplos Aplicáveis

Não há exemplos específicos na pasta `PRPs/exemplos/`. Porém, o PRP `2025-10-15-chat-fullscreen-layout.md` demonstra padrões de modificação dos componentes de chat que podem ser seguidos:

- Estrutura de modificação do ChatInput
- Uso de hooks do React (useState, useEffect)
- Padrões de props e callbacks
- Nomenclatura de funções e variáveis

## Fontes Externas

| Título | URL | Publicador | Principal aprendizado | Aplicabilidade |
|--------|-----|------------|-----------------------|----------------|
| AbortController in Node.js and React - Complete Guide | https://www.localcan.com/blog/abortcontroller-nodejs-react-complete-guide-examples | LocalCan | Pattern: criar AbortController, passar signal para fetch, chamar abort() para cancelar | Diretamente aplicável: já temos o controller, só precisamos expor o método |
| Using AbortControllers to Cancel Fetch in React | https://westbrookdaniel.com/blog/react-abort-controllers/ | Daniel Westbrook | Error handling: cancelling fetch raises AbortError que deve ser capturado | Já implementado no ChatContext linha 191 |
| React toggle button send to stop abort request | Stack Overflow / Medium | Comunidade | Toggle button pattern: usar state para alternar entre "Send" e "Stop" baseado em isLoading | Implementar no ChatInput com isLoading como flag |
| Can't close fetchEventSource with AbortController | https://github.com/Azure/fetch-event-source/issues/84 | Azure/GitHub | Gotcha: SSE pode continuar recebendo mensagens após abort | Importante testar se n8nChatService respeita o abort |

## Plano Passo a Passo

### 1. Adicionar método `cancelMessage` ao ChatContext
- **Propósito:** Expor funcionalidade de abort que já existe internamente
- **Entradas:** `ChatContext.tsx`, `abortControllerRef`
- **Saída:** Método público `cancelMessage()` no contexto
- **Verificação:** TypeScript compila sem erros, método disponível via `useChat()`

**Implementação:**
```tsx
const cancelMessage = () => {
  if (abortControllerRef.current) {
    abortControllerRef.current.abort()
    setIsLoading(false)
  }
}
```

### 2. Atualizar tipo `ChatContextType`
- **Propósito:** Adicionar tipo TypeScript para o novo método
- **Entradas:** `types/chat.ts`
- **Saída:** Interface atualizada com `cancelMessage: () => void`
- **Verificação:** TypeScript compila, autocomplete funciona

**Modificação:**
```tsx
export interface ChatContextType {
  // ... campos existentes
  cancelMessage: () => void  // ← NOVO
}
```

### 3. Modificar `ChatInput` para toggle condicional
- **Propósito:** Botão muda visual e comportamento baseado em `isLoading`
- **Entradas:** `ChatInput.tsx`, `isLoading` prop
- **Saída:** Botão com ícone e texto condicionais
- **Verificação:** Botão muda quando mensagem é enviada

**Estrutura:**
```tsx
interface ChatInputProps {
  onSend: (message: string) => void
  onCancel: () => void  // ← NOVO
  isDisabled: boolean
  compact?: boolean
}

// No JSX:
<button
  onClick={isLoading ? onCancel : handleSend}
  disabled={isLoading ? false : !input.trim()}
>
  {isLoading ? <X className="..." /> : <Send className="..." />}
  {!compact && <span>{isLoading ? 'Parar' : 'Enviar'}</span>}
</button>
```

### 4. Conectar `ChatInput` ao `cancelMessage` do contexto
- **Propósito:** Passar callback de cancelamento do contexto para o input
- **Entradas:** Páginas que usam ChatInput (ChatPage, ChatWidget)
- **Saída:** Prop `onCancel={cancelMessage}` passada
- **Verificação:** Click no botão "Parar" realmente aborta

### 5. Ajustar tratamento de erro no `sendMessage`
- **Propósito:** Garantir que AbortError não mostra mensagem de erro visual
- **Entradas:** `ChatContext.tsx` linha 187-199
- **Saída:** Apenas erros não-abort mostram mensagem
- **Verificação:** Abortar não mostra "⚠️ Erro ao receber resposta"

**Já existe (linha 191):**
```tsx
if (error.name !== 'AbortError') {
  // Mostrar erro
}
```

### 6. Adicionar feedback visual de "abortado"
- **Propósito:** Usuário sabe que mensagem foi cancelada
- **Entradas:** Mensagem parcial no histórico
- **Saída:** Texto leve indicando "(resposta cancelada)" ao final
- **Verificação:** Após abortar, última mensagem tem indicador

**Opcional:**
```tsx
// No catch do sendMessage
if (error.name === 'AbortError') {
  setMessages(prev =>
    prev.map(msg =>
      msg.id === assistantMsgId && msg.content.trim()
        ? { ...msg, content: msg.content + '\n\n_Resposta cancelada pelo usuário._' }
        : msg
    )
  )
}
```

### 7. Testar com chat widget compacto
- **Propósito:** Garantir que botão funciona no modo compact
- **Entradas:** `<ChatInput compact={true} />`
- **Saída:** Ícone visível, sem texto, funcional
- **Verificação:** Widget flutuante mantém funcionamento

## Requisitos

### Funcionais:
- **RF01:** Botão "Enviar" deve mudar para "Parar" quando `isLoading === true`
- **RF02:** Ícone deve mudar de `Send` para `X` ou `StopCircle`
- **RF03:** Ao clicar "Parar", requisição SSE deve ser abortada imediatamente
- **RF04:** Estado `isLoading` deve voltar para `false` após abort
- **RF05:** Mensagem parcial recebida deve permanecer no histórico
- **RF06:** Texto do botão deve ser condicional (desktop: "Enviar"/"Parar", mobile/compact: apenas ícone)
- **RF07:** Método `cancelMessage()` deve ser exposto no ChatContext

### Não funcionais:
- **RNF01:** Performance: Abort deve ser instantâneo (<100ms)
- **RNF02:** Não deve causar memory leaks (cleanup do AbortController)
- **RNF03:** Não deve mostrar erro no console ao abortar (AbortError esperado)
- **RNF04:** Acessibilidade: Botão deve ter aria-label adequado
- **RNF05:** Mobile: Botão deve ser touch-friendly (44x44px mínimo)

## Notas de Implementação

### Gotchas Conhecidos:

1. **AbortController reutilização**
   - ⚠️ Problema: AbortController não pode ser reutilizado após `.abort()`
   - ✅ Solução: ChatContext já cria novo controller em cada `sendMessage` (linha 150-153)

2. **SSE e AbortController**
   - ⚠️ Problema: Alguns SSE clients não respeitam abort signal
   - ✅ Solução: Testar se `n8nChatService.streamChatCompletion` realmente para
   - 📌 Referência: https://github.com/Azure/fetch-event-source/issues/84

3. **Race condition no setState**
   - ⚠️ Problema: `setIsLoading(false)` pode executar antes do catch
   - ✅ Solução: Colocar `setIsLoading(false)` dentro do cancelMessage E manter no finally

4. **Mensagem vazia após abort**
   - ⚠️ Problema: Se abortar antes de receber qualquer chunk, mensagem fica vazia
   - ✅ Solução: Filtrar mensagens vazias ou adicionar texto "(cancelado)"

### Padrões e Boas Práticas:

**1. Toggle Button Pattern:**
```tsx
const buttonConfig = isLoading
  ? { icon: X, text: 'Parar', onClick: onCancel, disabled: false }
  : { icon: Send, text: 'Enviar', onClick: handleSend, disabled: !input.trim() }

<button onClick={buttonConfig.onClick} disabled={buttonConfig.disabled}>
  <buttonConfig.icon className="w-5 h-5" />
  {!compact && <span>{buttonConfig.text}</span>}
</button>
```

**2. AbortController Cleanup:**
```tsx
useEffect(() => {
  return () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }
  }
}, [])  // Já implementado no ChatContext linha 206-212
```

**3. Error Handling para Abort:**
```tsx
catch (error: any) {
  if (error.name === 'AbortError') {
    // Silencioso ou feedback leve
    console.log('Request cancelled by user')
  } else {
    // Mostrar erro real
    setError(error.message)
  }
} finally {
  setIsLoading(false)
}
```

## Testes e Aceitação

### Casos de Teste:

**CT01: Botão toggle visual**
- Entrada: Enviar mensagem "Olá"
- Saída esperada: Botão muda de "Enviar" (Send icon) para "Parar" (X icon)

**CT02: Cancelar durante streaming**
- Entrada: Enviar pergunta longa, clicar "Parar" após 2 segundos
- Saída esperada: Streaming para, resposta parcial visível, isLoading = false

**CT03: Mensagem parcial permanece**
- Entrada: Abortar após receber 50% da resposta
- Saída esperada: Mensagem assistant com 50% do conteúdo no histórico

**CT04: Múltiplos cancelamentos**
- Entrada: Enviar → Cancelar → Enviar → Cancelar → Enviar
- Saída esperada: Cada cancelamento funciona, sem memory leak

**CT05: Cancelar mensagem vazia**
- Entrada: Enviar e abortar antes de receber primeiro chunk
- Saída esperada: Mensagem assistant vazia removida OU texto "(cancelado)"

**CT06: Widget compacto**
- Entrada: Usar ChatWidget (compact mode)
- Saída esperada: Ícone muda, texto não aparece, funciona

**CT07: Mobile touch**
- Entrada: Testar em viewport 375px
- Saída esperada: Botão "Parar" clicável, tamanho adequado

### Critérios de Aceitação:

- [ ] Botão "Enviar" vira "Parar" quando isLoading = true
- [ ] Ícone muda de Send para X
- [ ] Clicar "Parar" aborta requisição imediatamente
- [ ] isLoading volta para false após abort
- [ ] Mensagem parcial permanece no histórico
- [ ] Nenhum erro não tratado no console
- [ ] AbortError não mostra mensagem de erro visual
- [ ] Widget compacto funciona (apenas ícone)
- [ ] Mobile: Botão touch-friendly (≥44px)
- [ ] TypeScript compila sem erros

### Comandos Reproduzíveis:

**1. Rodar localmente:**
```bash
cd src/dashboard
npm run dev
# Abrir http://localhost:5173/dashboard/chat
```

**2. Testar cancelamento:**
- Enviar pergunta: "Analise o funil de recrutamento dos últimos 30 dias"
- Aguardar 2 segundos de streaming
- Clicar botão "Parar"
- Verificar que streaming para e resposta parcial fica visível

**3. Inspecionar AbortController no console:**
```js
// No console do browser
const context = window.__REACT_DEVTOOLS_GLOBAL_HOOK__
// Verificar que abortControllerRef é recriado a cada sendMessage
```

**4. Testar mobile:**
- Chrome DevTools → Responsive 375px
- Enviar mensagem
- Verificar que botão tem tamanho adequado para touch (inspecionar elemento)

## Riscos e Plano de Rollback

### Riscos:

**R01: SSE não respeita abort signal**
- Probabilidade: Média
- Impacto: Alto
- Mitigação: Testar `n8nChatService` especificamente, adicionar timeout adicional

**R02: Race condition setState**
- Probabilidade: Baixa
- Impacto: Médio
- Mitigação: Usar callback form do setState, testar múltiplos cancelamentos

**R03: Memory leak em AbortControllers**
- Probabilidade: Baixa
- Impacto: Alto
- Mitigação: Cleanup já existe (linha 206), testar com DevTools Profiler

**R04: UX confusa (mensagem parcial)**
- Probabilidade: Média
- Impacto: Baixo
- Mitigação: Adicionar indicador visual "(cancelado)" ao final

### Plano de Rollback:

**Rollback Parcial:**
1. Remover indicador "(cancelado)" se causar confusão
2. Manter botão "Parar" mas sem feedback visual extra

**Rollback Completo:**
1. Remover método `cancelMessage` do ChatContext
2. Remover prop `onCancel` do ChatInput
3. Reverter botão para "Enviar" sempre (desabilitar durante loading)
4. Manter `isDisabled` como única proteção durante loading

## Referências

### 1. Artefatos do projeto:
- `src/dashboard/src/contexts/ChatContext.tsx` - Context com abortControllerRef (linha 36)
- `src/dashboard/src/components/chat/ChatInput.tsx` - Botão de envio
- `src/dashboard/src/types/chat.ts` - Interface ChatContextType
- `src/dashboard/src/hooks/useChat.ts` - Hook de acesso ao contexto
- `src/dashboard/src/services/n8nChatService.ts` - Streaming SSE

### 2. Exemplos:
- `PRPs/2025-10-15-chat-fullscreen-layout.md` - Padrões de modificação do chat

### 3. Fontes externas:
- **AbortController React Guide**: https://www.localcan.com/blog/abortcontroller-nodejs-react-complete-guide-examples
- **Using AbortControllers to Cancel Fetch**: https://westbrookdaniel.com/blog/react-abort-controllers/
- **MDN AbortController**: https://developer.mozilla.org/en-US/docs/Web/API/AbortController
- **fetchEventSource Abort Issue**: https://github.com/Azure/fetch-event-source/issues/84
- **React Cancel Async Requests**: https://thenewstack.io/cancel-asynchronous-react-app-requests-with-abortcontroller/

## Checklist de Execução

- [x] Adicionar método `cancelMessage()` ao ChatContext (expor abort)
- [x] Atualizar `ChatContextType` em `types/chat.ts` com `cancelMessage: () => void`
- [x] Expor `cancelMessage` no Provider do ChatContext
- [x] Adicionar prop `onCancel` ao `ChatInputProps`
- [x] Implementar lógica toggle no botão (isLoading ? Parar : Enviar)
- [x] Trocar ícone condicionalmente (X vs Send) usando lucide-react
- [x] Trocar texto do botão condicionalmente ("Parar" vs "Enviar")
- [x] Ajustar `disabled` do botão (false durante loading, !input.trim() em idle)
- [x] Passar `onCancel={cancelMessage}` no ChatPage.tsx
- [x] Passar `onCancel={cancelMessage}` no ChatWidget (se aplicável)
- [x] Adicionar `setIsLoading(false)` no método cancelMessage
- [x] Testar se AbortError não mostra mensagem de erro (linha 191 do ChatContext)
- [ ] (Opcional) Adicionar indicador visual "(cancelado)" nas mensagens abortadas
- [ ] (Opcional) Filtrar mensagens assistant vazias após abort
- [-] Testar: Enviar e cancelar durante streaming
- [-] Testar: Múltiplos cancelamentos consecutivos
- [-] Testar: Widget compacto (apenas ícone)
- [-] Testar: Mobile 375px (botão touch-friendly)
- [-] Verificar no console: Nenhum erro não tratado ao abortar
- [x] Verificar TypeScript: Compilação sem erros
- [x] Verificar acessibilidade: aria-label adequado no botão

---

**Nível de confiança:** 5/5 — Sistema já possui AbortController implementado, apenas precisa expor método e atualizar UI. Padrão é bem documentado e testado na comunidade React.
