---
up: [Projeto de IA para Cia Cuidadores]
related:
  - Dores e Soluções
  - Plataforma de Gestão para o CiaPrime
  - Recrutamento Automatizado
  - Memória de Entrevista
  - Dashboard Analítico
  - Chat Analítico com IA
  - Humanização de Relatórios
  - Assistente de Expectativas Inteligente
  - Matching Inteligente Candidato-Assistido
tags: [arquitetura, infraestrutura, agentes, processos, integração]
name: "Arquitetura de Soluções"
description: "Mapeamento completo da arquitetura técnica das soluções da Cia Cuidadores: Plataforma, Agentes Inteligentes e Processos Orquestrados"
created_at: "2025-10-13"
modified_at: "2025-10-13"
---

# Arquitetura de Soluções

## Visão Geral

Este documento mapeia a arquitetura técnica de todas as soluções da Cia Cuidadores, organizadas em **três níveis**:

```
┌─────────────────────────────────────────────────────────┐
│  SOLUÇÕES DE NEGÓCIO (7)                                │
│  - Recrutamento Automatizado                            │
│  - Humanização de Relatórios                            │
│  - Matching Inteligente                                 │
│  - Assistente de Expectativas                           │
│  - Dashboard + Chat Analítico                           │
│  - Memória de Entrevista                                │
└─────────────────────────────────────────────────────────┘
                        ↓ usam
┌─────────────────────────────────────────────────────────┐
│  NÍVEL 1: PLATAFORMA DE GESTÃO (4 módulos)             │
│  - 📊 Dashboards                                        │
│  - 🔔 Notificações                                      │
│  - 💬 Insights + Chat                                   │
│  - ✅ Fila de Aprovações                                │
└─────────────────────────────────────────────────────────┘
                        ↑
                   compartilham
                        ↓
┌─────────────────────────────────────────────────────────┐
│  NÍVEL 2: AGENTES INTELIGENTES (6)                     │
│  - Estrategista                                         │
│  - Analista                                             │
│  - Matcher                                              │
│  - Reescritor                                           │
│  - Validador                                            │
│  - Analisador de Entrevistas                           │
└─────────────────────────────────────────────────────────┘
                        ↑
                  chamados por
                        ↓
┌─────────────────────────────────────────────────────────┐
│  NÍVEL 3: PROCESSOS ORQUESTRADOS (6+)                  │
│  - Recrutamento Automatizado (workflow)                │
│  - Captura e Processamento de Entrevistas              │
│  - Humanização e Envio de Relatórios                   │
│  - Assistente de Expectativas (Lembretes)              │
│  - Sincronização PrimeCare                             │
│  - Sistema de Notificações Multi-Canal                 │
└─────────────────────────────────────────────────────────┘
```

**Princípio:** Cada solução de negócio é composta por processos orquestrados que chamam agentes inteligentes e usam módulos da plataforma.

---

## NÍVEL 1: Plataforma de Gestão

**O que é:** Infraestrutura comum compartilhada por todas as soluções.

**Conceito:** Em vez de cada solução ter seu próprio sistema isolado, todas compartilham os mesmos componentes reutilizáveis.

### 📊 1. Dashboards

**Função:** Painéis visuais com métricas, KPIs e status em tempo real.

**Características:**
- Visualização de dados agregados
- Gráficos e indicadores visuais
- Filtros por período, equipe, assistido
- Exportação de relatórios
- Atualização em tempo real

**Usado por:**
- Dashboard Analítico (métricas de recrutamento)
- Humanização de Relatórios (status de envios)
- Matching Inteligente (fila de análises)
- Assistente de Expectativas (adesão ao ponto)

---

### 🔔 2. Notificações

**Função:** Sistema de alertas proativos multi-canal (WhatsApp, email, push).

**Características:**
- Envio multi-canal
- Priorização por severidade (baixa/média/alta/crítica)
- Acionável (clique leva para ação necessária)
- Histórico completo
- Configurável por usuário/papel

**Tipos:**
- 🔴 Crítica (ação imediata)
- 🟡 Média (ação em até 30min)
- 🟢 Baixa (informativa)

**Usado por:** Todas as soluções para alertas proativos

---

### 💬 3. Insights + Chat

