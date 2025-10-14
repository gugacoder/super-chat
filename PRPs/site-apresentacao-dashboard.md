# PRP — Site de Apresentação Dashboard

## Declaração do Problema

**Objetivo em uma linha:**
Criar site de apresentação estático em `src/dashboard` que renderiza arquivos markdown de `docs/atlas/apresentacao/` com design bonito em blocos e navegação entre 9 páginas.

**Escopo:**
- Renderizar 10 arquivos markdown existentes (Home.md + 8 soluções + Tema.md)
- Criar 9 rotas navegáveis (Home + 8 páginas de soluções)
- Design responsivo, limpo, profissional, em blocos
- Navegação fluida entre páginas
- Preservar toda formatação markdown (tabelas, blocos de código, listas)

**Restrições:**
- Usar **exclusivamente** conteúdo de `docs/atlas/apresentacao/*.md`
- Não adicionar conhecimento externo ou conteúdo não presente nos arquivos
- Cor primária obrigatória: `#7566A0` (definida em Tema.md)
- Projeto Vite + React já configurado (não mudar para Next.js)

**Premissas:**
- `vite.config.ts` já existe e está configurado corretamente
- `node_modules` já instalado
- Logo existe em `src/dashboard/public/logo-white.svg`
- Arquivos .md estão em UTF-8 e bem formatados

**Critérios de sucesso:**
- Todas as 9 páginas renderizam corretamente
- Navegação funciona entre todas as páginas
- Design em blocos visualmente atrativo
- Responsivo (mobile, tablet, desktop)
- Markdown preserva formatação (tabelas, código ASCII, listas)
- Performance: carregamento < 2s

**Entregáveis:**
- Aplicação React completa em `src/dashboard/`
- Sistema de rotas com react-router-dom v6
- Componentes reutilizáveis (Header, Navigation, MarkdownContent)
- Páginas para cada solução
- Configuração Tailwind CSS
- `package.json` com todas as dependências

---

## Artefatos e Convenções do Projeto

| Caminho | Tipo | Relevância | Notas |
|---------|------|------------|-------|
| `src/dashboard/vite.config.ts` | Config | Alta | Vite já configurado: React plugin, porta 4000, alias `@` para `./src` |
| `src/dashboard/public/logo-white.svg` | Asset | Média | Logo oficial (20KB) - usar no header |
| `docs/atlas/apresentacao/Home.md` | Conteúdo | Alta | Página inicial com hero e 8 blocos de soluções (9.8KB) |
| `docs/atlas/apresentacao/Recrutamento-Automatizado.md` | Conteúdo | Alta | Solução 1 - 9 etapas do bot WhatsApp (14KB) |
| `docs/atlas/apresentacao/Memória-de-Entrevista.md` | Conteúdo | Alta | Solução 2 - RAG para entrevistas (11KB) |
| `docs/atlas/apresentacao/Dashboard-Analítico.md` | Conteúdo | Alta | Solução 3 - 10 KPIs (14KB) |
| `docs/atlas/apresentacao/Chat-Analítico-com-IA.md` | Conteúdo | Alta | Solução 4 - 2 agentes IA (15KB) |
| `docs/atlas/apresentacao/Humanização-de-Relatórios.md` | Conteúdo | Alta | Solução 5 - 2 agentes (13KB) |
| `docs/atlas/apresentacao/Assistente-de-Expectativas-Inteligente.md` | Conteúdo | Alta | Solução 6 - 3 níveis adaptativos (15KB) |
| `docs/atlas/apresentacao/Matching-Inteligente-Candidato-Assistido.md` | Conteúdo | Alta | Solução 7 - 6 critérios (18KB) |
| `docs/atlas/apresentacao/Plataforma-de-Gestão-para-o-CiaPrime.md` | Conteúdo | Alta | Solução 8 - 4 módulos (17KB) |
| `docs/atlas/apresentacao/Tema.md` | Config | Alta | Cor primária #7566A0 |
| `CLAUDE.md` | Doc | Baixa | Convenções do projeto (LYT, UTF-8, etc) |
| `.claude/commands/git-commit.md` | Doc | Média | Regras de commit (usar ao final) |

---

## Exemplos Aplicáveis

Nenhum exemplo encontrado em `PRPs/exemplos/`. Pasta vazia.

---

## Fontes Externas

