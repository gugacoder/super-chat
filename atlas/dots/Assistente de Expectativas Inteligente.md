---
up: [Dores e Soluções]
related: [Plataforma de Gestão para o CiaPrime]
tags: [solução, ponto, automação, lembretes, whatsapp, engajamento]
name: "Assistente de Expectativas Inteligente"
description: "Sistema de lembretes automáticos inteligentes para controle de ponto e maximização da adesão ao programa de prêmios"
created_at: "2025-10-13"
modified_at: "2025-10-13"
---

# Assistente de Expectativas Inteligente

Detalhamento de [[Dores e Soluções]].

## Visão Geral

Sistema adaptativo que monitora ações esperadas dos guardiões (como bater ponto, enviar relatórios, confirmar presenças) e envia lembretes personalizados baseados no comportamento histórico de cada pessoa. Não incomoda quem já é confiável, mas apoia intensivamente quem tem dificuldade, garantindo que ninguém perca prêmios por esquecimento.

**Conceito central:** Não trata todos iguais. Aprende o padrão de cada guardião e adapta a comunicação: quem é assíduo recebe apenas um lembrete gentil quando falha (tom de preocupação), quem falha ocasionalmente recebe lembretes preventivos, e quem falha muito recebe apoio intensivo com alerta sobre risco de perder benefícios.

**Primeiro caso de uso:** Controle de ponto digital (150 guardiões, prêmio mensal)

---

## Problema que Resolve

**Situação atual:**
- 150 guardiões com sistema de ponto digital
- Prêmio mensal para quem preenche corretamente
- **70% de adesão** = 45 pessoas perdem prêmio por mês
- Perda não é por má fé, mas por **esquecimento**
- Raquel gasta tempo enviando lembretes individuais manualmente
- Guardiões frustrados por perder benefício sem querer

**Impacto:**
- Guardiões desmotivados (perdem dinheiro por esquecimento)
- Gestão sobrecarregada (5h/semana em follow-up manual)
- Injustiça percebida (quem esquece uma vez perde igual a quem nunca bate)
- Falta de dados sobre quem precisa de apoio

---

## Como Funciona

### 1. Sistema Aprende o Comportamento

**Análise de histórico (últimos 7 dias):**

Para cada ação esperada (entrada, almoço, saída), o sistema calcula:
```
% de falha = (vezes que esqueceu / oportunidades totais) × 100
```

**Exemplo:**
- Últimos 7 dias: 7 plantões
- Esqueceu de bater entrada: 3 vezes
- **Score de falha: 43%** (amarelo)

---

### 2. Classificação por Comportamento

```
🟢 VERDE (0-10% de falha)
   = ASSÍDUO - Pessoa confiável

🟡 AMARELO (11-50% de falha)
   = TEM FALHADO - Pessoa em desenvolvimento

🔴 VERMELHO (51-100% de falha)
   = FALHA SEMPRE - Pessoa precisa de apoio intensivo
```

---

### 3. Estratégias Diferenciadas

#### 🟢 **VERDE - Voto de Confiança**

**Guardião:** Maria (sempre bate ponto corretamente)

**Estratégia:**
- **NÃO** envia lembrete preventivo (não incomoda)
- Envia lembrete **CORRETIVO** apenas se falhar (anômalo)

**Tom:** Preocupação genuína

**Exemplo:**
```
7h30 (não bateu ponto - primeira vez)

📱 "Oi Maria! Está tudo bem? Vi que você não
bateu o ponto hoje. Aconteceu algo?"
```

Sistema assume que algo atípico aconteceu (doença, imprevisto).

---

#### 🟡 **AMARELO - Apoio até Estabilizar**

**Guardião:** João (às vezes esquece)

**Estratégia:**
- Envia lembrete **PREVENTIVO** (antes da ação)
- Envia lembrete **CORRETIVO** se ainda assim falhar

**Tom:** Encorajador

