# PLAN: Sistema de Navegação de Documentação

## Visão Estratégica

Criar uma experiência de navegação de documentação que seja **intuitiva como um wiki**, **poderosa como um IDE**, e **linkável como a web**. O sistema deve permitir que usuários explorem conhecimento de forma não-linear através de conexões semânticas (wikilinks), enquanto mantém URLs previsíveis e compartilháveis.

---

## 1. Arquitetura de URLs

### 1.1 Estrutura Hierárquica

```
/docs                           → Seletor de bibliotecas
/docs/{library}                 → Página inicial da biblioteca (indexPage)
/docs/{library}/{path}          → Documento específico
/docs/{library}/{path}#anchor   → Seção específica do documento
```

**Exemplos concretos:**
```
/docs                                    → Lista de bibliotecas
/docs/manual                             → README.md da biblioteca "manual"
/docs/manual/atendimento                 → atendimento.md ou atendimento/README.md
/docs/manual/atendimento/procedimentos   → procedimentos.md
/docs/manual/atendimento/procedimentos#validacao → Âncora específica
```

### 1.2 Regras de Resolução de Path

1. **Documento direto**: `/docs/lib/pasta/doc` → `pasta/doc.md`
2. **Pasta com index**: `/docs/lib/pasta` → `pasta/README.md` ou `pasta/index.md`
3. **Documento na raiz**: `/docs/lib/doc` → `doc.md`

### 1.3 URLs Canônicas e Aliases

O sistema deve suportar múltiplas formas de acesso ao mesmo documento:

| URL | Resolve para |
|-----|--------------|
| `/docs/manual/FAQ` | `FAQ.md` |
| `/docs/manual/faq` | `FAQ.md` (case-insensitive) |
| `/docs/manual/pasta/doc` | `pasta/doc.md` |
| `/docs/manual/pasta/doc.md` | `pasta/doc.md` (extensão opcional) |

**Canonical URL**: Sempre redirecionar para a forma canônica (sem extensão, case original).

### 1.4 Query Parameters Preservados

```
?highlight=termo        → Destaca termo no documento
?search=query           → Mantém contexto de busca
?from=path              → Origem do link (para backlink analytics)
```

---

## 2. Componentes de Navegação

### 2.1 Seletor de Bibliotecas (`LibrarySelector`)

**Localização**: Header ou sidebar persistente

**Funcionalidades**:
- Lista todas as bibliotecas disponíveis
- Mostra ícone, cor e status de cada biblioteca
- Indica biblioteca ativa
- Contagem de documentos por biblioteca
- Status de sincronização (synced/pending/offline)

**Estados visuais**:
```
[📚 Documentação]     ← Ativa, synced
[📝 Rascunhos] ⚠️     ← Inativa, pending
[📦 Arquivado] 🔒     ← Archived
```

### 2.2 Breadcrumb Contextual (`DocsBreadcrumb`)

**Estrutura**:
```
Biblioteca > Pasta > Subpasta > Documento
```

**Comportamento**:
- Cada segmento é clicável
- Último segmento (documento atual) não é link
- Suporte a "up" do frontmatter como atalho

**Exemplo**:
```
📚 Manual > 📁 Atendimento > 📁 Procedimentos > 📄 Validação de Balança
```

### 2.3 Navegador de Estrutura (`DocsExplorer`)

**Duas visualizações**:

#### A) Árvore de Arquivos (File Tree)
```
📚 Manual
├── 📁 atendimento/
│   ├── 📄 procedimentos.md
│   └── 📄 regras.md
├── 📄 README.md
└── 📄 FAQ.md
```

**Comportamento**:
- Expandir/colapsar pastas
- Indicador visual do documento ativo
- Drag-and-drop para reorganização (futuro)
- Filtro rápido por nome

#### B) Lista por Tags (Tag Cloud)
```
[atendimento (15)] [procedimento (8)] [regra (5)]

Documentos com "atendimento":
├── 📄 Manual de Atendimento
├── 📄 Procedimentos de Checkout
└── 📄 FAQ do Atendimento
```

### 2.4 Índice do Documento (`DocsTOC`)

**Gerado automaticamente** a partir dos headings:

```
📑 Índice
├── Introdução
├── Procedimentos
│   ├── Validação
│   └── Exceções
├── Regras de Negócio
└── Referências
```

