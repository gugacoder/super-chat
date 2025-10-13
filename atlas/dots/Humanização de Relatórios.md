---
up: [Dores e Soluções]
related: [Plataforma de Gestão para o CiaPrime]
tags: [solução, relatórios, ia, nlp, qualidade, gpt-4]
name: "Humanização de Relatórios"
description: "Sistema de IA para humanizar, corrigir e personalizar relatórios diários de cuidadores enviados às famílias"
created_at: "2025-10-13"
modified_at: "2025-10-13"
---

# Humanização de Relatórios

Detalhamento de [[Dores e Soluções]].

## Visão Geral

Sistema de reescrita inteligente que intercepta relatórios gerados pelo PrimeCare e os transforma com IA antes de enviá-los às famílias. Atua como um "filtro inteligente" que pega textos mecânicos e com erros de português dos cuidadores e reescreve em linguagem profissional, calorosa e personalizada.

O sistema gera **dois formatos complementares** enviados juntos: uma mensagem humanizada (WhatsApp/Email) e um PDF técnico para arquivo. Um segundo agente valida a qualidade antes do envio, garantindo acurácia e completude.

**Volume:** 300 relatórios/dia (150 cuidadores × 2 turnos) = 9.000 relatórios/mês

---

## Processo Otimizado

```
PrimeCare gera relatório original (cuidador preencheu)
    ↓
[AGENTE 1 - GERADOR]
Reescreve com IA → Mensagem humanizada + PDF técnico
    ↓
[AGENTE 2 - VALIDADOR]
Valida qualidade (acurácia, tom, completude)
    ↓
    ├─ ✅ APROVADO → Envia (WhatsApp/Email conforme preferência da família)
    │
    └─ ❌ REPROVADO → Estratégia Híbrida:
        ↓
        [1ª TENTATIVA] Retry automático com feedback (até 2x)
        ↓
        [2ª TENTATIVA] Notifica Raquel via WhatsApp + dashboard
            "⚠️ Relatório de [Assistido] precisa de atenção"
        ↓
        ├─ Raquel revisa em 30 min → Envia versão revisada
        └─ Não revisado em 30 min → Envia original + disclaimer
            (família não pode ficar sem relatório)
```

---

## Arquitetura: Dois Agentes

### Agente 1: Gerador (Reescritor)

**Entrada:** Relatório original do PrimeCare (texto mecânico do cuidador)

**Processamento:**
1. Analisa conteúdo do relatório original
2. Busca contexto adicional:
   - Histórico recente do assistido
   - Preferências e rotinas
   - Relatórios anteriores (para manter coerência)
3. Gera **dois formatos**:
   - **Versão humanizada** (mensagem)
   - **Versão técnica** (PDF estruturado)

**Características do template flexível:**
- Estrutura base consistente, mas com liberdade criativa
- Varia vocabulário (evita repetição dia após dia)
- Adapta tom ao perfil da família
- Destaca informações importantes
- Mantém calor humano + profissionalismo

**Saída:** Dois arquivos prontos para validação

---

### Agente 2: Validador

**Entrada:** Mensagem humanizada + PDF técnico do Agente 1

**Função:** Garantir qualidade antes do envio

**Critérios de aprovação:**

✅ **APROVAR se:**
1. **Completude:** Todas as informações do relatório original estão presentes
2. **Acurácia:** Nenhuma informação inventada (zero alucinação)
3. **Tom adequado:** Profissional mas caloroso
4. **Português correto:** Zero erros gramaticais
5. **Coerência:** Narrativa faz sentido temporalmente e logicamente
6. **Segurança:** Não expõe dados sensíveis inadequadamente

❌ **REPROVAR se:**
1. Omitiu informação crítica (medicação, alimentação, estado)
2. Inventou informações não presentes no original
3. Tom inadequado (muito frio OU muito informal)
4. Erros graves de português
5. Incoerência temporal/lógica
6. Exposição indevida de informações sensíveis

**Feedback estruturado ao Agente 1:**
```json
{
  "aprovado": false,
  "motivo": "Omitiu administração de medicação às 14h",
  "sugestao": "Incluir parágrafo sobre medicação entre alimentação e atividades",
  "severidade": "alta"
}
```

---

## Relatório Duplo: Humanizado + Técnico

### 1. Versão Humanizada (Mensagem)

**Formato:** Texto em mensagem de WhatsApp/Email
**Tom:** Acolhedor, caloroso, narrativo
**Objetivo:** Família se sentir tranquila e próxima

**Exemplo:**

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
- Personalização (menciona preferências do assistido)
- Tom afetuoso mas profissional

---

### 2. Versão Técnica (PDF Anexo)

