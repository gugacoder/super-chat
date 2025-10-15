---
up: [Introdução, Arquitetura de Soluções]
related: [Dores e Soluções, Plano de Implementação]
tags: [inventário, processos, assistentes, agentes, recursos]
name: "Inventário"
description: "Mapa enxuto de todos os processos, assistentes e agentes a serem construídos"
created_at: "2025-10-13"
modified_at: "2025-10-15"
---

# Inventário

> **Conceito:** Este é o mapa de recursos a construir. Explicações detalhadas estão nos arquivos específicos de cada solução.

---

## 🔄 PROCESSOS (6)

**Definição:** Workflows orquestrados (n8n), automações com regras, mapeamento da realidade operacional.

### 1. Recrutamento Automatizado
- **Gatilho:** Novo currículo no PrimeCare
- **Fluxo:** Confirmação → Validação → Triagem → Agendamento → Lembretes → Pós-entrevista
- **Integrações:** WhatsApp, Google Calendar, PrimeCare API

### 2. Captura e Processamento de Entrevistas
- **Gatilho:** Entrevista no Google Meet termina
- **Fluxo:** Baixa gravação → Transcreve (Whisper) → Analisa (Agente) → Salva → Notifica
- **Integrações:** Google Meet, Whisper, PrimeCare API
- **Usa:** Agente Analisador de Entrevistas

### 3. Humanização e Envio de Relatórios
- **Gatilho:** PrimeCare gera relatório (fim de turno)
- **Fluxo:** Intercepta → Reescreve (Agente) → Valida (Agente) → Retry → Envia/Fallback
- **Integrações:** PrimeCare, WhatsApp, Email, gerador PDF
- **Usa:** Agente Reescritor, Agente Validador

### 4. Assistente de Expectativas (Lembretes Adaptativos)
- **Gatilho:** Ação esperada se aproxima (ponto, relatório, etc.)
- **Fluxo:** Analisa histórico → Calcula % falha → Classifica (Verde/Amarelo/Vermelho) → Envia lembrete personalizado
- **Integrações:** PrimeCare (ponto), WhatsApp
- **Lógica:** Baseada em regras, não usa agente

### 5. Sincronização PrimeCare
- **Gatilho:** Periódico (5-15min) ou Webhook
- **Fluxo:** Polling 18 endpoints → Detecta mudanças → Atualiza cache MongoDB → Dispara eventos
- **Integrações:** PrimeCare API, MongoDB

### 6. Sistema de Notificações Multi-Canal
- **Gatilho:** Qualquer solução solicita notificação
- **Fluxo:** Recebe payload → Aplica regras de roteamento → Envia (WhatsApp/Email/Push) → Confirma
- **Integrações:** WhatsApp Business, Email, Push notifications

---

## 💬 ASSISTENTES (3)

**Definição:** Sistemas passivos que agem mediante prompt. Geralmente conversacionais.

### 1. Chat Analítico
- **Interface:** Conversacional (linguagem natural)
- **Função:** Responde perguntas sobre dados do PrimeCare e métricas
- **Usado em:** Dashboard Analítico, Chat Analítico com IA
- **Usa:** Agente Analista (function calling)

### 2. Assistente de Configuração de Expectativas
- **Interface:** Formulário guiado
- **Função:** Ajuda responsável a criar novas expectativas (ponto, relatório, etc.)
- **Usado em:** Assistente de Expectativas Inteligente
- **Parametrizável:** Não requer programação

### 3. Interface de Solicitação de Match
- **Interface:** Formulário com critérios
- **Função:** Coleta requisitos do assistido e dispara análise
- **Usado em:** Matching Inteligente Candidato-Assistido
- **Usa:** Agente Matcher (processamento assíncrono)

---

## 🤖 AGENTES (6)

**Definição:** Sistemas autônomos com raciocínio complexo, uso de ferramentas, rodam sozinhos.

### 1. 🧠 Estrategista
- **Autonomia:** Roda diariamente às 8h, semanalmente, ou quando métrica ultrapassa threshold
- **Função:** Detecta anomalias e formula perguntas estratégicas proativamente
- **Ferramentas:** Consulta métricas, compara com baseline, calcula variações
- **Output:** Top 3-5 perguntas ranqueadas por urgência
- **Usado em:** Chat Analítico com IA
- **LLM:** GPT-4 ou Claude 3.5 Sonnet

### 2. 💬 Analista
- **Autonomia:** Roda quando usuário faz pergunta no chat
- **Função:** Responde perguntas em linguagem natural com análise profunda
- **Ferramentas:** `consultar_banco_dados`, `calcular_estatisticas`, `comparar_periodos`, `gerar_grafico`, `simular_cenario`, `buscar_candidatos`
- **Output:** Resposta com contexto, dados, insights, recomendações
- **Usado em:** Chat Analítico com IA
- **LLM:** GPT-4 com function calling ou Claude 3.5
- **Framework:** LangChain

### 3. 🎯 Matcher
- **Autonomia:** Roda quando responsável solicita match (assíncrono, 2-5 min)
- **Função:** Analisa 4.487 candidatos e recomenda top 5 com explicação
- **Algoritmo:** Filtra por critérios eliminatórios → Calcula score 6 critérios (Experiência 30%, Proximidade 20%, Disponibilidade 15%, Habilidades 15%, Histórico 10%, Soft Skills 10%)
- **Output:** Top 5 candidatos ranqueados com score e explicação humanizada
- **Usado em:** Matching Inteligente Candidato-Assistido
- **LLM:** Claude 3.5 Sonnet (para explicações)