| Título | URL | Publicador | Principal aprendizado | Aplicabilidade |
|--------|-----|------------|-----------------------|----------------|
| How to load and render Markdown files into your Vite React app | https://dev.to/onticdani/how-to-load-and-render-markdown-files-into-your-vite-react-app-using-typescript-26jm | DEV Community | Usar `import markdown from './file.md?raw'` com Vite + react-markdown | Importar .md diretamente no Vite |
| react-markdown Examples | https://medium.com/@dimterion/react-markdown-examples-372fa1b21c0c | Medium | react-markdown aceita `children` como string markdown e renderiza com plugins | Componente principal de renderização |
| Mastering React Router DOM with Vite | https://medium.com/@navanitvishwakarma790/mastering-react-router-dom-with-vite-an-optimized-guide-08e870cce6e2 | Medium | React Router v6 usa `<Routes>` + `<Route element={<Component />}>` | Setup de rotas no Vite |
| Best Tailwind CSS Based React Libraries 2024 | https://dev.to/mroman7/best-tailwind-css-based-react-design-libraries-to-use-in-2024-3i8i | DEV Community | Headless UI + Tailwind para componentes sem opinião de design | Componentes limpos e customizáveis |
| Tailwind CSS Official | https://tailwindcss.com/ | Tailwind Labs | PostCSS plugin, purge para produção, utilitários first | Styling system base |

---

## Plano Passo a Passo

### 1. Setup Inicial de Dependências
**Propósito:** Instalar bibliotecas necessárias para routing, markdown e styling
**Entradas:** `src/dashboard/` vazio (exceto vite.config.ts)
**Saída:** `package.json`, `node_modules` atualizados
**Verificação:** `npm list` mostra react-router-dom, react-markdown, tailwindcss, remark-gfm

### 2. Configurar Tailwind CSS
**Propósito:** Setup do Tailwind com cor primária #7566A0
**Entradas:** Tema.md (cor primária)
**Saída:** `tailwind.config.js`, `postcss.config.js`, arquivo CSS global
**Verificação:** Classes Tailwind funcionam, cor primária disponível como `bg-primary` ou `text-primary`

### 3. Criar Estrutura de Pastas
**Propósito:** Organizar código fonte em diretórios claros
**Entradas:** Convenções React padrão
**Saída:** `src/app/`, `src/components/`, `src/lib/`, `src/styles/`
**Verificação:** Estrutura criada e alias `@` funciona

### 4. Implementar Função de Leitura de Markdown
**Propósito:** Carregar arquivos .md em tempo de build/runtime
**Entradas:** Arquivos em `docs/atlas/apresentacao/*.md`
**Saída:** `src/lib/markdown.ts` com função `getMarkdownContent(filename: string): string`
**Verificação:** `getMarkdownContent('Home')` retorna conteúdo de Home.md

### 5. Criar Componente MarkdownContent
**Propósito:** Renderizar markdown com estilo usando react-markdown
**Entradas:** String markdown
**Saída:** `src/components/MarkdownContent.tsx`
**Verificação:** Tabelas, blocos de código ASCII, listas renderizam corretamente

### 6. Criar Componentes de Layout
**Propósito:** Header fixo e Navigation sidebar/menu
**Entradas:** logo-white.svg, lista das 8 soluções
**Saída:** `src/components/Header.tsx`, `src/components/Navigation.tsx`
**Verificação:** Header mostra logo, Navigation lista todas as páginas com links ativos

### 7. Implementar Sistema de Rotas
**Propósito:** Configurar react-router-dom v6 com 9 rotas
**Entradas:** Nomes dos arquivos .md
**Saída:** `src/app/main.tsx` com `<BrowserRouter>`, `src/app/App.tsx` com `<Routes>`
**Verificação:** URLs `/`, `/recrutamento-automatizado`, etc funcionam

### 8. Criar Páginas de Rotas
**Propósito:** Componente para cada solução que carrega e renderiza .md
**Entradas:** Nomes de arquivos .md
**Saída:** 9 arquivos page em `src/pages/` ou inline em Routes
**Verificação:** Cada rota mostra o conteúdo correto do arquivo .md

### 9. Aplicar Design em Blocos
**Propósito:** Estilizar com Tailwind para visual moderno e em blocos
**Entradas:** Estrutura de conteúdo dos .md
**Saída:** Classes Tailwind aplicadas em MarkdownContent e Layout
**Verificação:** Visual bonito, espaçamento consistente, cor primária presente

### 10. Testes de Aceitação
**Propósito:** Validar que tudo funciona
**Entradas:** Aplicação completa
**Saída:** Checklist de testes executado
**Verificação:** Todos os testes passam

---

## Requisitos

