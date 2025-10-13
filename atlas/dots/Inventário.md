---
up: [Arquitetura de Soluções]
related: []
tags: [inventário, agentes, processos, componentes]
name: "Inventário"
description: "Inventário completo de agentes, processos e módulos do projeto"
created_at: "2025-10-13"
modified_at: "2025-10-13"
---

# Inventário

## 📊 Inventário Atual

**8 soluções documentadas:**
1. Recrutamento Automatizado
2. Memória de Entrevista
3. Dashboard Analítico
4. Chat Analítico com IA
5. Humanização de Relatórios
6. Assistente de Expectativas Inteligente
7. Matching Inteligente Candidato-Assistido
8. Plataforma de Gestão para o CiaPrime

---

## 🤖 AGENTES INTELIGENTES (6 identificados)

**Agentes = IA com autonomia, raciocínio complexo, uso de ferramentas**

### ✅ Já especificados claramente:

**1. Estrategista (Chat Analítico)**
- Roda periodicamente (diário, semanal)
- Analisa métricas do dashboard
- Identifica anomalias e padrões
- Formula perguntas estratégicas
- Rankeia por urgência

**2. Analista (Chat Analítico)**
- Interface conversacional
- Responde perguntas em linguagem natural
- Usa ferramentas (consultar BD, calcular, comparar)
- Fornece recomendações acionáveis

**3. Matcher (Matching Inteligente)**
- Analisa perfil do assistido
- Busca em 4.487 candidatos
- Calcula scores com 6 critérios
- Gera explicações humanizadas
- Rankeia top 5

**4. Reescritor (Humanização Relatórios)**
- Reescreve relatórios do PrimeCare
- Gera 2 versões (humanizada + técnica)
- Busca contexto adicional
- Mantém tom profissional + caloroso

**5. Validador (Humanização Relatórios)**
- Valida qualidade do Reescritor
- Checa completude, acurácia, tom
- Dá feedback estruturado
- Aprova ou reprova

### 🆕 Identificados mas não especificados:

**6. Analisador de Entrevistas (Memória Entrevista)**
- Analisa transcrição da entrevista
- Extrai dados estruturados
- Identifica experiências, soft skills
- Detecta red flags e green flags
- Classifica "perfil ideal para"

### ❓ Possível 7º agente (validar necessidade):

**7. Triador (Recrutamento) [OPCIONAL]**
- Analisa currículo cadastrado
- Calcula score de confiança (0-100%)
- Decide: convoca (≥80%) ou revisão humana (<80%)
- **Questão:** Isso precisa ser um agente ou pode ser lógica simples?

---

## ⚙️ PROCESSOS ORQUESTRADOS (6 identificados)

**Processos = Workflows n8n, automações com regras, não-IA ou IA simples**

### 1. Recrutamento Automatizado

- **Gatilho:** Novo currículo no PrimeCare
- **Fluxo:**
  - Notifica candidato (<5min)
  - Valida dados
  - [Usa Agente Triador?] → score
  - Se aprovado: negocia horário entrevista
  - Envia confirmação + instruções
  - Lembretes (24h, 1h, 15min, hora exata)
  - Pós-entrevista: follow-up ou reagendamento
- **Integrações:** WhatsApp, Google Calendar, PrimeCare API
- **Agentes usados:** Triador (se existir)

### 2. Captura e Processamento de Entrevistas

- **Gatilho:** Entrevista no Google Meet termina
- **Fluxo:**
  - Baixa gravação
  - Transcreve (Whisper/API)
  - [Usa Agente Analisador] → extrai dados
  - Salva no perfil do candidato (PrimeCare)
  - Notifica equipe: "Resumo pronto"
- **Integrações:** Google Meet, Whisper, PrimeCare API
- **Agentes usados:** Analisador de Entrevistas

### 3. Humanização e Envio de Relatórios

- **Gatilho:** PrimeCare gera relatório (turno terminou)
- **Fluxo:**
  - Intercepta relatório original
  - [Usa Agente Reescritor] → gera 2 versões
  - [Usa Agente Validador] → valida qualidade
  - Se reprovado: retry (2x) → notifica Raquel → fallback
  - Se aprovado: envia (WhatsApp/Email)
- **Integrações:** PrimeCare, WhatsApp, Email, gerador PDF
- **Agentes usados:** Reescritor, Validador

### 4. Assistente de Expectativas (Lembretes Adaptativos)

- **Gatilho:** Ação esperada se aproxima (ex: hora de bater ponto)
- **Fluxo:**
  - Consulta histórico do guardião (7 dias)
  - Calcula score de falha (0-100%)
  - Classifica: Verde/Amarelo/Vermelho
  - Envia lembrete personalizado (tom + frequência)
  - Se não cumpriu: registra falha
  - Se crítico: alerta Raquel
