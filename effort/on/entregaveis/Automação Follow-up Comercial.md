# Automação Follow-up Comercial

## O que é

Sistema de CRM conversacional que captura automaticamente leads comerciais via WhatsApp/site, qualifica através de perguntas inteligentes, nutre com sequências personalizadas de follow-up e agenda visitas/propostas, eliminando a perda de oportunidades por falta de tempo da equipe.

## Como funciona

### 1. Captura Automática de Leads

Sistema detecta e registra automaticamente todas as formas de contato:

#### 1.1. Via WhatsApp (Principal canal)

**Cenário 1: Cliente potencial entra em contato**

```
Família: "Oi, preciso contratar cuidador para meu pai"

Bot: "Olá! Prazer em conhecer você! Com quem estou falando?"

Família: "Maria Silva"

Bot: "Oi Maria! Vou te ajudar a encontrar o melhor cuidador
     para seu pai. Posso fazer algumas perguntas rápidas?"

Família: "Pode"

Bot: "Perfeito! Vamos lá:

     1️⃣ Qual o nome do seu pai?
     2️⃣ Quantos anos ele tem?
     3️⃣ Ele precisa de que tipo de cuidado?
        • Acompanhamento simples
        • Cuidados com Alzheimer
        • Paciente acamado
        • Pós-cirúrgico
        • Outro

     Pode responder uma por vez 😊"
```

**Sistema registra automaticamente no PrimeCare:**
```json
{
  "lead": {
    "nome": "Maria Silva",
    "telefone": "+5532999999999",
    "canal": "whatsapp",
    "data_contato": "2025-10-12 14:35:00",
    "status": "novo",
    "interessado_em": "contratar_cuidador",
    "necessidade": {
      "paciente_nome": "Sr. João Silva",
      "paciente_idade": null,
      "tipo_cuidado": null,
      "urgencia": null
    }
  }
}
```

#### 1.2. Via Formulário Web

**Formulário em ciacuidadores.com.br:**
```html
┌─────────────────────────────────────────────────┐
│ 🏥 SOLICITE UMA PROPOSTA                        │
├─────────────────────────────────────────────────┤
│                                                  │
│ Seu nome: [________________]                    │
│ Telefone:  [(__)_____-____]                     │
│ WhatsApp: [x] Mesmo número                      │
│                                                  │
│ Quem precisa de cuidados?                       │
│ ○ Pai/Mãe  ○ Avô/Avó  ○ Cônjuge  ○ Outro      │
│                                                  │
│ Idade aproximada: [___] anos                    │
│                                                  │
│ Que tipo de cuidado?                            │
│ ☐ Alzheimer      ☐ Mobilidade reduzida         │
│ ☐ Acamado        ☐ Pós-cirúrgico               │
│ ☐ Diabetes       ☐ Acompanhamento simples      │
│                                                  │
│ Quando precisa? ○ Urgente  ○ Esta semana       │
│                 ○ Este mês  ○ Apenas informação │
│                                                  │
│          [Enviar Solicitação] ✉️               │
└─────────────────────────────────────────────────┘
```

**Ao enviar, sistema:**
1. Cria lead no PrimeCare via POST `/proposta/criar`
2. Envia WhatsApp imediato: "Oi Maria! Recebi sua solicitação. Vou te responder em alguns minutos!"
3. Notifica Raquel: "Novo lead: Maria Silva (Alzheimer, urgente)"

#### 1.3. Via Instagram/Facebook DM

**Quando alguém manda DM no Instagram:**
```
@cliente_insta: "Quanto custa cuidador 12h?"

Bot (resposta automática em 30 segundos):
"Oi! Obrigada pelo contato! 😊

Para te passar um valor exato, preciso entender melhor
sua necessidade. Pode me passar seu WhatsApp?
Vou te chamar lá e fazer uma proposta personalizada!"

[Sistema registra lead + origem "Instagram"]
```

### 2. Qualificação Inteligente

Bot faz perguntas para entender necessidade e urgência:

#### 2.1. Perguntas de Qualificação

**Sequência estruturada:**

