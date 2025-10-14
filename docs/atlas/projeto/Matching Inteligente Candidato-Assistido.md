---
up: [Dores e Soluções]
related: [Plataforma de Gestão para o CiaPrime, Memória de Entrevista, Dashboard Analítico, Chat Analítico com IA]
tags: [solução, matching, ia, recomendação, alocação, ml]
name: "Matching Inteligente Candidato-Assistido"
description: "Sistema de recomendação inteligente que analisa candidatos e sugere os melhores matches para cada assistido baseado em dados históricos"
created_at: "2025-10-13"
modified_at: "2025-10-13"
---

# Matching Inteligente Candidato-Assistido

## Visão Geral

Sistema de recomendação que analisa automaticamente a base de 4.487 candidatos e sugere os 5 melhores matches para cada novo assistido. Em vez do responsável procurar manualmente por horas, ele preenche um formulário simples, o sistema processa em background (2-5 minutos), e retorna candidatos ranqueados com explicação do porquê cada um é uma boa escolha.

**Conceito:** Transformar "procurar agulha no palheiro" em "receber os melhores candidatos já filtrados e explicados".

**Modelo:** Assíncrono - Responsável solicita, sistema processa em background, notifica quando pronto.

---

## Dor que Resolve

Detalhamento de [[Dores e Soluções]].

## Dor que Resolve

**Subutilização da base de dados do PrimeCare**

Situação atual:
- Base com 4.487 currículos + anos de histórico operacional
- Seleção feita manualmente baseada em intuição e memória
- Tempo: 2-4 horas procurando candidato adequado
- Sem sistema inteligente de matching ou recomendação
- Dados históricos sem uso analítico ou preditivo
- Nenhuma automação na alocação ou decisão de recursos

Impacto:
- Responsável sobrecarregado procurando candidatos
- Decisões baseadas em memória (limitada)
- Potencial desperdiçado da base de dados
- Dificuldade em cumprir meta de 48h
- Taxa de acerto desconhecida e não otimizável

---

## O Produto

**Sistema de recomendação inteligente que sugere candidatos ideais para cada assistido.**

Responsável preenche perfil do assistido (5 minutos), sistema analisa toda a base em background (2-5 minutos), retorna top 5 candidatos ranqueados com justificativa.

---

## Como Funciona (Fluxo Completo)

### Fase 1: Solicitação (5 minutos)

**Responsável preenche formulário:**

```
┌─────────────────────────────────────────┐
│ NOVO MATCH                               │
├─────────────────────────────────────────┤
│                                          │
│ DADOS BÁSICOS                            │
│ Nome: [Dona Maria Silva]                 │
│ Idade: [82] anos                         │
│ Região: [Centro ▼]                       │
│                                          │
│ CONDIÇÃO DE SAÚDE (múltipla escolha)    │
│ ☑ Alzheimer / Demência                  │
│ ☑ Diabetes                               │
│ ☐ Mobilidade reduzida / Acamado         │
│ ☐ Parkinson                              │
│ ☐ Pós-operatório                         │
│ ☐ Cuidados paliativos                    │
│                                          │
│ NECESSIDADES ESPECÍFICAS                 │
│ ☑ Administração de medicação            │
│ ☑ Auxílio mobilização                   │
│ ☐ Curativos                              │
│ ☐ Sondas                                 │
│ ☐ Fisioterapia domiciliar                │
│                                          │
│ HORÁRIOS NECESSÁRIOS                     │
│ ○ Diurno (7h-19h)                       │
│ ○ Noturno (19h-7h)                      │
│ ○ Plantão 12h                           │
│ ● Plantão 24h                           │
│                                          │
│ OBSERVAÇÕES ADICIONAIS (opcional)        │
│ [Pessoa calma mas às vezes agitada       │
│  à noite]                                │
│                                          │
│         [Cancelar] [Buscar Candidatos]  │
└─────────────────────────────────────────┘
```

