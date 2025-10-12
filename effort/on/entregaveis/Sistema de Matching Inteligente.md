# Sistema de Matching Inteligente

## O que é

Sistema de recomendação automatizado que identifica os candidatos mais compatíveis para cada assistido com base em habilidades técnicas, localização geográfica, disponibilidade de horário e perfil comportamental. Utiliza algoritmo de scoring multi-critério para sugerir os 5 melhores matches em menos de 5 segundos, com justificativa explicável e acionamento direto via WhatsApp.

**Diferencial:** Primeiro sistema de matching para cuidadores no Brasil que combina requisitos técnicos de saúde (insulina, banho leito, Alzheimer) com compatibilidade cultural e comportamental (preferências musicais, religião, perfil de comunicação).

## Como funciona

### 1. Acionamento do Sistema

**Cenário 1: Novo Cliente Contrata Serviço**

Raquel recebe solicitação de contratação:
- Cliente: "Preciso de cuidador para minha mãe, 85 anos, acamada, diabética"
- Raquel acessa Dashboard → "Novo Match"
- Seleciona o assistido (se já cadastrado) ou cria cadastro rápido
- Sistema inicia busca automática

**Cenário 2: Substituição de Guardião**

Sistema detecta:
- Guardião pediu demissão
- Guardião faltou 3x consecutivas
- Cliente solicitou troca (insatisfação)
- Contrato terminou

Sistema automaticamente sugere substitutos compatíveis.

**Cenário 3: Proativo (Preventivo)**

Sistema analisa:
- Contratos com vencimento próximo (30 dias)
- Guardiões com histórico de rotatividade alta
- Assistidos com perfil "difícil" (já teve 3+ trocas)

Sugere matches preventivos para evitar interrupção do serviço.

---

### 2. Processamento Multi-Camadas

Sistema executa análise em **3 níveis de compatibilidade:**

#### 2.1. Camada 1: Matching Técnico (Peso 50%)

**Hard Requirements - Requisitos obrigatórios de saúde**

Sistema extrai do perfil do assistido:

```
ASSISTIDO: Dona Maria (85 anos)
└─ Diagnóstico:
   ├─ Demência (Alzheimer) → EXIGE: experiência com alzheimer
   ├─ Acamada → EXIGE: banho no leito
   ├─ Diabética → EXIGE: glicemia capilar
   ├─ Usa insulina → EXIGE: aplicar insulina
   └─ Usa fralda → EXIGE: higiene íntima
```

Sistema busca candidatos com habilidades correspondentes:

```python
# Scoring técnico (0-100 pontos)
Score = 0

# Habilidades CRÍTICAS (15 pontos cada)
if assistido.acamado AND candidato.banho_leito:
    Score += 15
if assistido.alzheimer AND candidato.alzheimer:
    Score += 15
if assistido.insulina AND candidato.aplicar_insulina:
    Score += 15

# Habilidades IMPORTANTES (10 pontos cada)
if assistido.diabetico AND candidato.glicemia_capilar:
    Score += 10
if assistido.sonda AND candidato.sonda_alimentacao:
    Score += 10

# Habilidades DESEJÁVEIS (5 pontos cada)
if candidato.aferir_pressao:
    Score += 5
if candidato.aptidao_prontuario:
    Score += 5
if candidato.medicacao:
    Score += 5

# ELIMINATÓRIOS (se falta habilidade crítica, score = 0)
if assistido.traqueostomia AND NOT candidato.traqueostomia:
    Score = 0  # ELIMINADO
```

**Exemplo de resultado:**
```
✅ João Silva:     95/100 → TEM todas as habilidades críticas + 3 desejáveis
✅ Maria Santos:   85/100 → TEM todas críticas + 2 desejáveis
⚠️ Pedro Costa:    60/100 → TEM 2 de 3 críticas (falta insulina)
❌ Ana Oliveira:   0/100  → ELIMINADA (não tem banho leito)
```

---

#### 2.2. Camada 2: Matching Operacional (Peso 30%)

**Soft Requirements - Logística e disponibilidade**

**2.2.1. Proximidade Geográfica**

Sistema calcula distância entre candidato e assistido:

