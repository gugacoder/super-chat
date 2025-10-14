# PRP-001: Webapp Prototype Cia Cuidadores

**Data de criação:** 2025-10-14
**Versão:** 1.0
**Status:** Em desenvolvimento

---

## Declaração do Problema

**Objetivo em uma linha:**
Desenvolver webapp PoC **100% demonstrativo** com hierarquia "Dores e Soluções", navegação completa e 4 demos interativos usando **dados mockados sintéticos** (sem integração com APIs reais).

**Escopo:**
- Webapp Next.js com App Router (TypeScript)
- Site map baseado em `atlas/dots/Dores e Soluções.md`
- Páginas de conteúdo: Projeto, Dores, Soluções, Arquitetura, Implementação, ROI
- 4 demos interativos funcionais:
  - Humanização de Relatórios (input → output lado a lado)
  - Dashboard Analítico (10 cards + gráficos interativos)
  - Matching Inteligente (wizard 4 fases com score breakdown)
  - Recrutamento Automatizado (simulação WhatsApp flow)
- **Dados 100% mockados/sintéticos** (baseados na estrutura dos arquivos `.tmp/*.json`)
- Design responsivo com Tailwind CSS
- Conteúdo em português brasileiro

**Restrições:**
- **PoC demonstrativo** - não produção final, SEM integração com APIs reais
- Dados sensíveis devem ser redatados (PII mascarado nos mocks)
- Next.js App Router obrigatório
- Deve rodar `npm install && npm run dev` sem configuração adicional
- Não criar arquivos temporários/backup fora da estrutura oficial
- Suportar apenas Chrome/Firefox/Safari modernos
- **Não implementar camada de integração com PrimeCare API** (apenas demos mockados)

**Premissas:**
- Estrutura de dados documentada em `.tmp/` serve como **referência** para criar mocks sintéticos
- Documentação completa em `atlas/dots/` e `atlas/maps/` fornece conteúdo para páginas
- Stakeholder (Raquel) disponível para validação visual do demo
- Ambiente de desenvolvimento Node.js 18+ disponível
- **Não há requisitos de integração com sistemas externos** (demo standalone)

**Critérios de sucesso:**
1. Todas as rotas renderizando com conteúdo estruturado
2. 4 demos operacionais end-to-end com mock data
3. Cross-links Dores ↔ Soluções funcionais
4. Projeto roda `npm install && npm run dev` sem erros
5. Build de produção (`npm run build`) sem warnings críticos
6. TypeScript sem erros `strict: true`
7. Responsive design (mobile, tablet, desktop)
8. Tempo de carregamento <3s em 3G

**Entregáveis:**
- Webapp funcional em `src/dashboard/`
- `README.md` com instruções de setup (apenas `npm install && npm run dev`)
- Dados mockados sintéticos em `src/dashboard/data/mocks/`
- Componentes reutilizáveis documentados
- Demo 100% funcional offline (sem dependências externas)

---

## Artefatos e Convenções do Projeto

| Caminho | Tipo | Relevância | Notas |
|---------|------|------------|-------|
| `atlas/dots/Dores e Soluções.md` | Documentação | **Alta** | Estrutura hierárquica principal - base para site map |
| `atlas/dots/Arquitetura de Soluções.md` | Documentação | **Alta** | 3 níveis arquiteturais, 6 agentes, fluxos de integração |
| `atlas/dots/Plano de Implementação.md` | Documentação | Média | Sequência de fases, dependências, roadmap |
| `atlas/dots/Humanização de Relatórios.md` | Especificação | **Alta** | Spec detalhada do Demo 1 |
| `atlas/dots/Matching Inteligente Candidato-Assistido.md` | Especificação | **Alta** | Spec detalhada do Demo 3 (critérios, scoring) |
| `atlas/dots/Recrutamento Automatizado.md` | Especificação | Média | Spec do Demo 4 (flow WhatsApp) |
| `atlas/dots/Dashboard Analítico.md` | Especificação | **Alta** | Spec do Demo 2 (10 cards) |
| `.tmp/curriculos.json` | Referência | Média | 4.487 currículos reais (5.7MB) - usar estrutura para criar mocks sintéticos |
| `.tmp/entrevistas.json` | Referência | Média | 1.047 entrevistas (1.5MB) - referência de schema |
| `.tmp/funcionarios_todos.json` | Referência | Média | 720 funcionários (1MB) - referência de schema |
| `.tmp/assistidos_todos.json` | Referência | Baixa | 186 assistidos (834KB) - referência opcional |
| `CLAUDE.md` | Convenções | **Alta** | LYT structure, git workflow, encoding UTF-8 |
| `.gitignore` | Config | Média | Confirmar que `.env`, `node_modules/`, `.next/` estão ignorados |
| `src/` (vazio) | Estrutura | **Alta** | Começando do zero - implementar estrutura Next.js |

---

## Exemplos Aplicáveis

**Nenhum exemplo encontrado em `PRPs/exemplos/`** - diretório vazio.

**Alternativa:** Usar estrutura padrão Next.js App Router conforme documentação oficial e best practices 2025.

---

## Fontes Externas

| Título | URL | Publicador | Principal Aprendizado | Aplicabilidade |
|--------|-----|------------|-----------------------|----------------|
| Best Practices for Organizing Your Next.js 15 2025 | dev.to/bajrayejoon | DEV Community | Estrutura `src/app/`, `src/components/ui/`, `src/lib/`, `src/types/` | **Alta** - Usar para organizar projeto |
| Next.js App Router TypeScript Config | nextjs.org/docs | Vercel | `typedRoutes: true` para type-safe navigation, TypeScript plugin | **Alta** - Configurar `next.config.ts` |
| Recharts - React Charting Library | recharts.org | Recharts | LineChart, BarChart, PieChart com API component-based | **Alta** - Usar para Dashboard Demo |
| Testing Next.js API Routes | blog.arcjet.com | Arcjet | `next-test-api-route-handler` e `node-mocks-http` | Média - Para testes futuros |
| Mock APIs with Next.js and Faker.js | medium.com/@ekkachai | Medium | API routes `/api/` com Faker.js para dados sintéticos | **Alta** - Usar para `/api/mocks/` |
| MSW (Mock Service Worker) | mswjs.io | MSW | Intercepta requests no network level (browser + node) | Média - Alternativa avançada |
| Tailwind CSS Dashboard Components | tailadmin.com | TailAdmin | 500+ componentes free (charts, tables, forms) | **Alta** - Inspiração para layout |
| TypeScript with Next.js | prismic.io/blog | Prismic | Type-safe routing, Server Components, Client Components | **Alta** - Padrões TS |

