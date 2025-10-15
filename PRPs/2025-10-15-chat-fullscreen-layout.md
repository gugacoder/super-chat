# PRP — Chat Full-Screen Layout com Rolagem Interna

## Declaração do Problema

- **Objetivo em uma linha:** Implementar layout full-screen para o chat com rolagem interna, seguindo padrões do ChatGPT onde o chat ocupa 100% da viewport e apenas a área de mensagens rola
- **Escopo:** Página `/dashboard/chat` e componente ChatHistory com CSS/Tailwind
- **Restrições:**
  - Não pode quebrar a experiência mobile
  - Widget de chat (flutuante) deve continuar funcionando normalmente
  - Deve manter responsividade e suporte a dark mode
  - Layout deve ser simples e sem nested scrolling (princípio do ChatGPT)
- **Premissas:**
  - Componentes de chat já existem e funcionam
  - TailwindCSS configurado
  - React 18.3.1 com hooks
- **Critérios de sucesso:**
  - Chat ocupa 100% da altura da viewport (`h-screen`)
  - Apenas a área de mensagens tem scroll interno (`overflow-y-auto`)
  - Header e input fixos (não rolam com mensagens)
  - Sem scroll externo no body/html
  - Performance mantida (sem re-renders excessivos)
  - Sugestões laterais visíveis em desktop, colapsáveis em mobile

## Problema Atual

### Layout Existente (Dashboard/ChatPage.tsx):
```tsx
<div className="min-h-screen bg-gradient-to-br ...">
  <div className="container mx-auto px-4 py-8">
    {/* Header */}
    <div className="mb-6">...</div>

    {/* Chat Layout */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-220px)]">
      <div className="lg:col-span-2 flex flex-col ...">
        <ChatHistory messages={messages} isLoading={isLoading} />
        <ChatInput onSend={sendMessage} isDisabled={isLoading} />
      </div>
      <div className="lg:col-span-1">
        <SuggestedQuestions ... />
      </div>
    </div>
  </div>
</div>
```

### Problemas Identificados:
1. ❌ `min-h-screen` no container externo faz página crescer verticalmente
2. ❌ `h-[calc(100vh-220px)]` usa cálculo fixo que pode falhar em diferentes resoluções
3. ❌ Padding/margin do container criam espaço extra
4. ❌ ChatHistory tem scroll mas está dentro de container com altura calculada incorretamente
5. ❌ Layout não é verdadeiramente full-screen (tem margens e padding)

## Padrões de Mercado (Pesquisa)

### 1. ChatGPT (OpenAI) - Design Guidelines
**Fonte:** https://developers.openai.com/apps-sdk/concepts/design-guidelines/

**Princípios:**
- ✅ **"No nested scrolling"** - Apenas um scroll container, não múltiplos aninhados
- ✅ Card layouts expandem até altura do viewport
- ✅ Máximo width de 768px para legibilidade
- ✅ Scroll suave e otimizado para touch

### 2. Stack Overflow - Flexbox Chat Layout
**Fonte:** https://stackoverflow.com/questions/33513957/can-it-flexbox-chat-window-with-input-at-the-bottom-chats-scrolling-up

**Pattern:**
```css
.chat-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.messages {
  flex: 1;           /* Toma todo espaço disponível */
  overflow-y: auto;  /* Scroll apenas aqui */
}

.input {
  flex-shrink: 0;    /* Não encolhe, fica fixo */
}
```

### 3. Reintech - Building Chat App Layout
**Fonte:** https://reintech.io/blog/building-chat-app-layout-with-flexbox

**Estrutura Recomendada:**
```html
<div class="h-screen flex flex-col">
  <header class="flex-shrink-0">Header fixo</header>
  <main class="flex-1 overflow-y-auto">Mensagens roláveis</main>
  <footer class="flex-shrink-0">Input fixo</footer>
</div>
```

### 4. Full-Screen Layout using Flexbox (GitHub Gist)
**Fonte:** https://gist.github.com/jfsiii/5380802

**Key Concepts:**
- `html, body { height: 100%; margin: 0; }` - Remove scroll do body
- Container principal: `height: 100vh` ou `height: 100%`
- Flexbox `flex-direction: column` para vertical stacking
- `flex: 1` no elemento que deve crescer (mensagens)
- `overflow-y: auto` apenas no scroll container

## Plano Passo a Passo

### 1. Reestruturar ChatPage.tsx - Layout Full-Screen
- **Propósito:** Transformar página em layout full-screen sem scroll externo
- **Entradas:** ChatPage.tsx atual
- **Saída:** Nova estrutura com `h-screen flex flex-col`
- **Verificação:** Página ocupa 100% viewport sem scroll no body

