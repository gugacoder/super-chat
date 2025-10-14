# Chat Analítico com IA

## O Problema

Dashboard mostra números mas falta tempo para analisar. Quando uma métrica sobe ou desce, não fica claro o porquê. Identificar padrões complexos e correlações exige horas de trabalho manual. Insights críticos passam despercebidos.

---

## Como a Solução Funciona

Interface de chat onde você faz perguntas em linguagem natural e a IA responde com análise profunda dos dados. Funciona em dois modos: proativo e reativo.

**Modo Proativo:** A IA identifica anomalias automaticamente e sugere perguntas relevantes.

**Modo Reativo:** Você faz suas próprias perguntas e recebe análises sob demanda.

---

## Arquitetura: Dois Agentes de IA

### Agente 1: Especialista Estrategista

Roda automaticamente todo dia às 8h da manhã.

**O que faz:**
1. Analisa todas as métricas do dashboard
2. Compara com histórico e valores normais
3. Identifica anomalias e padrões incomuns
4. Formula perguntas estratégicas baseadas nos achados
5. Rankeia as perguntas por relevância e urgência
6. Salva as 3 a 5 perguntas mais importantes

**Exemplo de perguntas que formula:**
- "Por que a taxa de no-show subiu 30% esta semana?"
- "Instagram parou de converter - o que mudou?"
- "Contratações caíram 40% este mês - o que aconteceu?"

### Agente 2: Analista Assistente

Interface de chat conversacional disponível o tempo todo.

**O que faz:**
1. Recebe perguntas em linguagem natural
2. Decide quais ferramentas usar para responder
3. Consulta banco de dados histórico
4. Calcula estatísticas e correlações
5. Compara períodos diferentes
6. Identifica padrões e outliers
7. Gera visualizações quando necessário
8. Responde com análise contextualizada e recomendações

**Ferramentas disponíveis:**
- Consultar banco de dados
- Calcular estatísticas e correlações
- Comparar períodos
- Gerar gráficos
- Simular cenários
- Buscar candidatos específicos

---

## Modo Proativo: Perguntas Sugeridas

Card aparece no topo do dashboard com insights detectados automaticamente.

```
┌─────────────────────────────────────────────────────────┐
│  💡 INSIGHTS DETECTADOS (3)                             │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  🔴 URGENTE                                              │
│  "Por que a taxa de no-show subiu 30% esta semana?"     │
│  [Analisar]                                              │
│                                                          │
│  🟡 IMPORTANTE                                           │
│  "Instagram parou de converter - o que mudou?"          │
│  [Analisar]                                              │
│                                                          │
│  🔵 OPORTUNIDADE                                         │
│  "Entrevistas às 10h têm melhor resultado - por quê?"   │
│  [Analisar]                                              │
│                                                          │
│  [Ver Todas as Perguntas] [Fazer Minha Pergunta]        │
└─────────────────────────────────────────────────────────┘
```

Você clica no botão "Analisar" e o chat abre automaticamente com a pergunta já carregada. A IA responde em segundos com análise completa.

---

## Modo Reativo: Chat Direto

Você abre o chat e faz qualquer pergunta sobre os dados.

```
┌─────────────────────────────────────────────────────────┐
│  💬 CHAT ANALÍTICO                              [Fechar]│
├─────────────────────────────────────────────────────────┤
│                                                          │
│  🤖 Olá! Posso te ajudar a entender seus dados de      │
│     recrutamento. Faça uma pergunta ou escolha uma      │
│     sugestão abaixo:                                     │
│                                                          │
│     • Por que contratações caíram este mês?             │
│     • Qual canal está performando melhor?               │
│     • Como reduzir taxa de no-show?                     │
│                                                          │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  👤 Por que a taxa de no-show subiu 30% esta semana?   │
│                                                          │
│  🤖 Analisando dados...                                 │
│                                                          │
│     Identifiquei 3 fatores principais:                  │
│                                                          │
│     1. Lembretes de WhatsApp não foram enviados         │
│        Segunda e terça (falha no sistema)               │
│        → 12 das 15 faltas foram nesses dias             │
│                                                          │
│     2. Chuva forte segunda-feira                        │
│        → Entrevistas presenciais: 40% falta             │
│        → Entrevistas online: apenas 8% falta            │
│                                                          │
│     3. Horários concentrados 15h-17h                    │
│        → Esse horário sempre tem +25% de falta          │
│        → Melhor horário: 9h-11h (12% falta)            │
│                                                          │
│     RECOMENDAÇÕES:                                       │
│     • Verificar sistema de lembretes (urgente)          │
│     • Priorizar entrevistas online em dias de chuva     │
│     • Realocar entrevistas para período da manhã        │
│                                                          │
│     [Ver Dados Completos] [Exportar Análise]            │
│                                                          │
├─────────────────────────────────────────────────────────┤
│  Digite sua pergunta...                    [Enviar]     │
└─────────────────────────────────────────────────────────┘
```

---

## Tipos de Perguntas que Você Pode Fazer

### Diagnóstico

Perguntas sobre o que está acontecendo e por quê.

- "Por que estou contratando menos este mês?"
- "Qual etapa do funil está mais fraca?"
- "O que mudou em relação ao mês passado?"
- "Por que a taxa de no-show subiu?"

### Comparação

Perguntas que comparam diferentes opções ou períodos.

- "Instagram vs Facebook - qual compensa mais?"
- "Manhã vs tarde - quando agendar entrevistas?"
- "Este ano vs ano passado - estamos melhorando?"
- "Candidatos da zona sul vs zona norte - qual converte melhor?"