---

## Plano Passo a Passo

### Passo 1: Bootstrap do Projeto Next.js
**Propósito:** Criar estrutura base do projeto com Next.js 14+, TypeScript, Tailwind CSS
**Entradas:** Prompt original, artefatos de documentação
**Saída:** Projeto inicializável com `npm run dev`
**Verificação:** `npm run dev` roda sem erros, página inicial renderiza

**Ações:**
1. Executar `npx create-next-app@latest src/dashboard --typescript --tailwind --app --src-dir --import-alias "@/*"`
2. Configurar `tsconfig.json` com `strict: true`, paths para `@/*`
3. Instalar dependências: `recharts`, `clsx`, `tailwind-merge`, `@faker-js/faker` (para gerar mocks)
4. Configurar `next.config.ts` com `typedRoutes: true`
5. Verificar `.gitignore` inclui `.next/`, `node_modules/`

---

### Passo 2: Estrutura de Pastas e Arquitetura
**Propósito:** Implementar estrutura de pastas modular e escalável
**Entradas:** Artefatos do projeto, best practices Next.js 2025
**Saída:** Estrutura de pastas completa e documentada
**Verificação:** Todas as pastas criadas, `README.md` atualizado

**Estrutura proposta:**
```
src/dashboard/
├── app/
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home
│   ├── projeto/
│   │   └── page.tsx
│   ├── dores/
│   │   ├── page.tsx               # Index de dores
│   │   └── [slug]/
│   │       └── page.tsx           # Dynamic pain pages
│   ├── solucoes/
│   │   ├── page.tsx               # Index de soluções
│   │   └── [slug]/
│   │       └── page.tsx           # Dynamic solution pages
│   ├── arquitetura/
│   │   └── page.tsx
│   ├── implementacao/
│   │   └── page.tsx
│   ├── roi/
│   │   └── page.tsx
│   ├── demos/
│   │   ├── page.tsx               # Index de demos
│   │   ├── humanizacao-relatorios/
│   │   │   └── page.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── matching/
│   │   │   └── page.tsx
│   │   └── recrutamento/
│   │       └── page.tsx
│   └── api/
│       └── mocks/
│           └── route.ts           # Mock API endpoints
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Container.tsx
│   │   └── Breadcrumb.tsx
│   ├── presentation/
│   │   ├── StatCard.tsx
│   │   ├── MetricGrid.tsx
│   │   ├── Section.tsx
│   │   └── CTAButton.tsx
│   └── demos/
│       ├── ReportHumanizer.tsx
│       ├── AnalyticsDashboard.tsx
│       ├── MatchingWizard.tsx
│       └── RecruitmentChatSim.tsx
├── lib/
│   ├── utils.ts                   # Utility functions
│   ├── constants.ts               # App constants
│   └── data-access.ts             # Data layer abstraction
├── data/
│   ├── mocks/
│   │   ├── curriculos.mock.json
│   │   ├── entrevistas.mock.json
│   │   ├── funcionarios.mock.json
│   │   └── relatorios.mock.json
│   └── schemas/
│       └── primecare.types.ts     # TypeScript types
├── styles/
│   └── globals.css
└── public/
    ├── logo-cia-cuidadores.svg
    └── images/
```

---

### Passo 3: Camada de Dados e Mocking (100% Sintético)
**Propósito:** Criar dados mockados sintéticos com estrutura realista para demos
**Entradas:** Schemas extraídos de `.tmp/*.json` (apenas estrutura)
**Saída:** Módulo `mock-data.ts` com geradores de dados sintéticos, arquivos JSON estáticos
**Verificação:** `getMockData('curriculos')` retorna array com ~50 registros sintéticos válidos

**Ações:**
1. Definir tipos TypeScript em `data/schemas/types.ts`:
   - `Curriculo`, `Entrevista`, `Funcionario`, `Assistido`, `Relatorio`
   - Baseados na estrutura observada em `.tmp/*.json` (não copiar dados reais)

2. Criar gerador de dados sintéticos com Faker.js:
   ```typescript
   // lib/mock-data.ts
   import { faker } from '@faker-js/faker/locale/pt_BR'

   faker.seed(1337) // Seed determinístico

   export function generateCurriculos(count = 50): Curriculo[] {
     return Array.from({ length: count }, (_, i) => ({
       id: i + 1,
       nome: faker.person.fullName(),
       cpf: faker.string.numeric('###.###.###-##'),
       telefone: faker.phone.number('(##) #####-####'),
       email: faker.internet.email(),
       regiao: faker.helpers.arrayElement(['Centro', 'Norte', 'Sul', 'Leste']),
       experiencias: generateExperiencias(),
       // ... outros campos
     }))
   }
   ```

3. Gerar arquivos JSON estáticos em `data/mocks/`:
   ```bash
   # Script one-time: npm run generate-mocks
   # Cria: curriculos.json, entrevistas.json, funcionarios.json, relatorios.json
   # ~50 registros cada (suficiente para demos)
   ```

4. Implementar `lib/data-access.ts` (versão simplificada):
   ```typescript
   import curriculosMock from '@/data/mocks/curriculos.json'
   import entrevistasMock from '@/data/mocks/entrevistas.json'

   export function getMockData<T>(
     resource: 'curriculos' | 'entrevistas' | 'funcionarios' | 'assistidos'
   ): T[] {
     const mocks = {
       curriculos: curriculosMock,
       entrevistas: entrevistasMock,
       // ... outros
     }
     return mocks[resource] as T[]
   }
   ```

---

### Passo 4: Layout Global e Componentes Base
**Propósito:** Implementar layout consistente com Header, Footer, navegação
**Entradas:** Design patterns Tailwind, logo da empresa
**Saída:** Layout responsivo funcional, componentes reutilizáveis
**Verificação:** Navegar entre páginas mantém layout consistente

**Componentes prioritários:**