**Comportamento**:
- Scroll spy (indica seção visível)
- Click navega suavemente
- Atualiza hash da URL
- Colapsa em mobile (hamburger)

### 2.5 Painel de Conexões (`DocsConnections`)

**Mostra relacionamentos do documento atual**:

```
🔗 Conexões

↑ Página Pai
  └── Índice de Atendimento

← Links neste documento (outbound)
  ├── Manual de Checkout
  ├── Regras de Validação
  └── FAQ

→ Links para este documento (backlinks)
  ├── Procedimentos Gerais
  └── Treinamento de Novatos
```

---

## 3. Sistema de Wikilinks

### 3.1 Sintaxe Suportada

| Sintaxe | Descrição |
|---------|-----------|
| `[[Nome]]` | Link básico |
| `[[Nome\|Texto]]` | Link com texto alternativo |
| `[[Nome#Seção]]` | Link para âncora |
| `[[Nome#Seção\|Texto]]` | Link com âncora e texto |
| `[[pasta/Nome]]` | Link com path relativo |

### 3.2 Processo de Resolução

```
1. PARSE: Extrair target e displayText do wikilink
   [[Manual de Atendimento|veja o manual]]
   → target: "Manual de Atendimento"
   → displayText: "veja o manual"

2. NORMALIZE: Normalizar nome para busca
   "Manual de Atendimento" → "manual de atendimento"

3. LOOKUP: Buscar no nameIndex
   nameIndex["manual de atendimento"] → ["pasta1/manual.md", "pasta2/manual.md"]

4. SCORE: Calcular proximidade de cada match
   context: "atendimento/doc.md"
   "atendimento/manual.md" → score: 0 (mesmo dir)
   "outro/manual.md" → score: 2 (2 níveis de distância)

5. RESOLVE:
   - 1 match ou scores diferentes → menor score
   - Empate → retornar disambiguation: true

6. RENDER: Gerar link HTML
   <a href="/docs/lib/pasta/manual#secao"
      class="wikilink"
      data-target="Manual de Atendimento">
     veja o manual
   </a>
```

### 3.3 Estados Visuais de Links

```css
/* Link válido */
.wikilink { color: var(--link-color); }

/* Link com hover */
.wikilink:hover { text-decoration: underline; }

/* Link não resolvido (documento não existe) */
.wikilink-broken { color: var(--error-color); opacity: 0.7; }

/* Link ambíguo (precisa desambiguação) */
.wikilink-ambiguous { border-bottom: 2px dotted var(--warning-color); }

/* Link para documento atual */
.wikilink-self { font-weight: bold; cursor: default; }
```

### 3.4 Preview de Link (Hover Card)

Ao passar o mouse sobre um wikilink, mostrar preview:

```
┌─────────────────────────────────────┐
│ 📄 Manual de Atendimento            │
│ 📁 atendimento/manual.md            │
│─────────────────────────────────────│
│ Este manual descreve os             │
│ procedimentos padrão de             │
│ atendimento ao cliente...           │
│─────────────────────────────────────│
│ Tags: atendimento, procedimento     │
│ Tipo: mapa                          │
└─────────────────────────────────────┘
```

### 3.5 Desambiguação Inline

Quando um link tem múltiplos matches com mesmo score:

```
┌─────────────────────────────────────┐
│ 🔍 Múltiplos documentos encontrados │
│─────────────────────────────────────│
│ ○ atendimento/README.md             │
│   "Índice do Atendimento"           │
│                                     │
│ ○ checkout/README.md                │
│   "Índice do Checkout"              │
│─────────────────────────────────────│
│ Escolha qual documento abrir        │
└─────────────────────────────────────┘
```

---

## 4. Sistema de Âncoras

### 4.1 Geração de IDs

**Algoritmo de slug**:
```typescript
function generateAnchorId(heading: string): string {
  return heading
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove acentos
    .replace(/[^a-z0-9\s-]/g, '')    // Remove especiais
    .trim()
    .replace(/\s+/g, '-')            // Espaços → hífens
    .replace(/-+/g, '-')             // Múltiplos hífens → um
}

// "Validação de Balança" → "validacao-de-balanca"
// "1. Introdução" → "1-introducao"
// "FAQ & Dúvidas" → "faq-duvidas"
```

### 4.2 Conflitos de ID

Se dois headings gerarem mesmo ID:
```
## Introdução        → #introducao
## Introdução        → #introducao-1
## Introdução        → #introducao-2
```