```
Bot: "1️⃣ Qual o nome do seu pai?"
Maria: "João Silva"

Bot: "2️⃣ Quantos anos o Sr. João tem?"
Maria: "82 anos"

Bot: "3️⃣ Ele tem alguma dessas condições? (pode marcar várias)
     1 - Alzheimer ou demência
     2 - Acamado ou mobilidade reduzida
     3 - Diabetes
     4 - Pós-cirúrgico
     5 - Nenhuma das anteriores"
Maria: "1 e 3"

Bot: "Entendi. Alzheimer e diabetes.

     4️⃣ Que tipo de acompanhamento ele precisa?
     1 - Diarista (8h por dia)
     2 - Integral 12 horas (12x36)
     3 - Plantão 24 horas
     4 - Apenas algumas horas por semana
     5 - Não sei ainda"
Maria: "2"

Bot: "Perfeito! 12 horas é nosso serviço mais comum.

     5️⃣ Para quando você precisa?
     1 - É URGENTE (hoje ou amanhã)
     2 - Esta semana
     3 - Nas próximas 2-4 semanas
     4 - Ainda estou pesquisando"
Maria: "2"

Bot: "Ótimo! Vou preparar uma proposta para você.

     Última pergunta:
     6️⃣ Qual seu CEP? (para calcular distância)"
Maria: "36016-000"
```

**Sistema calcula score de qualificação:**
```
LEAD SCORE: 85/100 (QUENTE 🔥)

Urgência: Esta semana (+30 pontos)
Tipo de serviço: 12x36 (+25 pontos) [mais rentável]
Complexidade: Alzheimer+Diabetes (+15 pontos) [serviço especializado]
Localização: Centro JF (+10 pontos) [fácil cobertura]
Completude de informações: 100% (+5 pontos)

→ AÇÃO: Prioridade ALTA - Raquel deve ligar em até 2 horas
```

#### 2.2. Classificação Automática

**Sistema categoriza leads:**

```
🔥 QUENTE (80-100 pontos) - Ação em até 2h
   • Urgência alta + serviço definido + informações completas
   → Ação: Ligar imediatamente, proposta hoje

🟡 MORNO (50-79 pontos) - Ação em até 24h
   • Interesse claro mas sem urgência OU faltam informações
   → Ação: WhatsApp follow-up, proposta em 24h

❄️ FRIO (0-49 pontos) - Ação em até 7 dias
   • "Apenas pesquisando" OU informações vagas
   → Ação: Nurturing educacional, proposta quando aquecer
```

### 3. Follow-up Automatizado

Sistema envia sequências personalizadas baseadas no perfil:

#### 3.1. Lead Quente (Score 80-100)

**Sequência imediata:**

```
Minuto 0 (após qualificação):
"Obrigada Maria! Vou preparar uma proposta personalizada
para o Sr. João.

A Raquel (nossa coordenadora) vai te ligar em até 2 horas
para passar os detalhes. Tudo bem para você? ✅"

Hora +2 (se Raquel não ligou):
[Alerta para Raquel no sistema]
"⚠️ URGENTE: Lead Maria Silva esperando ligação há 2h"

Hora +4 (se ainda sem contato):
"Oi Maria! Ainda não consegui falar com a Raquel, mas
não quero te deixar esperando.

Posso já adiantar:
• Temos guardiões especializados em Alzheimer
• Início possível esta semana
• Valor 12x36: entre R$ 4.800 - R$ 5.500/mês

A Raquel vai te ligar ainda hoje com proposta exata. Ok?"

Dia +1 (se nenhum contato):
"Bom dia Maria! Conseguiu falar com a Raquel ontem?
Se não, me avisa que eu priorizo seu atendimento!
Não queremos te deixar sem resposta 😊"
```

#### 3.2. Lead Morno (Score 50-79)

**Sequência educacional:**