**Header:**
```tsx
// components/layout/Header.tsx
export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Logo />
          <MainMenu items={[
            { label: 'Projeto', href: '/projeto' },
            { label: 'Dores', href: '/dores' },
            { label: 'Soluções', href: '/solucoes', dropdown: true },
            { label: 'Arquitetura', href: '/arquitetura' },
            { label: 'Implementação', href: '/implementacao' },
            { label: 'Demos', href: '/demos', highlighted: true }
          ]} />
        </div>
      </nav>
    </header>
  )
}
```

**Footer:**
```tsx
// components/layout/Footer.tsx
export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <QuickLinks />
          <Contact />
          <Credits lastUpdated={new Date()} />
        </div>
      </div>
    </footer>
  )
}
```

**Breadcrumb:**
```tsx
// components/layout/Breadcrumb.tsx
export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm">
      {items.map((item, i) => (
        <React.Fragment key={i}>
          {i > 0 && <ChevronRight className="w-4 h-4" />}
          {item.href ? (
            <Link href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  )
}
```

---

### Passo 5: Páginas de Conteúdo (Grupo 1)
**Propósito:** Implementar páginas de apresentação com conteúdo estruturado
**Entradas:** Arquivos markdown de `atlas/dots/` e `atlas/maps/`
**Saída:** Páginas funcionais: Home, Projeto, Dores, Soluções, Arquitetura, Implementação, ROI
**Verificação:** Todas as páginas renderizam, links cruzados funcionam, conteúdo em português

**Estratégia de conteúdo:**
1. **Opção A (estática):** Copiar conteúdo markdown para componentes React
2. **Opção B (dinâmica):** Ler markdown em build time via `fs.readFile()` em Server Components
3. **Recomendação:** Usar Opção A para PoC (mais simples, sem dependências)

**Páginas prioritárias:**

**Home (`app/page.tsx`):**
- Hero section com logo, tagline, CTA principal
- Grid de 5 dores principais (cards com ícones)
- Preview das 4 demos
- Call-to-action: "Explorar Soluções" e "Ver Demos"

**Dores (`app/dores/page.tsx`):**
- Overview das 5 dores principais
- Cards clicáveis para cada dor
- Métricas de impacto
- Link para solução correspondente

**Dores dinâmicas (`app/dores/[slug]/page.tsx`):**
- Páginas individuais: `/dores/recrutamento`, `/dores/estatisticas`, etc.
- Extrair conteúdo de `Dores e Soluções.md`
- Seção "Solução para esta dor" com CTA

**Soluções (`app/solucoes/page.tsx`):**
- Grid de 8 soluções
- Thumbnails, descrição curta, CTA
- Filtros por categoria (opcional)

**Soluções dinâmicas (`app/solucoes/[slug]/page.tsx`):**
- 8 páginas: `humanizacao-relatorios`, `recrutamento-automatizado`, etc.
- Estrutura: Visão Geral, Como Funciona, Benefícios, Métricas, CTA para demo
- Usar conteúdo de arquivos `atlas/dots/*.md`

**Arquitetura (`app/arquitetura/page.tsx`):**
- Diagrama dos 3 níveis (Plataforma, Agentes, Processos)
- Cards para cada componente
- Tech stack
- Mapa de dependências

**Implementação (`app/implementacao/page.tsx`):**
- Timeline visual das 3 fases
- Grafo de dependências
- Milestones

**ROI (`app/roi/page.tsx`):**
- Tabela de custos por solução
- Gráficos: Economia de tempo, payback
- Comparação antes vs. depois

---

### Passo 6: Demo 1 - Humanização de Relatórios
**Propósito:** Implementar demo funcional de reescrita de relatórios
**Entradas:** Spec de `Humanização de Relatórios.md`, exemplos de relatórios
**Saída:** Componente `ReportHumanizer` funcional com input/output lado a lado
**Verificação:** Usuário digita relatório → clica "Humanizar" → vê output humanizado + validação

**Funcionalidades:**
1. Textarea para input (relatório original)
2. Botão "Humanizar"
3. Output dual view:
   - Coluna esquerda: Versão humanizada (WhatsApp)
   - Coluna direita: Versão técnica (PDF preview)
4. Auto-validação com feedback (✅ Aprovado / ❌ Reprovado)
5. Métricas: tempo de processamento, quality score
6. Pré-preencher com exemplo realista

**Implementação (mock):**
```tsx
// components/demos/ReportHumanizer.tsx
export function ReportHumanizer() {
  const [input, setInput] = useState(EXAMPLE_REPORT)
  const [output, setOutput] = useState<HumanizedReport | null>(null)
  const [loading, setLoading] = useState(false)

  const handleHumanize = async () => {
    setLoading(true)
    await sleep(1500) // Simular processamento
    const result = mockHumanizeReport(input)
    setOutput(result)
    setLoading(false)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Input */}
      <div>
        <label>Relatório Original</label>
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          rows={12}
          className="w-full border rounded p-3"
        />
        <button onClick={handleHumanize} disabled={loading}>
          {loading ? 'Humanizando...' : 'Humanizar'}
        </button>
      </div>

      {/* Output */}
      {output && (
        <div className="space-y-4">
          <OutputWhatsApp content={output.humanized} />
          <OutputPDF content={output.technical} />
          <Validation status={output.validation} />
          <Metrics
            processingTime={output.metrics.time}
            qualityScore={output.metrics.score}
          />
        </div>
      )}
    </div>
  )
}

// Mock function
function mockHumanizeReport(input: string): HumanizedReport {
  return {
    humanized: "Boa tarde, família! 🌤️\n\nA Dona Maria teve...",
    technical: { /* PDF data */ },
    validation: { approved: true, feedback: null },
    metrics: { time: '1.2s', score: 96 }
  }
}
```

---

### Passo 7: Demo 2 - Dashboard Analítico
**Propósito:** Implementar dashboard com 10 cards interativos e gráficos
**Entradas:** Spec de `Dashboard Analítico.md`, dados mockados (curriculos, entrevistas, funcionarios)
**Saída:** Dashboard completo com KPIs, gráficos, filtros
**Verificação:** 10 cards renderizam com dados reais, gráficos interativos funcionam, filtros aplicam

