---
up: [Dores e Soluções]
related: [Dashboard Analítico, Plataforma de Gestão para o CiaPrime]
tags: [solução, analytics, ia, conversacional, nlp, insights]
name: "Chat Analítico com IA"
description: "Interface conversacional com IA para análise de dados do PrimeCare em linguagem natural"
created_at: "2025-10-13"
modified_at: "2025-10-13"
---

# Chat Analítico com IA

Detalhamento de [[Dores e Soluções]].

## Dor que Resolve

**Falta de tempo para analisar dados e extrair insights acionáveis**

Ter um dashboard cheio de números não basta:
- Não há tempo para ficar analisando gráficos e cruzando dados
- Quando uma métrica sobe ou desce, não fica claro o PORQUÊ
- Identificar padrões complexos (correlações, sazonalidades) é difícil
- Decisões importantes exigem análise profunda que ninguém tem tempo de fazer

**Impacto:** Dados disponíveis mas subutilizados, insights críticos passam despercebidos, oportunidades de otimização perdidas.

---

## O Produto

**Chat inteligente que responde perguntas estratégicas sobre o processo de recrutamento usando IA + ferramentas analíticas.**

Funciona de duas formas:
1. **Proativo:** IA identifica anomalias e sugere perguntas relevantes
2. **Reativo:** Usuário faz suas próprias perguntas e recebe análise profunda

---

## Como Funciona

### Arquitetura: Dois Agentes IA

**Agente Especialista (Estrategista):**
- Roda periodicamente (diário, semanal, quando há anomalia)
- Analisa todas as estatísticas do dashboard
- Identifica anomalias, padrões, tendências incomuns
- Formula perguntas estratégicas baseadas nos achados
- Rankeia perguntas por relevância/urgência
- Salva top 3-5 perguntas como notificações no dashboard

**Agente Analista (Assistente de Chat):**
- Interface de chat conversacional
- Tem acesso a ferramentas:
  - Consultar banco de dados histórico
  - Calcular correlações e estatísticas avançadas
  - Comparar períodos
  - Identificar outliers
  - Gerar gráficos sob demanda
- Responde perguntas com análise contextualizada
- Fornece recomendações acionáveis

---

## Interface Visual

### Modo Proativo (Perguntas Sugeridas)

**Card no Topo do Dashboard:**
```
┌─────────────────────────────────────────────────────────┐
│  💡 INSIGHTS DETECTADOS (3)                             │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  🔴 URGENTE                                              │
│  "Por que a taxa de no-show subiu 30% esta semana?"     │
│  [Analisar]                                              │
│                                                          │
│  🟡 IMPORTANTE                                           │
│  "Instagram parou de converter - o que mudou?"          │
│  [Analisar]                                              │
│                                                          │
│  🔵 OPORTUNIDADE                                         │
│  "Entrevistas às 10h têm melhor resultado - por quê?"   │
│  [Analisar]                                              │
│                                                          │
│  [Ver Todas as Perguntas] [Fazer Minha Pergunta]        │
└─────────────────────────────────────────────────────────┘
```

**Como resolve a dor:**
- IA identifica O QUE é importante analisar
- Usuário não perde tempo procurando problemas
- Foco no que realmente importa
- Perguntas já formuladas de forma estratégica

---

### Modo Reativo (Chat Direto)

**Interface de Chat:**
```
┌─────────────────────────────────────────────────────────┐
│  💬 CHAT ANALÍTICO                              [Fechar]│
├─────────────────────────────────────────────────────────┤
│                                                          │
│  🤖 Olá! Posso te ajudar a entender seus dados de      │
│     recrutamento. Faça uma pergunta ou escolha uma      │
│     sugestão abaixo:                                     │
│                                                          │
│     • Por que contratações caíram este mês?             │
│     • Qual canal está performando melhor?               │
│     • Como reduzir taxa de no-show?                     │
│                                                          │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  👤 Por que a taxa de no-show subiu 30% esta semana?   │
│                                                          │
│  🤖 Analisando dados... [ferramentas: comparar períodos,│
│     buscar eventos, calcular correlações]               │
│                                                          │
│     Identifiquei 3 fatores principais:                  │
│                                                          │
│     1. 📉 Lembretes de WhatsApp não foram enviados      │
│        Segunda e terça (falha no sistema)               │
│        → 12 das 15 faltas foram nesses dias             │
│                                                          │
│     2. 🌧️ Chuva forte segunda-feira                     │
│        → Entrevistas presenciais tiveram 40% falta      │
│        → Entrevistas online: apenas 8% falta            │
│                                                          │
│     3. 📅 Horários concentrados 15h-17h                 │
│        → Esse horário sempre tem +25% de falta          │
│        → Melhor horário: 9h-11h (12% falta)            │
│                                                          │
│     💡 RECOMENDAÇÕES:                                    │
│     • Verificar sistema de lembretes (urgente)          │
│     • Priorizar entrevistas online em dias de chuva     │
│     • Realocar entrevistas para período da manhã        │
│                                                          │
│     [Ver Dados Completos] [Exportar Análise]            │
│                                                          │
├─────────────────────────────────────────────────────────┤
│  Digite sua pergunta...                    [Enviar]     │
└─────────────────────────────────────────────────────────┘
```