**Campos obrigatórios:** Nome, idade, região, condição (1+), horário

**Ao clicar [Buscar Candidatos]:**

```
┌─────────────────────────────────────────┐
│ 🔄 ANÁLISE EM ANDAMENTO                 │
├─────────────────────────────────────────┤
│                                          │
│ Estamos analisando 4.487 candidatos     │
│ para encontrar os melhores matches      │
│ para Dona Maria Silva.                   │
│                                          │
│ Isso leva 2-5 minutos.                  │
│                                          │
│ Te avisamos quando estiver pronto! 📱   │
│                                          │
│ [Voltar] [Ver Outras Análises]          │
└─────────────────────────────────────────┘
```

Responsável pode fechar a tela e fazer outras coisas.

---

### Fase 2: Processamento (2-5 minutos - Background)

Sistema trabalha em background enquanto o responsável faz outras atividades:

**O que está acontecendo:**
1. 🔍 Filtrando 4.487 candidatos por critérios eliminatórios:
   - Disponibilidade de horário
   - Região compatível (distância aceitável)
2. 📊 Analisando experiências relevantes de candidatos elegíveis
3. 🧮 Calculando scores com 6 critérios ponderados
4. 📝 Gerando explicações humanizadas (por que é boa escolha)
5. 🏆 Ranqueando e selecionando top 5

**Status visível no dashboard:**

```
┌─────────────────────────────────────────┐
│ 📋 ANÁLISES EM ANDAMENTO (2)            │
├─────────────────────────────────────────┤
│                                          │
│ 🔄 Dona Maria Silva (Alzheimer)         │
│    Solicitado há 3 minutos               │
│    Status: Analisando candidatos...      │
│    [Ver Detalhes]                        │
│                                          │
│ 🔄 Sr. João Santos (Parkinson)          │
│    Solicitado há 1 minuto                │
│    Status: Filtrando candidatos...       │
│    [Ver Detalhes]                        │
└─────────────────────────────────────────┘
```

---

### Fase 3: Notificação (Quando pronto)

**Responsável recebe notificação em dois canais:**

**📱 WhatsApp (imediato):**
```
✅ Match pronto!

Encontramos os melhores candidatos para
Dona Maria Silva (Alzheimer, Centro, 24h)

Top 5 candidatos com score 87%+ disponíveis.

[Ver Resultados]
```

**🔔 Dashboard (badge de notificação):**
```
┌─────────────────────────────────────────┐
│ 🔔 NOTIFICAÇÕES (1 nova)                │
├─────────────────────────────────────────┤
│                                          │
│ ✅ Match concluído - Dona Maria Silva   │
│    5 candidatos encontrados               │
│    Melhor score: 94% (Maria Santos)     │
│    Concluído há 2 minutos                │
│                                          │
│    [Ver Resultados Agora]               │
└─────────────────────────────────────────┘
```

---

### Fase 4: Resultados (Quando o responsável acessar)