**10 Cards (conforme spec):**
1. **Funil de Recrutamento** - BarChart com etapas
2. **KPIs do Mês** - Grid 2x2 (candidatos, entrevistas, contratações, no-show rate)
3. **Série Temporal** - LineChart (candidatos por semana)
4. **Taxa de No-Show** - PieChart (compareceram vs. faltaram)
5. **Tempo Médio de Contratação** - Métrica + histórico
6. **Performance por Canal** - BarChart (Instagram, Facebook, indicação)
7. **Melhor Horário de Entrevista** - HeatMap ou BarChart
8. **Candidatos para Reativar** - Lista top 10
9. **Status Operacional** - Semáforo (verde/amarelo/vermelho)
10. **Alertas Inteligentes** - Lista de notificações

**Implementação:**
```tsx
// components/demos/AnalyticsDashboard.tsx
export function AnalyticsDashboard() {
  const [period, setPeriod] = useState('30d')
  const data = useDashboardData(period) // Hook customizado

  return (
    <div className="space-y-6">
      <DashboardHeader period={period} onPeriodChange={setPeriod} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card1_RecruitmentFunnel data={data.funnel} />
        <Card2_MonthlyKPIs data={data.kpis} />
        <Card3_TimeSeries data={data.timeSeries} />
        <Card4_NoShowRate data={data.noShow} />
        <Card5_AvgHiringTime data={data.hiringTime} />
        <Card6_ChannelPerformance data={data.channels} />
        <Card7_BestInterviewTime data={data.bestTime} />
        <Card8_CandidatesToReactivate data={data.reactivate} />
        <Card9_OperationalStatus data={data.status} />
        <Card10_SmartAlerts data={data.alerts} />
      </div>
    </div>
  )
}

// Hook para processar dados mockados
function useDashboardData(period: string) {
  const curriculos = getMockData('curriculos')
  const entrevistas = getMockData('entrevistas')
  const funcionarios = getMockData('funcionarios')

  return useMemo(() => ({
    funnel: calculateFunnel(curriculos, entrevistas, funcionarios),
    kpis: calculateKPIs(curriculos, entrevistas, period),
    // ... outros cálculos (filtrar por period nos mocks)
  }), [period])
}
```

**Charts com Recharts:**
```tsx
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts'

function Card3_TimeSeries({ data }: { data: TimeSeriesData[] }) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Candidatos por Semana</h3>
      <LineChart width={400} height={250} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="week" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="candidatos" stroke="#8884d8" />
      </LineChart>
    </div>
  )
}
```

---

### Passo 8: Demo 3 - Matching Inteligente
**Propósito:** Implementar wizard de matching com 4 fases e score breakdown
**Entradas:** Spec de `Matching Inteligente Candidato-Assistido.md`, algoritmo de scoring
**Saída:** Wizard funcional com formulário → loading → notificação → resultados
**Verificação:** Usuário preenche form → aguarda 5s simulados → vê top 5 candidatos ranqueados

**Fluxo do wizard (4 fases):**

**Fase 1: Formulário de Solicitação**
```tsx
// components/demos/MatchingWizard/Phase1_Form.tsx
export function Phase1_Form({ onSubmit }: { onSubmit: (data: MatchRequest) => void }) {
  const [formData, setFormData] = useState<MatchRequest>({
    nome: '',
    idade: 0,
    regiao: '',
    condicoes: [],
    necessidades: [],
    horario: ''
  })

  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit(formData) }}>
      <Input label="Nome" value={formData.nome} onChange={...} />
      <Input type="number" label="Idade" value={formData.idade} onChange={...} />
      <Select label="Região" options={REGIOES} value={formData.regiao} onChange={...} />
      <CheckboxGroup
        label="Condição de Saúde"
        options={CONDICOES}
        value={formData.condicoes}
        onChange={...}
      />
      <CheckboxGroup
        label="Necessidades Específicas"
        options={NECESSIDADES}
        value={formData.necessidades}
        onChange={...}
      />
      <RadioGroup
        label="Horário"
        options={['Diurno', 'Noturno', 'Plantão 12h', 'Plantão 24h']}
        value={formData.horario}
        onChange={...}
      />
      <Button type="submit">Buscar Candidatos</Button>
    </form>
  )
}
```

**Fase 2: Loading (Background Processing)**
```tsx
// components/demos/MatchingWizard/Phase2_Loading.tsx
export function Phase2_Loading() {
  return (
    <div className="text-center py-12">
      <Spinner size="lg" />
      <h3 className="text-xl font-semibold mt-4">Análise em Andamento</h3>
      <p className="text-gray-600 mt-2">
        Estamos analisando 4.487 candidatos<br/>
        para encontrar os melhores matches.
      </p>
      <p className="text-sm text-gray-500 mt-4">Isso leva 2-5 minutos.</p>
      <p className="mt-2">Te avisamos quando estiver pronto! 📱</p>
    </div>
  )
}
```

**Fase 3: Notificação (Mock)**
```tsx
// components/demos/MatchingWizard/Phase3_Notification.tsx
export function Phase3_Notification({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 text-center">
      <div className="text-4xl mb-4">✅</div>
      <h3 className="text-xl font-semibold text-green-800">Match pronto!</h3>
      <p className="text-green-700 mt-2">
        Encontramos os melhores candidatos para<br/>
        <strong>Dona Maria Silva</strong> (Alzheimer, Centro, 24h)
      </p>
      <p className="mt-2">Top 5 candidatos com score 87%+ disponíveis.</p>
      <Button onClick={onContinue} className="mt-4">Ver Resultados</Button>
    </div>
  )
}
```

**Fase 4: Resultados com Score Breakdown**
```tsx
// components/demos/MatchingWizard/Phase4_Results.tsx
export function Phase4_Results({ matches }: { matches: Match[] }) {
  return (
    <div className="space-y-6">
      <ResultsHeader
        totalAnalyzed={4487}
        eligible={23}
        topCount={5}
        analysisTime="3min 42seg"
      />

      {matches.map((match, i) => (
        <CandidateCard key={i} rank={i + 1} match={match}>
          <CandidateHeader
            nome={match.nome}
            score={match.score}
            distancia={match.distancia}
            experiencia={match.experiencia}
            disponibilidade={match.disponibilidade}
            telefone={match.telefone}
          />

          <WhyGoodFit reasons={match.whyGoodFit} />
          <PointsOfAttention warnings={match.warnings} />

          <ScoreBreakdown scores={match.scoreBreakdown}>
            <RadarChart data={match.scoreBreakdown} />
          </ScoreBreakdown>

          <CandidateActions
            onViewResume={() => {}}
            onViewInterview={() => {}}
            onActivate={() => {}}
          />
        </CandidateCard>
      ))}
    </div>
  )
}
```