### 4.3 Deep Linking

**URL com âncora**: `/docs/manual/atendimento#validacao`

**Comportamento ao carregar**:
1. Parse hash da URL
2. Renderizar documento
3. Aguardar DOM ready
4. Scroll suave até elemento
5. Highlight temporário (2s)

**CSS de highlight**:
```css
:target {
  animation: anchor-highlight 2s ease-out;
}

@keyframes anchor-highlight {
  0% { background-color: var(--highlight-color); }
  100% { background-color: transparent; }
}
```

### 4.4 Botão "Copy Link to Section"

Cada heading tem um botão de link:

```
## Validação de Balança 🔗
                        ↑ aparece no hover
```

**Ao clicar**:
1. Copia URL completa com âncora
2. Toast: "Link copiado!"
3. URL copiada: `https://app.com/docs/manual/atendimento#validacao-de-balanca`

---

## 5. Renderização de Conteúdo

### 5.1 Pipeline de Processamento

```
Raw Markdown
    ↓
1. FRONTMATTER EXTRACTION
   - Parse YAML header
   - Extrair title, tags, type, up
    ↓
2. WIKILINK RESOLUTION
   - Encontrar todos [[links]]
   - Resolver cada um via API/cache
   - Substituir por HTML links
    ↓
3. ANCHOR GENERATION
   - Encontrar todos headings
   - Gerar IDs únicos
   - Adicionar botão de copy link
    ↓
4. MARKDOWN RENDERING
   - Converter MD → HTML
   - Syntax highlighting em code blocks
   - Tabelas responsivas
    ↓
5. POST-PROCESSING
   - Links externos: target="_blank"
   - Imagens: lazy loading
   - Emojis: renderização nativa
    ↓
Rendered HTML
```

### 5.2 Componentes Especiais

**Callouts** (via blockquote com prefixo):
```markdown
> [!NOTE] Observação importante
> Este é um callout de nota.

> [!WARNING] Atenção
> Cuidado com esta operação.

> [!TIP] Dica
> Use este atalho para agilizar.
```

**Embeds** (transclusion):
```markdown
![[OutroDocumento]]           → Embute documento inteiro
![[OutroDocumento#Seção]]     → Embute apenas seção
```

**Task lists**:
```markdown
- [x] Tarefa concluída
- [ ] Tarefa pendente
```

---

## 6. Estados e Navegação

### 6.1 Estado Global de Documentação

```typescript
interface DocsState {
  // Biblioteca ativa
  currentLibrary: string | null
  libraries: DocsLibrary[]

  // Documento atual
  currentDocument: {
    path: string
    content: string
    frontmatter: DocFrontmatter
    toc: TocItem[]
    links: ResolvedLink[]
    backlinks: BacklinkInfo[]
  } | null

  // Navegação
  history: NavigationEntry[]
  historyIndex: number

  // Cache
  documentCache: Map<string, CachedDocument>
  linkResolutionCache: Map<string, ResolveResponse>

  // UI
  sidebarOpen: boolean
  tocVisible: boolean
  connectionsVisible: boolean
}
```

### 6.2 Histórico de Navegação

**Comportamento similar a browser**:
- Back/Forward via botões dedicados
- Keyboard: Alt+← / Alt+→
- Histórico persiste na sessão
- Limite de 50 entradas

```typescript
interface NavigationEntry {
  library: string
  path: string
  anchor?: string
  scrollPosition: number
  timestamp: number
}
```

### 6.3 Transições de Navegação

**Entre documentos**:
1. Salvar scroll position atual
2. Mostrar skeleton/loading
3. Fetch novo documento (ou cache hit)
4. Render com fade-in
5. Scroll para topo (ou âncora)

**Dentro do documento (âncora)**:
1. Atualizar URL hash
2. Smooth scroll até âncora
3. Atualizar TOC highlight
4. Não adicionar ao histórico se mesmo documento

---

## 7. Busca e Descoberta

### 7.1 Barra de Busca Global

**Command Palette style** (Ctrl+K ou Cmd+K):

```
┌─────────────────────────────────────────────┐
│ 🔍 Buscar na documentação...                │
├─────────────────────────────────────────────┤
│ Recentes                                    │
│ ├── 📄 Manual de Atendimento               │
│ └── 📄 FAQ                                  │
├─────────────────────────────────────────────┤
│ Sugestões                                   │
│ ├── 📄 Procedimentos de Checkout           │
│ ├── 📄 Regras de Validação                 │
│ └── 📁 atendimento/ (5 docs)               │
└─────────────────────────────────────────────┘
```

