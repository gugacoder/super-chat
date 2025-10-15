# Humanização de Relatórios

## O Problema

300 relatórios por dia enviados às famílias. 150 cuidadores multiplicado por 2 turnos. Mais de 70% têm erros de português e texto mecânico. 15% das famílias reclamam da comunicação. Responsável gasta 5 horas por semana respondendo dúvidas sobre relatórios. Impossível revisar 300 relatórios manualmente todo dia.

---

## Como a Solução Funciona

Sistema intercepta relatórios do PrimeCare e reescreve com IA antes de enviar às famílias. Transforma texto mecânico em linguagem profissional e calorosa. Gera dois formatos: mensagem humanizada e PDF técnico. Um segundo agente valida a qualidade antes do envio.

---

## Arquitetura: Dois Agentes de IA

### Agente 1: Gerador

**O que faz:**

1. Recebe o relatório original do cuidador
2. Busca contexto adicional do assistido: histórico recente, preferências, relatórios anteriores
3. Gera dois formatos diferentes:
   - Mensagem humanizada para WhatsApp ou Email
   - PDF técnico estruturado para arquivo

**Template flexível:**

Tem estrutura base consistente mas com liberdade criativa. A IA varia vocabulário para evitar repetição. Adapta tom ao contexto do dia. Pode reordenar seções quando fizer mais sentido. Personaliza conforme perfil da família.

### Agente 2: Validador

**O que faz:**

Verifica qualidade antes do envio. Garante que o relatório reescrito está correto.

**Critérios de aprovação:**

✅ Todas as informações do original estão presentes
✅ Nenhuma informação inventada
✅ Tom adequado: profissional mas caloroso
✅ Zero erros de português
✅ Narrativa coerente temporalmente e logicamente
✅ Não expõe dados sensíveis inadequadamente

**Se reprovar:**

Fornece feedback estruturado ao Agente 1 indicando o problema e como corrigir.

Exemplo:
```
Motivo: Omitiu administração de medicação às 14h
Sugestão: Incluir parágrafo sobre medicação entre alimentação e atividades
Severidade: Alta
```

---

## Estratégia Híbrida em 3 Fases

### Fase 1: Retry Automático

Se o Agente 2 reprovar o relatório:

**Tentativa 1:** Agente 1 recebe o feedback e regenera o relatório
**Tentativa 2:** Se ainda for reprovado, tenta novamente

Resolve cerca de 94% dos casos automaticamente.

### Fase 2: Intervenção Humana

Se ainda assim for reprovado após 2 tentativas:

Sistema notifica o responsável imediatamente via WhatsApp:

```
⚠️ Relatório de Dona Maria Silva precisa de atenção urgente

Motivo: Omitiu administração de medicação
[Link para dashboard de revisão]

Tempo para fallback: 28 minutos
```

O responsável tem 30 minutos para revisar e aprovar ou editar o relatório.

### Fase 3: Fallback

Se não for revisado em 30 minutos:

Sistema envia o PDF técnico acompanhado de mensagem padrão:

```
Boa tarde, família!

Segue o relatório técnico de cuidados da Dona Maria Silva
referente ao dia de hoje.

Qualquer dúvida, estamos à disposição.

Com carinho,
Cia Cuidadores

📎 Anexo: PDF técnico estruturado gerado pelo Agente 1
```

**Princípio:** Família nunca fica sem relatório.

---

## Os Dois Formatos Gerados

### Formato 1: Mensagem Humanizada

**Para:** WhatsApp ou Email
**Tom:** Acolhedor, caloroso, narrativo
**Objetivo:** Família se sentir tranquila e próxima

**Exemplo de entrada:**

```
paciente almoçou bem tomou remedio assistiu tv
```

**Exemplo de saída:**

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

**Características:**
- Linguagem natural e fluida
- Detalhes que demonstram atenção
- Personalização: menciona preferências do assistido
- Tom afetuoso mas profissional

---

### Formato 2: PDF Técnico

**Para:** Anexo para arquivo ou médico
**Tom:** Profissional, objetivo, clínico
**Objetivo:** Registro formal

**Exemplo:**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 REGISTRO TÉCNICO DE CUIDADOS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Data: 12 de outubro de 2025
Paciente: Maria da Silva Santos
Cuidador: João Oliveira
Turno: Diurno (07h - 19h)

