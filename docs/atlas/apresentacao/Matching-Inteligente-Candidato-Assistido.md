# Matching Inteligente Candidato-Assistido

## O Problema

Base com 4.487 currículos e anos de histórico subutilizada. Responsável gasta 2 a 4 horas procurando candidato adequado por caso. Seleção baseada em memória limitada e intuição. Impossível comparar 4.487 candidatos manualmente para encontrar o melhor match.

---

## Como a Solução Funciona

Sistema que analisa todos os 4.487 candidatos em 2 a 5 minutos e retorna os 5 melhores ranqueados por score com explicação do porquê cada um é adequado.

**Modelo:** Assíncrono. Responsável solicita, sistema processa em background, notifica quando pronto.

---

## Fluxo Assíncrono em 4 Fases

### Fase 1: Solicitação (5 minutos)

Responsável preenche formulário simples:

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
│                                          │
│ NECESSIDADES ESPECÍFICAS                 │
│ ☑ Administração de medicação            │
│ ☑ Auxílio mobilização                   │
│ ☐ Curativos                              │
│ ☐ Sondas                                 │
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

Ao clicar "Buscar Candidatos":

```
┌─────────────────────────────────────────┐
│ 🔄 ANÁLISE EM ANDAMENTO                 │
├─────────────────────────────────────────┤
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

Responsável pode fazer outras coisas enquanto o sistema trabalha.

---

### Fase 2: Processamento (2-5 min, background)

Sistema trabalha em background:

1. **Filtra por critérios eliminatórios:**
   - Disponibilidade de horário
   - Região compatível (distância aceitável)

2. **Calcula score com 6 critérios ponderados:**
   - 30% Experiência relevante
   - 20% Proximidade geográfica
   - 15% Disponibilidade horário
   - 15% Habilidades técnicas
   - 10% Histórico de sucesso
   - 10% Soft Skills

3. **Gera explicações humanizadas** do porquê cada candidato é boa escolha

4. **Rankeia e seleciona** os top 5

**Status visível no dashboard:**

```
┌─────────────────────────────────────────┐
│ 📋 ANÁLISES EM ANDAMENTO (2)            │
├─────────────────────────────────────────┤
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

### Fase 3: Notificação

Responsável recebe notificação em dois canais:

**WhatsApp:**
```
📱 ✅ Match pronto!

Encontramos os melhores candidatos para
Dona Maria Silva (Alzheimer, Centro, 24h)

Top 5 candidatos com score 87%+ disponíveis.

[Ver Resultados]
```

**Dashboard:**
```
┌─────────────────────────────────────────┐
│ 🔔 NOTIFICAÇÕES (1 nova)                │
├─────────────────────────────────────────┤
│ ✅ Match concluído - Dona Maria Silva   │
│    5 candidatos encontrados               │
│    Melhor score: 94% (Maria Santos)     │
│    Concluído há 2 minutos                │
│                                          │
│    [Ver Resultados Agora]               │
└─────────────────────────────────────────┘
```

---