**Ao digitar**:
```
┌─────────────────────────────────────────────┐
│ 🔍 validação balança                        │
├─────────────────────────────────────────────┤
│ Documentos                                  │
│ ├── 📄 Validação de Balança     score: 1.0 │
│ │   ...procedimento de **validação**...    │
│ ├── 📄 Manual de Checkout       score: 0.8 │
│ │   ...**balança** do selfcheckout...      │
│ └── 📄 Regras Gerais            score: 0.4 │
│     ...regra de **validação**...           │
├─────────────────────────────────────────────┤
│ Tags relacionadas                           │
│ └── [validacao] [balanca] [checkout]       │
└─────────────────────────────────────────────┘
```

### 7.2 Filtros Avançados

```
type:mapa                → Apenas documentos tipo "mapa"
tag:atendimento          → Apenas com tag "atendimento"
folder:procedimentos     → Apenas na pasta "procedimentos"
has:table                → Documentos com tabelas
has:code                 → Documentos com código
updated:7d               → Modificados nos últimos 7 dias
```

**Combinação**:
```
type:mapa tag:atendimento balança
```

### 7.3 Página de Tags

Rota: `/docs/{library}/tags`

```
📚 Manual > Tags

[atendimento (15)] [procedimento (8)] [regra (5)] [mapa (12)]
[checkout (7)] [balança (3)] [validação (4)] [exceção (2)]

─────────────────────────────────────────────

Clique em uma tag para ver documentos relacionados.
```

---

## 8. Layout e Responsividade

### 8.1 Layout Desktop (>1024px)

```
┌────────────────────────────────────────────────────────────────┐
│ Header: [Logo] [Library Selector ▼] [Search] [User]           │
├──────────┬─────────────────────────────────┬──────────────────┤
│ Sidebar  │ Content                         │ Right Panel      │
│ 280px    │ flex-1                          │ 280px            │
│          │                                 │                  │
│ Explorer │ Breadcrumb                      │ TOC              │
│ ────     │ ─────────                       │ ───              │
│ 📁 pasta │                                 │ • Intro          │
│ └ 📄 doc │ # Título do Documento           │ • Seção 1        │
│ 📁 outra │                                 │   • Sub 1.1      │
│          │ Conteúdo markdown renderizado   │   • Sub 1.2      │
│          │ com [[wikilinks]] clicáveis     │ • Seção 2        │
│          │                                 │                  │
│ Tags     │                                 │ Connections      │
│ ────     │                                 │ ───────────      │
│ [tag1]   │                                 │ ↑ Parent         │
│ [tag2]   │                                 │ ← Outbound (3)   │
│          │                                 │ → Backlinks (2)  │
└──────────┴─────────────────────────────────┴──────────────────┘
```

### 8.2 Layout Tablet (768px - 1024px)

```
┌────────────────────────────────────────────┐
│ Header: [☰] [Library ▼] [🔍] [User]        │
├────────────────────────────────────────────┤
│ Breadcrumb                           [📑]  │
├────────────────────────────────────────────┤
│                                            │
│ Content                                    │
│                                            │
│ (Sidebar e TOC em drawer/overlay)          │
│                                            │
└────────────────────────────────────────────┘
```

### 8.3 Layout Mobile (<768px)

```
┌──────────────────────────┐
│ [☰] Manual          [🔍] │
├──────────────────────────┤
│ 📁 > pasta > doc         │
├──────────────────────────┤
│                          │
│ # Título                 │
│                          │
│ Conteúdo                 │
│                          │
│                          │
├──────────────────────────┤
│ [📑 TOC] [🔗 Links]      │
└──────────────────────────┘
```

### 8.4 Modo Leitura Focada

Atalho: `Ctrl+Shift+F` ou botão dedicado

- Remove sidebar e right panel
- Conteúdo centralizado (max-width: 720px)
- Tipografia otimizada para leitura
- TOC disponível via floating button

---

## 9. Performance e Cache

### 9.1 Estratégia de Cache