**Como resolve a dor:**
- Usuário faz perguntas em linguagem natural
- IA faz a análise complexa instantaneamente
- Resposta contextualizada com dados históricos
- Recomendações acionáveis, não só diagnóstico
- Economiza horas de análise manual

---

## Exemplos de Perguntas

### Perguntas que o Agente Especialista Formula (Proativo):

**Anomalias:**
- "Por que a taxa de no-show subiu 30% esta semana?"
- "Contratações caíram 40% este mês - o que aconteceu?"
- "Instagram parou de converter - qual o motivo?"

**Oportunidades:**
- "Indicações têm 85% de aprovação - como captar mais?"
- "Entrevistas às 10h têm melhor conversão - vale priorizar?"
- "Candidatos com perfil X ficam 2x mais tempo - como atrair mais desse perfil?"

**Planejamento:**
- "Próximo mês terá demanda 30% maior - estamos preparados?"
- "Custo de captação subiu 50% - vale a pena?"
- "Qual canal investir para reduzir tempo de contratação?"

---

### Perguntas que o Usuário Pode Fazer (Reativo):

**Diagnóstico:**
- "Por que estou contratando menos este mês?"
- "Qual etapa do funil está mais fraca?"
- "O que mudou em relação ao mês passado?"

**Comparação:**
- "Instagram vs Facebook - qual compensa mais?"
- "Manhã vs tarde - quando agendar entrevistas?"
- "Este ano vs ano passado - estamos melhorando?"

**Exploração:**
- "Qual perfil de candidato tem melhor resultado?"
- "Existe correlação entre no-show e dia da semana?"
- "Em qual horário os candidatos mais respondem no WhatsApp?"

**Predição:**
- "Quantos candidatos vou precisar no próximo trimestre?"
- "Se eu investir 30% a mais em Instagram, qual o retorno esperado?"
- "Qual a probabilidade de cumprir meta de 48h com o funil atual?"

---

## Fluxo Completo do Usuário

### Cenário 1: Usando Sugestões (Proativo)

1. **Usuário abre dashboard**
2. **Vê card com 3 perguntas urgentes/importantes**
3. **Clica em "Por que taxa de no-show subiu 30%?"**
4. **Chat abre automaticamente com a pergunta já carregada**
5. **IA responde em segundos com análise completa + recomendações**
6. **Usuário pode fazer perguntas de follow-up:**
   - "Como implementar lembretes mais efetivos?"
   - "Mostre dados de no-show dos últimos 6 meses"
   - "Qual seria o impacto de mudar horários?"

---

### Cenário 2: Fazendo Perguntas Próprias (Reativo)

1. **Usuário abre dashboard**
2. **Clica no botão "Chat Analítico" (sempre disponível)**
3. **Digita pergunta personalizada:**
   - "Quero reduzir tempo de contratação para 3 dias. O que fazer?"
4. **IA analisa dados e responde:**
   - Mostra gargalos atuais
   - Simula cenários de otimização
   - Recomenda ações específicas com priorização
5. **Usuário aprofunda:**
   - "Se eu reativar candidatos aprovados, quanto tempo economizo?"
   - "Mostre lista dos 20 candidatos mais adequados para reativação"

---

## Ferramentas do Agente Analista

**Para responder perguntas com profundidade, o agente tem acesso a:**

### 1. Consulta ao Banco de Dados
- Buscar dados históricos (qualquer período)
- Filtrar por múltiplas dimensões (canal, horário, perfil)
- Agregar e sumarizar

### 2. Análise Estatística
- Calcular correlações (ex: no-show vs dia da semana)
- Identificar outliers e anomalias
- Testes de significância

### 3. Comparação Temporal
- Comparar períodos (semana atual vs anterior, mês vs mês, ano vs ano)
- Identificar tendências e sazonalidades

### 4. Simulação e Predição
- Prever demanda futura
- Simular cenários ("e se investir 30% mais em Instagram?")
- Calcular ROI de ações

### 5. Geração de Visualizações
- Criar gráficos sob demanda
- Destacar insights visualmente
- Exportar para relatórios

### 6. Acesso a Contexto Externo (Opcional)
- Clima (para correlacionar com no-show)
- Feriados e eventos
- Benchmarks de mercado

---

## Como Resolve a Dor