### Fase 4: Resultados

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
│ │ • Experiência com Alzheimer mais curta (18m)    │   │
│ │                                                   │   │
│ │ [Ver Currículo] [Ver Entrevista] [ACIONAR]      │   │
│ └──────────────────────────────────────────────────┘   │
│                                                          │
│ ... #3, #4, #5 ...                                      │
│                                                          │
│ [Ajustar Critérios] [Buscar Mais] [Solicitar Novo Match]│
└─────────────────────────────────────────────────────────┘
```

**Ações disponíveis:**
- **Ver Currículo:** Abre perfil completo do candidato no PrimeCare
- **Ver Entrevista:** Acessa Memória de Entrevista com transcrição e análise
- **ACIONAR:** Integra com Recrutamento Automatizado e envia WhatsApp

---

## Critérios de Matching (Score 0-100%)

### 1. Experiência Relevante (30%)

**O que analisa:**
- Já cuidou da condição específica: Alzheimer, Parkinson, diabetes
- Por quanto tempo trabalhou com essa condição
- Satisfação das famílias anteriores (NPS)
- Anos totais de experiência na área

**Exemplos:**
- 3 anos com Alzheimer + NPS 9.2 → 30% (máximo)
- 1 ano com demência + NPS 8.0 → 25%
- 5 anos gerais mas sem Alzheimer → 10%
- Candidato novo sem experiência → 5%

---

### 2. Proximidade Geográfica (20%)

**O que analisa:**
- Distância entre residência do candidato e do assistido

**Pontuação:**
- ≤3km: 20% (muito perto)
- 3-7km: 15% (perto)
- 7-15km: 10% (aceitável)
- >15km: 0% (muito longe)

Candidatos que moram perto chegam rápido em emergências e faltam menos.

---

### 3. Disponibilidade Horário (15%)

**O que analisa:**
- Candidato tem o horário necessário disponível
- Pode começar quando: imediato, 1 semana ou precisa de aviso prévio

**Pontuação:**
- Horário compatível + início imediato: 15%
- Horário compatível + início em 1 semana: 10%
- Horário incompatível: 0% (eliminatório)

---

### 4. Habilidades Técnicas (15%)

**O que analisa:**
- Candidato tem as habilidades técnicas necessárias
- Administração de medicação oral e injetável
- Curativos e procedimentos básicos
- Mobilização de pacientes
- Manejo de sondas
- Primeiros socorros

**Cálculo:**
```
Score = (habilidades que tem / habilidades necessárias) × 15%
```

**Exemplo:**
- Assistido precisa: Medicação + Mobilização + Curativos (3 itens)
- Candidato tem: Medicação + Mobilização (2 de 3)
- Score: 10% (2/3 × 15%)

---

### 5. Histórico de Sucesso (10%)

**O que analisa:**
- Já trabalhou antes pela Cia Cuidadores
- Quanto tempo ficou em cada caso
- Famílias deram notas boas (NPS)
- Taxa de sucesso: percentual de matches que duraram 6+ meses

**Pontuação:**
- Taxa sucesso ≥80% + NPS ≥8.5: 10%
- Taxa sucesso ≥60% + NPS ≥7.0: 6%
- Taxa sucesso <60% ou NPS <7.0: 0%
- Candidato novo sem histórico: 5% (neutro, não penaliza)

---

### 6. Soft Skills (10%)

**O que analisa:**
- Empatia, paciência, comunicação, proatividade
- Capturado na Memória de Entrevista: análise IA da transcrição
- Avaliações de matches anteriores

**Pontuação:**
- Empatia alta: +3%
- Paciência alta: +3%
- Proatividade média/alta: +2%
- Comunicação boa/excelente: +2%
- Máximo: 10%

---

## Casos de Uso

### Caso 1: Match Único Urgente

```
09h00 - Cliente liga pedindo cuidador para começar hoje
09h05 - Responsável preenche formulário e solicita match
09h08 - Sistema notifica: "Match pronto!"
09h10 - Responsável vê que Maria Santos tem 94% + disponível hoje
09h12 - Aciona Maria via WhatsApp
09h45 - Maria aceita
10h30 - Maria já está no local do assistido
```

Tempo total: 1h30 (meta de 48h cumprida com folga)

---

### Caso 2: Múltiplos Matches Simultâneos

```
14h00 - Responsável tem 3 demandas acumuladas
14h10 - Solicita 3 matches de uma vez (batch)
14h15 - Match 1 pronto (Dona Maria - Alzheimer)
14h17 - Match 2 pronto (Sr. José - Parkinson)
14h18 - Match 3 pronto (Sra. Ana - Diabetes)
14h30 - Responsável revisou os 3 e acionou candidatos
15h00 - 2 candidatos já aceitaram, 1 em negociação
```

Tempo: 30 minutos para 3 matches. Sistema processa em paralelo.

---

### Caso 3: Match Preventivo (Planejamento)

```
Sex 16h00 - Responsável sabe que segunda tem 2 clientes novos
Sex 16h10 - Solicita 2 matches antecipados
Sex 16h17 - Ambos concluídos, candidatos salvos
Seg 09h00 - Cliente 1 liga, responsável já tem top 5 pronto
Seg 09h05 - Aciona imediatamente
Seg 10h30 - Candidato aceita e vai começar hoje
```

Resposta de 5 minutos ao cliente. Antecipação estratégica.

---

## Integração com Chat IA

Responsável pode fazer perguntas sobre os matches:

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

---

## Fila de Matching

Dashboard mostra análises em andamento:

```
┌─────────────────────────────────────────┐
│ 📋 FILA DE MATCHING                     │
├─────────────────────────────────────────┤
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
└─────────────────────────────────────────┘
```

**Ações disponíveis:**
- Priorizar análise urgente
- Cancelar análise
- Refazer análise com critérios ajustados

---

## Fluxo Completo

```
1. Responsável preenche formulário (5 min)
2. Sistema analisa 4.487 candidatos em background (2-5 min)
3. Filtra por critérios eliminatórios
4. Calcula score com 6 critérios ponderados
5. Gera explicações humanizadas
6. Rankeia e seleciona top 5
7. Notifica responsável via WhatsApp + Dashboard
8. Responsável acessa resultados
9. Vê score, explicação e pontos de atenção de cada candidato
10. Aciona candidato diretamente ou via Recrutamento Automatizado
11. Pode consultar Chat IA para entender scores
12. Dados do match são registrados para aprendizado futuro
```