```
┌─────────────────────────────────────────────────────────┐
│ ✅ MATCH CONCLUÍDO                                      │
│    Dona Maria Silva (82 anos, Alzheimer, Centro, 24h)  │
├─────────────────────────────────────────────────────────┤
│                                                          │
│ Analisados: 4.487 candidatos                            │
│ Elegíveis: 23 candidatos (região + horário compatível) │
│ Top 5 selecionados                                       │
│ Tempo de análise: 3min 42seg                            │
│                                                          │
│ ┌──────────────────────────────────────────────────┐   │
│ │ #1 Maria Santos                  SCORE: 94% ⭐⭐⭐│   │
│ │                                                   │   │
│ │ 📍 2.1km (Centro) • 💼 8 anos experiência        │   │
│ │ 📞 (32) 99999-1234 • ✅ Disponível hoje          │   │
│ │                                                   │   │
│ │ ✅ POR QUE É BOA ESCOLHA:                        │   │
│ │ • 3 anos cuidando de Alzheimer (NPS 9.2)        │   │
│ │ • Mora a 2km, chega em 10min em emergência      │   │
│ │ • Disponível plantão 24h (início imediato)      │   │
│ │ • Alta empatia e paciência (entrevista 2023)    │   │
│ │ • Sabe administrar medicação oral e injetável   │   │
│ │                                                   │   │
│ │ ⚠️ PONTOS DE ATENÇÃO:                            │   │
│ │ • Nenhum                                         │   │
│ │                                                   │   │
│ │ 📊 BREAKDOWN DO SCORE:                           │   │
│ │ Experiência: 30% | Proximidade: 20% |           │   │
│ │ Disponibilidade: 15% | Habilidades: 15% |       │   │
│ │ Histórico: 10% | Soft Skills: 10%               │   │
│ │                                                   │   │
│ │ [Ver Currículo] [Ver Entrevista] [ACIONAR]      │   │
│ └──────────────────────────────────────────────────┘   │
│                                                          │
│ ┌──────────────────────────────────────────────────┐   │
│ │ #2 João Oliveira                 SCORE: 87% ⭐⭐ │   │
│ │                                                   │   │
│ │ 📍 5.3km (São Mateus) • 💼 5 anos experiência    │   │
│ │ 📞 (32) 98888-5678 • ✅ Disponível amanhã       │   │
│ │                                                   │   │
│ │ ✅ POR QUE É BOA ESCOLHA:                        │   │
│ │ • 18 meses com demência (NPS 8.7)               │   │
│ │ • Certificado Cuidador de Idosos (2023)         │   │
│ │ • Proativo e comunicativo (entrevista)          │   │
│ │ • 12 matches anteriores, taxa sucesso 83%       │   │
│ │                                                   │   │
│ │ ⚠️ PONTOS DE ATENÇÃO:                            │   │
│ │ • Mora 5km (15min de carro, depende trânsito)   │   │
│ │ • Experiência com Alzheimer é mais curta (18m)  │   │
│ │                                                   │   │
│ │ [Ver Currículo] [Ver Entrevista] [ACIONAR]      │   │
│ └──────────────────────────────────────────────────┘   │
│                                                          │
│ ┌──────────────────────────────────────────────────┐   │
│ │ #3 Ana Costa                     SCORE: 82% ⭐   │   │
│ │ ...                                               │   │
│ └──────────────────────────────────────────────────┘   │
│                                                          │
│ ... #4, #5 ...                                          │
│                                                          │
│ [Ajustar Critérios] [Buscar Mais] [Solicitar Novo Match]│
└─────────────────────────────────────────────────────────┘
```

**Ações disponíveis:**
- **[Ver Currículo]**: Abre perfil completo do candidato no PrimeCare
- **[Ver Entrevista]**: Acessa Memória de Entrevista (transcrição + análise)
- **[ACIONAR]**: Integra com Recrutamento Automatizado (envia WhatsApp)

---

## Critérios de Matching

### Score Final = Soma Ponderada (0-100%)

```
Score Total =
  30% Experiência Relevante
+ 20% Proximidade Geográfica
+ 15% Disponibilidade Horário
+ 15% Habilidades Técnicas
+ 10% Histórico de Sucesso
+ 10% Soft Skills
```

---

### 1. Experiência Relevante (30%)

**O que analisa:**
- Candidato já cuidou da condição específica? (Alzheimer, Parkinson, etc.)
- Por quanto tempo?
- Satisfação das famílias anteriores (NPS)
- Anos totais de experiência

**Exemplos:**
- Candidata com 3 anos de Alzheimer + NPS 9.2 → **30%** (máximo)
- Candidato com 1 ano de demência + NPS 8.0 → **25%**
- Candidato com 5 anos gerais mas sem Alzheimer → **10%**
- Candidato novo (sem experiência) → **5%**