**Algoritmo de Matching (mock):**
```typescript
// lib/matching-algorithm.ts
export function calculateMatches(
  request: MatchRequest,
  candidatos: Curriculo[]
): Match[] {
  // 1. Filtros eliminatórios
  let eligible = candidatos.filter(c =>
    matchesRegion(c, request.regiao) &&
    matchesSchedule(c, request.horario)
  )

  // 2. Calcular score para cada candidato
  const scored = eligible.map(c => ({
    ...c,
    score: calculateScore(c, request),
    scoreBreakdown: calculateBreakdown(c, request),
    whyGoodFit: generateExplanation(c, request),
    warnings: identifyWarnings(c, request)
  }))

  // 3. Rankear por score
  scored.sort((a, b) => b.score - a.score)

  // 4. Top 5
  return scored.slice(0, 5)
}

function calculateScore(c: Curriculo, req: MatchRequest): number {
  return (
    scoreExperiencia(c, req) * 0.30 +
    scoreProximidade(c, req) * 0.20 +
    scoreDisponibilidade(c, req) * 0.15 +
    scoreHabilidades(c, req) * 0.15 +
    scoreHistorico(c, req) * 0.10 +
    scoreSoftSkills(c, req) * 0.10
  )
}

function scoreExperiencia(c: Curriculo, req: MatchRequest): number {
  const hasRelevantExp = c.experiencias.some(exp =>
    req.condicoes.includes(exp.condicao)
  )
  if (hasRelevantExp) {
    const years = calculateYears(c.experiencias)
    return Math.min(years * 10, 30) // Max 30%
  }
  return 5 // Base score
}

// ... outras funções de scoring
```

---

### Passo 9: Demo 4 - Recrutamento Automatizado
**Propósito:** Implementar simulação de flow WhatsApp com controles de tempo
**Entradas:** Spec de `Recrutamento Automatizado.md`, flow de 10 etapas
**Saída:** Simulador de chat WhatsApp com avanço de tempo
**Verificação:** Usuário avança etapas, vê mensagens aparecendo, estatísticas atualizam

**Estrutura do simulador:**
```tsx
// components/demos/RecruitmentChatSim.tsx
export function RecruitmentChatSim() {
  const [currentStep, setCurrentStep] = useState(0)
  const [candidates, setCandidates] = useState(MOCK_CANDIDATES)

  const steps: SimStep[] = [
    { time: '0min', message: 'Recebemos seu cadastro! 🎉', sender: 'bot' },
    { time: '5min', message: 'Confirme seus dados...', sender: 'bot' },
    { time: '7min', message: 'Sim, está correto', sender: 'user' },
    { time: '10min', message: 'Ótimo! Seu score de confiança é 87%', sender: 'bot' },
    // ... 10 etapas conforme spec
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* WhatsApp Chat Mockup */}
      <div className="lg:col-span-2">
        <WhatsAppMockup>
          {steps.slice(0, currentStep + 1).map((step, i) => (
            <ChatBubble key={i} step={step} />
          ))}
        </WhatsAppMockup>

        <SimControls
          current={currentStep}
          total={steps.length}
          onNext={() => setCurrentStep(s => Math.min(s + 1, steps.length - 1))}
          onPrev={() => setCurrentStep(s => Math.max(s - 1, 0))}
          onReset={() => setCurrentStep(0)}
        />
      </div>

      {/* Stats Sidebar */}
      <div>
        <CandidateStats candidates={candidates} currentStep={currentStep} />
      </div>
    </div>
  )
}
```

---

### Passo 10: Refinamento, Testes e Documentação
**Propósito:** Polir a aplicação, testar fluxos end-to-end, documentar
**Entradas:** Aplicação funcional dos passos anteriores
**Saída:** Aplicação pronta para apresentação, README completo
**Verificação:** Build de produção sem erros, todos os links funcionam, README claro

**Checklist de refinamento:**
- [ ] Todas as rotas retornam 200 OK
- [ ] Mobile responsive (testar em 3 breakpoints)
- [ ] Lighthouse score >90 (performance, accessibility)
- [ ] TypeScript sem erros `npm run type-check`
- [ ] ESLint sem warnings `npm run lint`
- [ ] Dados sensíveis redatados verificados
- [ ] Loading states em todos os demos
- [ ] Error boundaries implementadas
- [ ] 404 page customizada
- [ ] Meta tags (title, description) em todas as páginas
- [ ] Favicon e logo corretos