- **Integrações:** PrimeCare (ponto), WhatsApp
- **Agentes usados:** Nenhum (lógica de regras)

### 5. Sincronização PrimeCare

- **Gatilho:** Periódico (a cada 5-15min) ou Webhook
- **Fluxo:**
  - Polling dos 18 endpoints PrimeCare
  - Detecta mudanças (novos/atualizados/deletados)
  - Atualiza cache MongoDB
  - Dispara eventos para outros processos
- **Integrações:** PrimeCare API, MongoDB
- **Agentes usados:** Nenhum

### 6. Sistema de Notificações Multi-Canal

- **Gatilho:** Qualquer solução solicita notificação
- **Fluxo:**
  - Recebe payload (destinatário, mensagem, prioridade, canal)
  - Aplica regras de roteamento
  - Envia por canal apropriado (WhatsApp/Email/Push)
  - Registra histórico
  - Confirma entrega
- **Integrações:** WhatsApp, Email, Push notifications
- **Agentes usados:** Nenhum

---

## 🏗️ PLATAFORMA DE GESTÃO (4 módulos)

**Infraestrutura comum usada por todos**

### 1. Dashboards 📊
- Painéis visuais com métricas em tempo real
- Usado por: Todas as soluções

### 2. Notificações 🔔
- Alertas multi-canal (WhatsApp, email, push)
- Usado por: Todas as soluções

### 3. Insights + Chat 💬
- Interface conversacional com IA
- Usado por: Análise exploratória de dados
- Agentes: Estrategista + Analista

### 4. Fila de Aprovações ✅
- Área operacional para validação humana
- Usado por: Todas as soluções que precisam aprovação

---

## 🔄 Dependências

```
Plataforma (infraestrutura)
    ↑
    ├── Processos Orquestrados (usam módulos da plataforma)
    │   ↑
    │   └── Agentes Inteligentes (chamados pelos processos)
```

**Exemplo concreto:**

```
Humanização de Relatórios (solução)
    ├── Processo: "Interceptar e Processar Relatório"
    │   ├── Usa Agente: Reescritor
    │   └── Usa Agente: Validador
    │
    └── Usa Plataforma:
        ├── Dashboard (métricas de envios)
        ├── Notificações (alerta quando precisa revisão)
        ├── Chat (pergunta "por que relatório X foi reprovado?")
        └── Fila de Aprovações (Raquel revisa casos críticos)
```

---

## ❓ VALIDAÇÕES NECESSÁRIAS

### 1. Agente Triador é necessário?

- **Opção A:** Criar agente dedicado para score de confiança
- **Opção B:** Lógica simples no processo (peso x experiência + certificados)
- **Recomendação:** Começar com B (lógica simples), evoluir para A se necessário

### 2. Faltam agentes?

**Outros candidatos:**
- **Negociador de Horários (Recrutamento)** - Negocia entrevista
  - Provavelmente não precisa, pode ser lógica simples
- **Analisador de Padrões (Assistente Expectativas)** - Identifica tendências
  - Já está coberto pelo Estrategista

### 3. Faltam processos orquestrados?

- Workflow de Onboarding (quando candidato é admitido)
- Workflow de Offboarding (quando guardião sai)
- Workflow de Matching Contínuo (reavaliar matches periodicamente)
- Workflow de Coleta de Feedback (NPS das famílias)

---

## 📊 Resumo Quantitativo

| Nível                  | Quantidade | Definidos | Faltam Especificar |
|------------------------|------------|-----------|-------------------|
| Agentes Inteligentes   | 6-7        | 5         | 1-2               |
| Processos Orquestrados | 6+         | 6         | 3-4 (opcionais)   |
| Plataforma (módulos)   | 4          | 4         | 0                 |
| Soluções (negócio)     | 7          | 7         | 0                 |

---

## 🎯 Proposta de Harmonização

**Criar documento novo: Arquitetura de Soluções.md**

### Estrutura sugerida:

```
# Arquitetura de Soluções

## 1. Visão Geral
## 2. Plataforma de Gestão (4 módulos)
## 3. Agentes Inteligentes (6 agentes)
    3.1 Estrategista
    3.2 Analista
    3.3 Matcher
    3.4 Reescritor
    3.5 Validador
    3.6 Analisador de Entrevistas
## 4. Processos Orquestrados (6+ processos)
    4.1 Recrutamento Automatizado
    4.2 Captura de Entrevistas
    4.3 Humanização de Relatórios
    4.4 Assistente de Expectativas
    4.5 Sincronização PrimeCare
    4.6 Sistema de Notificações
## 5. Mapa de Soluções → Arquitetura
## 6. Fluxos de Integração
```