**Formato:** PDF estruturado e formatado
**Tom:** Profissional, objetivo, clínico
**Objetivo:** Registro formal para arquivo/médico

**Exemplo:**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 REGISTRO TÉCNICO DE CUIDADOS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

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
│ ALIMENTAÇÃO: Adequada (est. 90% da refeição)
│ HIDRATAÇÃO: Normal (aprox. 1,5L)
│ HUMOR: Estável, colaborativo
│ MOBILIDADE: Deambulando com auxílio
│ SONO: Sem intercorrências relatadas
│ DOR: Não referida
└─────────────────────────────────────────

┌─────────────────────────────────────────
│ SINAIS VITAIS (quando aplicável)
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

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Cia Cuidadores | Relatório gerado em 12/10/2025 às 18:05
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Características:**
- Formatação estruturada e legível
- Campos padronizados
- Linguagem técnica
- Apto para prontuário médico
- Registro formal arquivável

---

## Estratégia Híbrida de Validação

### Fluxo Completo de Tratamento de Erros

```
Agente 2 reprova relatório
    ↓
[FASE 1 - Retry Automático]
├─ Tentativa 1: Agente 1 recebe feedback e regenera
├─ Tentativa 2: Se ainda reprovado, regenera novamente
└─ Resultado:
    ├─ ✅ Aprovado: Envia
    └─ ❌ Ainda reprovado: Vai para Fase 2

[FASE 2 - Intervenção Humana]
Sistema notifica Raquel IMEDIATAMENTE via WhatsApp:
    "⚠️ Relatório de [Nome do Assistido] precisa de atenção urgente"
    [Link para dashboard de revisão]
    ↓
    Timer: 30 minutos
    ↓
    ├─ Raquel revisa e aprova/edita: Envia versão revisada
    └─ Timeout (30 min): Vai para Fase 3

[FASE 3 - Fallback]
Envia relatório ORIGINAL do PrimeCare com disclaimer:

"📋 Relatório do Cuidador - [Nome do Assistido]

[conteúdo original registrado pelo guardião]

ℹ️ Nota: Este relatório foi enviado no formato original
registrado pelo cuidador. Para esclarecimentos, estamos
à disposição.

Cia Cuidadores"
```

**Justificativa da estratégia:**
- **Fase 1:** Resolve 94%+ dos casos automaticamente
- **Fase 2:** Garante qualidade humana quando necessário
- **Fase 3:** Família NUNCA fica sem relatório (prioridade)

---

## Envio Multi-Canal

### Configuração por Família

Cada família escolhe seu canal preferido:

**Opção 1: WhatsApp (principal)**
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
- Plantão 24h: 12h e 20h (2 relatórios)

---

## Template Flexível com Liberdade para IA

### Estrutura Base (Consistência)

```
[Saudação personalizada ao horário]
↓
[Parágrafo sobre estado geral do dia]
↓
[Detalhes sobre alimentação]
↓
[Detalhes sobre medicação]
↓
[Atividades e lazer]
↓
[Estado atual + despedida]
↓
[Assinatura do cuidador]
```

### Liberdade Criativa (Variação)

**A IA pode:**
- Variar vocabulário (não repete palavras do dia anterior)
- Adaptar tom ao contexto do dia (tranquilo vs. especial vs. alerta)
- Reordenar seções quando fizer mais sentido
- Adicionar/remover seções conforme relevância
- Usar metáforas e comparações quando apropriado

**Exemplos de variação contextual:**

**Dia normal:**
> "Dona Maria teve um dia tranquilo e agradável..."

**Dia especial:**
> "Hoje foi um dia especial para a Dona Maria! Ela recebeu a visita da neta e ficou radiante..."

**Dia com alerta (mas sem gravidade):**
> "A Dona Maria está bem, mas quero compartilhar uma observação: ela demonstrou menos apetite no almoço..."

**Dia com intercorrência:**
> "Família, preciso relatar algo importante: a Dona Maria relatou dor no joelho durante a mobilização. Aplicamos compressa e ela melhorou..."

---

## Diferenciais da Solução

### Antes (Situação Atual)

❌ **Qualidade:**
- Relatórios mecânicos: "paciente almoçou bem tomou remedio assistiu tv"
- Erros de português em 70%+ dos relatórios
- Texto frio e impessoal
- Sem contexto ou personalização

❌ **Operação:**
- 300 relatórios/dia impossíveis de revisar
- Raquel gasta 5h/semana respondendo dúvidas
- 15% das famílias reclamam da comunicação
- Tempo mal investido: 750h/mês em redação manual

❌ **Percepção:**
- Famílias questionam qualidade do cuidado
- Ligações pedindo esclarecimentos
- Risco reputacional alto
- Reclamações frequentes

