# Demo - Dashboard Analítico PrimeCare

> Especificação visual do dashboard para demonstração do projeto Cia Cuidadores

**Objetivo:** Resolver as dores da cliente Raquel relacionadas à falta de estatísticas, gestão de processos e visibilidade de dados operacionais.

**Princípios:**
- ✅ 100% dados reais da API PrimeCare
- ❌ Zero mock data
- 📊 Orientado às dores documentadas
- 🎯 Métricas acionáveis

---

## Layout Geral (ASCII)

```
┌─────────────────────────────────────────────────────────────────────┐
│  HEADER: Projeto Cia Cuidadores | Logo                             │
│  Breadcrumb: Home > Dashboard Analítico                             │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│  HERO SECTION                                                        │
│  📊 Dashboard Analítico PrimeCare                                   │
│  Visibilidade completa dos seus dados operacionais                  │
└─────────────────────────────────────────────────────────────────────┘

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
║ PAINEL 1: VISÃO DO PROCESSO SELETIVO                               ║
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
┌───────────────┬───────────────┬───────────────┬───────────────────┐
│  KPI: 4.487   │  KPI: 1.047   │  KPI: 74      │  KPI: 23.3%       │
│  Currículos   │  Entrevistas  │  Admitidos    │  Conversão        │
└───────────────┴───────────────┴───────────────┴───────────────────┘
┌─────────────────────────────────────────────────────────────────────┐
│  FUNIL DE CONVERSÃO                                                  │
│                                                                      │
│   Currículos ████████████████████████████ 4.487 (100%)             │
│        ↓                                                             │
│   Entrevistas ██████ 1.047 (23.3%)                                 │
│        ↓                                                             │
│   Admitidos █ 74 (1.6%)                                            │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────────┐
│  TABELA: Candidatos com Alta Taxa de No-Show                        │
│  ┌────────────────┬────────────┬──────────┬────────────────┐       │
│  │ Nome           │ Telefone   │ No-Shows │ Última Tentativa│       │
│  ├────────────────┼────────────┼──────────┼────────────────┤       │
│  │ Candidato A    │ (32) 9999  │ 3        │ 2025-10-10     │       │
│  │ Candidato B    │ (32) 8888  │ 2        │ 2025-10-08     │       │
│  └────────────────┴────────────┴──────────┴────────────────┘       │
└─────────────────────────────────────────────────────────────────────┘

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
║ PAINEL 2: PIPELINE COMERCIAL                                        ║
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
┌───────────────┬───────────────┬───────────────┬───────────────────┐
│  KPI: 1.276   │  KPI: 202     │  KPI: 15.8%   │  KPI: R$ XXX mil  │
│  Propostas    │  Contratos    │  Conversão    │  Em Pipeline      │
└───────────────┴───────────────┴───────────────┴───────────────────┘
┌─────────────────────────────────────────────────────────────────────┐
│  GRÁFICO DE PIZZA: Status das Propostas                             │
│                                                                      │
│        ████ Aprovadas (XX%)                                         │
│        ████ Pendentes (XX%)                                         │
│        ████ Recusadas (XX%)                                         │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────────┐
│  TABELA: Propostas Pendentes (Aguardando Follow-up)                 │
│  ┌────────────────┬────────────┬──────────┬─────────────────┐      │
│  │ Cliente        │ WhatsApp   │ Valor    │ Data Criação    │      │
│  ├────────────────┼────────────┼──────────┼─────────────────┤      │
│  │ Maria Silva    │ (32) 9999  │ R$ 5.000 │ 2025-09-15      │      │
│  │ João Santos    │ (32) 8888  │ R$ 8.500 │ 2025-09-20      │      │
│  └────────────────┴────────────┴──────────┴─────────────────┘      │
└─────────────────────────────────────────────────────────────────────┘

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
║ PAINEL 3: CONTROLE DE PONTO DIGITAL                                 ║
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
┌───────────────┬───────────────┬───────────────┬───────────────────┐
│  KPI: 70%     │  KPI: 167     │  Meta: 95%    │  Gap: -25%        │
│  Adesão Atual │  Ativos       │  Adesão Meta  │  Para Atingir     │
└───────────────┴───────────────┴───────────────┴───────────────────┘
┌─────────────────────────────────────────────────────────────────────┐
│  GRÁFICO DE BARRAS: Adesão por Semana                               │
│                                                                      │
│  100% ┤                                                              │
│   95% ┤ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ META ─ ─ ─ ─ ─ ─ ─                   │
│   80% ┤                                                              │
│   70% ┤ ████  ████  ████  ████                                     │
│   60% ┤ ████  ████  ████  ████                                     │
│       └─────────────────────────────                                │
│        Sem1  Sem2  Sem3  Sem4                                       │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────────┐
│  RANKING: Top 10 Funcionários com Maior Adesão                      │
│  🥇 João Silva - 100% (30 dias consecutivos)                        │
│  🥈 Maria Oliveira - 98% (29 de 30 dias)                           │
│  🥉 Carlos Santos - 95% (28 de 30 dias)                            │
│  ...                                                                 │
└─────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────────┐
│  ALERTA: Funcionários com Baixa Adesão (<60%)                       │
│  ⚠️ Funcionário X - 45% (necessita intervenção)                    │
│  ⚠️ Funcionário Y - 52% (necessita intervenção)                    │
└─────────────────────────────────────────────────────────────────────┘

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
║ PAINEL 4: RECURSOS E MATCHING                                       ║
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
┌───────────────┬───────────────┬───────────────┬───────────────────┐
│  KPI: 167     │  KPI: 81      │  Ratio: 2.1:1 │  Guardiões: 682   │
│  Func. Ativos │  Assist. Ativ.│  Func/Assist  │  (funcao.eh_...)  │
└───────────────┴───────────────┴───────────────┴───────────────────┘
┌─────────────────────────────────────────────────────────────────────┐
│  MAPA GEOGRÁFICO (Leaflet)                                           │
│                                                                      │
│    Juiz de Fora, MG                                                 │
│    ┌────────────────────────────────────┐                          │
│    │                                    │                          │
│    │  🔵 Funcionário (167 pins)        │                          │
│    │  🔴 Assistido (81 pins)           │                          │
│    │                                    │                          │
│    │  [Filtros: Função, Escala, Zona]  │                          │
│    └────────────────────────────────────┘                          │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────────┐
│  DISTRIBUIÇÃO POR ESCALA                                             │
│  ┌──────────────┬───────┐                                           │
│  │ 12x36        │ ████████████ 60%                                  │
│  │ 24h          │ ██████ 25%                                        │
│  │ Outros       │ ███ 15%                                           │
│  └──────────────┴───────┘                                           │
└─────────────────────────────────────────────────────────────────────┘

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
║ PAINEL 5: INSIGHTS E AÇÕES PRIORITÁRIAS                             ║
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
┌─────────────────────────────────────────────────────────────────────┐
│  🎂 ANIVERSARIANTES DO MÊS                                          │
│  ┌────────────────┬──────────────┬─────────────┐                   │
│  │ Nome           │ Tipo         │ Data        │                   │
│  ├────────────────┼──────────────┼─────────────┤                   │
│  │ João Silva     │ Funcionário  │ 10/10       │                   │
│  │ Maria Oliveira │ Assistido    │ 15/10       │                   │
│  │ Carlos Santos  │ Funcionário  │ 22/10       │                   │
│  └────────────────┴──────────────┴─────────────┘                   │
└─────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────────┐
│  ⚡ AÇÕES PRIORITÁRIAS                                              │
│  1. 🔴 35 propostas sem follow-up há mais de 7 dias                │
│  2. 🟠 12 candidatos aprovados aguardando acionamento              │
│  3. 🟡 8 funcionários com adesão ao ponto < 60%                    │
│  4. 🔵 3 assistidos aguardando alocação de guardião                │
└─────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────────┐
│  📊 RESUMO EXECUTIVO (Últimos 30 dias)                              │
│  • ~987 novos candidatos (média 35/dia)                             │
│  • Taxa de conversão: 23.3% (currículos → entrevistas)             │
│  • 42 novas propostas comerciais                                    │
│  • Adesão média ao ponto: 70% (meta: 95%)                          │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│  FOOTER: © 2025 Cia Cuidadores | CODR Studio                       │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Mapeamento: Dores → Painéis → API

### PAINEL 1: Visão do Processo Seletivo

**Dor Resolvida:**
> "Não tem estatísticas, não tem gestão do processo de seleção" + "35 candidatos/dia para processar manualmente" + "Impossibilidade de otimização baseada em dados"

**Endpoints Usados:**
- `GET /candidato/curriculos` (4.487 registros)
- `GET /candidato/entrevistas` (1.047 registros)
- `GET /candidato/admitidos` (74 registros)

**Cálculos Client-Side:**
- Taxa de conversão: (entrevistas / currículos) × 100
- Taxa de admissão: (admitidos / entrevistas) × 100
- Filtro de no-shows: `nao_compareceu_entrevista_counter > 1`

---

### PAINEL 2: Pipeline Comercial

**Dor Resolvida:**
> "Processo de lead comercial totalmente manual" + "Não tem tempo para follow ups" + "Raquel não tem tempo para acompanhamento de leads comerciais"

**Endpoints Usados:**
- `GET /proposta/acessar/todos` (1.276 registros)
- `GET /contrato` (202 registros)

**Cálculos Client-Side:**
- Status das propostas: agrupamento por campo `aprovado`
- Taxa de conversão: (contratos / propostas aprovadas) × 100
- Valor total em pipeline: soma de `valor` onde `aprovado == null || false`
- Propostas sem follow-up: filtrar por `data_criacao` > 7 dias e sem `aprovado`

---

### PAINEL 3: Controle de Ponto Digital

**Dor Resolvida:**
> "Gestão manual do ponto digital com baixa adesão (~70%)" + "Quem não preenche o ponto não recebe o prêmio" + "Como gerir o preenchimento do ponto"

**Endpoints Usados:**
- `GET /funcionario/acessar/ativos` (167 registros)
- `GET /ponto/show?funcionario_id={id}&startDate={date}&endDate={date}`

**Cálculos Client-Side:**
- Adesão por funcionário: (dias com registro / dias úteis) × 100
- Ranking: ordenar funcionários por taxa de adesão DESC
- Alertas: filtrar funcionários com adesão < 60%
- Aniversariantes: filtrar por mês de `data_nascimento`

**Meta Definida:** 95% (conforme documentação)
**Atual:** ~70% (conforme documentação)

---

### PAINEL 4: Recursos e Matching

**Dor Resolvida:**
> "Subutilização da base de dados do PrimeCare" + "Perda de eficiência no matching candidato-cliente" + "Sistema robusto sem exploração analítica ou automação" + "Até 48h para ter o cuidador operando no cliente"

**Endpoints Usados:**
- `GET /funcionario/acessar/ativos` (167 registros)
  - Campos: `nome`, `funcao.eh_guardiao`, `escala`, `latitude`, `longitude`
- `GET /assistido/listar/ativos` (81 registros)
  - Campos: `nome`, `latitude`, `longitude`, `como_chegar`

**Visualizações:**
- Mapa geográfico com Leaflet
- Pins azuis: funcionários (latitude/longitude)
- Pins vermelhos: assistidos (latitude/longitude)
- Filtros: por função, escala, zona geográfica

**Cálculos Client-Side:**
- Ratio funcionários/assistidos: 167 / 81 = 2.1:1
- Total de guardiões: contar onde `funcao.eh_guardiao == 1`
- Distribuição por escala: agrupar por campo `escala`

---

### PAINEL 5: Insights e Ações Prioritárias

**Dor Resolvida:**
> "Raquel quer tirar insights" + "Ausência de relatórios mensais para insights financeiros e de segurança" + "Pessoas estão sobrecarregadas"

**Endpoints Usados:**
- Agregação dos painéis anteriores
- Cálculos de tendências e alertas

**Seções:**

1. **Aniversariantes do Mês:**
   - Filtrar funcionários e assistidos por mês de `data_nascimento`

2. **Ações Prioritárias:**
   - Propostas sem follow-up: propostas com `data_criacao` > 7 dias e `aprovado == null`
   - Candidatos aprovados sem acionamento: `/candidato/admitidos` sem registro em escalas
   - Funcionários com baixa adesão ao ponto: adesão < 60%
   - Assistidos aguardando alocação: assistidos ativos sem guardião escalado

3. **Resumo Executivo (30 dias):**
   - Volume de candidatos processados
   - Taxa de conversão do funil
   - Novas propostas comerciais
   - Adesão média ao ponto

---

## Stack Técnico

### Frontend
- **React 18** + TypeScript
- **React Router** para navegação
- **TailwindCSS** para styling
- **Material Icons** para ícones

### Visualização de Dados
- **Recharts** para gráficos (funil, pizza, barras)
- **Leaflet** para mapas geográficos
- **React Query** para cache (TTL 15min)

### API
- **PrimeCare API** via `/api/primecareApi.js`
- Headers obrigatórios:
  ```javascript
  {
    'Authorization': `Bearer ${token}`,
    'token': token,
    'Accept': 'application/json'
  }
  ```

---

## Componentes a Criar

### `/src/demo/src/pages/DashboardPage.jsx`
Página principal que renderiza os 5 painéis

### `/src/demo/src/components/dashboard/KPICard.jsx`
```jsx
<KPICard
  icon="person"
  label="Funcionários Ativos"
  value={167}
  trend="+5%"
  trendType="positive"