```
ASSISTIDO: Rua Exemplo, 123 - Centro
  ├─ Latitude: -21.756590
  └─ Longitude: -43.341140

CANDIDATO 1: João Silva (mesmo bairro)
  ├─ Latitude: -21.758120
  ├─ Longitude: -43.342890
  └─ Distância: 250 metros ✅ +15 pontos

CANDIDATO 2: Maria Santos (bairro vizinho)
  ├─ Latitude: -21.769540
  ├─ Longitude: -43.355210
  └─ Distância: 2.1 km ⚪ +10 pontos

CANDIDATO 3: Pedro Costa (outra cidade)
  ├─ Cidade: Santos Dumont
  └─ Distância: 42 km ❌ +0 pontos
```

**Scoring geográfico:**
- Mesma rua (< 500m): +15 pontos
- Mesmo bairro (< 2km): +12 pontos
- Bairro vizinho (2-5km): +10 pontos
- Mesma cidade (5-10km): +7 pontos
- Mesma cidade (>10km): +3 pontos
- Outra cidade: +0 pontos

**2.2.2. Compatibilidade de Horário**

```
ASSISTIDO: Precisa de cuidador 12x36 Noturno (19h às 7h)

CANDIDATO 1: "12x36 Noturno" → Match exato ✅ +15 pontos
CANDIDATO 2: "12x36 Diurno" → Conflito ❌ +0 pontos
CANDIDATO 3: "Integral (qualquer horário)" → Flexível ✅ +10 pontos
CANDIDATO 4: "Apenas diarista" → Incompatível ❌ +0 pontos
```

**2.2.3. Disponibilidade de Início**

```
ASSISTIDO: Urgência = Alta (precisa em 48h)

CANDIDATO 1: "Imediato" → ✅ +15 pontos
CANDIDATO 2: "15 dias" → ⚠️ +5 pontos
CANDIDATO 3: "1 mês" → ❌ +0 pontos
CANDIDATO 4: "Trabalhando atualmente" → ❌ -10 pontos (precisa aviso prévio)
```

**2.2.4. Experiência Comprovada**

```
CANDIDATO 1:
  ├─ Tem experiência prévia: Sim (+5 pontos)
  ├─ Já trabalha na Cia: Sim (450 dias) (+10 pontos)
  ├─ Avaliações positivas: 4.8/5 (+5 pontos)
  └─ Total: +20 pontos

CANDIDATO 2:
  ├─ Tem experiência prévia: Sim (+5 pontos)
  ├─ Já trabalha na Cia: Não (+0 pontos)
  ├─ Avaliações: N/A (+0 pontos)
  └─ Total: +5 pontos
```

---

#### 2.3. Camada 3: Matching Cultural/Comportamental (Peso 20%)

**Compatibilidade de personalidade e preferências**

Sistema usa **RAG (Retrieval-Augmented Generation)** para analisar compatibilidade textual:

**Perfil do Assistido (campos de texto livre):**
```
Dona Maria (85 anos)
├─ Gosta de conversar: "Sim, adora contar histórias"
├─ Humor: "Geralmente alegre, mas pode ficar irritada"
├─ O que irrita: "Barulho, pressa, falta de paciência"
├─ Como lidar com alterações: "Música calma, conversa tranquila"
├─ Preferências:
│  ├─ Música: "MPB, seresta (Tom Jobim, Dolores Duran)"
│  ├─ Religião: "Católica praticante"
│  ├─ Gosta de animais: "Sim, tem um gato"
│  └─ Atividades: "Assistir TV (novelas), ouvir rádio"
└─ História de vida:
   ├─ Profissão: "Professora aposentada"
   └─ Pessoas importantes: "Filhos, netos, marido falecido"
```

**Perfil do Candidato (da entrevista):**
```
João Silva
├─ Comportamento: "Calmo, comunicativo, empático"
├─ Postura: "Profissional, educado"
├─ Experiência anterior: "Cuidou de avó com Alzheimer por 5 anos"
└─ Habilidades sociais: "Boa comunicação, paciência"
```

**Sistema processa com IA:**