### Antes (Dashboard Tradicional):
- Usuário vê "no-show subiu 30%"
- Não sabe POR QUÊ
- Precisa abrir Excel, cruzar dados, fazer análises manuais
- Leva horas ou dias para entender
- Pode chegar a conclusões erradas
- Não tem tempo, deixa pra depois
- Oportunidade de correção passa

### Depois (Chat Analítico):
- IA detecta "no-show subiu 30%"
- Formula pergunta estratégica
- Usuário clica
- Em segundos recebe análise completa:
  - Causas raiz (lembretes falharam, chuva, horários ruins)
  - Dados de suporte (gráficos, números, comparações)
  - Recomendações priorizadas (corrigir lembretes, mudar horários)
- Usuário age no mesmo dia
- Problema é resolvido rapidamente

### Benefícios Concretos:

**Velocidade:**
- De horas/dias de análise → segundos
- Decisões no mesmo dia, não semanas depois

**Profundidade:**
- Análises complexas que humano não faria (correlações, predições)
- Cruza múltiplas dimensões automaticamente

**Acessibilidade:**
- Não precisa saber SQL, estatística ou Excel
- Pergunta em português simples

**Proatividade:**
- IA detecta problemas ANTES do usuário perceber
- Sugere análises que usuário nem pensaria em fazer

**Acionabilidade:**
- Não só diagnóstico, mas RECOMENDAÇÕES
- Prioriza ações por impacto

---

## Requisitos Técnicos

### Agente Especialista (Estrategista)

**Tecnologia:**
- n8n workflow com trigger periódico (diário às 8h, por exemplo)
- LLM (GPT-4 ou Claude) com função:
  - Input: Estatísticas do dashboard (JSON)
  - Output: Lista de perguntas rankeadas (JSON)

**Fluxo:**
1. Consulta métricas do dashboard
2. Compara com histórico/baseline
3. Identifica anomalias (threshold configurável)
4. Formula perguntas estratégicas via LLM
5. Rankeia por urgência/relevância
6. Salva top 3-5 no banco de dados (tabela `insights_sugeridos`)

**Frequência:**
- Diariamente às 8h (análise overnight)
- Sob demanda quando métrica ultrapassa threshold crítico

---

### Agente Analista (Chat)

**Tecnologia:**
- Interface: Streamlit chat component ou React chat UI
- Backend: LangChain com tools/agents
- LLM: GPT-4 com function calling ou Claude 3.5 Sonnet

**Tools disponíveis:**
```python
tools = [
    consultar_banco_dados(query_sql),
    calcular_estatisticas(metrica, periodo),
    comparar_periodos(periodo1, periodo2),
    gerar_grafico(tipo, dados),
    simular_cenario(parametros),
    buscar_candidatos(filtros),
    obter_contexto_externo(tipo)
]
```

**Fluxo:**
1. Usuário faz pergunta (texto)
2. LLM interpreta intenção
3. LLM decide quais tools usar
4. Executa tools sequencialmente
5. LLM sintetiza resposta com:
   - Contexto
   - Dados/gráficos
   - Insights
   - Recomendações
6. Retorna resposta formatada

---

### Integração com Dashboard

**Notificações:**
- Card fixo no topo do dashboard
- Badge com número de insights novos
- Lista de perguntas sugeridas (ordem por relevância)
- Botão "Analisar" abre chat com pergunta pré-carregada

**Chat:**
- Botão flutuante sempre visível no dashboard
- Abre modal/sidebar com interface de chat
- Histórico de conversas salvo por sessão
- Exportar análise como PDF/markdown

---

## Dados Necessários

**Para funcionar, precisa:**

### Do Dashboard:
- Todas as métricas calculadas (funil, conversões, no-show, etc)
- Séries temporais (últimos 6-12 meses)
- Valores de baseline/meta configurados

### Do PrimeCare:
- Acesso direto ao banco de dados para queries sob demanda
- Ou API expandida com endpoints analíticos

### Configurações:
- Thresholds para alertas (ex: no-show >25% = crítico)
- Baseline de "normalidade" para cada métrica
- Preferências do usuário (quais insights priorizar)

---

## Próximo Passo

**Validar viabilidade técnica:**

1. Confirmar acesso a dados necessários
2. Testar LLM com function calling no contexto de dados reais
3. Prototipar Agente Especialista (formulação de perguntas)
4. Prototipar Agente Analista (responder 5 tipos de perguntas comuns)
5. Definir escopo do MVP:
   - Quantas ferramentas incluir
   - Quais tipos de perguntas suportar
   - Frequência do agente proativo

**MVP Sugerido:**
- Agente Especialista roda 1x/dia
- 3 ferramentas básicas: consultar banco, calcular estatística, comparar períodos
- Suporta 5 categorias de perguntas: diagnóstico, comparação, tendência, recomendação, predição simples
- Interface de chat dentro do dashboard (não aplicativo separado)
