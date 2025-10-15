# Agentes Inteligentes

## O que são Agentes

Agentes são componentes de IA com **autonomia**, **raciocínio complexo** e **capacidade de usar ferramentas**. Diferente de automações simples com regras fixas, agentes pensam, decidem e agem de forma inteligente.

**Características:**
- Modelos LLM (GPT-4, Claude 3.5 Sonnet)
- Uso de ferramentas (function calling)
- Contexto e memória
- Raciocínio em múltiplas etapas
- Explicações humanizadas

---

## Os 6 Agentes do Sistema

```
1. 🧠 ESTRATEGISTA → Formula perguntas estratégicas proativamente
2. 💬 ANALISTA → Responde perguntas com análise profunda
3. 🎯 MATCHER → Recomenda melhores candidatos para cada caso
4. ✍️ REESCRITOR → Humaniza relatórios com qualidade profissional
5. ✅ VALIDADOR → Garante qualidade antes do envio
6. 🎙️ ANALISADOR DE ENTREVISTAS → Extrai insights de transcrições
```

---

## 🧠 1. Estrategista

### Função

Identifica anomalias nos dados e formula perguntas estratégicas proativamente.

### Usado em

Chat Analítico com IA

### Como funciona

**Quando roda:**
- Todo dia às 8h da manhã
- Semanalmente
- Quando métrica ultrapassa threshold configurado

**O que faz:**
1. Consulta métricas do dashboard
2. Compara com histórico e baseline
3. Identifica anomalias (variações >15%)
4. Formula perguntas estratégicas via LLM
5. Rankeia por urgência/relevância
6. Salva top 3-5 perguntas

**Exemplo de saída:**

```json
{
  "perguntas": [
    {
      "urgencia": "alta",
      "pergunta": "Por que a taxa de no-show subiu 30% esta semana?",
      "contexto": "No-show passou de 18% para 28%",
      "sugestao_acao": "Verificar sistema de lembretes"
    },
    {
      "urgencia": "média",
      "pergunta": "Instagram parou de converter - o que mudou?",
      "contexto": "Conversão caiu de 9% para 4% em 3 dias",
      "sugestao_acao": "Revisar campanhas ativas"
    }
  ]
}
```

### Resultado para o usuário

Ao abrir o dashboard pela manhã, Raquel vê um card com **3 insights urgentes** detectados automaticamente. Clica em "Analisar" e o chat já abre com a pergunta carregada.

### Tecnologia

- LLM: GPT-4 ou Claude
- Input: JSON com métricas
- Output: Lista ranqueada de perguntas

---

## 💬 2. Analista

### Função

Responde perguntas em linguagem natural com análise profunda de dados.

### Usado em

Chat Analítico com IA

### Como funciona

**Quando roda:**
- Sempre que usuário faz pergunta no chat

**Ferramentas disponíveis:**
- `consultar_banco_dados(query_sql)`
- `calcular_estatisticas(metrica, periodo)`
- `comparar_periodos(periodo1, periodo2)`
- `gerar_grafico(tipo, dados)`
- `simular_cenario(parametros)`
- `buscar_candidatos(filtros)`

**Fluxo:**
1. Usuário faz pergunta em português
2. LLM interpreta intenção
3. LLM decide quais ferramentas usar
4. Executa ferramentas sequencialmente
5. Sintetiza resposta com:
   - Contexto
   - Dados/gráficos
   - Insights identificados
   - Recomendações acionáveis

### Exemplo prático

**Pergunta:**
> "Por que a taxa de no-show subiu 30% esta semana?"

**Agente usa ferramentas:**
1. `comparar_periodos("esta semana", "semana passada")`
2. `consultar_banco_dados("SELECT * FROM entrevistas WHERE status='no-show'")`
3. `buscar_eventos("clima", "feriados")`

**Resposta:**
```
Identifiquei 3 fatores principais:

1. Lembretes de WhatsApp não foram enviados segunda e terça (falha no sistema)
   → 12 das 15 faltas foram nesses dias

2. Chuva forte segunda-feira
   → Entrevistas presenciais: 40% falta
   → Entrevistas online: apenas 8% falta

3. Horários concentrados 15h-17h
   → Esse horário sempre tem +25% de falta
   → Melhor horário: 9h-11h (12% falta)

RECOMENDAÇÕES:
• Verificar sistema de lembretes (urgente)
• Priorizar entrevistas online em dias de chuva
• Realocar entrevistas para período da manhã
```

### Tecnologia

- LLM: GPT-4 com function calling ou Claude 3.5
- Framework: LangChain
- Tempo de resposta: 30-60 segundos

---

## 🎯 3. Matcher

### Função