**Estrutura proposta:**
```tsx
<div className="h-screen flex flex-col bg-gradient-to-br ...">
  {/* Header: flex-shrink-0 - Não encolhe, altura fixa */}
  <header className="flex-shrink-0 px-4 py-4 border-b ...">
    <h1>Chat Analítico com IA</h1>
    <button>Limpar Conversa</button>
  </header>

  {/* Main: flex-1 - Ocupa todo espaço restante */}
  <main className="flex-1 overflow-hidden flex">
    {/* Chat Area: 2/3 em desktop, full em mobile */}
    <div className="flex-1 lg:w-2/3 flex flex-col">
      {/* Messages: flex-1 overflow-y-auto - Scroll interno */}
      <div className="flex-1 overflow-y-auto">
        <ChatHistory messages={messages} isLoading={isLoading} />
      </div>

      {/* Input: flex-shrink-0 - Fixo na base */}
      <div className="flex-shrink-0 border-t">
        <ChatInput onSend={sendMessage} isDisabled={isLoading} />
      </div>
    </div>

    {/* Sidebar: 1/3 em desktop, drawer em mobile */}
    <aside className="hidden lg:block lg:w-1/3 border-l overflow-y-auto">
      <SuggestedQuestions ... />
    </aside>
  </main>
</div>
```

### 2. Remover Scroll Externo do ChatHistory
- **Propósito:** ChatHistory não deve ter scroll próprio, apenas renderizar mensagens
- **Entradas:** ChatHistory.tsx
- **Saída:** Remover `overflow-y-auto` do container interno
- **Verificação:** Scroll acontece no parent, não no ChatHistory

**Mudança:**
```tsx
// ANTES
<div className="flex-1 overflow-y-auto p-6 ...">
  {messages.map(...)}
</div>

// DEPOIS
<div className="p-6 space-y-2 ...">
  {messages.map(...)}
  <div ref={scrollRef} />
</div>
```

### 3. Ajustar ChatInput para Ficar Fixo
- **Propósito:** Input sempre visível na base, sem rolar
- **Entradas:** ChatInput.tsx
- **Saída:** Componente sem altura dinâmica problemática
- **Verificação:** Input fica fixo mesmo ao rolar mensagens

### 4. Responsividade Mobile - Drawer para Sugestões
- **Propósito:** Em mobile, sugestões não devem ocupar espaço vertical
- **Entradas:** Breakpoints Tailwind (< 1024px)
- **Saída:** Botão que abre drawer lateral ou bottom sheet
- **Verificação:** Em mobile, chat ocupa 100% largura e sugestões ficam acessíveis via drawer

**Implementação:**
- Desktop: Sidebar fixa (lg:block)
- Mobile: Botão flutuante ou hamburguer que abre drawer

### 5. Otimizar Auto-Scroll
- **Propósito:** Ao receber nova mensagem, scroll automático para o fim
- **Entradas:** useAutoScroll hook
- **Saída:** Hook que detecta parent scroll container corretamente
- **Verificação:** Nova mensagem sempre visível ao chegar

**Mudança no useAutoScroll:**
```tsx
// Detectar parent scrollable ao invés de scrollar o ref
useEffect(() => {
  if (scrollRef.current) {
    const scrollableParent = scrollRef.current.closest('.overflow-y-auto')
    if (scrollableParent) {
      scrollableParent.scrollTop = scrollableParent.scrollHeight
    }
  }
}, [dependency])
```

### 6. Testar em Diferentes Resoluções
- **Propósito:** Garantir que layout funciona em todas resoluções
- **Entradas:** DevTools responsive mode
- **Saída:** Layout funcional em mobile (375px), tablet (768px), desktop (1920px)
- **Verificação:** Checklist de tamanhos

### 7. Adicionar Fade Gradient nos Limites
- **Propósito:** Indicador visual de que há mais conteúdo (padrão ChatGPT)
- **Entradas:** CSS gradient
- **Saída:** Fade no topo e base da área de mensagens quando há scroll
- **Verificação:** Gradiente visível apenas quando há overflow

**CSS:**
```tsx
<div className="relative flex-1 overflow-hidden">
  {/* Top fade */}
  <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-white to-transparent pointer-events-none z-10" />

  {/* Scroll area */}
  <div className="h-full overflow-y-auto px-4">
    <ChatHistory ... />
  </div>

  {/* Bottom fade */}
  <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />
</div>
```

## Requisitos

