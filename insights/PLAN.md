# PLAN.md - Plano de Investigação Profunda para Insights Estratégicos da Cia Cuidadores

> **Objetivo**: Estruturar investigação sistemática para formular perguntas-chave de alto impacto que revelem insights transformacionais sobre o negócio
>
> **Status**: 🔴 Não Iniciado
>
> **Última Atualização**: 2025-11-24

---

## 📋 RESUMO EXECUTIVO

### Missão
Conduzir investigação profunda e metódica do modelo de negócio da Cia Cuidadores através da análise do sistema CiaPrimeCare e pesquisa de melhores práticas globais em gestão de home care, para formular um conjunto mínimo de perguntas estratégicas que, quando respondidas através da análise da base de dados, produzam insights transformacionais para:

1. **Plano Financeiro 2026** - Maximização de lucratividade e desempenho
2. **Plano de Captação e Capacitação** - Excelência em gestão de talentos
3. **Plano de Captação de Clientes** - Crescimento sustentável da carteira
4. **Plano de Nível de Serviço** - Excelência operacional imediata
5. **Dashboards Estratégicos** - Visibilidade e controle gerencial

### Metodologia
- **Investigação em Camadas**: Do macro (mercado/setor) para o micro (entidades/campos)
- **Convergência Progressiva**: Cada fase refina o foco das próximas
- **Fundamentação Dupla**: Teoria de gestão + Realidade do sistema
- **Qualidade sobre Quantidade**: Poucas perguntas de alto impacto

### Resultado Esperado
**10-15 perguntas-chave** extremamente bem elaboradas, cada uma capaz de revelar múltiplos insights quando investigada na base de dados.

---

## 🎯 FASE 1: COMPREENSÃO DO CONTEXTO MACRO (4-6h)

**Status Fase 1**: [✅] CONCLUÍDA - 24/11/2025

### 1.1. Análise do Mercado de Home Care Global

**Checklist de Investigação**:
- [✅] Pesquisar relatórios McKinsey, BCG, Deloitte sobre home care 2024-2025
- [✅] Buscar cases de sucesso internacionais (EUA, Europa, Japão)
- [✅] Identificar os 5 principais drivers de crescimento do setor
- [✅] Mapear os 3 modelos de negócio mais rentáveis globalmente
- [✅] Entender regulações e tendências em países desenvolvidos
- [✅] ✅ **Checkpoint**: Documento com 5 insights macro sobre o setor

**Palavras-chave para pesquisa**:
```
"home care industry report 2025" "elderly care business model innovation"
"home healthcare profitability drivers" "aging population care solutions"
"technology disruption elderly care" "value-based care home health"
```

---

### 1.2. Benchmarking Nacional e Regional

**Checklist de Investigação**:
- [✅] Pesquisar dados ABRASS, ABEMID, NEAD sobre mercado brasileiro
- [✅] Identificar os 3 maiores players nacionais e seus modelos
- [✅] Analisar cases de sucesso em Minas Gerais
- [✅] Mapear incentivos governamentais e políticas públicas
- [✅] Entender especificidades culturais do cuidado familiar no Brasil
- [✅] ✅ **Checkpoint**: Matriz comparativa com best practices nacionais

**Palavras-chave para pesquisa**:
```
"mercado home care Brasil 2025" "empresas cuidadores idosos MG"
"modelo negócio assistência domiciliar" "SUS home care parceria privada"
"franchise home care Brasil" "regulamentação ANVISA cuidados domiciliares"
```

---

### 1.3. Teorias de Gestão Aplicáveis

**Checklist de Investigação**:
- [✅] Estudar Service Profit Chain (Heskett) para serviços de saúde
- [✅] Pesquisar Lean Healthcare e aplicações em home care
- [✅] Analisar Value-Based Healthcare (Porter) no contexto domiciliar
- [✅] Investigar Platform Business Models para marketplaces de cuidadores
- [✅] Estudar Customer Success frameworks para retenção em saúde
- [✅] ✅ **Checkpoint**: Framework teórico com 3 modelos aplicáveis

**Conceitos-chave para aprofundar**:
```
Service Profit Chain → Employee satisfaction → Customer loyalty → Profitability
Lean Healthcare → Waste elimination → Flow optimization → Patient value
Value-Based Care → Outcomes over volume → Risk sharing → Care coordination
Platform Economy → Network effects → Two-sided markets → Scaling dynamics
```