```python
# 1. Cria embedding vetorial dos textos
assistido_text = f"""
Assistido gosta de conversar e contar histórias.
Irrita-se com barulho e pressa.
Gosta de música MPB e seresta.
É católica praticante.
Foi professora.
"""

candidato_text = f"""
Guardião é calmo, comunicativo e empático.
Tem experiência com Alzheimer.
É paciente e educado.
"""

# 2. Calcula similaridade
similarity_score = calcular_similaridade_cosine(
    embedding_assistido,
    embedding_candidato
)
# Resultado: 0.82 (82% de compatibilidade)

# 3. Gera justificativa textual com GPT
justificativa = gpt.completar(f"""
Explique por que {candidato} é compatível com {assistido}
baseado em:
- Assistido: {assistido_text}
- Candidato: {candidato_text}
""")

# Output:
# "João é altamente compatível com Dona Maria porque:
# ✅ Perfil comunicativo combina com gosto dela por conversas
# ✅ Experiência com Alzheimer prepara para lidar com alterações
# ✅ Calma e paciência previnem irritação dela com pressa
# ✅ Background familiar (cuidou da avó) cria empatia genuína"
```

**Bônus de compatibilidade específica:**
```
+5 pontos: Ambos católicos (match religioso)
+3 pontos: Candidato gosta de MPB (mesma preferência musical)
+2 pontos: Candidato tem experiência com idosos professores
```

---

### 3. Agregação de Scores e Ranking

Sistema combina os 3 scores com pesos configuráveis:

```python
PESOS = {
    "tecnico": 0.50,      # 50% - Mais importante
    "operacional": 0.30,  # 30%
    "cultural": 0.20      # 20%
}

# Para cada candidato:
score_final = (
    score_tecnico * PESOS["tecnico"] +
    score_operacional * PESOS["operacional"] +
    score_cultural * PESOS["cultural"]
)

# Normalizar para 0-100
score_final_normalizado = score_final  # Já está em escala 0-100
```

**Exemplo de resultado final:**

```
┌─────────────────────────────────────────────────────────────────┐
│ TOP 5 MATCHES PARA DONA MARIA (Centro, 12x36 Noturno)          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ 🥇 1º. JOÃO SILVA - Score: 91/100                              │
│    ├─ Técnico: 95/100 ✅ (todas habilidades críticas)         │
│    ├─ Operacional: 88/100 ✅ (mesmo bairro, imediato)         │
│    ├─ Cultural: 85/100 ✅ (perfil compatível)                 │
│    ├─ 📍 Centro (250m de distância)                            │
│    ├─ 📞 (32) 99999-1111                                       │
│    ├─ 💼 Experiência: 450 dias na Cia + 5 anos anteriores     │
│    └─ 💡 Justificativa: "Perfil calmo ideal para lidar com    │
│         irritabilidade. Experiência com Alzheimer comprovada.  │
│         Proximidade permite atendimento rápido a emergências." │
│                                                                 │
│    [Acionar via WhatsApp] [Ver Perfil Completo]                │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ 🥈 2º. MARIA SANTOS - Score: 87/100                            │
│    ├─ Técnico: 90/100 ✅ (falta apenas traqueostomia)         │
│    ├─ Operacional: 85/100 ✅ (bairro vizinho, imediato)       │
│    ├─ Cultural: 82/100 ✅ (comunicativa, empática)            │
│    ├─ 📍 São Mateus (1.8km de distância)                       │
│    ├─ 📞 (32) 98888-2222                                       │
│    ├─ 💼 Experiência: 180 dias na Cia                         │
│    └─ 💡 Justificativa: "Ótima em casos de demência. Perfil   │
│         paciente e acolhedor. Histórico de avaliações 5/5."    │
│                                                                 │
│    [Acionar via WhatsApp] [Ver Perfil Completo]                │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ 🥉 3º. PEDRO COSTA - Score: 82/100                             │
│    ├─ Técnico: 95/100 ✅ (todas habilidades + fisioterapia)   │
│    ├─ Operacional: 70/100 ⚠️ (outra cidade, 15 dias)          │
│    ├─ Cultural: 75/100 🟡 (compatibilidade moderada)          │
│    ├─ 📍 Santos Dumont (42km de distância) ⚠️                 │
│    ├─ 📞 (32) 97777-3333                                       │
│    ├─ 💼 Experiência: Candidato novo (0 dias na Cia)          │
│    └─ 💡 Justificativa: "Excelente tecnicamente, mas distância│
│         pode dificultar substituições emergenciais. Disponível │
│         em 15 dias (não urgente)."                             │
│                                                                 │
│    [Acionar via WhatsApp] [Ver Perfil Completo]                │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│ ... (mais 2 sugestões)                                          │
└─────────────────────────────────────────────────────────────────┘

⏱️ Busca executada em 3.8 segundos
📊 Analisados: 74 admitidos + 167 guardiões ativos = 241 candidatos
🎯 Compatíveis (>70): 8 candidatos
⚠️ Descartados por falta de habilidade crítica: 233 candidatos
```