### Funcionais:
- **RF01:** Página de chat deve ocupar 100% da altura da viewport (`h-screen`)
- **RF02:** Apenas área de mensagens deve ter scroll (`overflow-y-auto`)
- **RF03:** Header deve ser fixo no topo (não rola)
- **RF04:** Input deve ser fixo na base (não rola)
- **RF05:** Sidebar de sugestões visível em desktop, drawer em mobile
- **RF06:** Auto-scroll ao receber nova mensagem
- **RF07:** Indicador visual de overflow (gradiente fade)
- **RF08:** Layout responsivo: mobile (stacked), desktop (2/3 + 1/3)

### Não funcionais:
- **RNF01:** Performance: Sem re-renders excessivos ao rolar
- **RNF02:** Compatibilidade: Chrome, Firefox, Safari
- **RNF03:** Mobile: Touch scroll suave
- **RNF04:** Acessibilidade: Scroll via teclado (setas, Page Up/Down)
- **RNF05:** Dark mode: Gradientes devem ajustar cores

## Notas de Implementação

### Gotchas Conhecidos:

1. **Scroll com flexbox**
   - ⚠️ Problema: `flex-1` sem `overflow-hidden` no parent causa overflow incorreto
   - ✅ Solução: Parent com `flex overflow-hidden`, child com `flex-1 overflow-y-auto`

2. **Height 100vh em mobile**
   - ⚠️ Problema: Em Safari iOS, `100vh` inclui address bar, causando corte
   - ✅ Solução: Usar `dvh` (dynamic viewport height) ou JS para calcular real height

3. **Auto-scroll durante streaming**
   - ⚠️ Problema: Scroll automático pode irritar se usuário tiver rolado manualmente
   - ✅ Solução: Detectar se usuário está no fundo (threshold 50px), só auto-scroll se estiver

4. **Nested scrolling**
   - ⚠️ Problema: Multiple scroll containers confundem usuário
   - ✅ Solução: Apenas UM scroll container (área de mensagens)

### Padrões e Boas Práticas:

**1. Layout Full-Screen com Flexbox:**
```tsx
<div className="h-screen flex flex-col">
  <header className="flex-shrink-0 h-16">Header</header>
  <main className="flex-1 overflow-hidden flex">
    <div className="flex-1 flex flex-col">
      <div className="flex-1 overflow-y-auto">Messages</div>
      <div className="flex-shrink-0">Input</div>
    </div>
  </main>
</div>
```

**2. Auto-Scroll Inteligente:**
```tsx
const isNearBottom = (container: HTMLElement) => {
  const threshold = 50
  const position = container.scrollTop + container.clientHeight
  const bottom = container.scrollHeight
  return position >= bottom - threshold
}

useEffect(() => {
  const scrollContainer = document.querySelector('.overflow-y-auto')
  if (scrollContainer && isNearBottom(scrollContainer)) {
    scrollContainer.scrollTop = scrollContainer.scrollHeight
  }
}, [messages])
```

**3. Fade Gradient Condicional:**
```tsx
const [showTopFade, setShowTopFade] = useState(false)
const [showBottomFade, setShowBottomFade] = useState(false)

const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
  const { scrollTop, scrollHeight, clientHeight } = e.currentTarget
  setShowTopFade(scrollTop > 10)
  setShowBottomFade(scrollTop + clientHeight < scrollHeight - 10)
}

<div onScroll={handleScroll} className="overflow-y-auto">
  {showTopFade && <TopFade />}
  {children}
  {showBottomFade && <BottomFade />}
</div>
```

**4. Mobile Drawer para Sugestões:**
```tsx
// Mobile: Botão flutuante
<button className="lg:hidden fixed bottom-20 right-4 ...">
  <Lightbulb /> Sugestões
</button>

// Desktop: Sidebar
<aside className="hidden lg:block lg:w-1/3 ...">
  <SuggestedQuestions />
</aside>
```

## Testes e Aceitação

### Casos de Teste:

**CT01: Layout full-screen**
- Entrada: Abrir `/dashboard/chat`
- Saída esperada: Chat ocupa 100vh, sem scroll no body

**CT02: Scroll apenas em mensagens**
- Entrada: Enviar 50 mensagens
- Saída esperada: Apenas área de mensagens rola, header/input fixos

**CT03: Auto-scroll ao receber mensagem**
- Entrada: Enviar mensagem, streaming de resposta
- Saída esperada: Scroll automático para última mensagem

**CT04: Auto-scroll cancelável**
- Entrada: Rolar manualmente para cima, receber nova mensagem
- Saída esperada: Não auto-scroll se usuário não estiver no fundo

**CT05: Responsividade mobile**
- Entrada: Resize para 375px largura
- Saída esperada: Chat full-width, sugestões em drawer/hidden

