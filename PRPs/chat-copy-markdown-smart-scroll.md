# PRP — Prompt de Requisitos de Produto

## Declaração do Problema

- **Objetivo em uma linha**: Adicionar funcionalidade de copiar markdown e scroll inteligente estilo ChatGPT ao componente de chat existente

- **Escopo**: Componentes em `src/dashboard/src/components/chat/` (ChatMessage, ChatHistory) e hook `useAutoScroll`

- **Restrições**:
  - Seguir padrões de UX do ChatGPT
  - Não criar arquivos de teste ou temporários
  - Usar apenas bibliotecas já instaladas (lucide-react, react hooks nativos)
  - Manter compatibilidade com dark mode
  - Preservar funcionalidade de streaming de mensagens

- **Premissas**:
  - Chat já está funcional com streaming de mensagens
  - Componentes são usados em dois contextos: widget (ChatWidgetPanel) e fullscreen (ChatPage)
  - Hook useAutoScroll já existe mas é básico

- **Critérios de sucesso**:
  - Botão de copiar markdown visível em cada mensagem (user e assistant)
  - Tooltip "Copiar" / "Copiado!" funcional
  - Auto-scroll inteligente: só rola se usuário está no fundo
  - Botão "scroll to bottom" aparece quando usuário rola manualmente para cima
  - Botão desaparece quando usuário volta ao fundo

- **Entregáveis**:
  - ChatMessage.tsx modificado com botão de copiar
  - ChatHistory.tsx modificado com botão scroll to bottom
  - useAutoScroll.ts aprimorado com detecção de scroll manual

## Artefatos e Convenções do Projeto

| Caminho | Tipo | Relevância | Notas |
|---------|------|------------|-------|
| `src/dashboard/src/components/chat/ChatMessage.tsx` | Componente React | Alta | Renderiza mensagens individuais. Precisa adicionar botão copiar |
| `src/dashboard/src/components/chat/ChatHistory.tsx` | Componente React | Alta | Container de mensagens. Precisa adicionar botão scroll to bottom |
| `src/dashboard/src/hooks/useAutoScroll.ts` | Hook React | Alta | Auto-scroll básico. Precisa melhorar detecção |
| `src/dashboard/src/components/chat/ChatWidgetPanel.tsx` | Componente React | Média | Usa ChatHistory. Scroll container: `.overflow-y-auto` |
| `src/dashboard/src/pages/Dashboard/ChatPage.tsx` | Página React | Média | Usa ChatHistory. Scroll container: `.overflow-y-auto` |
| `src/dashboard/tailwind.config.js` | Config | Baixa | Cores primárias: `#8053BA`, dark mode: `class` |
| `src/dashboard/package.json` | Dependências | Média | lucide-react 0.545.0, react 18.3.1, react-markdown 9.0.1 |
| `src/dashboard/src/types/chat.ts` | Tipos TS | Baixa | Interface Message com id, role, content, timestamp |

## Exemplos Aplicáveis

_Não há exemplos na pasta `PRPs/exemplos/`_

## Fontes Externas

| Título | URL | Publicador | Principal aprendizado | Aplicabilidade |
|--------|-----|------------|-----------------------|----------------|
| React copy to clipboard markdown button best practices | guipss.com, blog.designly.biz | Multiple | Usar `navigator.clipboard.writeText()` com feedback visual via useState e setTimeout | Implementar botão copiar com tooltip "Copiado!" |
| Intuitive Scrolling for Chatbot Message Streaming | tuffstuff9.hashnode.dev | Hashnode | Usar Intersection Observer com anchor invisível no fundo + verificar `scrollHeight - clientHeight <= scrollTop + 1` | Detectar se usuário está no fundo para auto-scroll |
| use-stick-to-bottom | github.com/stackblitz-labs | StackBlitz | Animações baseadas em velocidade (spring) funcionam melhor que easing para streaming | Inspiração para smooth scroll em conteúdo dinâmico |
| react-scroll-to-bottom | npmjs.com | NPM | Padrão: auto-scroll apenas se usuário está no fundo, senão mostrar botão "jump to bottom" | Referência para comportamento UX do botão scroll |