---

### 4. Interface de Decisão para Raquel

**Tela de Matching (Dashboard):**

```
┌─────────────────────────────────────────────────────────────────┐
│ 🎯 NOVO MATCHING                                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ASSISTIDO:                                                      │
│ Nome: [Dona Maria Silva____________] 🔍 Buscar                 │
│                                                                 │
│ ✅ Dona Maria Silva (85 anos) - Mat: 60                        │
│    📍 Rua Exemplo, 123 - Centro, Juiz de Fora                  │
│    🏥 Diagnóstico: Demência, Diabetes, Acamada                 │
│    ⏰ Escala necessária: 12x36 Noturno                         │
│    🚨 Urgência: [●] Alta  [ ] Média  [ ] Baixa                 │
│                                                                 │
│              [Cancelar]  [Buscar Matches] ✅                    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

          ↓ Raquel clica "Buscar Matches"

┌─────────────────────────────────────────────────────────────────┐
│ 🎯 MATCHES ENCONTRADOS PARA DONA MARIA                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ [Filtros: Somente disponíveis ✓  Score mínimo: 70___]          │
│                                                                 │
│ ┌─ JOÃO SILVA ─────────────────────────────────────────────┐   │
│ │ Score: 91/100  📸 [foto]  📞 (32) 99999-1111              │   │
│ │                                                            │   │
│ │ HABILIDADES TÉCNICAS (95/100)                              │   │
│ │ ✅ Alzheimer  ✅ Banho leito  ✅ Insulina  ✅ Glicemia     │   │
│ │ ✅ Acamado    ✅ Aferir PA    ✅ Prontuário                │   │
│ │                                                            │   │
│ │ LOGÍSTICA (88/100)                                         │   │
│ │ 📍 Centro (250m) ⏰ Imediato  🕐 12x36 Noturno ✅          │   │
│ │                                                            │   │
│ │ PERFIL (85/100)                                            │   │
│ │ "Calmo, comunicativo. Experiência com Alzheimer.           │   │
│ │  Paciente e empático. Perfil ideal para assistidos         │   │
│ │  que gostam de conversar."                                 │   │
│ │                                                            │   │
│ │ EXPERIÊNCIA                                                │   │
│ │ • 450 dias na Cia Cuidadores                               │   │
│ │ • 5 anos de experiência anterior                           │   │
│ │ • Avaliação média: 4.8/5.0 (12 avaliações)                 │   │
│ │ • Última troca: Nunca (sempre no mesmo assistido)          │   │
│ │                                                            │   │
│ │ [Ver Perfil Completo] [❌ Descartar] [✅ ACIONAR]           │   │
│ └────────────────────────────────────────────────────────────┘   │
│                                                                 │
│ ┌─ MARIA SANTOS ───────────────────────────────────────────┐   │
│ │ Score: 87/100  📸 [foto]  📞 (32) 98888-2222              │   │
│ │ ... (detalhes similares)                                   │   │
│ └────────────────────────────────────────────────────────────┘   │
│                                                                 │
│ ┌─ PEDRO COSTA ────────────────────────────────────────────┐   │
│ │ Score: 82/100  📸 [foto]  📞 (32) 97777-3333              │   │
│ │ ... (detalhes similares)                                   │   │
│ └────────────────────────────────────────────────────────────┘   │
│                                                                 │
│ [Mostrar mais 5 candidatos...]                                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Raquel clica em "ACIONAR" para João Silva:**

```
┌─────────────────────────────────────────────────────────────────┐
│ 📱 ACIONAR CANDIDATO VIA WHATSAPP                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Para: João Silva - (32) 99999-1111                             │
│                                                                 │
│ Mensagem (editável):                                            │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ Olá João! Tudo bem?                                        │   │
│ │                                                            │   │
│ │ Temos uma oportunidade que combina muito com você:         │   │
│ │                                                            │   │
│ │ 👴 Assistida: Dona Maria (85 anos)                         │   │
│ │ 📍 Local: Rua Exemplo, 123 - Centro (250m de você!)       │   │
│ │ ⏰ Escala: 12x36 Noturno (19h às 7h)                      │   │
│ │ 🏥 Perfil: Acamada, Alzheimer, diabética                  │   │
│ │                                                            │   │
│ │ Por que você foi escolhido:                                │   │
│ │ • ✅ Você tem experiência com Alzheimer                    │   │
│ │ • ✅ Mora pertinho (facilita sua vida!)                    │   │
│ │ • ✅ Perfil calmo ideal para a assistida                   │   │
│ │                                                            │   │
│ │ Interesse? Responde SIM que te passo mais detalhes!        │   │
│ │                                                            │   │
│ │ Abraço,                                                    │   │
│ │ Cia Cuidadores 💙                                          │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                 │
│    [Voltar]  [Editar Mensagem]  [📤 Enviar via WhatsApp]       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Sistema envia WhatsApp e registra acionamento:**