**Exemplo:**
```
6h45 (antes do plantão)

📱 "Bom dia João! Seu plantão começa às 7h.
Lembre de bater o ponto! 📱"

---

7h15 (se não bateu)

📱 "Oi João, lembre de bater o ponto! 😊"
```

**Objetivo:** Ajudar a criar o hábito até estabilizar em verde.

---

#### 🔴 **VERMELHO - Suporte Intensivo + Alerta**

**Guardião:** Pedro (frequentemente esquece)

**Estratégia:**
- Envia lembrete **PREVENTIVO** com **ÊNFASE**
- Menciona **risco de perder prêmio**
- Envia lembrete **CORRETIVO** rapidamente se falhar
- Alerta Raquel no dashboard

**Tom:** Apoiador + Alerta sobre consequências

**Exemplo:**
```
6h45 (antes do plantão)

📱 "⚠️ Atenção Pedro! Seu plantão começa às 7h.

NÃO ESQUEÇA DE BATER O PONTO!

Você já esqueceu 5 vezes este mês.
Se falhar mais 2 vezes, perde o prêmio. 💰

Conte comigo! 📱"

---

7h05 (se não bateu - rápido!)

📱 "Pedro! Vi que ainda não bateu o ponto.
Está no local? Bate agora para não perder
o prêmio! 🚨"
```

**Dashboard Raquel:**
```
🔴 ALERTA: Pedro está em risco
   - 5 falhas este mês (limite: 2 restantes)
   - Notificado há 5 minutos (sem resposta)
```

---

### 4. Personalização por Expectativa

O sistema não avalia apenas "bate ponto bem ou mal". Ele analisa **cada momento** separadamente:

**Exemplo: Guardião "Ana"**

```
Histórico dos últimos 7 dias:

├─ Entrada (7h): 0% de falha 🟢
│  → Sempre bate corretamente
│  → Estratégia: Só corretivo (se falhar)
│
├─ Parada almoço (12h): 43% de falha 🟡
│  → Frequentemente esquece
│  → Estratégia: Preventivo + corretivo
│
└─ Saída (19h): 14% de falha 🟡
   → Às vezes esquece
   → Estratégia: Preventivo + corretivo
```

**Resultado:** Ana só recebe lembretes sobre almoço e saída, não sobre entrada.

**Benefício:** Comunicação cirúrgica. Ana não se sente "vigiada", apenas apoiada onde precisa.

---

### 5. Registro de Exceções

**Caso:** Guardião não está trabalhando mas sistema não sabe

```
Sistema detecta que João não bateu ponto

📱 "Oi João, tudo bem? Vi que não bateu ponto ainda."

👤 João: "Não estou trabalhando hoje, troquei com a Ana"

Sistema registra:
├─ Remove João do monitoramento hoje
├─ NÃO envia mais notificações
└─ Cria alerta no dashboard:
    "João reportou troca não oficial com Ana"

Raquel pode:
├─ Aprovar retroativamente
├─ Registrar oficialmente
└─ Ou apenas documentar
```

**Importante:** João não é penalizado. Sistema entende exceções.

---

## Uso dos 4 Módulos da Plataforma

### 📊 **Dashboards**

**Dashboard de Adesão em Tempo Real:**
```
┌───────────────────────────────────────────┐
│ 📋 CONTROLE DE PONTO - 13 DE OUTUBRO     │
├───────────────────────────────────────────┤
│                                            │
│ ENTRADA DO PLANTÃO (7h-8h)                │
│ ├─ Esperado: 145 registros                │
│ ├─ Realizado: 142 (97.9%) ✅              │
│ └─ Pendentes: 3                           │
│     ├─ 🟢 Maria (3%) - Notificada 10min  │
│     ├─ 🟡 João (15%) - Notificado 5min   │
│     └─ 🔴 Pedro (78%) - Notificado 2min  │
│                                            │
│ EM RISCO DE PERDER PRÊMIO ESTE MÊS        │
│ ├─ 🔴 8 guardiões críticos                │
│ │   • Pedro Silva - 5 falhas (limite: 7) │
│ │   • Ana Costa - 6 falhas (limite: 7)   │
│ │   • ... (ver todos)                     │
│ └─ 🟡 15 guardiões em atenção             │
│                                            │
│ DISTRIBUIÇÃO GERAL                        │
│ ├─ 🟢 Verde: 112 (75%)                    │
│ ├─ 🟡 Amarelo: 30 (20%)                   │
│ └─ 🔴 Vermelho: 8 (5%)                    │
│                                            │
└───────────────────────────────────────────┘
```