---

### Depois (Com a Solução)

✅ **Qualidade:**
- Textos profissionais e humanizados
- Zero erros de português
- Personalização por assistido e família
- Contexto rico e detalhado

✅ **Operação:**
- 94%+ aprovados automaticamente
- Raquel revisa apenas 1-2% dos casos
- Tempo liberado: 375h/mês
- Reclamações reduzidas em 70%

✅ **Percepção:**
- Famílias satisfeitas (NPS 8+)
- Redução de 80% em ligações de esclarecimento
- Diferencial competitivo de mercado
- Documentação profissional arquivável

✅ **Inteligência:**
- Sistema aprende com feedback
- Detecta padrões críticos automaticamente
- Alertas proativos para gestão
- Dados estruturados para análise

---

## Métricas e Monitoramento (Dashboard)

### Visão em Tempo Real

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 RELATÓRIOS - 12 DE OUTUBRO DE 2025
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STATUS DO DIA
├─ ✅ Enviados: 285 de 300
├─ 🔄 Processando: 12
├─ ⚠️ Aguardando revisão: 3
└─ ❌ Fallback (original enviado): 0

QUALIDADE DA IA
├─ Aprovados 1ª tentativa: 94%
├─ Aprovados 2ª tentativa: 5%
└─ Revisão humana necessária: 1%

PERFORMANCE
├─ Tempo médio de processamento: 8 seg
├─ Taxa de leitura (WhatsApp): 96%
└─ Satisfação das famílias: 8.7/10

ALERTAS DETECTADOS HOJE
├─ 🟡 Média prioridade: 2
│   • Sr. José - Apetite reduzido (2º dia)
│   • Dona Ana - Sono agitado
└─ 🔴 Alta prioridade: 1
    • Sr. Paulo - Recusou medicação

PRÓXIMOS ENVIOS
├─ 18h00 - 145 relatórios (turno tarde)
└─ 20h00 - 23 relatórios (plantão 24h)
```

### Alertas Inteligentes

O sistema identifica automaticamente:
- **Mudanças de padrão** (ex: assistido que sempre come bem recusa 2 refeições)
- **Menções a dor** ou desconforto
- **Problemas com medicação** (recusa, esquecimento)
- **Quedas ou acidentes**
- **Alterações comportamentais**

**Notificação imediata para Raquel:**
```
⚠️ ALERTA MÉDIO - Dona Maria Silva

Padrão identificado: Recusou 2 refeições consecutivas
Contexto: Nos últimos 7 dias, alimentação estava normal
Última ocorrência similar: Há 3 meses (resultou em gripe)

Ação sugerida: Contatar família e monitorar temperatura
Cuidador: João Silva
```

---

## Resultados Esperados

| Métrica | Antes | Depois | Melhoria |
|---------|-------|--------|----------|
| Tempo por relatório | 5-8 min | 2-3 min | **-50%** |
| Erros de português | ~70% | <1% | **-95%** |
| Reclamações | 15%/mês | 4%/mês | **-70%** |
| Tempo liberado | - | 375h/mês | - |
| NPS famílias | 5-6 | 8+ | **+40%** |
| Taxa de aprovação IA | - | 94% | - |
| Tempo de processamento | - | 8 seg | - |
| Ligações de esclarecimento | 100% | 20% | **-80%** |

---

## Custos e ROI

**Investimento:**
- Setup: R$ 1.200 (uma vez)
- Operacional: R$ 280/mês (API OpenAI GPT-4)

**Retorno:**
- Economia de tempo: 375h/mês × R$ 15/h = R$ 5.625/mês
- Retenção de clientes: 2-3 clientes/ano = R$ 24k-36k/ano
- Redução de retrabalho: 4h/semana Raquel = R$ 960/mês

**Payback:** 1-2 meses

---

## Implementação

### Fase 1 - Setup (2 semanas)
- Configurar orquestrador (n8n)
- Criar prompts GPT-4 (Agente 1 e 2)
- Integração com PrimeCare
- Setup WhatsApp Business API
- Criar templates de PDF

### Fase 2 - MVP (3 semanas)
- Sistema de dois agentes funcionando
- Estratégia híbrida de validação
- Envio automático (WhatsApp + Email)
- Dashboard básico de monitoramento
- **Piloto com 15-20 assistidos**

### Fase 3 - Produção (2 semanas)
- Escalar para 186 assistidos
- Sistema de feedback das famílias
- Alertas inteligentes completos
- Relatórios semanais automatizados
- Treinamento da equipe

---

**Última atualização:** 2025-10-13
**Status:** Em planejamento