### Funcionais:
1. **RF01** - Renderizar 9 páginas navegáveis (Home + 8 soluções)
2. **RF02** - Menu de navegação visível em todas as páginas com links para todas as soluções
3. **RF03** - Header fixo com logo em todas as páginas
4. **RF04** - Suporte completo a markdown: tabelas, blocos de código ASCII, listas, negrito, itálico
5. **RF05** - Destacar rota ativa no menu de navegação
6. **RF06** - URLs amigáveis: `/`, `/recrutamento-automatizado`, `/memoria-de-entrevista`, etc
7. **RF07** - Carregar conteúdo exclusivamente de `docs/atlas/apresentacao/*.md`

### Não funcionais:
1. **RNF01** - Performance: First Contentful Paint < 1.5s
2. **RNF02** - Responsivo: funcionar em mobile (320px+), tablet (768px+), desktop (1024px+)
3. **RNF03** - Acessibilidade: navegação por teclado, semântica HTML5
4. **RNF04** - Manutenibilidade: componentes reutilizáveis, código TypeScript tipado
5. **RNF05** - SEO: meta tags, títulos de página dinâmicos
6. **RNF06** - Cor primária #7566A0 em elementos chave (header, links, CTAs)
7. **RNF07** - Build otimizado: code splitting, tree shaking via Vite

---

## Notas de Implementação

### **Gotchas:**

1. **Vite + Markdown:** Vite não importa `.md` por padrão. Usar sufixo `?raw`:
   ```typescript
   import homeContent from '../../../docs/atlas/apresentacao/Home.md?raw'
   ```

2. **React Router v6 mudanças:** Não usar `<Switch>`, usar `<Routes>`. `component` virou `element`:
   ```tsx
   // ❌ Errado (v5)
   <Route path="/" component={Home} />

   // ✅ Correto (v6)
   <Route path="/" element={<Home />} />
   ```

3. **react-markdown + blocos de código:** Blocos de código ASCII precisam do plugin `remark-gfm`:
   ```bash
   npm install remark-gfm
   ```
   ```tsx
   import remarkGfm from 'remark-gfm'
   <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
   ```

4. **Tailwind Purge:** Tailwind pode remover classes não detectadas. Adicionar safelist no `tailwind.config.js`:
   ```javascript
   module.exports = {
     safelist: ['bg-primary', 'text-primary', 'border-primary'],
     // ...
   }
   ```

5. **Vite Alias `@`:** Já configurado no `vite.config.ts`, mas precisa também no `tsconfig.json`:
   ```json
   {
     "compilerOptions": {
       "paths": {
         "@/*": ["./src/*"]
       }
     }
   }
   ```

6. **Encoding UTF-8:** Todos os `.md` estão em UTF-8. Garantir que Vite leia como UTF-8 (padrão).

### **Padrões e Boas Práticas:**

1. **Estrutura de Componentes:**
   ```
   src/
   ├── app/
   │   ├── main.tsx          # Entry point com BrowserRouter
   │   └── App.tsx           # Routes definitions
   ├── components/
   │   ├── Header.tsx
   │   ├── Navigation.tsx
   │   ├── MarkdownContent.tsx
   │   └── Layout.tsx        # Wrapper com Header + Nav + children
   ├── pages/
   │   ├── Home.tsx
   │   ├── RecrutamentoAutomatizado.tsx
   │   └── ...
   ├── lib/
   │   └── markdown.ts       # Funções helper para importar .md
   └── styles/
       └── globals.css       # @tailwind directives
   ```

2. **Naming Convention de Rotas:**
   - Arquivo: `Recrutamento-Automatizado.md` → URL: `/recrutamento-automatizado`
   - Componente: `RecrutamentoAutomatizado.tsx`

3. **Design em Blocos Pattern:**
   ```tsx
   // Cada seção do markdown vira um bloco visual
   <section className="mb-12 bg-white p-8 rounded-lg shadow-md">
     <h2 className="text-2xl font-bold mb-4 text-primary">Título</h2>
     <div className="prose max-w-none">
       {/* Conteúdo markdown */}
     </div>
   </section>
   ```

4. **Responsive Navigation:**
   - Desktop: Sidebar fixa à esquerda
   - Mobile: Hamburger menu colapsável

### **Snippets de Código:**

**Importar markdown com Vite:**
```typescript
// src/lib/markdown.ts
export function getMarkdownContent(filename: string): string {
  // Vite permite import dinâmico com ?raw
  const modules = import.meta.glob('../../../docs/atlas/apresentacao/*.md', {
    as: 'raw',
    eager: true
  })

  const path = `../../../docs/atlas/apresentacao/${filename}.md`
  return modules[path] || ''
}
```