**Fonte dos dados:**
- `/api/curriculos` (experiências declaradas)
- Memória de Entrevista (experiências detalhadas)
- Histórico operacional (casos atendidos anteriormente)

---

### 2. Proximidade Geográfica (20%)

**O que analisa:**
- Distância entre residência do candidato e do assistido

**Pontuação:**
- ≤3km: **20%** (muito perto)
- 3-7km: **15%** (perto)
- 7-15km: **10%** (aceitável)
- >15km: **0%** (muito longe)

**Por que importa:**
- Reduz atrasos e faltas
- Em emergências, substituto chega rápido
- Melhor qualidade de vida do guardião
- Menor custo com transporte

---

### 3. Disponibilidade Horário (15%)

**O que analisa:**
- Candidato tem o horário necessário disponível?
- Pode começar quando? (imediato vs. precisa de aviso prévio)

**Pontuação:**
- Horário compatível + início imediato: **15%**
- Horário compatível + início em 1 semana: **10%**
- Horário incompatível: **0%** (eliminatório)

**Critério eliminatório:** Se candidato não pode trabalhar no horário necessário, fica fora do top 5.

---

### 4. Habilidades Técnicas (15%)

**O que analisa:**
- Candidato tem as habilidades técnicas necessárias?
  - Administração medicação (oral, injetável)
  - Curativos
  - Mobilização de pacientes
  - Sondas (vesical, nasoenteral, gastrostomia)
  - Primeiros socorros

**Pontuação:**
- Score = (habilidades que tem / habilidades necessárias) × 15%

**Exemplo:**
- Assistido precisa: Medicação + Mobilização + Curativos (3 itens)
- Candidato tem: Medicação + Mobilização (2 de 3)
- Score: **10%** (2/3 × 15%)

---

### 5. Histórico de Sucesso (10%)

**O que analisa:**
- Candidato já trabalhou antes pela Cia Cuidadores?
- Quanto tempo ficou em cada caso?
- Famílias deram notas boas (NPS)?
- Taxa de sucesso (% de matches que duraram 6+ meses)

**Pontuação:**
- Taxa sucesso ≥80% + NPS ≥8.5: **10%** (máximo)
- Taxa sucesso ≥60% + NPS ≥7.0: **6%**
- Taxa sucesso <60% ou NPS <7.0: **0%** (red flag)
- Candidato novo (sem histórico): **5%** (neutro, não penaliza)

**Por que importa:**
- Premia quem já provou que funciona
- Identifica red flags (turnover alto)
- Novo candidato não é penalizado (tem chance)

---

### 6. Soft Skills (10%)

**O que analisa:**
- Empatia, paciência, comunicação, proatividade
- Capturado na Memória de Entrevista (análise IA da transcrição)
- Avaliações de matches anteriores

**Pontuação:**
- Empatia alta: +3%
- Paciência alta: +3%
- Proatividade média/alta: +2%
- Comunicação boa/excelente: +2%

**Máximo:** 10%

---

## Integração com Plataforma de Gestão

### 📊 Dashboards

**Dashboard de Matching:**
```
┌─────────────────────────────────────────┐
│ 🎯 MATCHING INTELIGENTE - HOJE          │
├─────────────────────────────────────────┤
│                                          │
│ Análises solicitadas: 7                 │
│ Concluídas: 5                            │
│ Em andamento: 2                          │
│                                          │
│ Taxa de acionamento 1º candidato: 68%  │
│ Tempo médio de análise: 3min 12seg     │
│                                          │
│ Top candidatos recomendados hoje:       │
│ • Maria Santos (3 matches)              │
│ • João Oliveira (2 matches)             │
│                                          │
└─────────────────────────────────────────┘
```

---

### 🔔 Notificações

**Para o responsável:**

**🔴 Crítica (tempo real):**
```
📱 WhatsApp

✅ Match pronto - URGENTE

Dona Maria Silva (demanda hoje)
5 candidatos disponíveis agora

Melhor: Maria Santos (94%)

[Ver Resultados]
```