**Função:** Interface conversacional com IA para análise de dados e insights.

**Características:**
- Chat em linguagem natural
- IA acessa dados em tempo real
- Gera gráficos e tabelas sob demanda
- Histórico de conversas salvo
- Sugestões proativas de análises

**Agentes que alimentam:**
- **Estrategista** (formula perguntas proativas)
- **Analista** (responde perguntas do usuário)

**Usado por:** Todas as soluções para análise conversacional

---

### ✅ 4. Fila de Aprovações/Revisões

**Função:** Área operacional onde itens aguardam validação humana.

**Características:**
- Lista priorizada de itens pendentes
- Preview lado a lado (original vs. proposto)
- Ações rápidas (aprovar/rejeitar/editar)
- Timer de urgência
- Histórico de decisões
- Delegação de tarefas

**Usado por:**
- Humanização de Relatórios (relatórios reprovados)
- Matching Inteligente (análises em andamento)
- Recrutamento Automatizado (candidatos com score baixo)
- Assistente de Expectativas (exceções de ponto)

---

## NÍVEL 2: Agentes Inteligentes

**O que são:** Componentes de IA com autonomia, raciocínio complexo e capacidade de usar ferramentas.

**Características comuns:**
- Modelos LLM (GPT-4, Claude 3.5 Sonnet)
- Uso de tools/function calling
- Contexto e memória
- Raciocínio em múltiplas etapas
- Geração de explicações humanizadas

---

### 🧠 1. Estrategista

**Função:** Identificar anomalias e formular perguntas estratégicas proativamente.

**Usado em:** Chat Analítico com IA

**Trigger:** Periódico (diário às 8h, semanal, quando métrica ultrapassa threshold)

**Fluxo:**
1. Consulta métricas do dashboard
2. Compara com histórico/baseline
3. Identifica anomalias (threshold configurável)
4. Formula perguntas estratégicas via LLM
5. Rankeia por urgência/relevância
6. Salva top 3-5 no banco (tabela `insights_sugeridos`)

**Output:**
```json
{
  "perguntas": [
    {
      "urgencia": "alta",
      "pergunta": "Por que a taxa de no-show subiu 30% esta semana?",
      "contexto": "No-show passou de 18% para 28%",
      "sugestao_acao": "Verificar sistema de lembretes"
    }
  ]
}
```

**Tecnologia:**
- LLM: GPT-4 ou Claude
- Input: JSON com métricas
- Output: Lista ranqueada de perguntas

---

### 💬 2. Analista

**Função:** Responder perguntas em linguagem natural com análise profunda.

**Usado em:** Chat Analítico com IA

**Trigger:** Usuário faz pergunta no chat

**Tools disponíveis:**
- `consultar_banco_dados(query_sql)`
- `calcular_estatisticas(metrica, periodo)`
- `comparar_periodos(periodo1, periodo2)`
- `gerar_grafico(tipo, dados)`
- `simular_cenario(parametros)`
- `buscar_candidatos(filtros)`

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

**Exemplo:**
```
👤 "Por que a taxa de no-show subiu 30% esta semana?"

🤖 Usa tools:
    1. comparar_periodos("esta semana", "semana passada")
    2. consultar_banco_dados("SELECT * FROM entrevistas WHERE status='no-show'")
    3. buscar_eventos("clima", "feriados")

    Resposta:
    "Identifiquei 3 fatores principais:
    1. Lembretes não enviados (falha sistema) - 12 das 15 faltas
    2. Chuva forte segunda - entrevistas presenciais 40% falta
    3. Horários 15h-17h - sempre +25% de falta

    Recomendações: ..."
```

**Tecnologia:**
- LLM: GPT-4 com function calling ou Claude 3.5
- Framework: LangChain
- Interface: Streamlit chat ou React

---

### 🎯 3. Matcher

**Função:** Recomendar top 5 candidatos para cada assistido baseado em dados históricos.

**Usado em:** Matching Inteligente Candidato-Assistido

**Trigger:** Raquel solicita novo match (formulário preenchido)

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
- 10% Histórico de Sucesso
- 10% Soft Skills