Recomendar top 5 candidatos ideais para cada assistido baseado em análise inteligente.

### Usado em

Matching Inteligente Candidato-Assistido

### Como funciona

**Quando roda:**
- Raquel preenche formulário "Novo Match"
- Clica em "Buscar Candidatos"

**Input:**
```json
{
  "assistido": {
    "nome": "Dona Maria Silva",
    "idade": 82,
    "regiao": "Centro",
    "condicoes": ["Alzheimer", "Diabetes"],
    "horario": "24h",
    "necessidades": ["medicacao", "mobilizacao"]
  }
}
```

**Fluxo:**
1. Filtra 4.487 candidatos por critérios eliminatórios (horário, região)
2. Para cada candidato elegível:
   - Calcula score com 6 critérios ponderados
   - Gera explicação humanizada
3. Rankeia por score
4. Seleciona top 5
5. Retorna recomendações

**Critérios de Score (0-100%):**
- 30% Experiência Relevante
- 20% Proximidade Geográfica
- 15% Disponibilidade Horário
- 15% Habilidades Técnicas
- 10% Histórico de Sucesso (NPS)
- 10% Soft Skills

### Exemplo de saída

```json
{
  "candidatos": [
    {
      "nome": "Maria Santos",
      "score": 94,
      "explicacao": "Por que é boa opção: 3 anos de experiência com Alzheimer (NPS 9.2 no último caso), mora a 2km de distância, disponível para plantão 24h a partir de hoje. Família anterior a recomenda fortemente. Demonstrou paciência e empatia excepcionais em casos de demência.",
      "breakdown": {
        "experiencia": 30,
        "proximidade": 20,
        "disponibilidade": 15,
        "habilidades": 15,
        "historico": 8,
        "soft_skills": 6
      }
    }
  ]
}
```

### Resultado para o usuário

Em 2-5 minutos (assíncrono), Raquel recebe notificação: **"Match pronto! Top score: 94%"**. Acessa e vê 5 candidatas com explicação detalhada de por que cada uma é boa para aquele caso específico.

### Tecnologia

- LLM: Claude 3.5 Sonnet (para explicações)
- Algoritmo: Score ponderado + análise histórica
- Tempo: 2-5 minutos
- Tools: `buscar_candidatos`, `calcular_distancia`, `buscar_historico`

---

## ✍️ 4. Reescritor

### Função

Transformar relatórios mecânicos do PrimeCare em comunicação humanizada e profissional.

### Usado em

Humanização de Relatórios

### Como funciona

**Quando roda:**
- PrimeCare gera relatório (fim do turno do cuidador)

**Input:**
```
Texto mecânico do cuidador:
"paciente almoçou bem tomou remedio assistiu tv"
```

**Fluxo:**
1. Analisa conteúdo do relatório original
2. Busca contexto adicional:
   - Histórico recente do assistido
   - Preferências e rotinas
   - Relatórios anteriores (manter coerência)
3. Gera **dois formatos**:
   - Versão humanizada (WhatsApp/Email)
   - Versão técnica (PDF estruturado)

### Exemplo de transformação

**ANTES:**
```
paciente almoçou bem tomou remedio assistiu tv
```

**DEPOIS (Versão Humanizada):**
```
Boa tarde, família! 🌤️

A Dona Maria teve uma tarde muito agradável. Pela manhã, ela
acordou bem disposta e colaborou bastante durante o banho.
No almoço, saboreou o frango com legumes que tanto gosta e
comeu praticamente tudo - sinal de que está se alimentando
muito bem!

Às 14h administrei os medicamentos conforme a prescrição,
sem nenhuma dificuldade. Durante a tarde, ela aproveitou
para assistir sua novela favorita, bem tranquila e confortável
na poltrona.

Ela está descansando agora. Foi um dia muito positivo! ❤️

Com carinho,
João Oliveira
Cia Cuidadores
```

**DEPOIS (Versão PDF Técnica):**
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 REGISTRO TÉCNICO DE CUIDADOS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Data: 12 de outubro de 2025
Paciente: Maria da Silva Santos
Cuidador: João Oliveira
Turno: Diurno (07h - 19h)

ATIVIDADES REALIZADAS
✓ Higiene completa às 08h30
✓ Administração de medicamentos às 14h
  • Losartana 50mg
  • Metformina 850mg
✓ Mobilização e exercícios passivos
✓ Acompanhamento de atividades de lazer

AVALIAÇÃO CLÍNICA
ALIMENTAÇÃO: Adequada (90%)
HIDRATAÇÃO: Normal (1,5L)
HUMOR: Estável, colaborativo
MOBILIDADE: Deambulando com auxílio
DOR: Não referida