**Documentação:**
```markdown
# Cia Cuidadores - Webapp Prototype

## Descrição
Proof of Concept (PoC) demonstrativo do projeto de transformação digital da Cia Cuidadores.
Apresenta a hierarquia de Dores e Soluções com 4 demos interativos funcionais.

## Requisitos
- Node.js 18+
- npm 9+

## Instalação
\`\`\`bash
cd src/dashboard
npm install
cp .env.example .env.local
npm run dev
\`\`\`

## Estrutura
- `/app/` - Páginas Next.js App Router
- `/components/` - Componentes reutilizáveis
- `/data/mocks/` - Dados mockados redatados
- `/lib/` - Utilities e data access layer

## Demos
1. **Humanização de Relatórios** - `/demos/humanizacao-relatorios`
2. **Dashboard Analítico** - `/demos/dashboard`
3. **Matching Inteligente** - `/demos/matching`
4. **Recrutamento Automatizado** - `/demos/recrutamento`

## Tecnologias
- Next.js 14 (App Router)
- TypeScript (strict mode)
- Tailwind CSS
- Recharts
- React 18

## Scripts
- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run start` - Servidor de produção
- `npm run lint` - Linter
- `npm run type-check` - Verificação TypeScript
\`\`\`

---

## Requisitos

### Funcionais:
1. **Navegação:**
   - Menu principal com 6 itens + dropdown Soluções
   - Breadcrumb em todas as páginas internas
   - Links cruzados Dores ↔ Soluções funcionais
   - Footer com quick links, contato, créditos

2. **Páginas de Conteúdo:**
   - Home com hero, grid de dores, preview de demos
   - Projeto, Dores (index + 5 dinâmicas), Soluções (index + 8 dinâmicas)
   - Arquitetura, Implementação, ROI

3. **Demos Interativos:**
   - **Demo 1:** Input textarea → Humanizar → Output dual (WhatsApp + PDF) + Validação
   - **Demo 2:** Dashboard com 10 cards, gráficos Recharts, filtros de período
   - **Demo 3:** Wizard 4 fases (form → loading → notif → results com score breakdown)
   - **Demo 4:** Simulador WhatsApp com controles de avanço

4. **Dados:**
   - **100% mockados/sintéticos** (gerados com Faker.js)
   - PII sintético (não há dados reais)
   - Amostra de ~50 registros por dataset (suficiente para demos)

5. **Source Doc Links:**
   - Badge "Fonte: atlas/dots/[arquivo].md" em cada página
   - Link para GitHub/local file system

### Não Funcionais:
1. **Performance:**
   - First Contentful Paint <1.5s
   - Time to Interactive <3s em 3G
   - Build size <500KB (gzip)

2. **Responsividade:**
   - Mobile-first design
   - Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

3. **Acessibilidade:**
   - WCAG 2.1 AA compliance
   - Keyboard navigation funcional
   - Semantic HTML

4. **Segurança:**
   - Nenhum dado sensível real em código
   - `.env` ignorado no git
   - Content Security Policy headers

5. **Manutenibilidade:**
   - TypeScript strict mode
   - Componentes modulares <300 linhas
   - Documentação inline (JSDoc)

---

## Notas de Implementação

### Gotchas e Precauções:

1. **Next.js App Router:**
   - Server Components por padrão - usar `'use client'` apenas quando necessário (interatividade)
   - `async`/`await` direto em Server Components para data fetching
   - Client Components não podem importar Server Components diretamente

2. **Recharts:**
   - É Client Component - envolver em `'use client'`
   - `ResponsiveContainer` necessário para responsive charts
   - Width/height podem causar problemas SSR - usar `width="100%"` + container CSS

3. **TypeScript:**
   - Definir tipos para dados do PrimeCare antes de usar
   - Evitar `any` - usar `unknown` se tipo desconhecido
   - JSON imports precisam `resolveJsonModule: true` em `tsconfig.json`

4. **Tailwind CSS:**
   - Purge não remove classes dinâmicas - usar safelist se necessário
   - Dark mode: adicionar `class` strategy em `tailwind.config.ts`

5. **Mock Data:**
   - Dados 100% sintéticos gerados com `@faker-js/faker`
   - Seed determinístico (`faker.seed(1337)`) para resultados reproduzíveis
   - Não copiar dados reais de `.tmp/` - apenas usar como referência de estrutura

6. **Performance:**
   - Lazy load demos pesados com `next/dynamic`
   - Recharts bundle é ~200KB - considerar code splitting
   - Imagens: usar `next/image` com otimização automática

7. **Encoding:**
   - SEMPRE UTF-8 (sem BOM)
   - Testar caracteres portugueses: ação, São, José, próximo

8. **Git:**
   - NÃO commitar sem autorização explícita
   - NÃO criar arquivos temporários/backup fora de estrutura oficial

### Padrões de Código:

**Naming Conventions:**
```typescript
// Components: PascalCase
export function ReportHumanizer() {}

// Hooks: camelCase com prefixo 'use'
export function useDashboardData() {}

// Constants: UPPER_SNAKE_CASE
export const MAX_CANDIDATES = 100

// Types/Interfaces: PascalCase
export interface Curriculo {}

// Functions: camelCase
export function calculateScore() {}
```

**Component Structure:**
```tsx
'use client' // Se necessário

import { useState } from 'react'
import { Button } from '@/components/ui/Button'

interface Props {
  title: string
  onSubmit: (data: FormData) => void
}

export function MyComponent({ title, onSubmit }: Props) {
  const [value, setValue] = useState('')

  const handleSubmit = () => {
    onSubmit({ value })
  }

  return (
    <div className="container">
      <h2>{title}</h2>
      <Button onClick={handleSubmit}>Submit</Button>
    </div>
  )
}
```

**Data Fetching (Client Component com mocks estáticos):**
```tsx
'use client'

import { getMockData } from '@/lib/data-access'
import type { Curriculo } from '@/data/schemas/types'

export default function DashboardPage() {
  const curriculos = getMockData<Curriculo>('curriculos')

  return (
    <div>
      <h1>Dashboard</h1>
      <CandidateList data={curriculos.slice(0, 10)} />
    </div>
  )
}
```

---

## Testes e Aceitação

### Casos de Teste:

**CT-01: Navegação Básica**
- **Entrada:** Usuário acessa `/`
- **Ações:** Clica em "Dores" → "Recrutamento" → "Solução: Recrutamento Automatizado"
- **Esperado:** Navegação fluida, breadcrumb atualiza, conteúdo correto

**CT-02: Demo Humanização**
- **Entrada:** Usuário acessa `/demos/humanizacao-relatorios`
- **Ações:** Digita relatório → Clica "Humanizar"
- **Esperado:** Output humanizado + PDF preview, validação "Aprovado", métricas exibidas

**CT-03: Demo Dashboard**
- **Entrada:** Usuário acessa `/demos/dashboard`
- **Ações:** Altera filtro de período para "90d"
- **Esperado:** 10 cards renderizam, gráficos atualizam, dados consistentes

**CT-04: Demo Matching**
- **Entrada:** Usuário acessa `/demos/matching`
- **Ações:** Preenche formulário → Clica "Buscar Candidatos"
- **Esperado:** Loading 5s → Notificação → Top 5 com scores, radar chart visível

**CT-05: Demo Recrutamento**
- **Entrada:** Usuário acessa `/demos/recrutamento`
- **Ações:** Clica "Próximo" 10 vezes
- **Esperado:** Chat avança etapas, estatísticas atualizam

**CT-06: Responsividade**
- **Entrada:** Desktop 1920x1080, Tablet 768x1024, Mobile 375x667
- **Ações:** Navega entre páginas
- **Esperado:** Layout adapta, nada quebra, touch funciona

**CT-07: Performance**
- **Entrada:** Lighthouse audit em modo production
- **Esperado:** Score ≥90 em Performance, Accessibility, Best Practices

**CT-08: Build de Produção**
- **Comando:** `npm run build`
- **Esperado:** Build completa sem erros, warnings apenas informativos

### Critérios de Aceitação:

- [ ] Todas as rotas definidas no site map estão implementadas e funcionais
- [ ] 4 demos operacionais com dados 100% sintéticos, sem erros no console
- [ ] Cross-links Dores ↔ Soluções funcionam bidirecionalmente
- [ ] Arquitetura, Implementação, ROI renderizam com diagramas/tabelas
- [ ] Projeto roda `npm install && npm run dev` sem configuração adicional
- [ ] Todos os dados são sintéticos (gerados com Faker.js, seed determinístico)
- [ ] TypeScript strict mode sem erros
- [ ] Build de produção sem erros críticos
- [ ] Mobile responsive testado em 3 breakpoints
- [ ] README.md completo com instruções de setup (3 comandos)

### Comandos Reproduzíveis:

```bash
# 1. Setup inicial (apenas 2 comandos!)
cd src/dashboard
npm install