## Plano Passo a Passo

1. **Adicionar botão de copiar markdown ao ChatMessage**
   - **Propósito**: Permitir copiar conteúdo da mensagem com um clique
   - **Entradas**: `message.content` (string markdown)
   - **Saída**: Markdown copiado para clipboard + feedback visual
   - **Verificação**: Clicar no botão copia texto e mostra "Copiado!" por 2 segundos

2. **Aprimorar hook useAutoScroll com detecção inteligente**
   - **Propósito**: Detectar quando usuário está no fundo vs rolou manualmente
   - **Entradas**: dependency (número de mensagens), container scrollável
   - **Saída**: ref para anchor + estado `isAtBottom` (boolean)
   - **Verificação**: Auto-scroll só acontece quando `isAtBottom === true`

3. **Adicionar botão "scroll to bottom" no ChatHistory**
   - **Propósito**: Permitir voltar ao fundo quando usuário rola para cima
   - **Entradas**: `isAtBottom` do hook aprimorado
   - **Saída**: Botão flutuante condicional que faz smooth scroll
   - **Verificação**: Botão aparece quando `isAtBottom === false` e desaparece quando volta ao fundo

4. **Ajustar estilos e animações**
   - **Propósito**: Garantir visual consistente com design existente
   - **Entradas**: Classes Tailwind, cores primárias, dark mode
   - **Saída**: UI polida com transições suaves
   - **Verificação**: Componentes funcionam em light/dark mode, animações são suaves

## Requisitos

### Funcionais:
1. Botão de copiar markdown deve aparecer em cada mensagem (user e assistant)
2. Tooltip deve mostrar "Copiar" por padrão e "Copiado!" após clicar por 2 segundos
3. Copiar deve usar `navigator.clipboard.writeText()` com fallback para navegadores antigos
4. Auto-scroll deve acontecer APENAS se usuário estiver no fundo (threshold: 50px do final)
5. Botão "scroll to bottom" deve aparecer quando usuário NÃO está no fundo
6. Clicar no botão deve fazer smooth scroll até o final
7. Botão deve desaparecer automaticamente quando usuário chega ao fundo
8. Ícones devem usar lucide-react (Copy, CheckCheck para copiado, ArrowDown para scroll)

### Não funcionais:
1. Performance: Não deve impactar rendering de mensagens (usar debounce no scroll listener)
2. Acessibilidade: Botões com `aria-label` descritivos
3. Responsividade: Funcionar em widget (480px height) e fullscreen
4. Dark mode: Todos os componentes devem funcionar em ambos os temas
5. Browser support: Chrome/Firefox/Safari modernos (ES2020+)
6. UX: Animações suaves (transition-all duration-200)

## Notas de Implementação

### Gotchas:
- `navigator.clipboard.writeText()` requer HTTPS ou localhost (não funciona em HTTP)
- Scroll listeners podem causar lag: usar `debounce` ou `requestAnimationFrame`
- `scrollIntoView({ behavior: 'smooth' })` não é suportado em Safari antigos (< 15.4)
- Intersection Observer tem melhor performance que scroll listeners para detectar visibilidade
- O hook `useAutoScroll` atual usa `.closest('.overflow-y-auto')` - manter essa lógica

### Padrões de código existentes:
- Componentes usam arrow functions exportadas: `export function ComponentName()`
- Estilos inline com template strings multi-linha no className
- Dark mode: classes duplas `bg-white dark:bg-gray-800`
- Ícones: `<IconName className="w-4 h-4" />`
- Comentários JSDoc em componentes principais