```
REGISTRO DE MATCHING
├─ Data/Hora: 12/10/2025 14:35
├─ Assistido: Dona Maria (uuid-assistido)
├─ Candidatos acionados:
│  └─ João Silva (uuid-candidato) - Score: 91
│     ├─ WhatsApp enviado: Sim (14:35:12)
│     ├─ Status: Aguardando resposta
│     └─ Prazo: 24h
├─ Candidatos em standby (caso João recuse):
│  ├─ Maria Santos - Score: 87
│  └─ Pedro Costa - Score: 82
└─ Criticidade: Alta (precisa em 48h)
```

---

### 5. Feedback Loop e Aprendizado

**Sistema registra resultado do matching para melhorar futuras sugestões:**

**5.1. Coleta de Feedback Imediato (Raquel)**

Após enviar acionamento:
```
João aceitou a vaga?
[ ] Sim, aceito e já começou
[ ] Sim, aceito mas começa em XX dias
[ ] Recusou (motivo: _____________)
[ ] Não respondeu
```

**5.2. Coleta de Avaliação Após 30 Dias**

Sistema envia WhatsApp automático para contratante (família):
```
Olá! Como está a experiência com o João cuidando da Dona Maria?

De 0 a 10, qual nota você daria? [____]

O que está funcionando bem?
[________________]

Algo para melhorar?
[________________]
```

**5.3. Registro de Desligamentos/Trocas**

Quando há troca de guardião:
```
DESLIGAMENTO REGISTRADO
├─ Guardião: João Silva
├─ Assistido: Dona Maria
├─ Duração: 45 dias
├─ Motivo: [ ] Pedido do guardião
│          [ ] Solicitação da família
│          [●] Faltas/atrasos
│          [ ] Conflito
│          [ ] Outros: _______
└─ NPS final: 6/10 (Detrator)
```

**5.4. Ajuste Automático de Pesos**

Sistema aprende com histórico:

```python
# Análise de matches bem-sucedidos (duração >6 meses + NPS >8)
sucessos = [match for match in historico if match.duracao > 180 and match.nps >= 8]

# Descoberta: Proximidade geográfica tem mais impacto que pensado
correlacao_distancia = calcular_correlacao(sucessos, 'distancia_km', 'duracao_dias')
# Resultado: -0.72 (quanto mais perto, mais duradouro)

# Ajuste automático de pesos
if correlacao_distancia < -0.6:
    PESOS["operacional"] += 0.05  # Aumenta peso de logística
    PESOS["cultural"] -= 0.05     # Reduz peso de cultural

    log_sistema("Peso operacional aumentado para 35% baseado em 127 casos de sucesso")
```