**Métricas Mensais:**
- Adesão atual: 92% (meta: 95%)
- Guardiões que vão ganhar prêmio: 138/150
- Economia de tempo Raquel: 4.5h/semana

---

### 🔔 **Notificações**

**Para Raquel (gestão):**

**🔴 Crítica (ação imediata):**
```
📱 WhatsApp

⚠️ ALERTA CRÍTICO - Ponto

Pedro Silva não bateu ponto e está em
risco de perder prêmio (5 falhas este mês)

Última notificação: Há 15 min (sem resposta)

[Ver Dashboard] [Ligar para Pedro]
```

**🟡 Média (informativa):**
```
📱 WhatsApp

ℹ️ RELATÓRIO DIÁRIO - Ponto

Hoje: 3 guardiões não bateram ponto
- 2 reportaram troca de plantão
- 1 não respondeu (João Silva)

Adesão do dia: 97%

[Ver Detalhes]
```

**Para Guardiões (lembretes):**
- Verde: Corretivo quando falhar
- Amarelo: Preventivo + corretivo
- Vermelho: Preventivo com ênfase + corretivo rápido

---

### 💬 **Insights + Chat**

**Perguntas que Raquel pode fazer:**

```
👤 "Quem está em risco de perder o prêmio este mês?"

🤖 "8 guardiões estão em risco:

    🔴 CRÍTICO (5+ falhas):
    1. Pedro Silva - 5 falhas
    2. Ana Costa - 6 falhas

    🟡 ATENÇÃO (4 falhas):
    3. João Santos - 4 falhas
    ...

    Todos foram notificados. Pedro não
    respondeu últimas 2 notificações.

    [Ver lista completa]"
```

```
👤 "Por que a Ana falha tanto no almoço?"

🤖 "Analisando padrão da Ana:

    • Entrada: 100% ✅
    • Almoço: 43% ❌ (problema aqui)
    • Saída: 86% ✅

    Possíveis causas:
    - Horário de almoço varia (11h30-13h)
    - Coincide com momento de alimentar assistido

    Sugestão: Lembrete no horário dela
    especificamente, não genérico ao meio-dia."
```

---

### ✅ **Fila de Aprovações**

**Itens que vão para a fila:**

```
┌────────────────────────────────────────┐
│ ⚠️ EXCEÇÕES DE PONTO                   │
├────────────────────────────────────────┤
│                                         │
│ 🟡 João Silva - Troca não oficial     │
│ Reportou: "Troquei plantão com Ana"    │
│ Data: 13/10/2025                        │
│ Ação: [✓ Aprovar] [✗ Rejeitar]        │
│                                         │
│ 🔴 Pedro Silva - Sem resposta          │
│ 3 notificações enviadas (sem resposta) │
│ Status: Não bateu ponto hoje            │
│ Ação: [📞 Ligar] [✉️ Email] [⏸️ Aguardar]│
│                                         │
└────────────────────────────────────────┘
```

---

## Conceito Genérico: Expectativas

O sistema não é "apenas para ponto". É um **framework de expectativas** reutilizável:

**Expectativa** = Ação esperada em um contexto

**Exemplos de expectativas futuras:**

```
📋 Enviar relatório diário
├─ Gatilho: Fim do plantão
├─ Janela: 30 minutos
└─ Estratégias: Verde/Amarelo/Vermelho

📅 Confirmar presença em entrevista
├─ Gatilho: 24h antes da entrevista
├─ Janela: 2 horas
└─ Estratégias: Verde/Amarelo/Vermelho

📊 Responder pesquisa de satisfação
├─ Gatilho: Início do mês
├─ Janela: 7 dias
└─ Estratégias: Verde/Amarelo/Vermelho
```