**Output:**
```json
{
  "candidatos": [
    {
      "nome": "Maria Santos",
      "score": 94,
      "explicacao": "Por que é boa: 3 anos com Alzheimer (NPS 9.2), mora a 2km, disponível 24h hoje...",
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

**Tempo:** 2-5 minutos (assíncrono)

**Tecnologia:**
- LLM: Claude 3.5 Sonnet (explicações)
- Algoritmo: Score ponderado + análise histórica
- Tools: buscar_candidatos, calcular_distancia, buscar_historico

---

### ✍️ 4. Reescritor

**Função:** Reescrever relatórios do PrimeCare com linguagem humanizada e profissional.

**Usado em:** Humanização de Relatórios

**Trigger:** PrimeCare gera relatório (fim do turno)

**Input:**
```
Relatório original (texto mecânico do cuidador):
"paciente almoçou bem tomou remedio assistiu tv"
```

**Fluxo:**
1. Analisa conteúdo do relatório original
2. Busca contexto adicional:
   - Histórico recente do assistido
   - Preferências e rotinas
   - Relatórios anteriores (manter coerência)
3. Gera **dois formatos**:
   - Versão humanizada (mensagem WhatsApp/Email)
   - Versão técnica (PDF estruturado)

**Output:**
```
Versão humanizada:
"Boa tarde, família! 🌤️

A Dona Maria teve uma tarde muito agradável. Pela manhã,
ela acordou bem disposta e colaborou bastante durante o banho.
No almoço, saboreou o frango com legumes que tanto gosta e
comeu praticamente tudo - sinal de que está se alimentando
muito bem!

Às 14h administrei os medicamentos conforme a prescrição,
sem nenhuma dificuldade. Durante a tarde, ela aproveitou
para assistir sua novela favorita, bem tranquila e confortável
na poltrona..."