**5.5. Alertas de Matching Problemático**

```
🚨 ALERTA: Match de Risco Detectado

Dona Clara (Centro) + Pedro Costa (Santos Dumont)
Score: 78/100

⚠️ Fatores de risco:
• Distância: 42km (histórico mostra 68% de rotatividade alta)
• Assistido teve 3 trocas nos últimos 6 meses
• Candidato nunca trabalhou >30 dias no mesmo local

💡 Recomendação: Priorizar candidato mais próximo (Maria Santos - 87)
   mesmo com score ligeiramente inferior. Proximidade é fator crítico
   para este assistido baseado em histórico.
```

---

## Problema que resolve

**Situação atual:**

**Matching manual demorado e intuitivo:**
- Raquel recebe solicitação de cliente precisando cuidador urgente (48h)
- Precisa **lembrar de cabeça** quem está disponível entre 167 guardiões ativos + 74 admitidos
- Não tem visibilidade estruturada de habilidades de cada guardião
- Baseia decisão em "conhecimento tácito" e intuição (não escalável)
- Processo mental: "Hmm, quem será que mora perto do Centro e sabe aplicar insulina?"
- Tempo médio de decisão: 30-60 minutos (telefonemas, consultas ao sistema, anotações)

**Falta de critérios objetivos:**
- Não há registro estruturado das habilidades de guardiões já contratados
- Matching baseado em "feeling" ao invés de dados
- Raquel não sabe se guardião tem experiência específica (ex: Alzheimer) a menos que lembre
- Impossível priorizar quem está mais próximo geograficamente (não tem mapa)
- Não considera compatibilidade comportamental (comunicativo vs silencioso)

**Reentrevistas frequentes por match ruim:**
- "Candidato tem habilidades técnicas mas mora muito longe → desiste após 2 semanas"
- "Guardião tecnicamente bom mas perfil 'agitado' + assistido sensível a barulho = conflito"
- "Escalou guardião sem experiência com Alzheimer → família insatisfeita → troca em 1 mês"
- Cada reentrevista consome 20 minutos + desgaste de relacionamento com cliente

**Tempo crítico não atendido:**
- Promessa para cliente: cuidador em até 48h
- Realidade atual: 3-7 dias (porque demora para encontrar match ideal)
- Cliente urgente acaba ficando sem cuidador ou aceita "qualquer um disponível" (match subótimo)

**Subutilização da base de dados do PrimeCare:**
- Sistema tem 241 candidatos (74 admitidos + 167 guardiões) com dados riquíssimos
- 9 habilidades técnicas mapeadas por candidato (acamado, alzheimer, insulina, etc.)
- Localização precisa (latitude/longitude) de assistidos e guardiões
- Perfil comportamental detalhado de 186 assistidos
- **Mas tudo isso fica "preso" em campos do banco de dados sem uso estratégico**

**Perda de eficiência operacional:**
- Raquel precisa ligar para 3-5 candidatos até achar um disponível e compatível
- Candidatos recusam porque não tinham perfil adequado (ex: "não sei aplicar insulina")
- Tempo gasto em ligações improdutivas: 5-8h/semana
- Frustração de candidatos acionados sem fit real

**Falta de aprendizado com histórico:**
- Não há registro de por que matches anteriores funcionaram ou falharam
- Mesmos erros se repetem (ex: sempre escalar guardião distante → sempre rotatividade alta)
- Não aprende que certos assistidos "difíceis" precisam de perfil específico
- Conhecimento crítico fica apenas na cabeça da Raquel (não escalável)

**Impacto em satisfação do cliente:**
- Família aguarda dias pelo cuidador ideal
- Recebe guardião subótimo por urgência
- Insatisfação leva a trocas frequentes (36% das reclamações são "troca frequente de guardião")
- NPS impactado negativamente