**Vantagem:** Criar nova expectativa = parametrizar, não programar.

---

## Resultados Esperados

| Métrica | Antes | Depois | Melhoria |
|---------|-------|--------|----------|
| Adesão ao ponto | 70% | 95%+ | **+25%** |
| Guardiões com prêmio | 105/150 | 142/150 | **+35%** |
| Tempo gestão manual | 5h/semana | 30min/semana | **-90%** |
| Frustração guardiões | Alta | Baixa | Qualitativo |
| Comunicação efetiva | Genérica | Personalizada | Qualitativo |

**Benefícios adicionais:**
- Justiça: Quem é assíduo não é incomodado
- Apoio: Quem tem dificuldade recebe suporte
- Transparência: Todos sabem onde estão (risco ou não)
- Dados: Dashboard mostra padrões e tendências
- Escalável: Funciona para outras expectativas além de ponto

---

## Diferenciais da Solução

### ❌ Sistema Tradicional (não adaptativo)

```
Todos recebem mesmo lembrete:
├─ Quem é assíduo: se sente vigiado
├─ Quem esquece às vezes: mensagem genérica não ajuda
└─ Quem esquece sempre: lembrete igual não muda comportamento

Resultado: Ineficaz e irritante
```

### ✅ Assistente de Expectativas (adaptativo)

```
Sistema aprende e adapta:
├─ Quem é assíduo: voto de confiança (não incomoda)
├─ Quem esquece às vezes: lembretes cirúrgicos onde precisa
└─ Quem esquece sempre: apoio intensivo + alerta de risco

Resultado: Eficaz e respeitoso
```

---

## Implementação

### Fase 1: MVP Ponto Digital (3 semanas)
- Monitoramento de 4 expectativas: entrada, almoço, retorno, saída
- Cálculo de score (janela 7 dias)
- Notificações WhatsApp diferenciadas (verde/amarelo/vermelho)
- Dashboard básico de adesão

### Fase 2: Inteligência (2 semanas)
- Personalização por expectativa (João falha no almoço, Maria na saída)
- Sistema de exceções (guardião reporta ausência)
- Alertas na Fila de Aprovações
- Chat IA para análise de padrões

### Fase 3: Expansão (2 semanas)
- Outras expectativas (relatórios, confirmações)
- Interface de configuração (Raquel cria expectativas)
- Relatórios mensais automatizados
- Gamificação (opcional): Rankings, badges

---

## Custos e ROI

**Investimento:**
- Setup: R$ 800 (configuração inicial)
- Operacional: R$ 150/mês (WhatsApp API + processamento)

**Retorno:**
- Economia de tempo: 4.5h/semana Raquel × R$ 80/h = R$ 1.440/mês
- Aumento de prêmios pagos: Mais guardiões elegíveis (mas é investimento na equipe)
- Redução de turnover: Guardiões mais satisfeitos = menos rotatividade

**Payback:** Menos de 1 mês

---

## Configuração (visão Raquel)

```
Interface simples para criar nova expectativa:

Nome: [Registrar entrada do plantão        ]
Gatilho: [Início da escala ▼] + [0] minutos
Tolerância: [15] minutos

Notificação Preventiva:
├─ Enviar [15] minutos antes
└─ Apenas para níveis: [🟡 Amarelo] [🔴 Vermelho]

Notificação Corretiva:
├─ Delays: [5, 15, 30] minutos
└─ Para todos os níveis

Limiar Preventivo: [10]%
(acima de 10% de falha → envia preventivo)

Janela Histórico: [7] dias

[Salvar] [Testar]
```

---

**Última atualização:** 2025-10-13
**Status:** Em planejamento
**Primeira aplicação:** Controle de ponto digital