**🟢 Informativa:**
```
📱 WhatsApp

📊 Resumo do dia

7 matches solicitados hoje
5 candidatos já acionados
Taxa de aceitação: 80%

[Ver Dashboard]
```

---

### 💬 Insights + Chat

**Perguntas que o responsável pode fazer:**

```
👤 "Por que Maria Santos teve score 94%?"

🤖 "Maria Santos recebeu 94% porque:

    • Experiência: 30% (máximo)
      - 3 anos com Alzheimer
      - NPS 9.2 de famílias anteriores

    • Proximidade: 20% (máximo)
      - Mora a 2km do assistido

    • Disponibilidade: 15% (máximo)
      - Plantão 24h disponível hoje

    • Habilidades: 15% (máximo)
      - Todas necessárias cobertas

    • Histórico: 8%
      - 12 matches, 92% taxa sucesso

    • Soft Skills: 6%
      - Alta empatia e paciência

    Total: 94%"
```

```
👤 "Quantos candidatos têm experiência com Alzheimer
    na região Centro?"

🤖 "Encontrei 18 candidatos com experiência em
    Alzheimer na região Centro:

    • 5 com 3+ anos de experiência
    • 8 com 1-3 anos
    • 5 com menos de 1 ano

    Top 3 por NPS:
    1. Maria Santos - NPS 9.2 (3 anos)
    2. João Silva - NPS 8.9 (5 anos)
    3. Ana Costa - NPS 8.7 (2 anos)

    [Ver lista completa]"
```

```
👤 "Qual a taxa de sucesso dos matches que fiz
    esse mês?"

🤖 "Em outubro você fez 23 matches via sistema:

    • 1º candidato aceito: 68% (16 casos)
    • 2º candidato aceito: 22% (5 casos)
    • 3º+ candidato: 10% (2 casos)

    Comparado com setembro: +12%

    Melhor dia: 09/10 (4 matches, 100% 1º aceito)

    Casos que funcionaram bem:
    • Alzheimer + Centro: 90% 1º aceito
    • Diabetes + Horário flexível: 75%

    [Ver análise completa]"
```

---

### ✅ Fila de Aprovações

**Lista de análises pendentes e concluídas:**

```
┌─────────────────────────────────────────┐
│ 📋 FILA DE MATCHING                     │
├─────────────────────────────────────────┤
│                                          │
│ ✅ Dona Maria Silva - CONCLUÍDO         │
│    94% match • 5 candidatos              │
│    Solicitado há 15 min                  │
│    [Ver Resultados]                      │
│                                          │
│ 🔄 Sr. João Santos - PROCESSANDO       │
│    Há 2 minutos • 45% concluído          │
│    Estimativa: 2min restantes            │
│                                          │
│ ⏳ Sra. Ana Costa - AGUARDANDO          │
│    Na fila (3º posição)                  │
│    Estimativa: 8min                      │
│                                          │
└─────────────────────────────────────────┘
```

**Ações disponíveis:**
- Priorizar análise urgente
- Cancelar análise
- Refazer análise com critérios ajustados

---

## Casos de Uso Reais

### Caso 1: Match único urgente

**Cenário:** Cliente liga pedindo cuidador para começar hoje

```
09h00 - Cliente liga (urgente, mãe com Alzheimer)
09h05 - Responsável preenche formulário e solicita match
09h08 - Sistema notifica: "Match pronto!"
09h10 - Responsável vê que Maria Santos tem 94% + disponível hoje
09h12 - Aciona Maria via WhatsApp (integra com Recrutamento)
09h45 - Maria aceita
10h30 - Maria já está no local do assistido
```

**Resultado:** **10 minutos** para encontrar candidato (vs. 2-4 horas antes)
**Meta 48h:** Cumprida com folga (1h30 total)

---

### Caso 2: Múltiplos matches simultâneos

**Cenário:** 3 clientes ligaram durante a manhã