---

## 🎯 FASE 2: ANATOMIA DO SISTEMA CIAPRIME (6-8h)

**Status Fase 2**: [ ] Não Iniciada

### 2.1. Mapeamento Profundo das Entidades Core

**Checklist de Investigação**:
- [ ] Ler todos os arquivos em `schemata/entities/` (135+ arquivos)
- [ ] Identificar as 10 entidades mais críticas para o negócio
- [ ] Mapear todos os relacionamentos entre essas entidades
- [ ] Entender o fluxo de valor através das entidades
- [ ] Identificar gargalos estruturais no modelo de dados
- [ ] ✅ **Checkpoint**: Diagrama de entidades críticas e seus fluxos

**Entidades prioritárias para análise**:
```
assistidos → contratos → escalas → funcionarios → folha_pagamento
propostas → contratantes → contas_receber → movimentacao_caixa
candidatos → processo_admissional → treinamentos → guardioes_assistidos
```

---

### 2.2. Análise dos Conceitos e Glossário

**Checklist de Investigação**:
- [ ] Estudar todos os arquivos em `schemata/concepts/`
- [ ] Compreender termos específicos em `schemata/glossary/`
- [ ] Mapear conceitos únicos do negócio vs padrões do setor
- [ ] Identificar inovações conceituais da Cia Cuidadores
- [ ] Detectar gaps conceituais (o que falta no modelo?)
- [ ] ✅ **Checkpoint**: Mapa conceitual do negócio com gaps identificados

**Conceitos-chave para investigar**:
```
Modelo 4D do Assistido (CUIDADO, AUTONOMIA, HISTÓRIA, PLENITUDE)
Multi-tenancy para franquias → Escalabilidade do modelo
Guardião vs Funcionário → Especialização de papéis
Prescrições triplas (médica, enfermagem, dieta) → Complexidade do cuidado
```

---

### 2.3. Compreensão dos Requisitos e User Stories

**Checklist de Investigação**:
- [ ] Analisar `schemata/requirements/` para entender necessidades
- [ ] Estudar `schemata/user_stories/` para compreender jornadas
- [ ] Mapear os 5 workflows mais críticos do sistema
- [ ] Identificar pontos de fricção nas jornadas dos usuários
- [ ] Detectar requisitos não atendidos ou subotimizados
- [ ] ✅ **Checkpoint**: Matriz de requisitos vs capacidades com gaps

**Workflows prioritários**:
```
Jornada do candidato → admissão → treinamento → alocação
Jornada da família → proposta → contrato → satisfação → renovação
Jornada do assistido → avaliação → cuidado → evolução → qualidade de vida
Jornada financeira → faturamento → recebimento → folha → margem
```

---

## 🎯 FASE 3: INVESTIGAÇÃO DE DRIVERS DE VALOR (4-6h)

**Status Fase 3**: [ ] Não Iniciada

### 3.1. Economia Unitária do Negócio

**Checklist de Investigação**:
- [ ] Pesquisar "unit economics home care business"
- [ ] Buscar benchmarks de CAC, LTV, margem EBITDA do setor
- [ ] Estudar modelos de precificação (hourly, monthly, value-based)
- [ ] Analisar estrutura de custos típica (labor, overhead, supplies)
- [ ] Investigar alavancas de margem (scale, efficiency, premium)
- [ ] ✅ **Checkpoint**: Modelo de economia unitária com benchmarks

**Métricas-chave para investigar**:
```
CAC (Customer Acquisition Cost) → Quanto custa adquirir uma família?
LTV (Lifetime Value) → Quanto uma família gera ao longo do tempo?
Gross Margin → Labor costs / Revenue
Contribution Margin → After variable costs
Utilization Rate → Billable hours / Available hours
```

---

### 3.2. Fatores Críticos de Sucesso

**Checklist de Investigação**:
- [ ] Pesquisar "critical success factors elderly home care"
- [ ] Estudar causas de falha de empresas de home care
- [ ] Analisar drivers de retenção de clientes no setor
- [ ] Investigar fatores de turnover de cuidadores
- [ ] Mapear indicadores líderes vs lagging do sucesso
- [ ] ✅ **Checkpoint**: Framework de fatores críticos com pesos relativos

