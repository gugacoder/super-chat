---
up: [Projeto de IA para Cia Cuidadores]
related: [Inventário, Arquitetura de Soluções]
tags: [conceitos, fundamentos, processos, assistentes, agentes]
name: "Introdução"
description: "Conceitos fundamentais: como implementamos IA em três níveis (Processos, Assistentes e Agentes)"
created_at: "2025-10-15"
modified_at: "2025-10-15"
---

# Introdução

## Três Níveis de Implementação de IA

Implementamos o projeto de IA para a Cia Cuidadores em **três níveis distintos**, cada um com características e propósitos específicos:

---

### 1. Processos

**O que são:** Mapeamentos da realidade operacional do negócio.

**Características:**
- Modelados em função da realidade que observamos
- Representam fluxos de trabalho reais da empresa
- Definem etapas, responsáveis e pontos de decisão
- Base para identificar onde IA pode agregar valor

**Exemplos na Cia Cuidadores:**
- Processo de recrutamento (desde CV até admissão)
- Processo de geração de relatórios diários
- Processo de matching candidato-assistido
- Processo de acompanhamento comercial

**Onde documentamos:** [[Inventário]]

---

### 2. Assistentes

**O que são:** Sistemas passivos que agem mediante instrução.

**Características:**
- Geralmente em forma de chat, mas também podem ser ações disparadas no sistema
- Agem em função de uma instrução (chamada de **prompt**)
- Dependem de input humano para iniciar ação
- Interativos e conversacionais

**Exemplos na Cia Cuidadores:**
- Chat Analítico (responde perguntas sobre dados)
- Assistente de formulação de expectativas (ajuda a configurar lembretes)
- Interface de busca inteligente de candidatos

**Tecnologia:** GPT-4, Claude 3.5 Sonnet com interface conversacional

**Onde documentamos:** [[Inventário]]

---

### 3. Agentes

**O que são:** Sistemas autônomos treinados para resolver tarefas específicas.

**Características:**
- Rodam sozinhos, sem intervenção humana
- Disparados por:
  - **Agendamento** (ex: todo dia às 8h)
  - **Eventos do sistema** (ex: quando relatório é gerado)
- Têm autonomia para tomar decisões
- Podem usar ferramentas (function calling)
- Possuem raciocínio em múltiplas etapas

**Exemplos na Cia Cuidadores:**
- **Agente Estrategista**: detecta anomalias e formula perguntas (roda às 8h diariamente)
- **Agente Reescritor**: humaniza relatórios automaticamente (roda quando PrimeCare gera relatório)
- **Agente Validador**: valida qualidade de relatórios (roda após Reescritor)
- **Agente Matcher**: recomenda candidatos (roda quando solicitado pelo sistema)
- **Agente Analisador de Entrevistas**: extrai insights de transcrições (roda após transcrição)

**Tecnologia:** GPT-4, Claude 3.5 Sonnet com function calling, LangChain

**Onde documentamos:** [[Inventário]]

---

## Por que essa distinção importa?

### Processos → Contexto
Entender processos é fundamental para saber **onde** e **como** aplicar IA de forma efetiva.

### Assistentes → Amplificação
Assistentes amplificam a capacidade humana, tornando decisões mais rápidas e informadas.

### Agentes → Automação
Agentes eliminam trabalho repetitivo e executam tarefas com consistência e velocidade.

---

## Fluxo de Trabalho

```
1. Mapeamos PROCESSOS
   ↓
2. Identificamos pontos de dor e oportunidades
   ↓
3. Implementamos ASSISTENTES (para decisões humanas assistidas)
   ↓
4. Implementamos AGENTES (para automação total)
   ↓
5. Monitoramos e otimizamos continuamente
```

---

## Documentação Detalhada

Para ver a lista completa de processos, assistentes e agentes implementados ou planejados:

→ **[[Inventário]]**

Para entender a arquitetura técnica de como esses componentes se integram:

→ **[[Arquitetura de Soluções]]**