### 4. ✍️ Reescritor
- **Autonomia:** Roda quando PrimeCare gera relatório (fim de turno)
- **Função:** Transforma relatório mecânico em comunicação humanizada + PDF técnico
- **Processo:** Analisa original → Busca contexto (histórico, preferências) → Gera 2 formatos
- **Output:** Versão humanizada (WhatsApp/Email) + Versão técnica (PDF)
- **Usado em:** Humanização de Relatórios
- **LLM:** GPT-4
- **Técnica:** Prompt engineering + RAG para contexto

### 5. ✅ Validador
- **Autonomia:** Roda logo após Reescritor gerar relatório
- **Função:** Garante qualidade antes de enviar às famílias
- **Critérios:** Completude, Acurácia, Tom, Português, Coerência, Segurança
- **Output:** Aprovação ou Reprovação com feedback estruturado
- **Usado em:** Humanização de Relatórios
- **LLM:** Claude 3.5 Sonnet (melhor em validação)
- **Taxa aprovação:** 94%+ na 1ª tentativa

### 6. 🎙️ Analisador de Entrevistas
- **Autonomia:** Roda quando transcrição está disponível (Whisper processou áudio)
- **Função:** Extrai dados estruturados e insights de transcrições
- **Processo:** Analisa transcrição → Extrai 8 categorias → Classifica perfil ideal → Gera resumo
- **Output:** JSON estruturado + Resumo executivo (15-30s de processamento)
- **Usado em:** Memória de Entrevista
- **LLM:** GPT-4 ou Claude
- **Técnica:** Extração estruturada com schema JSON

---

## 🏗️ PLATAFORMA (4 módulos)

**Definição:** Infraestrutura comum reutilizada por todas as soluções.

### 1. Dashboards 📊
- **Função:** Visualização de métricas, KPIs e status em tempo real
- **Recursos:** Gráficos, indicadores, filtros, exportação, atualização automática
- **Usado por:** Todas as soluções

### 2. Notificações 🔔
- **Função:** Alertas proativos multi-canal priorizados por severidade
- **Canais:** WhatsApp, Email, Push
- **Níveis:** 🔴 Crítica, 🟡 Média, 🟢 Baixa
- **Usado por:** Todas as soluções

### 3. Insights + Chat 💬
- **Função:** Interface conversacional com IA para perguntas sobre dados
- **Recursos:** Chat em linguagem natural, acesso a dados real-time, gráficos sob demanda, insights proativos
- **Usa:** Agente Estrategista + Agente Analista
- **Usado por:** Todas as soluções

### 4. Fila de Aprovações ✅
- **Função:** Área operacional para validação humana de itens pendentes
- **Recursos:** Lista priorizada, preview lado a lado, ações rápidas, timer de urgência, delegação
- **Usado por:** Soluções que requerem aprovação humana

---

## 📊 Mapa de Recursos por Solução

| Solução | Processos | Assistentes | Agentes | Módulos Plataforma |
|---------|-----------|-------------|---------|-------------------|
| **Recrutamento Automatizado** | #1 | - | - | Dashboard, Notificações, Fila |
| **Memória de Entrevista** | #2 | - | #6 | Dashboard, Notificações |
| **Dashboard Analítico** | #5 | - | - | Dashboard (é o próprio), Notificações |
| **Chat Analítico com IA** | #5 | #1 | #1, #2 | Chat (é o próprio), Dashboard |
| **Humanização de Relatórios** | #3 | - | #4, #5 | Dashboard, Notificações, Fila |
| **Assistente de Expectativas** | #4 | #2 | - | Dashboard, Notificações, Chat, Fila |
| **Matching Inteligente** | - | #3 | #3 | Dashboard, Notificações, Chat |
| **Plataforma de Gestão** | #6 | - | - | Todos os 4 módulos |

---

## 🔢 Resumo Quantitativo

| Categoria | Quantidade | Status |
|-----------|------------|--------|
| **Processos** | 6 | Especificados |
| **Assistentes** | 3 | Especificados |
| **Agentes** | 6 | Especificados |
| **Módulos Plataforma** | 4 | Especificados |
| **Soluções** | 8 | Especificadas |

---

## 🔄 Arquitetura de Dependências

```
Plataforma (4 módulos)
    ↑
    ├── Processos (6) ────┐
    │                     │
    │                     ↓
    └── Assistentes (3) ← Agentes (6)
```

**Explicação:**
- **Processos** orquestram workflows e chamam **Agentes** quando necessário
- **Assistentes** fornecem interfaces conversacionais e usam **Agentes** internamente
- **Plataforma** é a base que todos utilizam (dashboards, notificações, chat, fila)

---

## 📚 Detalhamento

Para especificações completas de cada recurso, consulte:

- **Processos, Assistentes e Agentes:** [[Introdução]]
- **Arquitetura técnica:** [[Arquitetura de Soluções]]
- **Casos de uso:** [[Dores e Soluções]]
- **Ordem de implementação:** [[Plano de Implementação]]
- **Apresentações:** `/docs/atlas/apresentacao/`