**Fatores para aprofundar**:
```
Quality of care → Clinical outcomes → Family satisfaction
Caregiver reliability → Attendance → Consistency → Competence
Operational efficiency → Scheduling → Routing → Utilization
Financial health → Cash flow → Collections → Margins
Regulatory compliance → Licensing → Documentation → Audits
```

---

### 3.3. Tecnologia e Inovação

**Checklist de Investigação**:
- [ ] Pesquisar "digital transformation home healthcare 2025"
- [ ] Estudar casos de IA/ML aplicados a matching de cuidadores
- [ ] Investigar IoT e monitoramento remoto de pacientes
- [ ] Analisar platforms e marketplaces de cuidados
- [ ] Buscar inovações em engagement e retenção digital
- [ ] ✅ **Checkpoint**: Matriz de oportunidades tecnológicas priorizadas

**Tecnologias emergentes**:
```
AI matching → Skills + personality + location + availability
Predictive analytics → Fall risk, hospitalization, churn
Remote monitoring → Vitals, medication, activities
Automation → Scheduling, billing, payroll, compliance
Digital engagement → Apps, portals, communication
```

---

## 🎯 FASE 4: SÍNTESE E FORMULAÇÃO DE HIPÓTESES (3-4h)

**Status Fase 4**: [ ] Não Iniciada

### 4.1. Identificação de Padrões

**Checklist de Análise**:
- [ ] Cruzar insights do mercado com capacidades do sistema
- [ ] Identificar os 3 maiores gaps oportunidade vs realidade
- [ ] Mapear os 5 principais riscos ao negócio
- [ ] Detectar as 3 maiores alavancas de crescimento
- [ ] Priorizar melhorias por impacto vs esforço
- [ ] ✅ **Checkpoint**: Matriz de oportunidades estratégicas

---

### 4.2. Formulação de Hipóteses

**Checklist de Hipóteses**:
- [ ] Formular 5 hipóteses sobre alavancas de lucratividade
- [ ] Formular 3 hipóteses sobre retenção de talentos
- [ ] Formular 3 hipóteses sobre crescimento de clientes
- [ ] Formular 2 hipóteses sobre excelência operacional
- [ ] Validar hipóteses contra teoria e benchmarks
- [ ] ✅ **Checkpoint**: Documento com 13 hipóteses fundamentadas

**Template de hipótese**:
```
HIPÓTESE: [Declaração clara e testável]
FUNDAMENTAÇÃO TEÓRICA: [Base conceitual/framework]
EVIDÊNCIA DE MERCADO: [Benchmarks/cases]
DADOS NECESSÁRIOS: [Que análise da base revelaria isso]
IMPACTO ESPERADO: [Quantificação do benefício]
```

---

## 🎯 FASE 5: FORMULAÇÃO DAS PERGUNTAS-CHAVE (2-3h)

**Status Fase 5**: [ ] Não Iniciada

### 5.1. Destilação das Perguntas

**Checklist de Formulação**:
- [ ] Converter hipóteses em 10-15 perguntas investigativas
- [ ] Garantir que cada pergunta seja SMART (Specific, Measurable, Actionable, Relevant, Time-bound)
- [ ] Validar abrangência (cada pergunta deve revelar múltiplos insights)
- [ ] Testar clareza (qualquer analista entenderia o que investigar?)
- [ ] Priorizar por impacto potencial no negócio
- [ ] ✅ **Checkpoint**: Lista final de perguntas-chave

**Critérios de qualidade da pergunta**:
```
ABRANGÊNCIA: Revela múltiplos aspectos do negócio
PROFUNDIDADE: Vai além de métricas superficiais
ACIONABILIDADE: A resposta leva a ações concretas
MENSURABILIDADE: Pode ser respondida com dados
IMPACTO: Afeta decisões estratégicas importantes
```

---

### 5.2. Documentação e Justificativa

**Checklist de Documentação**:
- [ ] Para cada pergunta, documentar:
  - [ ] Contexto e motivação
  - [ ] Fundamentação teórica
  - [ ] Evidências de mercado
  - [ ] Metodologia de investigação sugerida
  - [ ] Impacto esperado da resposta
  - [ ] Riscos de não investigar
- [ ] ✅ **Checkpoint**: Documento completo de perguntas estratégicas

---

## 🎯 FASE 6: DESIGN DOS DASHBOARDS (2-3h)