```
Minuto 0 (após qualificação):
"Obrigada pelas informações, Maria!

Vou preparar uma proposta e te envio ainda hoje.
Enquanto isso, que tal conhecer melhor nosso trabalho?

👉 [link: Depoimentos de famílias]
👉 [link: Como funciona o serviço]"

Hora +6:
"Oi Maria! Preparei uma proposta inicial para o Sr. João:

📋 PROPOSTA PRELIMINAR
Serviço: Cuidador 12x36 (diurno)
Especialidade: Alzheimer + Diabetes
Valor estimado: R$ 5.200/mês

Inclui:
✓ Guardião treinado e certificado
✓ Supervisão semanal
✓ Relatórios diários
✓ Substituição em caso de falta

Quer agendar uma visita para conversarmos pessoalmente?
Posso te ligar amanhã às 10h? 😊"

Dia +2 (se sem resposta):
"Oi Maria! Viu a proposta que enviei?
Ficou com alguma dúvida? Estou aqui para ajudar!"

Dia +5 (se sem resposta):
"Maria, tudo bem? Percebi que você não respondeu.

Se ainda está pesquisando, sem problema!
Quando quiser conversar, é só chamar 😊

Deixo aqui o contato da Raquel caso prefira ligar:
📞 (32) 3215-XXXX"
```

#### 3.3. Lead Frio (Score 0-49)

**Sequência de nutrição:**

```
Dia 0 (após qualificação):
"Obrigada pelo contato, Maria!

Vi que você ainda está pesquisando opções.
Sem pressa! Estou aqui quando precisar 😊

Enquanto isso, posso te enviar conteúdo útil sobre
cuidados com idosos?"

Dia +3 (se respondeu "sim"):
"📄 GUIA GRATUITO: Como escolher o cuidador ideal

Preparei um material especial:
👉 [PDF: 10 perguntas para fazer na entrevista]
👉 [Vídeo: O que observar nos primeiros dias]

Espero que ajude! Qualquer dúvida, estou aqui 💙"

Dia +7:
"Maria, como está o Sr. João?

Se ainda não decidiu sobre contratar cuidador,
tudo bem! Estou acompanhando.

Tem alguma dúvida específica que eu possa ajudar?"

Dia +14:
"Oi Maria! Lembrei de você hoje 😊

Nosso time preparou um webinar gratuito:
'Cuidados com idosos com Alzheimer em casa'

Dia 20/OUT às 19h - Inscrições abertas
👉 [link de inscrição]

Pode ser útil para você!"

Dia +30:
"Maria, faz um mês que conversamos!

Só passando para lembrar que estou aqui
se precisar de ajuda. Sem compromisso 💙

Forte abraço!"
```

### 4. Pipeline Visual (CRM Simplificado)

**Interface para Raquel visualizar todos os leads:**

```
┌────────────────────────────────────────────────────────────┐
│ 💼 PIPELINE COMERCIAL - 12 OUT 2025                       │
├────────────────────────────────────────────────────────────┤
│                                                             │
│ 🆕 NOVO (8)    →  📞 CONTATO (12)  →  💰 PROPOSTA (5)    │
│                                                             │
│ Maria Silva       João Costa          Ana Santos           │
│ Score: 85 🔥      Score: 72 🟡        R$ 5.200/mês         │
│ Urgente           Morno               Aguardando OK        │
│ [Ligar] 📞        [WhatsApp] 💬       [Fechar] ✅         │
│                                                             │
│ Pedro Lima        Julia Souza         Carlos Dias          │
│ Score: 78 🔥      Score: 68 🟡        R$ 8.500/mês         │
│ Esta semana       Pesquisando         Negociando           │
│ [Ligar] 📞        [Nutrir] 📧         [Follow-up] 💬      │
│                                                             │
│ [+] Adicionar lead manualmente                             │
└────────────────────────────────────────────────────────────┘

Conversão: 42% (Novo → Fechado)
Ticket médio: R$ 5.800/mês
Tempo médio ciclo: 8 dias
```

### 5. Agendamento Automático

**Bot agenda visitas/ligações:**

```
Bot: "Maria, a Raquel pode te ligar amanhã para conversar
     melhor. Que horário é melhor para você?

     1 - Manhã (9h-12h)
     2 - Tarde (14h-17h)
     3 - Noite (18h-20h)"

Maria: "2"

Bot: "Perfeito! A Raquel vai te ligar amanhã entre 14h-17h.

     Já vou agendar aqui no sistema dela ✅

     Se precisar remarcar, é só me avisar!"

[Sistema cria tarefa no calendário de Raquel]

📅 AMANHÃ 13/OUT
14:00 - Ligar para Maria Silva 📞
        Lead score: 85 (QUENTE)
        Precisa: Cuidador 12x36 Alzheimer
        Tel: (32) 99999-9999
        [Ver histórico completo]
```