**MarkdownContent component:**
```tsx
// src/components/MarkdownContent.tsx
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface Props {
  content: string
}

export function MarkdownContent({ content }: Props) {
  return (
    <div className="prose prose-lg max-w-none
                    prose-headings:text-primary
                    prose-a:text-primary
                    prose-code:bg-gray-100
                    prose-pre:bg-gray-900">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </div>
  )
}
```

**tailwind.config.js:**
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7566A0',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
```

---

## Testes e Aceitação

### Casos de teste:

1. **TC01 - Home renderiza:**
   - **Entrada:** Navegar para `/`
   - **Saída esperada:** Exibe hero section e 8 blocos de soluções de Home.md

2. **TC02 - Navegação entre páginas:**
   - **Entrada:** Clicar no link "Recrutamento Automatizado" no menu
   - **Saída esperada:** URL muda para `/recrutamento-automatizado`, conteúdo correto exibido

3. **TC03 - Markdown tabelas:**
   - **Entrada:** Abrir `/chat-analitico-com-ia`
   - **Saída esperada:** Tabelas renderizam com bordas e alinhamento correto

4. **TC04 - Blocos de código ASCII:**
   - **Entrada:** Abrir `/dashboard-analitico`
   - **Saída esperada:** Diagramas ASCII mantêm formatação monoespaçada

5. **TC05 - Responsivo mobile:**
   - **Entrada:** Redimensionar janela para 375px
   - **Saída esperada:** Navigation vira menu hamburguer, conteúdo se ajusta

6. **TC06 - Cor primária presente:**
   - **Entrada:** Inspecionar elementos do header e links
   - **Saída esperada:** #7566A0 aplicado em header, links ativos, headings

7. **TC07 - Todas as rotas funcionam:**
   - **Entrada:** Acessar diretamente URLs: `/memoria-de-entrevista`, `/matching-inteligente-candidato-assistido`, etc
   - **Saída esperada:** Cada URL carrega a página correta sem 404

8. **TC08 - Link ativo destacado:**
   - **Entrada:** Navegar para `/humanizacao-de-relatorios`
   - **Saída esperada:** Item correspondente no menu tem visual diferenciado (bg, borda ou cor)

### Critérios de aceitação:

- ✅ Todas as 9 rotas acessíveis e funcionando
- ✅ Menu de navegação exibe todas as 8 soluções + Home
- ✅ Markdown renderiza perfeitamente (tabelas, listas, código)
- ✅ Design visual atrativo, organizado em blocos
- ✅ Responsivo em todos os tamanhos de tela
- ✅ Cor primária #7566A0 presente em UI
- ✅ Performance: carregamento < 2s
- ✅ Zero erros de console
- ✅ Apenas conteúdo dos arquivos .md usado

### Comandos ou instruções reproduzíveis:

```bash
# 1. Instalar dependências
cd src/dashboard
npm install

# 2. Rodar dev server
npm run dev

# 3. Abrir no navegador
# http://localhost:4000

# 4. Testar navegação
# Clicar em cada item do menu e verificar:
# - URL muda corretamente
# - Conteúdo carrega
# - Link ativo destacado

# 5. Testar responsivo
# Abrir DevTools, mudar viewport:
# - Mobile: 375px
# - Tablet: 768px
# - Desktop: 1920px

# 6. Build de produção
npm run build

# 7. Preview produção
npm run preview