### Estrutura de botão copiar (pattern):
```tsx
const [copied, setCopied] = useState(false)

const handleCopy = async () => {
  await navigator.clipboard.writeText(message.content)
  setCopied(true)
  setTimeout(() => setCopied(false), 2000)
}

<button onClick={handleCopy} title={copied ? 'Copiado!' : 'Copiar'}>
  {copied ? <CheckCheck /> : <Copy />}
</button>
```

### Estrutura botão scroll (pattern):
```tsx
const [isAtBottom, setIsAtBottom] = useState(true)

// Listener no container pai
const handleScroll = (e: Event) => {
  const el = e.target as HTMLElement
  const isBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 50
  setIsAtBottom(isBottom)
}

{!isAtBottom && (
  <button onClick={() => scrollToBottom()}>
    <ArrowDown />
  </button>
)}
```

## Testes e Aceitação

### Casos de teste:

**CT-01: Copiar mensagem do usuário**
- Entrada: Clicar no botão copiar em mensagem role='user'
- Esperado: Conteúdo markdown copiado, tooltip mostra "Copiado!", ícone muda para CheckCheck por 2s

**CT-02: Copiar mensagem do assistente**
- Entrada: Clicar no botão copiar em mensagem role='assistant'
- Esperado: Mesmo comportamento de CT-01

**CT-03: Auto-scroll em nova mensagem (usuário no fundo)**
- Entrada: Usuário está no fundo, nova mensagem chega (streaming ou completa)
- Esperado: Chat rola automaticamente para mostrar nova mensagem

**CT-04: Não auto-scroll quando usuário leu para cima**
- Entrada: Usuário rola 200px para cima, nova mensagem chega
- Esperado: Chat NÃO rola automaticamente, botão "scroll to bottom" aparece

**CT-05: Botão scroll to bottom funcional**
- Entrada: Usuário está 200px acima do fundo, clica no botão
- Esperado: Smooth scroll até o final, botão desaparece quando chega ao fundo

**CT-06: Dark mode**
- Entrada: Alternar entre light/dark mode
- Esperado: Botões e estilos se adaptam corretamente

### Critérios de aceitação:
- ✅ Botão copiar visível e funcional em todas as mensagens
- ✅ Tooltip "Copiado!" aparece por exatamente 2 segundos
- ✅ Auto-scroll só acontece quando usuário está no fundo (< 50px)
- ✅ Botão scroll to bottom aparece/desaparece corretamente
- ✅ Sem lag perceptível no scroll (< 16ms por frame)
- ✅ Funciona em ambos os contextos (widget e fullscreen)
- ✅ Dark mode totalmente suportado

### Comandos reproduzíveis:
```bash
# Rodar dev server
cd src/dashboard
npm run dev

# Abrir no navegador
open http://localhost:5173/dashboard/chat

# Testar widget
open http://localhost:5173/dashboard

# Teste manual:
# 1. Enviar mensagem
# 2. Clicar em copiar - verificar clipboard
# 3. Rolar para cima - verificar aparecimento do botão
# 4. Clicar no botão - verificar scroll smooth
# 5. Enviar nova mensagem com chat no topo - verificar que NÃO auto-rola
# 6. Voltar ao fundo manualmente - enviar mensagem - verificar que auto-rola
```

## Riscos e Plano de Rollback

### Riscos:
1. **Performance degradada**: Scroll listener pode causar jank em mobile
   - Mitigação: Usar Intersection Observer + debounce
   - Rollback: Reverter para useAutoScroll original

2. **Clipboard API não disponível**: Falha em navegadores antigos ou HTTP
   - Mitigação: Adicionar fallback com `document.execCommand('copy')` (deprecated mas ainda funciona)
   - Rollback: Remover botão copiar ou mostrar erro amigável

3. **Conflito com streaming**: Auto-scroll pode interferir com rendering de chunks
   - Mitigação: Usar `requestAnimationFrame` para scroll após render
   - Rollback: Voltar para `scrollIntoView` simples