```
14h00 - Responsável tem 3 demandas acumuladas
14h10 - Solicita 3 matches de uma vez (batch)
14h15 - Match 1 pronto (Dona Maria - Alzheimer)
14h17 - Match 2 pronto (Sr. José - Parkinson)
14h18 - Match 3 pronto (Sra. Ana - Diabetes)
14h30 - Responsável revisou os 3 e acionou candidatos
15h00 - 2 candidatos já aceitaram, 1 em negociação
```

**Resultado:** **30 minutos para 3 matches** (vs. 6-12 horas antes)
**Eficiência:** Sistema processa em paralelo

---

### Caso 3: Match preventivo (planejamento estratégico)

**Cenário:** Responsável antecipa demanda da semana seguinte

```
Sex 16h00 - Responsável sabe que segunda tem 2 clientes novos
Sex 16h10 - Solicita 2 matches antecipados
Sex 16h17 - Ambos concluídos, candidatos salvos
Seg 09h00 - Cliente 1 liga, responsável JÁ TEM top 5 pronto
Seg 09h05 - Aciona imediatamente
Seg 10h30 - Candidato aceita e vai começar hoje
```

**Resultado:** **5 minutos de resposta** ao cliente (impacto WOW)
**Vantagem:** Antecipação estratégica

---

## Dados Necessários

### Entrada (Perfil do Assistido)

**Obrigatórios:**
- Nome
- Idade
- Região/endereço
- Condição de saúde (1+)
- Horário necessário (diurno/noturno/12h/24h)

**Opcionais:**
- Necessidades específicas (medicação, curativos, sondas)
- Perfil comportamental (calmo, agitado, resistente)
- Observações adicionais (texto livre)

---

### Processamento (Dados dos Candidatos)

**Fontes:**

**1. PrimeCare API:**
- `/api/curriculos` - 4.487 currículos cadastrados
  - Dados pessoais, endereço, experiência declarada
- `/api/funcionarios` - 720 funcionários (167 ativos)
  - Histórico de trabalho, avaliações

**2. Memória de Entrevista:**
- Transcrições de entrevistas
- Análise de soft skills pela IA
- Experiências detalhadas não capturadas no currículo

**3. Histórico Operacional:**
- Matches anteriores (candidato X assistido)
- Duração de cada match
- Motivo de encerramento
- Satisfação das famílias (NPS)

---

### Saída (Recomendações)

**Para cada candidato no top 5:**
- Score total (0-100%)
- Breakdown do score (6 critérios)
- Explicação humanizada "Por que é boa escolha"
- Pontos de atenção (warnings)
- Links para currículo completo e entrevista
- Status de disponibilidade (disponível hoje/amanhã/semana)
- Contato (telefone, WhatsApp)

---

## Tempos Esperados

| Cenário | Tempo de Processamento |
|---------|------------------------|
| Poucos critérios simples (3) | 1-2 minutos |
| Análise completa (6 critérios) | 2-5 minutos |
| Base muito grande (10k+ candidatos) | 5-8 minutos |
| Múltiplos matches em paralelo (3+) | 3-6 minutos cada |

**Comunicação:** Sistema sempre informa tempo estimado

---

## Benefícios do Modelo Assíncrono

### Para o responsável:
✅ **Não fica preso esperando** - Pode fazer outras coisas enquanto processa
✅ **Solicita múltiplos matches de uma vez** - Sistema processa em paralelo
✅ **Notificado quando pronto** - Não precisa ficar checando
✅ **Análise mais profunda** - Sistema tem tempo para análise completa
✅ **Menos ansiedade** - Não vê tela de "carregando..." por 5 minutos

### Para o Negócio:
✅ **Análise de qualidade** - Não sacrifica profundidade por velocidade
✅ **Escalável** - Processa N solicitações simultaneamente
✅ **Planejamento estratégico** - Pode antecipar demandas
✅ **Dados para otimização** - Aprende com feedback de sucesso/fracasso