**Dados de referência:**
- **241 candidatos** para matching (74 admitidos + 167 guardiões ativos)
- **81 assistidos ativos** precisando de matches contínuos
- **35 candidatos/dia** se inscrevem mas apenas 23,3% viram entrevistas
- **Tempo médio de acionamento:** 3-7 dias (meta: 48h)
- **Principal causa de insatisfação:** 36% é "troca frequente de guardião"
- **Reentrevistas:** Ocorrem frequentemente para aprovados não acionados

## Resultado esperado

**Matching automático em tempo real:**

- **Busca em 3-5 segundos:** Sistema analisa 241 candidatos e retorna top 5 em menos de 5s
- **Critérios objetivos:** Score explicável (técnico 50% + operacional 30% + cultural 20%)
- **Justificativa automática:** IA explica POR QUE cada candidato foi sugerido
- **Raquel valida, não decide sozinha:** Sistema sugere, Raquel aprova (reduz carga mental)

**Redução drástica no tempo de acionamento:**

- **De 3-7 dias para 24h:** Meta de 48h virou realidade (50% mais rápido)
- **De 30-60min para 5min:** Tempo de Raquel analisando candidatos (90% redução)
- **Acionamento com 1 clique:** Mensagem WhatsApp pré-formatada com justificativa

**Precisão no matching:**

- **90%+ compatibilidade técnica:** Sistema nunca sugere guardião sem habilidade crítica
- **Priorização geográfica:** Sempre considera proximidade (reduz desistências por distância)
- **Compatibilidade comportamental:** Evita conflitos de personalidade (comunicativo vs silencioso)

**Redução de reentrevistas e rotatividade:**

- **Reentrevistas:** Redução de 50% (de ~30/mês para ~15/mês)
- **Tempo economizado:** 50% × 30 reentrevistas × 20min = 300min/mês (5h/mês)
- **Rotatividade de guardiões:** Redução esperada de 30% (matches mais duradouros)
- **Satisfação de clientes:** Redução de 50% em reclamações de "troca frequente"

**Escalabilidade e distribuição de conhecimento:**

- **Conhecimento codificado:** Critérios de matching não ficam só na cabeça da Raquel
- **Qualquer gestor pode usar:** Igor e Ignacia podem fazer matches com mesma qualidade
- **Crescimento sem sobrecarga:** Dobrar número de assistidos não dobra tempo de Raquel
- **Onboarding facilitado:** Novo gestor aprende critérios vendo justificativas do sistema

**Aprendizado contínuo:**

- **Feedback loop:** Sistema aprende com matches bem-sucedidos (duração + NPS)
- **Ajuste automático de pesos:** Algoritmo melhora sozinho baseado em 6 meses de dados
- **Alertas de risco:** Avisa quando match tem alta probabilidade de falha
- **Insights estratégicos:** "70% dos matches duradouros têm distância <2km" → ajusta contratação

**Melhor utilização da base de candidatos:**

- **Pool de 241 candidatos totalmente explorado:** Ninguém fica "esquecido" no sistema
- **Candidatos admitidos não desperdiçados:** 74 aprovados aguardando são acionados por compatibilidade
- **Redução de tempo até contratação:** Candidato passa menos tempo em "stand-by"
- **ROI do recrutamento:** Cada candidato entrevistado tem mais chance de ser efetivamente contratado

**Impacto em satisfação (NPS):**

- **NPS de 72 para 80+:** Matching preciso reduz principal causa de insatisfação
- **Promotores:** De 75% para 85% (reduz trocas frequentes)
- **Detratores:** De 6% para 3% (elimina matches ruins)

**Eficiência operacional:**

**Tempo liberado Raquel:**
- 5h/semana que gastava fazendo matching manual
- 3h/semana em ligações improdutivas para candidatos incompatíveis
- 2h/semana em reentrevistas desnecessárias
- **Total: 10h/semana (40h/mês) liberadas**

**Valor monetário:**
- 10h/semana × R$ 80/h × 4 semanas = **R$ 3.200/mês economizados**
- Redução de 50% em reentrevistas = R$ 600/mês
- Redução de 30% em rotatividade = R$ 1.500/mês (menos custos de troca)
- **Total economizado: R$ 5.300/mês**

**Ganhos indiretos:**
- Satisfação de clientes → menos cancelamentos (R$ 8.000-12.000/mês estimado)
- Candidatos bem alocados → menos desistências (reduz necessidade de recrutar)
- Reputação de empresa profissional → atrai melhores candidatos