┌─────────────────────────────────────────
│ ATIVIDADES REALIZADAS
├─────────────────────────────────────────
│ ✓ Higiene completa às 08h30
│ ✓ Administração de medicamentos às 14h
│   • Losartana 50mg
│   • Metformina 850mg
│ ✓ Mobilização e exercícios passivos
│ ✓ Acompanhamento de atividades de lazer
└─────────────────────────────────────────

┌─────────────────────────────────────────
│ AVALIAÇÃO CLÍNICA
├─────────────────────────────────────────
│ ALIMENTAÇÃO: Adequada (90%)
│ HIDRATAÇÃO: Normal (1,5L)
│ HUMOR: Estável, colaborativo
│ MOBILIDADE: Deambulando com auxílio
│ SONO: Sem intercorrências
│ DOR: Não referida
└─────────────────────────────────────────

┌─────────────────────────────────────────
│ SINAIS VITAIS
├─────────────────────────────────────────
│ PA: 120/80 mmHg
│ Glicemia: 110 mg/dL (pré-almoço)
└─────────────────────────────────────────

┌─────────────────────────────────────────
│ OBSERVAÇÕES
├─────────────────────────────────────────
│ Paciente demonstrou boa adesão às
│ atividades propostas. Mantém padrão
│ alimentar satisfatório. Sem
│ intercorrências no período.
└─────────────────────────────────────────

⚠️ ALERTAS: Nenhum

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Cia Cuidadores | Gerado em 12/10/2025 às 18:05
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Características:**
- Formatação estruturada e legível
- Campos padronizados
- Linguagem técnica
- Apto para prontuário médico
- Registro formal arquivável

---

## Variação Contextual

A IA adapta o tom conforme o contexto do dia.

**Dia normal:**
```
Dona Maria teve um dia tranquilo e agradável...
```

**Dia especial:**
```
Hoje foi um dia especial para a Dona Maria! Ela recebeu a visita
da neta e ficou radiante...
```

**Dia com observação:**
```
A Dona Maria está bem, mas quero compartilhar uma observação:
ela demonstrou menos apetite no almoço...
```

**Dia com intercorrência:**
```
Família, preciso relatar algo importante: a Dona Maria relatou dor
no joelho durante a mobilização. Aplicamos compressa e ela melhorou...
```

---

## Envio Multi-Canal

Cada família escolhe seu canal preferido:

**Opção 1: WhatsApp**
- Mensagem humanizada no texto
- PDF técnico como anexo
- Confirmação de leitura

**Opção 2: Email**
- Mensagem humanizada no corpo do email
- PDF técnico anexado
- Formatação HTML elegante

**Opção 3: Ambos**
- WhatsApp para leitura rápida
- Email para arquivo

**Horários padrão:**
- Turno manhã: 12h-13h
- Turno tarde/noite: 18h-19h
- Plantão 24h: 12h e 20h (dois relatórios)

---

## Alertas Inteligentes

O sistema identifica automaticamente padrões críticos:

**Mudanças de comportamento:**
- Assistido que sempre come bem recusa 2 refeições consecutivas
- Alteração no padrão de sono
- Mudança comportamental significativa

**Eventos importantes:**
- Menções a dor ou desconforto
- Problemas com medicação: recusa ou esquecimento
- Quedas ou acidentes
- Sinais vitais fora do normal

**Notificação imediata:**

```
⚠️ ALERTA MÉDIO - Dona Maria Silva

Padrão identificado: Recusou 2 refeições consecutivas

Contexto: Nos últimos 7 dias, alimentação estava normal
Última ocorrência similar: Há 3 meses

Ação sugerida: Contatar família e monitorar temperatura
Cuidador: João Silva
```

---

## Fluxo Completo

```
1. PrimeCare gera relatório original com texto do cuidador
2. Agente 1 reescreve: mensagem humanizada + PDF técnico
3. Agente 2 valida qualidade
4. Se aprovado: envia imediatamente
5. Se reprovado:
   - Tentativa 1: Agente 1 regenera com feedback
   - Tentativa 2: Tenta novamente se necessário
   - Se ainda reprovado: notifica responsável
   - Responsável tem 30 minutos para revisar
   - Se não revisar: envia PDF técnico com mensagem padrão
6. Sistema detecta alertas automaticamente
7. Notifica responsável se houver padrão crítico
```