### 6. Proposta Automática (Minuta)

**Sistema gera proposta preliminar em PDF:**

```
┌────────────────────────────────────────────────────────┐
│                                                         │
│           CIA CUIDADORES - PROPOSTA COMERCIAL          │
│                                                         │
├────────────────────────────────────────────────────────┤
│                                                         │
│ Cliente: Maria Silva                                   │
│ Assistido: Sr. João Silva (82 anos)                   │
│ Data: 12 de Outubro de 2025                           │
│                                                         │
│ NECESSIDADES IDENTIFICADAS:                            │
│ • Paciente com Alzheimer                              │
│ • Diabetes com uso de insulina                        │
│ • Acompanhamento integral 12 horas                    │
│ • Início previsto: Esta semana                        │
│                                                         │
│ SERVIÇO PROPOSTO:                                      │
│                                                         │
│ 🏥 Cuidador Especializado 12x36 (Diurno)             │
│                                                         │
│ Inclui:                                                │
│ ✓ Guardião certificado e especializado               │
│ ✓ Experiência comprovada em Alzheimer                │
│ ✓ Treinamento em administração de insulina           │
│ ✓ Supervisão quinzenal da coordenação                │
│ ✓ Relatórios diários para família                    │
│ ✓ Substituição garantida em caso de falta            │
│ ✓ Suporte 24/7 da Cia Cuidadores                     │
│                                                         │
│ INVESTIMENTO:                                          │
│                                                         │
│ Mensalidade: R$ 5.200,00                              │
│ Forma de pagamento: Boleto ou PIX                     │
│ Vencimento: Todo dia 05                               │
│                                                         │
│ PRÓXIMOS PASSOS:                                       │
│                                                         │
│ 1. Confirmar interesse                                │
│ 2. Visita técnica no domicílio (sem custo)           │
│ 3. Apresentação do guardião selecionado               │
│ 4. Assinatura do contrato                            │
│ 5. Início do serviço                                  │
│                                                         │
│ Validade: 15 dias                                      │
│                                                         │
│ Raquel Christine Menezes Pereira                       │
│ Coordenadora Geral                                     │
│ (32) 3215-XXXX | raquel@ciacuidadores.com.br         │
│                                                         │
└────────────────────────────────────────────────────────┘
```

**Sistema envia via WhatsApp:**
```
Bot: "Maria, preparei uma proposta preliminar para você!

📄 [proposta-maria-silva.pdf]

Dá uma olhada e me diz o que achou!
A Raquel vai te ligar amanhã para tirar dúvidas. 😊"
```

### 7. Fechamento e Pós-venda

**Quando lead aceita proposta:**

```
Bot detecta mensagem: "Ok, aceito a proposta!"

Sistema automaticamente:
1. Atualiza status: "novo" → "proposta_aceita"
2. Cria contrato no PrimeCare
3. Notifica Raquel: "🎉 Maria Silva aceitou! Preparar documentação"
4. Envia para Maria:

   "🎉 Que ótimo, Maria!

   Vou preparar a documentação e a Raquel vai te
   ligar hoje para combinar os próximos passos.

   Já podemos agendar:
   • Visita técnica no domicílio
   • Apresentação do guardião

   Em breve o Sr. João estará sendo cuidado! 💙"

5. Inicia sequência de onboarding...
```

### 8. Integração com PrimeCare

**Sincronização bidirecional:**

#### 8.1. Criação de Proposta

```python
# Quando lead qualificado é criado
POST /proposta/criar
{
  "nome": "Maria Silva",
  "whatsapp": "+5532999999999",
  "email": null,
  "tipo_servico": "12x36",
  "valor_estimado": 5200.00,
  "urgencia": "esta_semana",
  "origem": "whatsapp_bot",
  "observacoes": "Alzheimer + Diabetes, 82 anos",
  "score_qualificacao": 85,
  "data_primeiro_contato": "2025-10-12T14:35:00"
}
```

#### 8.2. Atualização de Status

```python
# Quando status muda (ex: proposta enviada)
PUT /proposta/{id}
{
  "status": "proposta_enviada",
  "data_proposta": "2025-10-12T16:20:00",
  "valor_proposta": 5200.00,
  "proposta_pdf_url": "https://..."
}
```