---

## Resultados Esperados

| Métrica | Antes | Meta 3 meses | Meta 6 meses |
|---------|-------|--------------|--------------|
| Tempo para encontrar candidato | 2-4h | 30min | 15min |
| Taxa aceitação 1º candidato | ??? | 60% | 75% |
| Taxa permanência (6+ meses) | ??? | 70% | 80% |
| NPS famílias (qualidade match) | ??? | 8.0 | 8.5 |
| Uso do sistema | 0% | 80% | 95% |
| Cumprimento meta 48h | ??? | 90% | 95% |

---

## Métricas de Sucesso (Dashboard)

### Métricas de Uso:
- Quantos matches solicitados por dia/semana/mês
- Tempo médio de processamento
- Taxa de uso do sistema (% matches que passam pelo sistema)

### Métricas de Qualidade:
- Taxa de acionamento do 1º candidato recomendado
- Taxa de acionamento do 2º e 3º
- Taxa de aceitação do candidato
- Tempo total do match (da solicitação até aceite)

### Métricas de Sucesso:
- Taxa de permanência (candidato fica 6+ meses)
- NPS das famílias sobre o cuidador
- Taxa de turnover (substituições em 3 meses)

### Aprendizado:
- Quais critérios mais preveem sucesso
- Quais combinações funcionam melhor (ex: Alzheimer + Centro)
- Ajuste de pesos dos critérios baseado em dados reais

---

## Implementação

### Fase 1: MVP (4 semanas)

**Escopo reduzido:**
- Análise com **3 critérios básicos**: Experiência, Proximidade, Disponibilidade
- Notificação **só via dashboard** (sem WhatsApp)
- Interface simples de solicitação
- Top 5 resultados com score e explicação básica
- **Piloto com 10 matches**

**Tecnologia:**
- Agente IA (Claude 3.5 Sonnet ou GPT-4) com tools
- Integração com PrimeCare API
- Armazenamento MongoDB (cache de análises)

**Entrega:** Sistema funcional testado internamente

---

### Fase 2: Produção (3 semanas)

**Escopo completo:**
- Análise com **6 critérios** (adiciona Habilidades, Histórico, Soft Skills)
- Notificação **WhatsApp + Dashboard**
- Processamento paralelo de múltiplas solicitações
- Fila gerenciável de análises
- Integração com Memória de Entrevista

**Tecnologia:**
- Fila de processamento (Redis)
- Sistema de notificações (WhatsApp Business API)
- Dashboard completo na Plataforma

**Entrega:** Sistema em produção, 100% dos matches

---

### Fase 3: Otimização (2 semanas)

**Melhorias:**
- Aprendizado contínuo (feedback loop)
- Ajuste automático de pesos dos critérios
- Análise preditiva (probabilidade de sucesso)
- Priorização de análises urgentes
- Histórico e comparações

**Entrega:** Sistema otimizado e inteligente

---

## Custos e ROI

### Investimento:

**Setup (uma vez):**
- Desenvolvimento: R$ 2.400 (60h × R$ 40/h)
- Integração: R$ 800 (20h × R$ 40/h)
- **Total setup:** R$ 3.200

**Operacional (mensal):**
- API IA (Claude/GPT-4): R$ 180/mês (~150 análises/mês)
- Infraestrutura (Redis, cache): R$ 50/mês
- **Total mensal:** R$ 230/mês

---

### Retorno:

**Economia de tempo:**
- Responsável economiza 2-3h por match
- 5 matches/semana × 2.5h = 12.5h/semana economizadas
- 50h/mês × R$ 80/h = **R$ 4.000/mês**

**Melhoria de qualidade:**
- Taxa permanência aumenta de ??? para 80%
- Redução de turnover = economia de R$ 1.500 por substituição evitada
- 2-3 substituições evitadas/mês = **R$ 3.000-4.500/mês**