Versão técnica (PDF):
[Estrutura formal com campos padronizados]
```

**Características:**
- Estrutura base consistente
- Liberdade criativa (varia vocabulário)
- Adapta tom ao contexto do dia
- Personalização por família

**Tecnologia:**
- LLM: GPT-4
- Prompt engineering com exemplos
- RAG para contexto histórico

---

### ✅ 5. Validador

**Função:** Validar qualidade dos relatórios reescritos antes de enviar.

**Usado em:** Humanização de Relatórios

**Trigger:** Reescritor termina de gerar relatório

**Input:**
- Relatório original (PrimeCare)
- Versão humanizada (Reescritor)
- Versão técnica PDF (Reescritor)

**Critérios de Aprovação:**
✅ **APROVAR se:**
1. Completude: Todas informações do original estão presentes
2. Acurácia: Nenhuma informação inventada (zero alucinação)
3. Tom adequado: Profissional mas caloroso
4. Português correto: Zero erros gramaticais
5. Coerência: Narrativa faz sentido
6. Segurança: Não expõe dados sensíveis

❌ **REPROVAR se:**
- Omitiu informação crítica
- Inventou informações
- Tom inadequado
- Erros graves de português
- Incoerência temporal/lógica

**Output:**
```json
{
  "aprovado": false,
  "motivo": "Omitiu administração de medicação às 14h",
  "sugestao": "Incluir parágrafo sobre medicação entre alimentação e atividades",
  "severidade": "alta"
}
```

**Estratégia de Falhas:**
1. **Retry automático:** 2 tentativas com feedback
2. **Escalação humana:** Notifica Raquel (30min timeout)
3. **Fallback:** Envia original com disclaimer

**Taxa de Aprovação Esperada:** 94%+ na 1ª tentativa

**Tecnologia:**
- LLM: Claude 3.5 Sonnet (melhor em validação)
- Checklist estruturada
- Feedback em JSON

---

### 🎙️ 6. Analisador de Entrevistas

**Função:** Extrair dados estruturados de transcrições de entrevistas.

**Usado em:** Memória de Entrevista

**Trigger:** Transcrição de entrevista disponível (Whisper processou)

**Input:**
```
Transcrição completa da entrevista (texto):
"Entrevistador: Me fala sobre sua experiência...
Candidato: Trabalhei 3 anos cuidando da Dona Ana, ela tinha Alzheimer..."
```

**Fluxo:**
1. Analisa transcrição completa
2. Extrai informações estruturadas:
   - Experiências detalhadas
   - Habilidades técnicas
   - Soft skills (empatia, paciência, comunicação)
   - Disponibilidade real
   - Motivação
   - Red flags e green flags
3. Classifica "perfil ideal para" (Alzheimer, acamados, etc.)
4. Gera resumo executivo

**Output:**
```json
{
  "experiencias": [
    {
      "condicao": "Alzheimer",
      "duracao_meses": 36,
      "detalhes": "Cuidou de Dona Ana por 3 anos até o falecimento...",
      "satisfacao": "família considera parte da família"
    }
  ],
  "habilidades_tecnicas": [
    "Administração medicação oral",
    "Mobilização de pacientes",
    "Comunicação com demência"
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
  "perfil_ideal_para": ["Alzheimer", "Demência", "Idosos agitados"],
  "red_flags": [],
  "green_flags": [
    "Caso de sucesso de 3 anos",
    "Família recomenda fortemente",
    "Demonstrou empatia genuína ao contar história"
  ],
  "resumo_executivo": "Candidata com 8 anos de experiência, especializada em Alzheimer. Alta empatia e paciência comprovadas. Recomendada para casos de demência."
}
```

**Tempo:** 15-30 segundos por entrevista

**Tecnologia:**
- LLM: GPT-4 ou Claude
- Prompt: Extração estruturada com schema JSON
- Post-processing: Validação de campos obrigatórios

---

## NÍVEL 3: Processos Orquestrados

**O que são:** Workflows automatizados em n8n que orquestram chamadas a agentes, APIs e serviços.

**Características comuns:**
- Orquestração: n8n
- Triggers: Webhooks, polling, schedules
- Integrações: PrimeCare, WhatsApp, Email, etc.
- Tratamento de erros e fallbacks
- Logging e monitoramento

---

### 🤖 1. Recrutamento Automatizado

**Solução de Negócio:** Recrutamento Automatizado

**Trigger:** Novo currículo cadastrado no PrimeCare

**Fluxo Completo:**

```
1. Novo currículo → Webhook PrimeCare
   ↓
2. Envia mensagem WhatsApp: "Recebemos seu cadastro" (<5min)
   ↓
3. Valida dados (email, telefone, CEP)
   └─ Se erro → Solicita correção via WhatsApp
   ↓
4. [OPCIONAL: Usa Agente Triador]
   Calcula score de confiança (0-100%)
   ├─ ≥80%: Marca "convocado = 1"
   └─ <80%: Adiciona à fila de revisão humana
   ↓
5. Se convocado:
   Consulta vagas na agenda (Google Calendar)
   Envia opções de horário (A/B/C)
   ↓
6. Candidato escolhe horário
   Sistema confirma e registra
   ↓
7. Envia confirmação COM INSTRUÇÕES:
   - Presencial: endereço, documentos
   - Remoto: link Google Meet
   ↓
8. Lembretes automáticos:
   - 24h antes: "Você vem? SIM/NÃO"
   - 1h antes
   - 15min antes
   - Hora exata: "É AGORA"
   ↓
9. Se recusa OU não comparece:
   Inicia reagendamento (3 tentativas: 1h, 24h, 72h)
   └─ Falha: Arquiva
   ↓
10. Entrevista realizada → Time registra resultado
    ├─ Aprovado: Mensagem de congratulações
    ├─ Reprovado: Notifica + arquiva
    └─ No-show: Volta ao passo 9
```

**Agentes Usados:**
- [OPCIONAL] Triador (se implementado)

**Integrações:**
- PrimeCare API (`/api/curriculos`, `/api/entrevistas`)
- WhatsApp Business API
- Google Calendar API

**Notificações (via Plataforma):**
- 🟡 Novo candidato aguardando aprovação (score <80%)
- 🔴 Candidato não compareceu 3x (crítico)

**Dashboard (via Plataforma):**
- Funil de conversão
- Taxa de no-show
- Candidatos em cada etapa

---

### 🎙️ 2. Captura e Processamento de Entrevistas

**Solução de Negócio:** Memória de Entrevista

**Trigger:** Entrevista no Google Meet termina

**Fluxo Completo:**

```
1. Entrevista termina → Webhook Google Meet
   ↓
2. Aguarda 5min (Google processa gravação)
   ↓
3. Baixa arquivo de gravação
   ↓
4. Envia para Whisper (transcrição)
   Tempo: 30-60 segundos
   ↓
5. [USA AGENTE: Analisador de Entrevistas]
   Input: Transcrição completa
   Output: Dados estruturados (JSON)
   Tempo: 15-30 segundos
   ↓
6. Salva dados no perfil do candidato (PrimeCare)
   ↓
7. Notifica equipe: "Resumo da entrevista de [nome] está pronto!"
   Com link direto para visualizar
   ↓
8. Guarda gravação por 30 dias (LGPD)
   Depois: Apaga áudio, mantém transcrição + análise
```

**Agentes Usados:**
- Analisador de Entrevistas

**Integrações:**
- Google Meet API
- Whisper API (OpenAI)
- PrimeCare API

**Notificações (via Plataforma):**
- 🟢 Resumo de entrevista pronto

**Dashboard (via Plataforma):**
- Entrevistas processadas hoje
- Tempo médio de processamento

---

### ✍️ 3. Humanização e Envio de Relatórios

**Solução de Negócio:** Humanização de Relatórios

**Trigger:** PrimeCare gera relatório (fim de turno)

**Fluxo Completo:**

```
1. PrimeCare gera relatório → Webhook
   ↓
2. [USA AGENTE: Reescritor]
   Input: Relatório original
   Output: Versão humanizada + PDF técnico
   Tempo: 5-10 segundos
   ↓
3. [USA AGENTE: Validador]
   Input: Original + Reescrito
   Output: Aprovado/Reprovado + Feedback
   Tempo: 3-5 segundos
   ↓
4. Se REPROVADO:
   ├─ Tentativa 1: Retry com feedback (volta ao passo 2)
   ├─ Tentativa 2: Retry novamente
   └─ Ainda reprovado:
       └─ FASE 2: Notifica Raquel (WhatsApp + Dashboard)
           Timer: 30 minutos
           ├─ Raquel revisa: Envia versão revisada
           └─ Timeout: FASE 3 (Fallback)
               Envia original com disclaimer
   ↓
5. Se APROVADO:
   Envia para família (WhatsApp ou Email)
   - Mensagem humanizada
   - PDF técnico anexo
   ↓
6. Registra histórico de envio
   ↓
7. Alertas inteligentes (detecta automaticamente):
   - Mudanças de padrão (ex: recusou 2 refeições)
   - Menções a dor/desconforto
   - Problemas com medicação
   └─ Notifica Raquel imediatamente
```

**Agentes Usados:**
- Reescritor
- Validador

**Integrações:**
- PrimeCare API
- WhatsApp Business API
- Email (SMTP)
- Gerador de PDF

**Notificações (via Plataforma):**
- 🔴 Relatório reprovado 2x (precisa revisão humana)
- 🔴 Alerta médio detectado (mudança de padrão)

**Dashboard (via Plataforma):**
- Relatórios enviados hoje
- Taxa de aprovação IA
- Alertas detectados

**Fila de Aprovações (via Plataforma):**
- Relatórios aguardando revisão de Raquel

---

### ⏰ 4. Assistente de Expectativas (Lembretes Adaptativos)

**Solução de Negócio:** Assistente de Expectativas Inteligente

**Trigger:** Ação esperada se aproxima (ex: hora de bater ponto)

**Fluxo Completo:**

```
1. Cron job verifica expectativas (a cada 5 minutos)
   Exemplo: "Entrada do plantão às 7h"
   ↓
2. Para cada expectativa próxima:
   Consulta histórico do guardião (últimos 7 dias)
   ↓
3. Calcula score de falha:
   Score = (vezes que esqueceu / oportunidades totais) × 100
   ↓
4. Classifica comportamento:
   ├─ 🟢 Verde (0-10%): Assíduo
   ├─ 🟡 Amarelo (11-50%): Tem falhado
   └─ 🔴 Vermelho (51-100%): Falha sempre
   ↓
5. Envia lembrete personalizado (tom + timing):
   🟢 Verde: NÃO envia preventivo (só corretivo se falhar)
   🟡 Amarelo: Envia preventivo (15min antes)
   🔴 Vermelho: Envia preventivo COM ÊNFASE (15min antes)
                + Menciona risco de perder prêmio
   ↓
6. Monitora se cumpriu expectativa:
   ├─ Cumpriu: Registra sucesso
   └─ NÃO cumpriu:
       ├─ 🟢 Verde: Envia corretivo (tom de preocupação)
       ├─ 🟡 Amarelo: Envia corretivo (lembrete)
       └─ 🔴 Vermelho: Envia corretivo RÁPIDO + Alerta Raquel
   ↓
7. Se vermelho e não respondeu:
   Adiciona à Fila de Aprovações
   "Pedro não bateu ponto e está em risco - 5 falhas este mês"
```

**Agentes Usados:**
- Nenhum (lógica de regras)

**Integrações:**
- PrimeCare API (sistema de ponto)
- WhatsApp Business API

**Notificações (via Plataforma):**
- 🔴 Guardião nível vermelho não bateu ponto
- 🟡 Relatório diário de adesão

**Dashboard (via Plataforma):**
- Adesão ao ponto em tempo real
- Distribuição Verde/Amarelo/Vermelho
- Guardiões em risco de perder prêmio

**Fila de Aprovações (via Plataforma):**
- Exceções reportadas (trocas de plantão)
- Guardiões críticos sem resposta

---

### 🔄 5. Sincronização PrimeCare

**Solução de Negócio:** Infraestrutura (todas as soluções)

**Trigger:** Periódico (a cada 5-15 minutos) ou Webhook

**Fluxo Completo:**

```
1. Polling dos 18 endpoints PrimeCare:
   - /api/curriculos
   - /api/funcionarios
   - /api/assistidos
   - /api/servicos
   - ... (14 outros endpoints)
   ↓
2. Para cada endpoint:
   Compara com cache MongoDB (campo updated_at)
   ↓
3. Detecta mudanças:
   ├─ Novos registros
   ├─ Registros atualizados
   └─ Registros deletados
   ↓
4. Atualiza cache MongoDB
   ↓
5. Dispara eventos para outros processos:
   - Novo currículo → Processo Recrutamento
   - Novo relatório → Processo Humanização
   - Ponto batido → Processo Expectativas
   - Match criado → Dashboard atualiza
   ↓
6. Registra log de sincronização
```

**Agentes Usados:**
- Nenhum

**Integrações:**
- PrimeCare API (18 endpoints)
- MongoDB (cache)
- Event bus (Redis ou n8n webhooks)

**Notificações (via Plataforma):**
- 🔴 Erro de sincronização (API caiu)
- 🟡 Sync demorou mais que 2min (alerta)

**Dashboard (via Plataforma):**
- Status de sincronização (OK/Erro)
- Última sincronização
- Total de registros sincronizados hoje

---

### 📢 6. Sistema de Notificações Multi-Canal

**Solução de Negócio:** Infraestrutura (todas as soluções)

**Trigger:** Qualquer processo solicita notificação

**Fluxo Completo:**

```
1. Processo chama API de notificação:
   POST /notificacoes
   {
     "destinatario": "raquel",
     "canal": "whatsapp",
     "prioridade": "alta",
     "mensagem": "Match pronto para Dona Maria",
     "acao_url": "https://plataforma/matches/123"
   }
   ↓
2. Aplica regras de roteamento:
   - Prioridade crítica → WhatsApp + Push
   - Prioridade média → WhatsApp
   - Prioridade baixa → Dashboard apenas
   ↓
3. Formata mensagem para o canal:
   WhatsApp: Texto + emoji + link clicável
   Email: HTML formatado + anexos
   Push: Título + corpo + deep link
   ↓
4. Envia por canal apropriado:
   ├─ WhatsApp Business API
   ├─ SMTP (email)
   └─ Firebase Cloud Messaging (push)
   ↓
5. Aguarda confirmação de entrega
   ↓
6. Registra no histórico:
   - Data/hora
   - Canal usado
   - Status (enviado/entregue/lido)
   - Clique na ação (se houver)
   ↓
7. Se falha de entrega:
   - Retry 3x com backoff exponencial
   - Se ainda falha: Registra erro + alerta admin
```

**Agentes Usados:**
- Nenhum

**Integrações:**
- WhatsApp Business API
- SMTP (email)
- Firebase Cloud Messaging (push notifications)
- Twilio (SMS - opcional)

**Notificações (via Plataforma):**
- 🔴 Sistema de notificações está fora (crítico)

**Dashboard (via Plataforma):**
- Total de notificações enviadas hoje
- Taxa de entrega por canal
- Tempo médio de leitura

---

## Mapa: Soluções → Arquitetura

Tabela de mapeamento completo de cada solução de negócio para componentes técnicos:

| Solução de Negócio | Processos Orquestrados | Agentes Usados | Módulos Plataforma |
|--------------------|------------------------|----------------|-------------------|
| **Recrutamento Automatizado** | • Recrutamento Automatizado (workflow)<br>• Sistema de Notificações | • [Opcional] Triador | • Notificações 🔔<br>• Dashboard 📊 |
| **Memória de Entrevista** | • Captura e Processamento de Entrevistas | • Analisador de Entrevistas | • Notificações 🔔 |
| **Dashboard Analítico** | • Sincronização PrimeCare | • Estrategista | • Dashboards 📊 |
| **Chat Analítico** | • Sincronização PrimeCare | • Estrategista<br>• Analista | • Insights + Chat 💬 |
| **Humanização de Relatórios** | • Humanização e Envio de Relatórios<br>• Sistema de Notificações | • Reescritor<br>• Validador | • Notificações 🔔<br>• Dashboard 📊<br>• Fila de Aprovações ✅ |
| **Assistente de Expectativas** | • Assistente de Expectativas (Lembretes)<br>• Sistema de Notificações | Nenhum | • Notificações 🔔<br>• Dashboard 📊<br>• Fila de Aprovações ✅ |
| **Matching Inteligente** | • [NOVO: Processo de Matching Assíncrono]<br>• Sistema de Notificações | • Matcher | • Notificações 🔔<br>• Dashboard 📊<br>• Fila de Aprovações ✅<br>• Chat 💬 |

---

## Fluxos de Integração

### Exemplo Completo: Humanização de Relatórios

```
┌─────────────────────────────────────────────────────┐
│ PrimeCare gera relatório (fim de turno)            │
└─────────────────────────────────────────────────────┘
                     ↓ Webhook
┌─────────────────────────────────────────────────────┐
│ PROCESSO: Humanização e Envio de Relatórios (n8n)  │
├─────────────────────────────────────────────────────┤
│ 1. Recebe relatório original                        │
│ 2. Chama AGENTE Reescritor →                       │
│    [GPT-4 reescreve]                               │
│ 3. Chama AGENTE Validador →                        │
│    [Claude valida]                                  │
│ 4. Se reprovado: retry ou escalação                │
│ 5. Se aprovado: envia família                      │
│ 6. Detecta alertas automáticos                     │
└─────────────────────────────────────────────────────┘
                     ↓ Usa módulos
┌─────────────────────────────────────────────────────┐
│ PLATAFORMA DE GESTÃO                                │
├─────────────────────────────────────────────────────┤
│ • Dashboard: Mostra "285/300 enviados"            │
│ • Notificações: "Relatório X precisa revisão"     │
│ • Fila Aprovações: Lista relatórios pendentes      │
│ • Chat: "Por que relatório foi reprovado?"        │
└─────────────────────────────────────────────────────┘
```

### Exemplo Completo: Matching Inteligente

```
┌─────────────────────────────────────────────────────┐
│ Raquel preenche formulário "Novo Match"            │
│ (Dona Maria, 82 anos, Alzheimer, Centro, 24h)     │
└─────────────────────────────────────────────────────┘
                     ↓ Clica [Buscar Candidatos]
┌─────────────────────────────────────────────────────┐
│ PROCESSO: Matching Assíncrono (n8n)                │
├─────────────────────────────────────────────────────┤
│ 1. Cria job na fila (Redis)                       │
│ 2. Mostra status "Analisando..."                   │
│ 3. Chama AGENTE Matcher →                          │
│    [Background: 2-5 minutos]                       │
│    - Filtra 4.487 candidatos                       │
│    - Calcula scores                                 │
│    - Gera explicações (GPT-4)                      │
│ 4. Salva resultados (MongoDB)                      │
│ 5. Notifica Raquel                                  │
└─────────────────────────────────────────────────────┘
                     ↓ Usa módulos
┌─────────────────────────────────────────────────────┐
│ PLATAFORMA DE GESTÃO                                │
├─────────────────────────────────────────────────────┤
│ • Dashboard: Fila de análises em andamento        │
│ • Notificações: "Match pronto! Top score: 94%"    │
│ • Fila Aprovações: Lista de matches concluídos     │
│ • Chat: "Por que Maria Santos teve 94%?"          │
└─────────────────────────────────────────────────────┘
```

---

## Tecnologias Base

### Orquestração
- **n8n**: Workflows e automações
- **Redis**: Filas de processamento assíncrono
- **MongoDB**: Cache de dados do PrimeCare

### Agentes IA
- **LLMs**: GPT-4 (OpenAI), Claude 3.5 Sonnet (Anthropic)
- **Framework**: LangChain (para tools/agents)
- **RAG**: Qdrant (busca vetorial para contexto)

### Integrações
- **PrimeCare API**: 18 endpoints mapeados
- **WhatsApp Business API**: Comunicação principal
- **Email (SMTP)**: Comunicação secundária
- **Google Calendar**: Agendamento de entrevistas
- **Google Meet**: Gravação de entrevistas
- **Whisper API**: Transcrição de áudio

### Frontend
- **Framework**: React ou Vue.js
- **Dashboard**: Componentes reutilizáveis
- **PWA**: Progressive Web App (acesso mobile)

### Backend
- **API Gateway**: Node.js + Express
- **Autenticação**: JWT
- **Logging**: Winston + Elasticsearch

---

## Custos Operacionais Estimados

| Componente | Custo Mensal | Observação |
|------------|--------------|------------|
| **APIs IA** | R$ 450 | GPT-4 + Claude (150 relatórios + 30 matches + análises) |
| **WhatsApp Business** | R$ 120 | ~1.000 conversas/mês |
| **Infraestrutura** | R$ 150 | Redis, MongoDB, hosting |
| **Whisper (transcrições)** | R$ 80 | ~120 entrevistas/mês |
| **Email (SMTP)** | R$ 30 | SendGrid/Mailgun |
| **n8n Pro** | R$ 0 | Self-hosted (gratuito) |
| **TOTAL** | **R$ 830/mês** | |

**ROI:** R$ 18.000-25.000/mês em economia de tempo + qualidade

---

## Roadmap de Implementação

### Fase 0: Fundação (2 semanas)
- ✅ Plataforma base (estrutura, autenticação)
- ✅ Sincronização PrimeCare
- ✅ Sistema de Notificações

### Fase 1: Quick Wins (4 semanas)
- ✅ Recrutamento Automatizado (workflow básico)
- ✅ Humanização de Relatórios (Agente Reescritor + Validador)
- ✅ Dashboard Analítico (métricas básicas)

### Fase 2: Inteligência (4 semanas)
- ✅ Chat Analítico (Agente Estrategista + Analista)
- ✅ Memória de Entrevista (Agente Analisador)
- ✅ Assistente de Expectativas

### Fase 3: Matching (4 semanas)
- ✅ Matching Inteligente (Agente Matcher)
- ✅ Integração completa com plataforma
- ✅ Aprendizado contínuo

### Fase 4: Otimização (2 semanas)
- ✅ Fine-tuning de agentes
- ✅ Dashboards personalizados
- ✅ Treinamento da equipe

---

## Métricas de Sucesso

### Técnicas:
- Uptime de processos: 99%+
- Tempo de resposta agentes: <10s (síncronos), <5min (assíncronos)
- Taxa de erro: <2%
- Taxa de aprovação IA: 94%+ (relatórios, matches)

### Negócio:
- Economia de tempo: 60h/semana (R$ 19.200/mês)
- Taxa de cumprimento meta 48h: 95%+
- NPS famílias: 8.5+
- Adoção da plataforma: 90%+ da equipe

---

## Próximos Passos

1. **Validar arquitetura** com equipe técnica
2. **Priorizar implementação** (qual processo/agente primeiro)
3. **Definir infraestrutura** (self-hosted vs cloud)
4. **Setup ambiente** de desenvolvimento
5. **Implementar Fase 0** (fundação)
6. **Pilotar Fase 1** com casos reais

---

**Última atualização:** 2025-10-13
**Status:** Arquitetura definida, aguardando aprovação técnica