**Investimento estimado:**

**Setup (desenvolvimento):**
- Backend Python (algoritmo de matching): 40h × R$ 80/h = R$ 3.200
- Frontend Dashboard (interface): 30h × R$ 80/h = R$ 2.400
- Integração PrimeCare API: 15h × R$ 80/h = R$ 1.200
- Testes e ajustes: 10h × R$ 80/h = R$ 800
- **Total setup: R$ 7.600**

**Mensalidade:**
- Servidor e banco de dados: R$ 200/mês
- OpenAI API (embeddings e GPT): R$ 150/mês (processamento de texto)
- Manutenção e suporte: R$ 300/mês
- **Total mensal: R$ 650/mês**

**ROI Financeiro:**

**Payback:**
- Investimento inicial: R$ 7.600
- Economia mensal: R$ 5.300/mês
- **Payback: 1,4 meses** (retorno em menos de 2 meses!)

**ROI 12 meses:**
- Investimento total: R$ 7.600 + (R$ 650 × 12) = R$ 15.400
- Retorno total: (R$ 5.300 × 12) = R$ 63.600
- **ROI: 313%** (retorno de 4,1x o investimento)
- **Lucro líquido: R$ 48.200/ano**

**Intangíveis (não monetizados):**

- **Paz de espírito:** Raquel confia que sistema sugere melhores matches que intuição
- **Profissionalização:** Decisões baseadas em dados, não "achismo"
- **Escalabilidade:** Crescer para 300+ assistidos sem contratar gestor adicional
- **Vantagem competitiva:** Única empresa de cuidadores com matching inteligente no Brasil
- **Atração de talentos:** Candidatos preferem empresa que aloca bem (menos frustração)
- **Conhecimento institucional:** Critérios de matching documentados e evolutivos

**Metas de performance:**

**Fase 1 (MVP - Primeiros 3 meses):**
- ✅ Tempo de matching: <10 segundos
- ✅ Precisão técnica: >85% (nunca sugere candidato sem habilidade crítica)
- ✅ Top 5 confiável: Raquel escolhe entre top 5 em >80% dos casos

**Fase 2 (Com feedback - Meses 4-6):**
- ✅ Tempo de acionamento: <48h (100% dos casos urgentes)
- ✅ Taxa de aceitação: >70% (primeiro candidato acionado aceita)
- ✅ Redução reentrevistas: >40%

**Fase 3 (Aprendizado - Meses 7-12):**
- ✅ Matching duradouro: >6 meses de duração média
- ✅ NPS de matches: >8/10
- ✅ Algoritmo auto-ajustado: Pesos otimizados baseados em 100+ casos reais

---

**Nota técnica:** Este sistema é classificado como **Estratégico** (Muito Alto Impacto, Esforço Médio) e é a **5ª prioridade** na Fase 2 do roadmap.

**Dependências técnicas:**
- ✅ API PrimeCare completamente mapeada (candidatos, funcionários, assistidos)
- ✅ 70% dos dados necessários já disponíveis (habilidades, localização, perfis)
- ⚠️ 30% dos dados faltam (soft skills, avaliações de desempenho) → Mitigação: coletar via formulário + inferir de histórico
- ✅ OpenAI API para embeddings e geração de justificativas
- ✅ Dashboard Analítico (pode compartilhar infraestrutura de ETL)

**Fases de implementação:**

**Fase 1 - MVP Funcional (2-3 semanas):**
- Matching básico: técnico (50%) + operacional (30%) + cultural via keywords (20%)
- Interface simples: busca e ranking de top 5
- Acionamento manual via WhatsApp com template

**Fase 2 - Feedback Loop (1-2 meses depois):**
- Registro de matches realizados
- Coleta de NPS via WhatsApp automatizado
- Dashboard de análise de matches (sucesso/falha)

**Fase 3 - Machine Learning (3-6 meses depois):**
- Algoritmo de aprendizado supervisionado
- Ajuste automático de pesos
- Alertas preditivos de matching problemático
- Sugestões proativas de substituições preventivas
