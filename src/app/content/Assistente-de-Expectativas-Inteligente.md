# Assistente de Expectativas Inteligente

## O Problema

150 guardiões precisam bater ponto digital para ganhar prêmio mensal. Apenas 70% conseguem. 45 pessoas perdem o prêmio por esquecimento, não por má fé. Responsável gasta 5 horas por semana enviando lembretes manuais. Sistema atual trata todos iguais e não adapta a comunicação.

---

## Como a Solução Funciona

Sistema que aprende o comportamento de cada guardião nos últimos 7 dias e adapta a comunicação. Quem é assíduo não é incomodado. Quem tem dificuldade recebe apoio intensivo com alerta de risco.

---

## Aprendizado de Comportamento

O sistema analisa os últimos 7 dias e calcula percentual de falha para cada guardião.

**Cálculo:**
```
% de falha = (vezes que esqueceu / oportunidades totais) × 100
```

**Exemplo:**
- Últimos 7 dias: 7 plantões
- Esqueceu de bater entrada: 3 vezes
- Score de falha: 43%

---

## Classificação em 3 Níveis

### 🟢 Verde (0-10% de falha): Assíduo

Pessoa confiável. Sempre bate ponto corretamente.

**Estratégia:** Voto de confiança
- Não envia lembrete preventivo
- Envia lembrete APENAS se falhar (situação anômala)
- Tom: Preocupação genuína

**Exemplo:**
```
📱 Oi Maria! Está tudo bem? Vi que você não bateu
    o ponto hoje. Aconteceu algo?
```

Sistema assume que algo atípico aconteceu: doença, imprevisto ou emergência.

---

### 🟡 Amarelo (11-50% de falha): Tem Falhado

Pessoa em desenvolvimento. Às vezes esquece.

**Estratégia:** Apoio até estabilizar
- Envia lembrete PREVENTIVO: 15 minutos antes do ponto
- Se não bater, envia lembrete CORRETIVO
- Tom: Encorajador

**Exemplo:**
```
📱 6h45: "Bom dia João! Seu plantão começa às 7h.
          Lembre de bater o ponto! 📱"

📱 7h15 (se não bateu): "Oi João, lembre de bater
                        o ponto! 😊"
```

Objetivo: Ajudar a criar o hábito até estabilizar em verde.

---

### 🔴 Vermelho (51-100% de falha): Falha Sempre

Pessoa precisa de suporte intensivo. Frequentemente esquece.

**Estratégia:** Suporte intensivo com alerta de risco
- Lembrete PREVENTIVO com ênfase e consequências
- Menciona risco de perder prêmio
- Lembrete CORRETIVO rápido se falhar
- Dashboard alerta o responsável

**Exemplo:**
```
📱 6h45: "⚠️ Atenção Pedro! Seu plantão começa às 7h.

          NÃO ESQUEÇA DE BATER O PONTO!

          Você já esqueceu 5 vezes este mês.
          Se falhar mais 2 vezes, perde o prêmio. 💰

          Conte comigo! 📱"

📱 7h05 (se não bateu): "Pedro! Vi que ainda não bateu
                        o ponto. Está no local? Bate agora
                        para não perder o prêmio! 🚨"
```

**Dashboard para responsável:**
```
🔴 ALERTA: Pedro está em risco
   - 5 falhas este mês (limite: 2 restantes)
   - Notificado há 5 minutos (sem resposta)
```

---

## Personalização por Momento

O sistema não avalia apenas "bate ponto bem ou mal". Ele analisa cada momento separadamente: entrada, almoço e saída.

**Exemplo: Guardiã "Ana"**

| Momento | % Falha | Classificação | Estratégia |
|---------|---------|---------------|------------|
| Entrada 7h | 0% | 🟢 Verde | Só corretivo se falhar |
| Almoço 12h | 43% | 🟡 Amarelo | Preventivo + corretivo |
| Saída 19h | 14% | 🟡 Amarelo | Preventivo + corretivo |