### Exploração

Perguntas para descobrir padrões nos dados.

- "Qual perfil de candidato tem melhor resultado?"
- "Existe correlação entre no-show e dia da semana?"
- "Em qual horário os candidatos mais respondem no WhatsApp?"
- "Que tipo de experiência anterior indica maior permanência?"

### Predição

Perguntas sobre o futuro e simulações.

- "Quantos candidatos vou precisar no próximo trimestre?"
- "Se eu investir 30% a mais em Instagram, qual o retorno esperado?"
- "Qual a probabilidade de cumprir meta de 48h com o funil atual?"
- "Se mudar horários para manhã, quanto reduz no-show?"

### Recomendação

Perguntas sobre o que fazer para melhorar.

- "Como reduzir tempo de contratação para 3 dias?"
- "Quais ações têm maior impacto na conversão?"
- "Vale a pena investir mais em indicações?"
- "Como aumentar taxa de comparecimento em entrevistas?"

---

## Exemplos de Perguntas e Respostas

### Exemplo 1: Diagnóstico

**Pergunta:** "Por que contratações caíram 40% este mês?"

**Resposta:**
```
Analisando dados de setembro vs agosto:

FATORES IDENTIFICADOS:

1. Queda de 35% em currículos cadastrados
   - Instagram: -50% (campanha pausada em 10/09)
   - Facebook: manteve estável
   - Ação: Reativar campanha Instagram

2. Taxa de no-show subiu de 18% para 32%
   - Lembretes automáticos falharam dias 15-20/09
   - 18 entrevistas perdidas nesse período
   - Ação: Verificar sistema de lembretes

3. Tempo médio de contratação aumentou de 4 para 7 dias
   - Gargalo na aprovação de candidatos
   - Ação: Revisar processo de decisão

IMPACTO COMBINADO: -40% nas contratações
```

### Exemplo 2: Comparação

**Pergunta:** "Instagram vs Facebook - qual compensa mais?"

**Resposta:**
```
Comparação últimos 3 meses:

INSTAGRAM:
• 267 candidatos captados
• 24 contratações
• Taxa conversão: 9.0%
• Custo por candidato: R$ 12,50
• Custo por contratação: R$ 139

FACEBOOK:
• 126 candidatos captados
• 9 contratações
• Taxa conversão: 7.1%
• Custo por candidato: R$ 18,30
• Custo por contratação: R$ 256

VENCEDOR: Instagram
• 27% mais conversão
• 46% mais barato por contratação
• Recomendação: Alocar 70% do budget para Instagram
```

### Exemplo 3: Exploração

**Pergunta:** "Existe correlação entre no-show e dia da semana?"

**Resposta:**
```
Análise de 240 entrevistas nos últimos 2 meses:

TAXA DE NO-SHOW POR DIA:

Segunda:    12% (18 de 150 entrevistas)
Terça:      15% (9 de 60 entrevistas)
Quarta:     18% (6 de 33 entrevistas)
Quinta:     28% (8 de 28 entrevistas)
Sexta:      35% (7 de 20 entrevistas)

PADRÃO IDENTIFICADO:
Quanto mais próximo do fim de semana, maior o no-show.

RECOMENDAÇÃO:
Concentrar entrevistas em segunda e terça-feira.
Evitar sexta-feira sempre que possível.
```

### Exemplo 4: Predição

**Pergunta:** "Se eu investir 30% a mais em Instagram, qual o retorno esperado?"

**Resposta:**
```
Baseado no histórico dos últimos 6 meses:

INVESTIMENTO ATUAL:
• R$ 1.000/mês em Instagram
• 80 candidatos/mês
• 7 contratações/mês

COM AUMENTO DE 30%:
• R$ 1.300/mês em Instagram
• ~104 candidatos/mês (projeção)
• ~9 contratações/mês (projeção)

RETORNO:
• +2 contratações por mês
• Custo adicional: R$ 300
• Custo por contratação extra: R$ 150
• ROI: 133%

RECOMENDAÇÃO: Vale a pena investir.
```

---

## Como Funciona a Análise

1. Você faz uma pergunta em português simples
2. A IA interpreta o que você quer saber
3. Decide quais ferramentas usar para responder
4. Consulta banco de dados histórico
5. Calcula estatísticas e correlações necessárias
6. Compara períodos quando relevante
7. Identifica padrões e anomalias
8. Gera visualizações se necessário
9. Monta resposta com:
   - Contexto do problema
   - Dados de suporte
   - Insights identificados
   - Recomendações priorizadas

Toda a análise acontece em segundos.

---

## Perguntas de Follow-up

Depois de receber uma resposta, você pode continuar a conversa:

**Exemplo:**

Pergunta inicial: "Por que no-show subiu?"

Resposta: (análise completa)

Follow-up possível:
- "Mostre dados de no-show dos últimos 6 meses"
- "Como implementar lembretes mais efetivos?"
- "Qual seria o impacto de mudar todos horários para manhã?"
- "Me dê lista dos 20 candidatos aprovados para reativar"

O chat mantém contexto da conversa. A IA entende que você está se referindo ao assunto anterior.

---

## Frequência do Modo Proativo

O Agente Especialista roda automaticamente:
- Todo dia às 8h da manhã
- Sempre que uma métrica ultrapassa threshold crítico

Você abre o dashboard e vê os insights detectados nas últimas 24 horas.

---

## Acesso

O chat está sempre disponível no dashboard. Botão flutuante visível em todas as páginas. Clica e o chat abre.

Histórico de conversas fica salvo por sessão. Você pode exportar análises em PDF ou texto.