/>
```

### `/src/demo/src/components/dashboard/ConversionFunnel.jsx`
Funil de conversão usando Recharts

### `/src/demo/src/components/dashboard/ProposalPipeline.jsx`
Gráfico de pizza e tabela de propostas

### `/src/demo/src/components/dashboard/AttendanceMonitor.jsx`
Monitor de adesão ao ponto com ranking

### `/src/demo/src/components/dashboard/GeographicMap.jsx`
Mapa com Leaflet mostrando funcionários e assistidos

### `/src/demo/src/components/dashboard/ActionItems.jsx`
Lista de ações prioritárias com cards coloridos

---

## Paleta de Cores (TailwindCSS)

```css
/* Definidas em tailwind.config.js */
--color-primary: #4A154B (roxo Cia Cuidadores)
--color-accent: #FFB800 (amarelo)
--color-success: #10B981 (verde)
--color-warning: #F59E0B (laranja)
--color-danger: #EF4444 (vermelho)
--color-info: #3B82F6 (azul)
```

---

## Regras de Implementação

### ✅ PERMITIDO
- Buscar dados da API PrimeCare
- Fazer cálculos e agregações client-side
- Cachear respostas por 15 minutos (React Query)
- Filtrar e ordenar dados localmente

### ❌ PROIBIDO
- Usar mock data ou hardcoded arrays
- Inventar dados que não existem na API
- Criar métricas sem base nos endpoints
- Supor estrutura de dados sem validar

### 🛑 SE FALTAR DADO
**PARAR e perguntar ao usuário o que fazer**

Exemplos:
- Se não houver campo `data_criacao` em propostas
- Se não houver campo `latitude` em funcionários
- Se não houver endpoint de ponto digital
- Se estrutura de dados for diferente do documentado

---

## Fluxo de Dados

```
┌─────────────────┐
│  DashboardPage  │
└────────┬────────┘
         │
         ├─── useQuery('candidatos/curriculos') ──→ API
         ├─── useQuery('candidatos/entrevistas') ─→ API
         ├─── useQuery('candidatos/admitidos') ───→ API
         ├─── useQuery('propostas') ──────────────→ API
         ├─── useQuery('contratos') ───────────────→ API
         ├─── useQuery('funcionarios/ativos') ─────→ API
         ├─── useQuery('assistidos/ativos') ───────→ API
         └─── useQuery('ponto', {funcionario_id}) ─→ API
                 │
                 ▼
         ┌──────────────┐
         │ React Query  │ (Cache 15min)
         └──────────────┘
                 │
                 ▼
         ┌──────────────┐
         │  Components  │
         └──────────────┘
```

---

## Prioridade de Implementação

1. **Header e Hero** (estrutura base)
2. **PAINEL 1: Visão do Processo Seletivo** (dor crítica)
3. **PAINEL 3: Controle de Ponto Digital** (dor crítica)
4. **PAINEL 2: Pipeline Comercial** (dor alta)
5. **PAINEL 4: Recursos e Matching** (dor alta)
6. **PAINEL 5: Insights e Ações** (agregação)

---

## Validação com Cliente

Antes de implementar, validar:
1. ✅ Endpoints documentados correspondem à realidade
2. ✅ Campos citados existem nas respostas
3. ✅ Métricas fazem sentido para as dores da cliente
4. ✅ Layout visual atende às expectativas

---

**Status:** Pronto para implementação
**Próximo passo:** Implementar `DashboardPage.jsx` seguindo esta especificação