#### 8.3. Conversão em Contrato

```python
# Quando lead fecha
POST /contrato/criar
{
  "proposta_id": "uuid-proposta",
  "contratante_nome": "Maria Silva",
  "contratante_cpf": "...",
  "assistido_nome": "João Silva",
  "assistido_idade": 82,
  "valor_mensal": 5200.00,
  "data_inicio": "2025-10-15",
  "tipo_servico": "12x36"
}
```

### 9. Métricas e Relatórios

**Dashboard de vendas:**

```
┌─────────────────────────────────────────────────────────┐
│ 📊 MÉTRICAS COMERCIAIS - SETEMBRO 2025                 │
├─────────────────────────────────────────────────────────┤
│                                                          │
│ Leads captados: 45                                      │
│ Leads qualificados: 32 (71%)                            │
│ Propostas enviadas: 18 (56%)                            │
│ Contratos fechados: 8 (44%)                             │
│                                                          │
│ Taxa de conversão geral: 18% ✅ (meta: 15%)            │
│ Tempo médio até proposta: 6 horas (meta: 24h) ✅       │
│ Tempo médio de ciclo: 8 dias (meta: 10 dias) ✅        │
│ Ticket médio: R$ 5.800/mês                             │
│                                                          │
│ Receita gerada: R$ 46.400/mês                          │
│ Receita anual estimada: R$ 556.800                     │
│                                                          │
└─────────────────────────────────────────────────────────┘

📈 FUNIL DE CONVERSÃO

45 Leads
  ↓ -13 (não qualificados)
32 Qualificados
  ↓ -14 (sem interesse)
18 Propostas
  ↓ -10 (não fecharam)
8 Contratos ✅

💡 Insights:
• 71% dos leads são qualificados (bom filtro)
• Perda maior entre "proposta → contrato" (56% perdem)
  → Oportunidade: melhorar follow-up pós-proposta
```

### 10. Alertas e Notificações

**Sistema notifica Raquel em tempo real:**

#### 10.1. Lead Quente

```
📱 WHATSAPP RAQUEL - 14:35
🔥 LEAD QUENTE - Score 85

Maria Silva precisa cuidador 12x36
• Alzheimer + Diabetes
• Urgência: Esta semana
• Localização: Centro JF

[Ver Lead] [Ligar Agora] 📞
```

#### 10.2. Follow-up Pendente

```
📧 EMAIL RAQUEL - 9:00

⚠️ 3 LEADS AGUARDANDO FOLLOW-UP

1. João Costa (Score 72) - 24h sem resposta
2. Ana Santos (Score 68) - Proposta enviada há 3 dias
3. Pedro Lima (Score 58) - 7 dias sem contato

[Abrir CRM] [Ver Detalhes]
```

#### 10.3. Oportunidade Esfriando

```
📱 WHATSAPP RAQUEL - 18:00

❄️ ALERTA: Maria Silva está esfriando

Lead score caiu de 85 para 62 pontos
Motivo: 5 dias sem interação

Última mensagem dela: "Vou pensar e te retorno"

Sugestão: Ligar amanhã oferecendo desconto ou
          benefício para fechar ainda esta semana

[Ver Histórico] [Acionar Sequência]
```

## Problema que resolve

**Situação atual:**

**Falta de tempo para follow-up:**
- Raquel recebe 10-15 leads/semana mas só consegue atender 5-6
- 50% dos leads ficam sem resposta ou resposta tardia (>48h)
- Leads esquecem que entraram em contato ou contratam concorrente
- Perda estimada: 5-8 contratos/mês = R$ 30.000-45.000/mês em receita

**Processo manual e desorganizado:**
- Leads anotados em papel, planilha Excel ou "de cabeça"
- Sem histórico de conversas (quem é quem, o que prometeu)
- Retrabalho: família liga novamente e Raquel não lembra contexto
- Impossível saber quantos leads viraram contrato (sem métricas)

**Captação ineficiente:**
- Instagram/Facebook: leads chegam mas ficam sem resposta
- Formulário web: dados entram mas ninguém processa
- WhatsApp: misturado com conversas pessoais e de candidatos
- Oportunidades perdidas por desorganização, não por falta de demanda