⚠️ ALERTAS: Nenhum
```

### Características especiais

- **Template flexível**: Estrutura base consistente, mas varia vocabulário
- **Adapta tom**: Dia normal, dia especial, dia com observação, intercorrência
- **Personalização**: Menciona preferências específicas do assistido
- **Contexto**: Usa informações de relatórios anteriores

### Tecnologia

- LLM: GPT-4
- Prompt engineering com exemplos
- RAG para contexto histórico
- Tempo: 5-10 segundos

---

## ✅ 5. Validador

### Função

Garantir qualidade dos relatórios reescritos antes de enviar às famílias.

### Usado em

Humanização de Relatórios

### Como funciona

**Quando roda:**
- Logo após o Reescritor gerar relatório

**Input:**
- Relatório original (PrimeCare)
- Versão humanizada (Reescritor)
- Versão técnica PDF (Reescritor)

**Critérios de Aprovação:**

✅ **APROVAR se:**
1. **Completude**: Todas informações do original presentes
2. **Acurácia**: Nenhuma informação inventada (zero alucinação)
3. **Tom adequado**: Profissional mas caloroso
4. **Português correto**: Zero erros gramaticais
5. **Coerência**: Narrativa faz sentido temporal e logicamente
6. **Segurança**: Não expõe dados sensíveis inadequadamente

❌ **REPROVAR se:**
- Omitiu informação crítica (medicação, alimentação, estado)
- Inventou informações
- Tom inadequado (muito frio OU muito informal)
- Erros graves de português
- Incoerência temporal/lógica

### Exemplo de reprovação

**Output quando reprova:**
```json
{
  "aprovado": false,
  "motivo": "Omitiu administração de medicação às 14h",
  "sugestao": "Incluir parágrafo sobre medicação entre alimentação e atividades",
  "severidade": "alta"
}
```

O Reescritor recebe esse feedback e regenera o relatório automaticamente.

### Estratégia Híbrida

**Fase 1 - Retry Automático:**
- Tentativa 1: Reescritor regenera com feedback
- Tentativa 2: Tenta novamente se ainda reprovado
- Resolve 94% dos casos automaticamente

**Fase 2 - Intervenção Humana:**
- Notifica Raquel via WhatsApp
- 30 minutos para revisar manualmente

**Fase 3 - Fallback:**
- Envia PDF técnico com mensagem padrão
- Família nunca fica sem relatório

### Tecnologia

- LLM: Claude 3.5 Sonnet (melhor em validação)
- Checklist estruturada
- Feedback em JSON
- Tempo: 3-5 segundos
- Taxa de aprovação: 94%+ na 1ª tentativa

---

## 🎙️ 6. Analisador de Entrevistas

### Função

Extrair dados estruturados e insights de transcrições de entrevistas.

### Usado em

Memória de Entrevista

### Como funciona

**Quando roda:**
- Transcrição de entrevista disponível (Whisper processou áudio)

**Input:**
```
Transcrição completa da entrevista:
"Entrevistador: Me fala sobre sua experiência...
Candidato: Trabalhei 3 anos cuidando da Dona Ana, ela tinha
Alzheimer avançado. No começo foi difícil, ela ficava agitada,
mas aprendi a acalmar ela com música e conversa. A família
me considerava parte da família..."
```

**Fluxo:**
1. Analisa transcrição completa
2. Extrai informações estruturadas:
   - Experiências detalhadas (duração, condição, satisfação)
   - Habilidades técnicas (medicação, mobilização, etc.)
   - Soft skills (empatia, paciência, comunicação)
   - Disponibilidade real
   - Motivação e valores
   - Red flags e green flags
3. Classifica "perfil ideal para" (Alzheimer, acamados, etc.)
4. Gera resumo executivo

### Exemplo de saída

```json
{
  "experiencias": [
    {
      "condicao": "Alzheimer",
      "duracao_meses": 36,
      "detalhes": "Cuidou de Dona Ana por 3 anos até o falecimento. Caso de Alzheimer avançado com agitação.",
      "satisfacao": "Família considera parte da família"
    }
  ],
  "habilidades_tecnicas": [
    "Administração medicação oral",
    "Mobilização de pacientes",
    "Comunicação com demência",
    "Técnicas de acalmar agitação"
  ],
  "soft_skills": {
    "empatia": "alta",
    "paciencia": "alta",
    "comunicacao": "boa",
    "proatividade": "média"
  },
  "disponibilidade": {
    "horarios": ["diurno", "plantao_24h"],
    "inicio_imediato": true,
    "restricoes": "Nenhuma"
  },
  "perfil_ideal_para": [
    "Alzheimer",
    "Demência",
    "Idosos agitados"
  ],
  "red_flags": [],
  "green_flags": [
    "Caso de sucesso de 3 anos",
    "Família recomenda fortemente",
    "Demonstrou empatia genuína ao contar história",
    "Aprendeu técnicas específicas para agitação"
  ],
  "resumo_executivo": "Candidata com 8 anos de experiência total, especializada em Alzheimer e demência. Alta empatia e paciência comprovadas em caso de longa duração. Desenvolveu técnicas próprias para lidar com agitação. Fortemente recomendada para casos de demência."
}
```

### Resultado para o usuário

**Antes (manual):**
- Raquel assiste gravação de 45 minutos
- Toma notas manualmente
- Risco de esquecer detalhes importantes
- Tempo: 1-2 horas por entrevista

**Depois (com agente):**
- Recebe notificação: "Resumo da entrevista de Maria Santos está pronto!"
- Acessa e vê todos os dados estruturados
- Pode reler transcrição completa se quiser
- Tempo: 2 minutos para revisar

### Tecnologia

- LLM: GPT-4 ou Claude
- Prompt: Extração estruturada com schema JSON
- Post-processing: Validação de campos obrigatórios
- Tempo: 15-30 segundos por entrevista

---

## Comparação: Antes vs Depois

### Análise de Dados

**Antes:**
- Raquel precisa de 2-4 horas para analisar métricas
- Insights críticos passam despercebidos
- Decisões baseadas em intuição

**Depois (com Estrategista + Analista):**
- Insights prontos em 60 segundos
- IA detecta anomalias automaticamente
- Decisões baseadas em dados concretos

---

### Relatórios às Famílias

**Antes:**
- 70% com erros de português
- Texto mecânico e frio
- 15% famílias reclamam
- Impossível revisar 300/dia

**Depois (com Reescritor + Validador):**
- 0% com erros
- Comunicação profissional e calorosa
- 4-5% reclamações (70% redução)
- 94% aprovados automaticamente

---

### Matching Candidato-Assistido

**Antes:**
- Raquel lembra mentalmente de candidatos
- Análise manual de currículos
- Escolha baseada em disponibilidade
- Tempo: 2-5 dias

**Depois (com Matcher):**
- IA analisa 4.487 candidatos em minutos
- Score objetivo com 6 critérios
- Explicação detalhada de cada recomendação
- Tempo: 2-5 minutos

---

### Processamento de Entrevistas

**Antes:**
- Raquel assiste 45min de gravação
- Toma notas manualmente
- Risco de esquecer detalhes
- Tempo: 1-2 horas

**Depois (com Analisador):**
- Resumo estruturado pronto
- Todos os detalhes capturados
- Red/green flags identificados
- Tempo: 2 minutos para revisar

---

## Impacto Mensurável

### Economia de Tempo

| Atividade | Antes | Depois | Economia |
|-----------|-------|--------|----------|
| Análise de dados | 2-4h/semana | 30min/semana | **90%** |
| Revisão de relatórios | 5h/semana | 30min/semana | **90%** |
| Matching manual | 2-5 dias | 2-5 minutos | **99%** |
| Resumir entrevistas | 1-2h cada | 2min cada | **98%** |

**Total:** ~60 horas/semana economizadas = R$ 19.200/mês

---

### Qualidade

| Métrica | Antes | Depois | Melhoria |
|---------|-------|--------|----------|
| Relatórios com erros | 70% | 0% | **100%** |
| Reclamações famílias | 15% | 4-5% | **70%** |
| Insights perdidos | ~80% | ~5% | **94%** |
| Matches subótimos | ~60% | ~15% | **75%** |

---

## Tecnologias

### LLMs Utilizados

**GPT-4 (OpenAI):**
- Reescritor (relatórios)
- Analisador de Entrevistas
- Matcher (explicações)

**Claude 3.5 Sonnet (Anthropic):**
- Validador (melhor em validação)
- Estrategista + Analista

### Framework

- **LangChain**: Orquestração de agents e tools
- **Function Calling**: Agentes usam ferramentas
- **RAG (Qdrant)**: Busca vetorial para contexto

### Infraestrutura

- **n8n**: Orquestração de workflows
- **MongoDB**: Cache de dados
- **Redis**: Filas assíncronas

---

## Próximos Passos

### Fase 1: Implementação Base (4 semanas)
- ✅ Reescritor + Validador (Humanização Relatórios)
- ✅ Estrategista + Analista (Chat Analítico)

### Fase 2: Inteligência Avançada (4 semanas)
- ✅ Analisador de Entrevistas (Memória)
- ✅ Matcher (Matching Inteligente)

### Fase 3: Otimização (2 semanas)
- ✅ Fine-tuning de prompts
- ✅ Aprendizado contínuo
- ✅ Feedback loops