**Cumprimento de meta 48h:**
- Menos perda de clientes por demora
- Estimativa: 1-2 clientes/mês retidos = **R$ 2.000-4.000/mês**

---

### Payback:

**Total economia/ganho:** R$ 9.000-12.500/mês
**Custo operacional:** R$ 230/mês
**ROI mensal:** 39-54x
**Payback do investimento:** Menos de 1 mês

---

## Validações Necessárias

Antes de desenvolver, validar:

### 1. Critérios e Pesos:
- [ ] Os 6 critérios fazem sentido?
- [ ] Os pesos (30%, 20%, 15%...) estão corretos?
- [ ] Algum critério faltando?

### 2. Interface e UX:
- [ ] Top 5 é suficiente ou quer ver mais?
- [ ] A explicação "por que é boa escolha" ajuda?
- [ ] Tempo de 2-5 minutos é aceitável?

### 3. Dados Disponíveis:
- [ ] Histórico de matches existe no PrimeCare?
- [ ] Como medir "satisfação das famílias" (NPS)?
- [ ] Soft skills: conseguimos capturar das entrevistas?

### 4. Integração:
- [ ] Após escolher candidato, o que acontece?
- [ ] Integra com Recrutamento Automatizado (WhatsApp)?
- [ ] Ou responsável liga/aciona manualmente?

### 5. Notificações:
- [ ] Prefere notificação WhatsApp, dashboard ou ambos?
- [ ] Quer ser notificada de TODA análise concluída?
- [ ] Ou só das urgentes?

---

## Diferenciais da Solução

### ❌ Situação Atual (Manual)

```
Busca manual de candidato:
├─ Abre 4.487 currículos no PrimeCare
├─ Tenta lembrar quem tem experiência com condição X
├─ Filtra mentalmente por região
├─ Liga para 8-10 candidatos até achar alguém disponível
└─ Torce para dar certo

Tempo: 2-4 horas
Baseado em: Memória limitada + intuição
Taxa de acerto: Desconhecida
```

### ✅ Com Sistema de Matching

```
Usando matching inteligente:
├─ Preenche formulário (5 minutos)
├─ Sistema analisa 4.487 candidatos (3 minutos em background)
├─ Recebe notificação com top 5 ranqueados
├─ Vê explicação de por que cada um é bom
├─ Escolhe e aciona o melhor (2 minutos)
└─ Sistema aprende com feedback para próximos matches

Tempo: 10-15 minutos
Baseado em: Dados históricos + padrões de sucesso
Taxa de acerto: Mensurável e otimizável (meta 75% 1º candidato)
```

### Benefícios Qualitativos:

**Confiança:**
- Responsável sabe POR QUÊ cada candidato é recomendado
- Decisões justificáveis (não só "achei que seria bom")

**Justiça:**
- Todos os 4.487 candidatos têm chance igual
- Sistema não esquece ninguém
- Baseado em mérito e compatibilidade, não memória seletiva

**Aprendizado:**
- Sistema fica mais inteligente com o tempo
- Identifica padrões que humano não perceberia
- Otimização contínua

**Escalabilidade:**
- Responsável pode gerenciar mais matches simultaneamente
- Equipe pode crescer usando o mesmo sistema
- Conhecimento não fica centralizado em uma pessoa

---

## Próximos Passos

1. **Validar especificação** com stakeholder (reunião 45min)
2. **Mapear dados disponíveis** vs necessários (checklist)
3. **Prototipar interface** (mockup Figma - 2 dias)
4. **Decidir abordagem técnica** (agente IA vs algoritmo tradicional)
5. **Implementar MVP** com 3 critérios básicos (4 semanas)
6. **Pilotar** com 10 matches reais
7. **Iterar** baseado em feedback
8. **Produção completa** (6 critérios + otimizações)

---

**Última atualização:** 2025-10-13
**Status:** Especificação de produto aprovada
**Próximo milestone:** Validação com stakeholder