**Falta de nutrição de leads:**
- Lead "frio" é abandonado (mas poderia converter em 2-4 semanas)
- Sem estratégia para educar famílias ainda em dúvida
- Concorrência pega leads que Cia Cuidadores gerou mas não nutriu

**Dados de referência:**
- 1.276 propostas registradas no PrimeCare (histórico total)
- Conversão estimada atual: 10-12% (baixa para o setor)
- Tempo médio de resposta: 24-72 horas (concorrência: <4 horas)
- Taxa de abandono: 50%+ dos leads sem resposta adequada

## Resultado esperado

**Velocidade de resposta:**

- **Resposta inicial:** De 24-72h para <5 minutos (100% dos leads)
- **Qualificação completa:** De manual para automática em 10 minutos
- **Proposta enviada:** De 48h para 6 horas (redução de 87%)
- **Disponibilidade:** 24/7 (antes: só horário comercial)

**Taxa de conversão:**

- **Leads qualificados:** De 50% para 75%+ (melhor filtro)
- **Proposta → Contrato:** De 25% para 45% (follow-up eficiente)
- **Conversão geral:** De 10-12% para 30%+ (3x melhoria)
- **Recuperação de leads frios:** 15% dos "perdidos" voltam a converter

**Organização e controle:**

- **100% dos leads registrados** automaticamente (zero perda por esquecimento)
- **Histórico completo** de cada conversa acessível instantaneamente
- **Métricas em tempo real:** Funil, conversão, tempo de ciclo, ticket médio
- **Priorização automática:** Score identifica quem precisa de atenção urgente

**Tempo liberado:**

- **Raquel:** 8h/semana liberadas (antes gastava em follow-up manual)
- **Equipe:** Foca em ligações de alto valor (leads quentes), bot cuida do resto
- **Escalabilidade:** Capacidade de processar 50 leads/semana (antes: 15)

**ROI financeiro:**

**Aumento de receita (principal ganho):**
- Leads/mês atual: 60 (15/semana × 4)
- Conversão atual: 10% = 6 contratos/mês
- Ticket médio: R$ 5.800/mês
- **Receita atual: R$ 34.800/mês**

Com automação:
- Leads/mês: 80 (20/semana × 4) [mais captação]
- Conversão: 30% = 24 contratos/mês
- Ticket médio: R$ 5.800/mês
- **Receita nova: R$ 139.200/mês**

**Aumento: R$ 104.400/mês = R$ 1.252.800/ano** 🎯

**Economia de tempo:**
- 8h/semana Raquel × R$ 80/h × 4 semanas = R$ 2.560/mês
- **Total economizado: R$ 2.560/mês**

**Investimento estimado:**
- Setup: R$ 800 (desenvolvimento do bot + CRM)
- Mensalidade: R$ 100 (WhatsApp API + servidor)

**Payback: 8 dias** (!!) (R$ 800 ÷ R$ 104.400/mês × 30 dias)

**ROI 12 meses:**
- Investimento: R$ 800 + (R$ 100 × 12) = R$ 2.000
- Retorno: R$ 1.252.800 (aumento de receita)
- **ROI: 62.540%** (retorno de 626x o investimento) 🚀

**Intangíveis (não monetizados):**

- **Profissionalização:** Processo comercial organizado e previsível
- **Escalabilidade:** Pode crescer sem aumentar equipe comercial
- **Reputação:** Resposta rápida impressiona famílias (vs concorrência)
- **Dados estratégicos:** Saber de onde vêm os melhores leads
- **Paz de espírito:** Nenhum lead "cai no esquecimento"

---

**Nota técnica:** Esta automação é classificada como **Quick Win** (Impacto Médio, Esforço Baixo) e é a **6ª prioridade** na Fase 2 do roadmap (pode ser antecipada para Fase 1 se orçamento permitir, dado ROI altíssimo).

**Dependências técnicas:**
- WhatsApp Business API (já necessário para outras automações)
- Integração com PrimeCare: `/proposta/acessar/todos` (GET - ler) e `/proposta/criar` (POST - criar) ✅
- CRM simplificado (pode ser Google Sheets temporariamente ou Notion)
- Sistema de envio de emails/PDF (para propostas)