# 2. Desenvolvimento
npm run dev
# Abrir http://localhost:3000

# 3. Testes manuais
# Navegar por todas as rotas do site map
# Testar cada demo end-to-end
# Verificar responsividade (DevTools)

# 4. Verificação de tipos
npm run type-check

# 5. Linter
npm run lint

# 6. Build de produção
npm run build

# 7. Servidor de produção
npm run start
# Abrir http://localhost:3000

# 8. Lighthouse audit
npx lighthouse http://localhost:3000 --view

# 9. Verificar bundle size
du -sh .next/static/chunks/*.js | sort -h
```

---

## Riscos e Plano de Rollback

### Riscos Identificados:

**R1: Volume de dados mockados causa lentidão**
- **Probabilidade:** Baixa
- **Impacto:** Médio
- **Mitigação:** Limitar a ~50 registros por dataset (suficiente para demos)
- **Contingência:** Reduzir para 20 registros, usar paginação virtual

**R2: Recharts bundle muito grande (>200KB)**
- **Probabilidade:** Alta
- **Impacto:** Médio
- **Mitigação:** Code splitting com `next/dynamic`, carregar sob demanda
- **Contingência:** Substituir por biblioteca mais leve (Chart.js) ou SVG customizado

**R3: Dados sintéticos não realistas**
- **Probabilidade:** Baixa
- **Impacto:** Médio
- **Mitigação:** Usar `faker.seed()` determinístico, validar schemas contra `.tmp/` (estrutura)
- **Contingência:** Ajustar geradores Faker.js para dados mais realistas (nomes, regiões, etc.)

**R4: Complexidade dos demos excede prazo**
- **Probabilidade:** Média
- **Impacto:** Alto
- **Mitigação:** Implementar versão simplificada (MVP) de cada demo primeiro
- **Contingência:** Reduzir escopo (3 demos em vez de 4), focar em Dashboard + Matching

**R5: TypeScript strict mode bloqueia desenvolvimento**
- **Probabilidade:** Baixa
- **Impacto:** Médio
- **Mitigação:** Definir tipos incrementalmente, usar `unknown` quando necessário
- **Contingência:** Temporariamente `strict: false`, refatorar depois

**R6: Next.js 14 App Router breaking changes**
- **Probabilidade:** Baixa
- **Impacto:** Alto
- **Mitigação:** Seguir docs oficiais, usar versão stable (14.x.x)
- **Contingência:** Downgrade para Pages Router se necessário

### Plano de Rollback:

**Se build de produção falhar:**
1. Verificar `npm run type-check` e corrigir erros TypeScript
2. Verificar `npm run lint` e corrigir warnings críticos
3. Comentar temporariamente código problemático
4. Commitar versão estável anterior

**Se performance for inaceitável (<50 Lighthouse):**
1. Remover Recharts, usar tabelas simples
2. Reduzir dados mockados para 10 registros por dataset
3. Lazy load todos os demos com `next/dynamic`
4. Implementar static export (`next export`) para máxima performance

**Se prazo estourar:**
1. **Prioridade 1:** Home, Dores, Soluções, Demo Dashboard
2. **Prioridade 2:** Demo Matching
3. **Prioridade 3:** Arquitetura, Implementação, ROI
4. **Prioridade 4:** Demos Humanização e Recrutamento
5. Entregar em fases incrementais

---

## Referências

### 1. Artefatos do Projeto:
- `atlas/dots/Dores e Soluções.md` - Hierarquia principal
- `atlas/dots/Arquitetura de Soluções.md` - 3 níveis, 6 agentes
- `atlas/dots/Plano de Implementação.md` - Fases e dependências
- `atlas/dots/Humanização de Relatórios.md` - Spec Demo 1
- `atlas/dots/Matching Inteligente Candidato-Assistido.md` - Spec Demo 3
- `atlas/dots/Dashboard Analítico.md` - Spec Demo 2
- `atlas/dots/Recrutamento Automatizado.md` - Spec Demo 4
- `.tmp/curriculos.json`, `.tmp/entrevistas.json`, `.tmp/funcionarios_todos.json` - Dados reais

### 2. Exemplos:
- Nenhum disponível em `PRPs/exemplos/`

### 3. Fontes Externas:
- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [TypeScript with Next.js](https://nextjs.org/docs/app/api-reference/config/typescript)
- [Best Practices Next.js 15 2025](https://dev.to/bajrayejoon/best-practices-for-organizing-your-nextjs-15-2025-53ji)
- [Recharts Official Docs](https://recharts.org/)
- [Mock APIs with Next.js](https://medium.com/@ekkachai/creating-a-mock-api-with-next-js-and-faker-js-a2acce61869b)
- [MSW (Mock Service Worker)](https://mswjs.io/)
- [Tailwind CSS Dashboard Components](https://tailadmin.com)
- [Testing Next.js API Routes](https://blog.arcjet.com/testing-next-js-app-router-api-routes/)

---

## Checklist de Execução

- [ ] **Passo 1:** Bootstrap projeto Next.js com TypeScript + Tailwind
- [ ] **Passo 1.1:** Executar `create-next-app` em `src/dashboard/`
- [ ] **Passo 1.2:** Configurar `tsconfig.json` strict mode
- [ ] **Passo 1.3:** Instalar dependências: recharts, clsx, tailwind-merge
- [ ] **Passo 1.4:** Setup `.env.example` com `DATA_MODE=mock`
- [ ] **Passo 1.5:** Verificar `npm run dev` funciona

- [ ] **Passo 2:** Criar estrutura de pastas
- [ ] **Passo 2.1:** Criar diretórios: `app/`, `components/`, `lib/`, `data/`
- [ ] **Passo 2.2:** Documentar estrutura no README

- [ ] **Passo 3:** Implementar camada de dados
- [ ] **Passo 3.1:** Definir tipos TypeScript em `data/schemas/primecare.types.ts`
- [ ] **Passo 3.2:** Criar geradores com Faker.js em `lib/mock-data.ts`
- [ ] **Passo 3.3:** Gerar JSON estáticos em `data/mocks/` (~50 registros cada)
- [ ] **Passo 3.4:** Implementar `lib/data-access.ts` (apenas retorna mocks estáticos)
- [ ] **Passo 3.5:** Testar `getMockData('curriculos')` retorna 50 registros válidos

- [ ] **Passo 4:** Implementar layout global
- [ ] **Passo 4.1:** Criar `components/layout/Header.tsx`
- [ ] **Passo 4.2:** Criar `components/layout/Footer.tsx`
- [ ] **Passo 4.3:** Criar `components/layout/Breadcrumb.tsx`
- [ ] **Passo 4.4:** Configurar `app/layout.tsx` com Header/Footer
- [ ] **Passo 4.5:** Testar navegação entre páginas mantém layout

- [ ] **Passo 5:** Implementar páginas de conteúdo
- [ ] **Passo 5.1:** Criar `app/page.tsx` (Home)
- [ ] **Passo 5.2:** Criar `app/projeto/page.tsx`
- [ ] **Passo 5.3:** Criar `app/dores/page.tsx` e `app/dores/[slug]/page.tsx`
- [ ] **Passo 5.4:** Criar `app/solucoes/page.tsx` e `app/solucoes/[slug]/page.tsx`
- [ ] **Passo 5.5:** Criar `app/arquitetura/page.tsx`
- [ ] **Passo 5.6:** Criar `app/implementacao/page.tsx`
- [ ] **Passo 5.7:** Criar `app/roi/page.tsx`
- [ ] **Passo 5.8:** Testar todos os links cruzados funcionam

- [ ] **Passo 6:** Implementar Demo 1 - Humanização de Relatórios
- [ ] **Passo 6.1:** Criar `components/demos/ReportHumanizer.tsx`
- [ ] **Passo 6.2:** Implementar input textarea e botão "Humanizar"
- [ ] **Passo 6.3:** Implementar output dual view (WhatsApp + PDF)
- [ ] **Passo 6.4:** Implementar validação e métricas
- [ ] **Passo 6.5:** Criar `app/demos/humanizacao-relatorios/page.tsx`
- [ ] **Passo 6.6:** Testar demo end-to-end

- [ ] **Passo 7:** Implementar Demo 2 - Dashboard Analítico
- [ ] **Passo 7.1:** Criar `components/demos/AnalyticsDashboard.tsx`
- [ ] **Passo 7.2:** Implementar 10 cards com métricas
- [ ] **Passo 7.3:** Integrar Recharts (LineChart, BarChart, PieChart)
- [ ] **Passo 7.4:** Implementar filtros de período
- [ ] **Passo 7.5:** Criar hook `useDashboardData()` para processar mocks
- [ ] **Passo 7.6:** Criar `app/demos/dashboard/page.tsx`
- [ ] **Passo 7.7:** Testar gráficos interativos funcionam

- [ ] **Passo 8:** Implementar Demo 3 - Matching Inteligente
- [ ] **Passo 8.1:** Criar wizard com 4 fases (componentes separados)
- [ ] **Passo 8.2:** Implementar Fase 1 - Formulário de solicitação
- [ ] **Passo 8.3:** Implementar Fase 2 - Loading state
- [ ] **Passo 8.4:** Implementar Fase 3 - Notificação mock
- [ ] **Passo 8.5:** Implementar Fase 4 - Resultados com score breakdown
- [ ] **Passo 8.6:** Implementar algoritmo de matching em `lib/matching-algorithm.ts`
- [ ] **Passo 8.7:** Integrar RadarChart do Recharts para score breakdown
- [ ] **Passo 8.8:** Criar `app/demos/matching/page.tsx`
- [ ] **Passo 8.9:** Testar wizard end-to-end

- [ ] **Passo 9:** Implementar Demo 4 - Recrutamento Automatizado
- [ ] **Passo 9.1:** Criar `components/demos/RecruitmentChatSim.tsx`
- [ ] **Passo 9.2:** Implementar mockup WhatsApp UI
- [ ] **Passo 9.3:** Implementar controles de navegação (prev/next/reset)
- [ ] **Passo 9.4:** Implementar sidebar de estatísticas
- [ ] **Passo 9.5:** Criar `app/demos/recrutamento/page.tsx`
- [ ] **Passo 9.6:** Testar simulação completa (10 etapas)

- [ ] **Passo 10:** Refinamento e documentação
- [ ] **Passo 10.1:** Testar responsividade em 3 breakpoints
- [ ] **Passo 10.2:** Executar Lighthouse audit, otimizar se score <90
- [ ] **Passo 10.3:** Verificar TypeScript sem erros (`npm run type-check`)
- [ ] **Passo 10.4:** Executar linter e corrigir warnings (`npm run lint`)
- [ ] **Passo 10.5:** Adicionar error boundaries
- [ ] **Passo 10.6:** Criar página 404 customizada
- [ ] **Passo 10.7:** Adicionar meta tags em todas as páginas
- [ ] **Passo 10.8:** Escrever README completo
- [ ] **Passo 10.9:** Build de produção (`npm run build`)
- [ ] **Passo 10.10:** Testar servidor de produção (`npm run start`)

- [ ] **Validação Final:** Rodar todos os casos de teste (CT-01 a CT-08)
- [ ] **Validação Final:** Confirmar critérios de aceitação cumpridos
- [ ] **Validação Final:** Preparar apresentação para stakeholder

---

**Nível de confiança: 4/5 — justificativa: Especificação detalhada com artefatos completos e pesquisa consistente, mas complexidade dos 4 demos interativos + volume de dados pode requerer ajustes durante implementação.**

(1–2 = insuficiente, 3 = parcial e arriscado, 4 = suficiente, 5 = inequívoco)