**Status Fase 6**: [ ] Não Iniciada

### 6.1. Arquitetura de Informação

**Checklist de Design**:
- [ ] Pesquisar "healthcare KPI dashboards best practices"
- [ ] Estudar frameworks de BI para empresas de serviços
- [ ] Definir hierarquia de dashboards (C-level → Operacional)
- [ ] Mapear fluxo de informação entre dashboards
- [ ] Estabelecer frequência de atualização por métrica
- [ ] ✅ **Checkpoint**: Arquitetura de dashboards documentada

---

### 6.2. Definição de Cards e KPIs

**Checklist de Definição**:
- [ ] Para cada dashboard, definir 4-6 cards principais
- [ ] Para cada card, especificar:
  - [ ] KPIs incluídos
  - [ ] Fonte de dados
  - [ ] Fórmula de cálculo
  - [ ] Visualização recomendada
  - [ ] Alertas e thresholds
- [ ] ✅ **Checkpoint**: Especificação completa dos dashboards

---

## 📊 CONTROLE DE PROGRESSO

### Horas Estimadas por Fase
- **Fase 1**: 4-6 horas (Contexto Macro)
- **Fase 2**: 6-8 horas (Anatomia do Sistema)
- **Fase 3**: 4-6 horas (Drivers de Valor)
- **Fase 4**: 3-4 horas (Síntese e Hipóteses)
- **Fase 5**: 2-3 horas (Perguntas-Chave)
- **Fase 6**: 2-3 horas (Dashboards)
- **TOTAL**: 21-30 horas de investigação profunda

### Marcos de Validação
- [✅] **Marco 1**: Compreensão completa do mercado e teoria - CONCLUÍDO 24/11/2025
- [ ] **Marco 2**: Domínio total do sistema CiaPrime
- [ ] **Marco 3**: Hipóteses validadas e priorizadas
- [ ] **Marco 4**: Perguntas-chave formuladas e justificadas
- [ ] **Marco 5**: Dashboards especificados e validados

### Critérios de Sucesso
1. **Qualidade sobre Quantidade**: 10-15 perguntas excelentes > 100 perguntas médias
2. **Fundamentação Sólida**: Cada pergunta com base teórica e prática
3. **Impacto Mensurável**: Cada insight deve levar a ação concreta
4. **Viabilidade Técnica**: Perguntas respondíveis com os dados disponíveis
5. **Alinhamento Estratégico**: Foco nos 4 objetivos principais do negócio

---

## 🚀 PRÓXIMOS PASSOS

### Para Iniciar a Investigação
1. Começar pela Fase 1.1 - pesquisa de mercado global
2. Dedicar tempo suficiente para cada fase (não apressar)
3. Documentar todos os insights intermediários
4. Validar hipóteses antes de prosseguir
5. Revisar e refinar continuamente

### Formato de Entrega Final
```
PERGUNTA ESTRATÉGICA #1
Nome: [Locução simples e clara]
Pergunta: [Formulação completa e específica]
Fundamentação: [Base teórica - 2-3 parágrafos]
Justificativa: [Por que esta pergunta - 2-3 parágrafos]
Metodologia: [Como investigar na base - passo a passo]
Impacto Esperado: [Que decisões isso influenciará]
Métricas Relacionadas: [KPIs que serão afetados]
Dashboard: [Onde será visualizado]
```

---

## 📝 NOTAS IMPORTANTES

### Lembretes
- O objetivo NÃO é quantidade, mas qualidade extrema
- Cada pergunta deve ser uma "pergunta de um milhão de dólares"
- A investigação deve ser profunda, não superficial
- Use o template para poder pausar e retomar sem perder contexto
- Documente TUDO - insights intermediários são valiosos

### Riscos a Evitar
- ❌ Fazer perguntas óbvias ou operacionais
- ❌ Perguntas que não levam a ações
- ❌ Ignorar o contexto do mercado brasileiro
- ❌ Esquecer as limitações do sistema atual
- ❌ Perder foco nos 4 objetivos principais

---

**Documento Criado**: 24/11/2025
**Status**: FASE 1 CONCLUÍDA - Pronto para Fase 2
**Próxima Ação**: Iniciar Fase 2.1 - Mapeamento das Entidades Core do CiaPrime
**Entregável Fase 1**: `insights/FASE-1-INSIGHTS-MACRO.md` criado com análise completa