Ana só recebe lembretes sobre almoço e saída. Não sobre entrada.

**Benefício:** Comunicação cirúrgica. Ana não se sente vigiada, apenas apoiada onde precisa.

---

## Registro de Exceções

O sistema trata situações atípicas reportadas pelo guardião.

**Exemplo:**

```
Sistema detecta que João não bateu ponto

📱 "Oi João, tudo bem? Vi que não bateu ponto ainda."

👤 João: "Não estou trabalhando hoje, troquei com a Ana"

Sistema registra:
├─ Remove João do monitoramento hoje
├─ Não envia mais notificações
└─ Cria alerta no dashboard:
    "João reportou troca não oficial com Ana"
```

Responsável pode aprovar retroativamente ou registrar oficialmente. João não é penalizado.

---

## Dashboard de Adesão

Visão em tempo real da adesão ao ponto:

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
└───────────────────────────────────────────┘
```

---

## Notificações para Gestão

### 🔴 Crítica (ação imediata):

```
📱 WhatsApp

⚠️ ALERTA CRÍTICO - Ponto

Pedro Silva não bateu ponto e está em risco de
perder prêmio (5 falhas este mês)

Última notificação: Há 15 min (sem resposta)

[Ver Dashboard] [Ligar para Pedro]
```

### 🟡 Média (informativa):

```
📱 WhatsApp

ℹ️ RELATÓRIO DIÁRIO - Ponto

Hoje: 3 guardiões não bateram ponto
- 2 reportaram troca de plantão
- 1 não respondeu (João Silva)

Adesão do dia: 97%

[Ver Detalhes]
```

---

## Chat IA: Análise de Padrões

Responsável pode fazer perguntas sobre padrões de comportamento:

```
👤 "Quem está em risco de perder o prêmio este mês?"

🤖 "8 guardiões estão em risco:

    🔴 CRÍTICO (5+ falhas):
    1. Pedro Silva - 5 falhas
    2. Ana Costa - 6 falhas

    🟡 ATENÇÃO (4 falhas):
    3. João Santos - 4 falhas
    ...

    Todos foram notificados. Pedro não respondeu
    últimas 2 notificações.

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

## Fila de Aprovações

Exceções reportadas pelos guardiões vão para fila de aprovação:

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
└────────────────────────────────────────┘
```

---

## Framework Reutilizável

Este não é apenas para ponto. É um framework de expectativas aplicável a qualquer ação esperada.

**Expectativa** = Ação esperada em um contexto específico

**Exemplos futuros:**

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

Criar nova expectativa é parametrizar, não programar.

---

## Configuração Simples

Interface para criar nova expectativa:

```
Nome: [Registrar entrada do plantão        ]

Gatilho: [Início da escala ▼] + [0] minutos

Tolerância: [15] minutos

Notificação Preventiva:
├─ Enviar [15] minutos antes
└─ Apenas para: [🟡 Amarelo] [🔴 Vermelho]

Notificação Corretiva:
├─ Delays: [5, 15, 30] minutos
└─ Para todos os níveis

Limiar Preventivo: [10]%
(acima de 10% de falha → envia preventivo)

Janela Histórico: [7] dias

[Salvar] [Testar]
```

---

## Fluxo Completo

```
1. Sistema monitora expectativas (entrada, almoço, saída)
2. Calcula % de falha dos últimos 7 dias por guardião
3. Classifica em verde, amarelo ou vermelho
4. Envia lembretes diferenciados por classificação
5. Verde: só corretivo se falhar
6. Amarelo: preventivo + corretivo
7. Vermelho: preventivo com ênfase + corretivo rápido + alerta dashboard
8. Guardião pode reportar exceções via WhatsApp
9. Sistema remove do monitoramento e notifica responsável
10. Responsável aprova ou registra oficialmente
11. Dashboard mostra adesão em tempo real
12. Chat IA responde perguntas sobre padrões
```