**CT06: Gradiente fade**
- Entrada: Scroll parcialmente para baixo
- Saída esperada: Fade no topo e base visíveis

**CT07: Dark mode**
- Entrada: Toggle dark mode
- Saída esperada: Cores de fade ajustam (from-slate-900)

### Critérios de Aceitação:

- [ ] Chat ocupa 100% viewport height (`h-screen`)
- [ ] Apenas mensagens têm scroll interno
- [ ] Header fixo no topo (não rola)
- [ ] Input fixo na base (não rola)
- [ ] Auto-scroll ao receber nova mensagem (se usuário no fundo)
- [ ] Gradientes fade indicam overflow
- [ ] Mobile: Sugestões em drawer ou colapsadas
- [ ] Desktop: Sidebar 1/3 da largura
- [ ] Performance: <5ms por scroll event
- [ ] Funciona em Chrome, Firefox, Safari
- [ ] Dark mode: Gradientes ajustam cores

### Comandos Reproduzíveis:

**1. Testar localmente:**
```bash
cd src/dashboard
npm run dev
# Abrir http://localhost:5173/dashboard/chat
```

**2. Testar responsividade:**
- Chrome DevTools → Responsive mode
- Testar: 375px (mobile), 768px (tablet), 1920px (desktop)

**3. Testar scroll performance:**
```js
// No console do browser
const scrollContainer = document.querySelector('.overflow-y-auto')
console.time('scroll')
scrollContainer.scrollTop = scrollContainer.scrollHeight
console.timeEnd('scroll')
// Deve ser < 5ms
```

**4. Testar auto-scroll:**
- Enviar 10 mensagens rapidamente
- Verificar que última mensagem sempre visível
- Rolar manualmente para cima
- Enviar nova mensagem
- Verificar que NÃO auto-scroll (usuário não estava no fundo)

## Riscos e Plano de Rollback

### Riscos:

**R01: Safari iOS 100vh issue**
- Probabilidade: Alta
- Impacto: Médio
- Mitigação: Usar `h-dvh` (dynamic viewport height) ou fallback JS

**R02: Performance em listas longas**
- Probabilidade: Média
- Impacto: Alto
- Mitigação: Implementar virtual scrolling se >500 mensagens

**R03: Quebra de widget flutuante**
- Probabilidade: Baixa
- Impacto: Alto
- Mitigação: Widget usa componentes isolados, não deve quebrar

**R04: Gradiente performance**
- Probabilidade: Baixa
- Impacto: Baixo
- Mitigação: Usar CSS puro, sem JS para fade

### Plano de Rollback:

**Rollback Parcial:**
1. Remover gradientes fade (manter layout)
2. Remover drawer mobile (manter sidebar inline)
3. Desabilitar auto-scroll inteligente (sempre scroll)

**Rollback Completo:**
1. Reverter ChatPage.tsx para versão anterior
2. Manter `h-[calc(100vh-220px)]` layout
3. Testar que funcionalidade básica restaurada

## Referências

### 1. Fontes Externas:
- **ChatGPT Design Guidelines**: https://developers.openai.com/apps-sdk/concepts/design-guidelines/
- **Flexbox Chat Layout**: https://stackoverflow.com/questions/33513957/can-it-flexbox-chat-window-with-input-at-the-bottom-chats-scrolling-up
- **Building Chat App with Flexbox**: https://reintech.io/blog/building-chat-app-layout-with-flexbox
- **Full-Screen Flexbox Layout**: https://gist.github.com/jfsiii/5380802
- **Full-Screen Responsive Page**: https://webdesign.tutsplus.com/tutorials/how-to-build-a-full-screen-responsive-page-with-flexbox--cms-32086

### 2. Artefatos do Projeto:
- `src/dashboard/src/pages/Dashboard/ChatPage.tsx` - Página atual
- `src/dashboard/src/components/chat/ChatHistory.tsx` - Lista de mensagens
- `src/dashboard/src/components/chat/ChatInput.tsx` - Input fixo
- `src/dashboard/src/hooks/useAutoScroll.ts` - Hook de scroll

### 3. Princípios Aplicados:
- **Single scroll container** (ChatGPT guideline)
- **Flexbox vertical layout** (Stack Overflow pattern)
- **100vh full-screen** (Envato Tuts+ pattern)
- **Mobile-first responsive** (TailwindCSS best practice)

---

**Nível de confiança:** 5/5 — Plano baseado em padrões consolidados da indústria (ChatGPT, Stack Overflow) e pesquisa extensa de UX de chat interfaces.