# 8. Verificar bundle size
ls -lh dist/assets/
# JS bundle deve ser < 500KB
```

---

## Riscos e Plano de Rollback

### Riscos:

1. **R01 - Import de .md falha no Vite:**
   - **Probabilidade:** Média
   - **Impacto:** Alto
   - **Mitigação:** Testar import `?raw` primeiro; se falhar, usar fetch() ou vite-plugin-markdown

2. **R02 - Blocos ASCII quebram layout:**
   - **Probabilidade:** Média
   - **Impacto:** Médio
   - **Mitigação:** Usar `<pre>` com `overflow-x-auto` e `font-family: monospace`

3. **R03 - Rotas não funcionam em produção:**
   - **Probabilidade:** Baixa
   - **Impacto:** Alto
   - **Mitigação:** Configurar Vite para SPA fallback: adicionar `build.rollupOptions.input` ou usar hash router

4. **R04 - Performance ruim com arquivos grandes:**
   - **Probabilidade:** Baixa (128KB total é pequeno)
   - **Impacto:** Médio
   - **Mitigação:** Code splitting por rota, lazy loading de componentes

5. **R05 - Tailwind purge remove classes necessárias:**
   - **Probabilidade:** Média
   - **Impacto:** Médio
   - **Mitigação:** Usar safelist ou desabilitar purge em dev

### Plano de rollback:

- Se build falhar: reverter para commit anterior usando `git reset --hard HEAD~1`
- Se import .md falhar: copiar arquivos para `src/dashboard/content/` e usar import direto
- Se React Router causar problemas: usar hash router (`HashRouter`) temporariamente
- Se Tailwind não funcionar: usar CSS modules puro como fallback

---

## Referências

### 1. Artefatos do projeto:
- `src/dashboard/vite.config.ts` - Configuração Vite existente
- `docs/atlas/apresentacao/*.md` - 10 arquivos de conteúdo (128KB total)
- `src/dashboard/public/logo-white.svg` - Logo oficial
- `CLAUDE.md` - Convenções e instruções do projeto

### 2. Exemplos:
- Nenhum exemplo disponível em `PRPs/exemplos/`

### 3. Fontes externas:
- https://dev.to/onticdani/how-to-load-and-render-markdown-files-into-your-vite-react-app-using-typescript-26jm
- https://medium.com/@dimterion/react-markdown-examples-372fa1b21c0c
- https://medium.com/@navanitvishwakarma790/mastering-react-router-dom-with-vite-an-optimized-guide-08e870cce6e2
- https://tailwindcss.com/docs
- https://reactrouter.com/en/main/start/tutorial

---

## Checklist de Execução

- [ ] Criar `package.json` com scripts (dev, build, preview) e dependências (react, react-dom, react-router-dom, react-markdown, remark-gfm, tailwindcss, @tailwindcss/typography)
- [ ] Criar `tsconfig.json` com paths alias `@/*` apontando para `./src/*`
- [ ] Instalar dependências: `npm install`
- [ ] Configurar Tailwind CSS: criar `tailwind.config.js` com cor primária #7566A0
- [ ] Configurar PostCSS: criar `postcss.config.js` com tailwindcss e autoprefixer
- [ ] Criar `src/styles/globals.css` com @tailwind directives
- [ ] Criar estrutura de pastas: `src/app/`, `src/components/`, `src/pages/`, `src/lib/`
- [ ] Implementar `src/lib/markdown.ts` com função para importar arquivos .md usando `import.meta.glob`
- [ ] Criar `src/components/MarkdownContent.tsx` usando react-markdown + remarkGfm
- [ ] Criar `src/components/Header.tsx` com logo e título
- [ ] Criar `src/components/Navigation.tsx` com links para todas as 9 páginas
- [ ] Criar `src/components/Layout.tsx` compondo Header + Navigation + children
- [ ] Criar `src/pages/Home.tsx` importando e renderizando Home.md
- [ ] Criar `src/pages/RecrutamentoAutomatizado.tsx` para primeira solução
- [ ] Criar `src/pages/MemoriaDeEntrevista.tsx` para segunda solução
- [ ] Criar `src/pages/DashboardAnalitico.tsx` para terceira solução
- [ ] Criar `src/pages/ChatAnaliticoComIA.tsx` para quarta solução
- [ ] Criar `src/pages/HumanizacaoDeRelatorios.tsx` para quinta solução
- [ ] Criar `src/pages/AssistenteDeExpectativasInteligente.tsx` para sexta solução
- [ ] Criar `src/pages/MatchingInteligenteCandidatoAssistido.tsx` para sétima solução
- [ ] Criar `src/pages/PlataformaDeGestaoParaOCiaPrime.tsx` para oitava solução
- [ ] Criar `src/app/App.tsx` com react-router-dom Routes definindo todas as 9 rotas
- [ ] Criar `src/app/main.tsx` como entry point com BrowserRouter
- [ ] Criar `index.html` com root div e script apontando para main.tsx
- [ ] Aplicar estilos Tailwind em todos os componentes seguindo design em blocos
- [ ] Adicionar classe `active` para link atual no Navigation usando `useLocation()`
- [ ] Testar navegação entre todas as páginas
- [ ] Testar renderização de tabelas markdown
- [ ] Testar renderização de blocos de código ASCII
- [ ] Testar responsividade em mobile (375px), tablet (768px), desktop (1920px)
- [ ] Executar build: `npm run build`
- [ ] Verificar bundle size em `dist/assets/`
- [ ] Executar preview: `npm run preview` e validar funcionamento
- [ ] Commitar arquivos criados seguindo regras de `.claude/commands/git-commit.md`

---

**ConfidenceScore: 5/5 — justificativa: Requisitos claros, stack definido, fontes autoritativas consultadas, plano sequencial completo, gotchas documentados, testes especificados.**