```typescript
// Cache em memória (contexto React)
const documentCache = new Map<string, {
  content: string
  frontmatter: DocFrontmatter
  toc: TocItem[]
  timestamp: number
}>()

// Cache de resolução de links
const linkCache = new Map<string, {
  results: ResolveMatch[]
  disambiguation: boolean
  timestamp: number
}>()

// TTL: 5 minutos ou até mudança de versão
const CACHE_TTL = 5 * 60 * 1000
```

### 9.2 Prefetch Inteligente

**Links visíveis**: Prefetch documentos linkados quando entram no viewport

```typescript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = entry.target.dataset.target
      prefetchDocument(target)
    }
  })
})
```

**Navegação provável**: Prefetch documento pai e irmãos

### 9.3 Stale-While-Revalidate

1. Servir do cache imediatamente
2. Revalidar em background
3. Atualizar se conteúdo mudou
4. Invalidar quando versão da biblioteca mudar

---

## 10. Integrações e Extensibilidade

### 10.1 Deep Links para Outras Partes do Sistema

**Chat pode referenciar docs**:
```
Confira o procedimento em [docs://manual/atendimento/validacao]
```

**Docs podem referenciar chat**:
```
Pergunte ao assistente sobre [[?:balança do selfcheckout]]
```

### 10.2 Embed em Outros Contextos

**Widget de documentação**:
```tsx
<DocsEmbed
  library="manual"
  path="atendimento/procedimentos"
  section="validacao"
  height={400}
/>
```

### 10.3 API de Navegação Programática

```typescript
// Navegar para documento
docsNavigate({ library: 'manual', path: 'doc', anchor: 'section' })

// Resolver link
const resolved = await docsResolve('Nome do Doc', currentContext)

// Buscar
const results = await docsSearch('query', { library: 'manual' })
```

---

## 11. Acessibilidade

### 11.1 Navegação por Teclado

| Tecla | Ação |
|-------|------|
| `Tab` | Navegar entre links |
| `Enter` | Ativar link |
| `Escape` | Fechar modais/dropdowns |
| `Ctrl+K` | Abrir busca |
| `Alt+←` | Voltar no histórico |
| `Alt+→` | Avançar no histórico |
| `Home` | Ir para topo |
| `End` | Ir para fim |

### 11.2 Screen Readers

- Landmarks ARIA para regiões
- Links com `aria-label` descritivo
- TOC como `nav` com label
- Live regions para notificações

### 11.3 Preferências do Usuário

- `prefers-reduced-motion`: Desabilitar animações
- `prefers-color-scheme`: Dark/light mode
- Alto contraste disponível

---

## 12. Plano de Implementação

### Fase 1: Core Navigation
- [ ] Estrutura de rotas `/docs/{lib}/{path}`
- [ ] DocsContext com estado global
- [ ] Componente de conteúdo com markdown rendering
- [ ] Breadcrumb básico
- [ ] Seletor de biblioteca

### Fase 2: Wikilinks
- [ ] Parser de wikilinks no markdown
- [ ] Integração com API de resolução
- [ ] Estados visuais de links
- [ ] Desambiguação inline

### Fase 3: Âncoras e TOC
- [ ] Geração de IDs para headings
- [ ] Componente TOC com scroll spy
- [ ] Deep linking com hash
- [ ] Copy link to section

### Fase 4: Explorer e Conexões
- [ ] Árvore de arquivos
- [ ] Lista por tags
- [ ] Painel de conexões (outbound/backlinks)
- [ ] Preview de links (hover)

### Fase 5: Busca
- [ ] Barra de busca global
- [ ] Command palette (Ctrl+K)
- [ ] Filtros avançados
- [ ] Histórico de buscas

### Fase 6: Polish
- [ ] Responsividade completa
- [ ] Modo leitura focada
- [ ] Cache e prefetch
- [ ] Acessibilidade completa
- [ ] Testes E2E

---

## Anexo: Decisões de Design

### Por que URLs sem extensão?
- Mais clean e memorável
- Permite mudar formato no futuro
- Padrão em wikis modernos

### Por que resolver wikilinks no cliente?
- Menor latência (usa cache local)
- Permite resolver em batch
- Fallback para API quando necessário

### Por que TOC no right panel?
- Não compete com navegação principal
- Visível junto ao conteúdo
- Padrão em documentações técnicas (MDN, docs.github)

### Por que histórico próprio vs browser?
- Permite transições suaves
- Preserva scroll position
- Não perde estado ao navegar