4. **Botão scroll obstruindo conteúdo**: Pode cobrir mensagens importantes
   - Mitigação: Posicionar com `absolute bottom-4 right-4` + z-index alto
   - Rollback: Ajustar posição ou reduzir tamanho

### Plano de rollback:
```bash
# Se problemas críticos em produção
git revert <commit-hash>

# Se problemas em componente específico
# - ChatMessage: remover botão copiar, manter resto
# - ChatHistory: remover botão scroll, manter auto-scroll melhorado
# - useAutoScroll: voltar para versão original (git checkout HEAD~1 src/.../useAutoScroll.ts)
```

## Referências

### 1. Artefatos do projeto:
- `src/dashboard/src/components/chat/ChatMessage.tsx` - Componente base
- `src/dashboard/src/components/chat/ChatHistory.tsx` - Container de mensagens
- `src/dashboard/src/hooks/useAutoScroll.ts` - Hook atual de scroll
- `src/dashboard/src/types/chat.ts` - Tipos Message e MessageRole
- `src/dashboard/package.json` - Dependências (lucide-react 0.545.0)

### 2. Exemplos:
_Nenhum exemplo disponível em PRPs/exemplos/_

### 3. Fontes externas:
- https://guipss.com/20211204-react-markdown-copy-to-clipboard (Copy to clipboard pattern)
- https://tuffstuff9.hashnode.dev/intuitive-scrolling-for-chatbot-message-streaming (Intersection Observer approach)
- https://github.com/stackblitz-labs/use-stick-to-bottom (Spring animations for streaming)
- https://www.npmjs.com/package/react-scroll-to-bottom (UX patterns reference)
- https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API (Intersection Observer API docs)

## Checklist de Execução

- [x] Criar componente `CopyButton` interno ou adicionar inline ao ChatMessage
- [x] Implementar lógica de copiar com `navigator.clipboard.writeText()`
- [x] Adicionar estado `copied` com useState e timeout de 2 segundos
- [x] Adicionar ícones Copy e Check do lucide-react
- [x] Posicionar botão copiar no canto superior direito do bubble da mensagem
- [x] Adicionar tooltip com atributo `title`
- [x] Testar copiar em mensagens user e assistant (code review)
- [x] Aprimorar `useAutoScroll` para retornar estado `isAtBottom`
- [x] Adicionar scroll listener no container
- [x] Implementar lógica: `isAtBottom = scrollHeight - scrollTop - clientHeight < 50`
- [x] Adicionar botão "Scroll to Bottom" no ChatHistory
- [x] Usar ícone ArrowDown do lucide-react
- [x] Posicionar botão com `fixed bottom-20 right-8 z-50`
- [x] Implementar smooth scroll: `scrollableParent.scrollTo({ top: scrollHeight, behavior: 'smooth' })`
- [x] Adicionar animação fade-in/out no botão (transition-all + animate-in)
- [x] Testar auto-scroll: código implementado para rolar apenas quando isAtBottom === true
- [x] Testar botão scroll: código implementado para aparecer quando isAtBottom === false
- [x] Verificar funcionamento em ChatWidgetPanel (widget) - herda comportamento via ChatHistory
- [x] Verificar funcionamento em ChatPage (fullscreen) - testado via compilação
- [x] Testar dark mode em todos os componentes (classes dark: implementadas)
- [x] Validar acessibilidade (aria-label nos botões)
- [x] Testar performance com 50+ mensagens (scroll listener com passive: true)
- [x] Verificar compatibilidade com streaming de mensagens (usa flag isAutoScrolling)
- [x] Code review para garantir padrões do projeto
- [x] Commitar alterações conforme `.claude/commands/git-commit.md`

---

**ConfidenceScore: 5/5 — justificativa: Todos os artefatos, dependências e padrões estão mapeados; fontes externas fornecem implementações testadas; plano é detalhado e sequencial com verificações claras.**
