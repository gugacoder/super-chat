# Home - Site de Apresentação

---

## CABEÇALHO

**Cia Cuidadores** | Sua história tem valor

Menu: [Home](#) | [Soluções](#solucoes) | [Roadmap](#roadmap)

---

## HERO

# Automação Inteligente para Home Care

8 soluções de IA integradas ao PrimeCare que automatizam recrutamento, operação e comunicação.

**Cia Cuidadores** | 13 anos | 150 colaboradores | Juiz de Fora/MG

**Sistema atual:** PrimeCare (ciaprimecare.com.br)

**Implementação:** 3 fases em 12 meses

| Fase 1 (meses 1-2) | Fase 2 (meses 3-6) | Fase 3 (meses 7-12) |
|--------------------|-------------------|---------------------|
| Quick Wins | Otimização | Expansão |
| 4 soluções | 4 soluções | Consolidação |

[Ver Soluções ↓](#solucoes)

---

## COMO IMPLEMENTAMOS IA?

Estamos propondo que a implementação da IA na Cia Cuidadores seja feita em três níveis: **Processos**, **Assistentes** e **Agentes**.

**Processos** são mapeamentos da realidade operacional do negócio — como o recrutamento funciona hoje, como os relatórios são gerados, como candidatos são alocados. Eles servem de base para identificar onde a IA pode agregar valor.

**Assistentes** são sistemas que agem mediante instrução. Um chat que responde perguntas sobre dados, uma interface que busca candidatos, uma ferramenta que sugere ações. Eles amplificam a capacidade da equipe, mas sempre dependem de um comando humano para agir.

**Agentes** são sistemas autônomos que rodam sozinhos, disparados por horário ou por eventos do sistema. Eles executam tarefas repetitivas com consistência e velocidade — reescrever relatórios, enviar lembretes personalizados, analisar entrevistas gravadas.

As 8 soluções que apresentamos a seguir combinam assistentes e agentes, sempre fundamentadas no mapeamento dos processos reais da Cia Cuidadores.

---

## BLOCO 1: Recrutamento Automatizado

### O Problema

35 candidatos se cadastram por dia. Nenhum recebe resposta imediata. A equipe gasta 8-10 horas por semana fazendo triagem manual e enviando mensagens. A taxa de falta (no-show) em entrevistas é alta. A meta crítica de ter um cuidador alocado em 48 horas frequentemente não é cumprida.

### A Solução

Bot no WhatsApp integrado com IA que automatiza toda a jornada do candidato.

**Como funciona:**

1. Candidato preenche formulário → Sistema envia mensagem no WhatsApp em menos de 5 minutos
2. IA valida os dados (telefone, CEP, campos obrigatórios) → Se houver erro, solicita correção
3. IA analisa o currículo e calcula score de confiança (0-100%)
   - Score ≥80%: Convoca automaticamente
   - Score <80%: Time revisa manualmente
4. IA negocia horário de entrevista com o candidato (oferece opções A/B/C)
5. Sistema envia confirmação com instruções detalhadas (endereço, documentos, duração)
6. Envia 4 lembretes: 24h antes (com confirmação obrigatória), 1h antes, 15min antes, hora exata
7. Se candidato não comparece: IA inicia reagendamento automático (3 tentativas em 1h, 24h e 72h)

**Score de Confiança:**
```
Experiência em cuidados      30%
Completude do currículo       25%
Habilidades técnicas          20%
Localização viável            15%
Coerência de dados            10%
```

**Resultados:**

| Métrica | Antes | Depois |
|---------|-------|--------|
| Taxa de no-show | ~40% | 12-15% |
| Resposta ao candidato | Horas/dias | <5 min |
| Tempo da equipe em triagem | 8-10h/semana | 1-2h/semana |
| Taxa conversão currículo→entrevista | 23% | 35%+ |

**Depende de:**
- API PrimeCare: `/api/curriculos`, `/api/entrevistas`
- WhatsApp Business API
- OpenAI GPT-4

---

## BLOCO 2: Memória de Entrevista

### O Problema

Informações valiosas da entrevista se perdem. O entrevistador confia na memória. Depois de 10 entrevistas no mesmo dia, é difícil lembrar detalhes específicos de cada candidato. Impossível recuperar informações meses depois para reavaliação. Nenhum registro estruturado de soft skills ou comportamento.

### A Solução

Sistema que grava, transcreve e analisa automaticamente entrevistas usando IA.

**Como funciona:**

**Antes da entrevista:**
Bot solicita autorização para gravar via WhatsApp. Candidato responde SIM ou NÃO. Se autorizar, sistema ativa gravação.

**Durante a entrevista:**
Google Meet grava automaticamente. Entrevistador foca 100% na conversa (não precisa anotar).

**Depois da entrevista (15-30 minutos):**
1. Transcrição automática do áudio
2. IA analisa e extrai dados estruturados
3. Sistema salva no perfil do candidato no PrimeCare
4. Equipe recebe notificação: "Resumo pronto!"

**8 categorias capturadas:**

| Categoria | O que captura |
|-----------|---------------|
| Experiência | Anos de carreira, tipos de casos atendidos |
| Soft Skills | Empatia, paciência, comunicação, proatividade |
| Disponibilidade Real | Horários, restrições, flexibilidade |
| Motivação | Por que escolheu ser cuidador, expectativas |
| Formação | Cursos, certificados, escolaridade |
| Histórico Profissional | Empregos anteriores, referências, motivos de saída |
| Red Flags | Conflitos frequentes, limitações físicas, sinais de despreparo |
| Green Flags | Casos de sucesso, empatia genuína, certificações atualizadas |

**Resultados:**

| Métrica | Antes | Depois |
|---------|-------|--------|
| Informações registradas | 30-40% | 100% |
| Tempo do entrevistador anotando | 40% da entrevista | 0% |
| Reentrevistas por falta de informação | 15-20/mês | 0-2/mês |

**Depende de:**
- Integração Google Meet
- OpenAI Whisper (transcrição)
- Qdrant (busca vetorial)
- Storage seguro com LGPD

---

## BLOCO 3: Dashboard Analítico

### O Problema

A operação acontece no escuro. Não há métricas consolidadas. Impossível identificar gargalos no processo seletivo. Decisões são baseadas em intuição, não em dados. Não há como medir se ações estão funcionando.

### A Solução

Dashboard web com 10 indicadores críticos, atualizado automaticamente a cada 6 horas.

**Indicadores:**

**1. Funil de Recrutamento**
```
Currículos: 4.487 ────┐
                       ├─ 23% converteram
Entrevistas: 1.047 ───┤
                       ├─ 16% converteram
Contratações: 167 ────┘

Taxa final: 3.7%
```

**2. Tempo Médio de Contratação**
```
Atual: 6.2 dias
Meta: 2 dias (48h)
Status: 54% acima da meta
```

**3. Taxa de No-Show**
```
Esta semana: 28%
Meta: <18%
Status: ACIMA DA META
Detalhes: 28 entrevistas, 8 faltas
```

**4. Performance por Canal**
```
Instagram:  9.0% conversão  |  R$ 12,50/candidato  [Melhor]
Facebook:   7.1% conversão  |  R$ 18,30/candidato
Indicação:  9.1% conversão  |  R$ 0,00
```

**5. Melhor Horário para Entrevistas**
```
09h:  12% no-show  [Melhor]
10h:  15% no-show
11h:  18% no-show
14h:  28% no-show
15h:  32% no-show
16h:  35% no-show

Insight: Manhã tem 2.9x menos faltas que tarde
```

**6. Candidatos para Reativar**
```
15 candidatos aprovados há mais de 30 dias

Maria Silva - 45 dias - Técnica enfermagem, 8 anos exp.
João Santos - 38 dias - Cuidador idosos, 5 anos exp.
... mais 13

[Acionar via WhatsApp]
```

**7. Evolução Temporal (6 meses)**

Gráfico de linha mostrando tendências de currículos, entrevistas e contratações.

**8. KPIs do Mês**
```
Currículos:    142  (+15% vs setembro)
Entrevistas:    68  (+8% vs setembro)
Contratações:   12  (-5% vs setembro)
Conversão:    8.5%  (-2% vs setembro)
```

**9. Status Operacional**
```
Hoje: 3 entrevistas agendadas, 8 novos currículos ontem
Esta semana: 15 entrevistas agendadas, 12 currículos em análise
Próxima semana: 3 entrevistas (ALERTA: abaixo da média de 15)
```

**10. Alertas Inteligentes**
```
🔴 Taxa de no-show subiu para 28% (normal: 18%)
    Ação: Verificar se lembretes estão sendo enviados

🟡 12 candidatos aprovados há 30+ dias sem acionamento
    Ação: Revisar lista e reativar

🔵 Instagram com desempenho 27% melhor que Facebook
    Ação: Considerar realocar budget de marketing
```

**O que muda:**

Antes: "Acho que Instagram funciona melhor"
Depois: "Instagram: 9%, Facebook: 7.1% → investir mais em Instagram"

Antes: "Muita gente falta na entrevista"
Depois: "28% de no-show, acima dos 18% normal → implementar lembretes"

Antes: "Não lembro quem estava aprovado"
Depois: "15 candidatos prontos, Maria Silva há 45 dias"

**Depende de:**
- API PrimeCare: `/api/curriculos`, `/api/entrevistas`, `/api/funcionarios`
- Campos desejáveis: rastreabilidade currículo→entrevista→funcionário

---

## BLOCO 4: Chat Analítico com IA

### O Problema

Dashboard mostra números, mas falta tempo para análise profunda. Quando uma métrica muda, não fica claro o porquê. Identificar padrões complexos exige horas de trabalho manual. Insights críticos passam despercebidos.

### A Solução

Chat onde você faz perguntas em linguagem natural e a IA responde com análise profunda em segundos.

**Funciona em 2 modos:**

**Modo 1: Proativo (IA sugere perguntas)**

Todo dia às 8h, a IA analisa todas as métricas e identifica anomalias. Envia 3-5 perguntas estratégicas ranqueadas por urgência:

```
💡 INSIGHTS DETECTADOS

🔴 URGENTE
"Por que a taxa de no-show subiu 30% esta semana?"
[Analisar]

🟡 IMPORTANTE
"Instagram parou de converter - o que mudou?"
[Analisar]

🔵 OPORTUNIDADE
"Entrevistas às 10h têm melhor resultado - por quê?"
[Analisar]
```

**Modo 2: Reativo (você faz perguntas)**

Você digita qualquer pergunta em português. A IA consulta o banco de dados, calcula estatísticas, identifica correlações e responde com dados + recomendações.

**Exemplo de interação:**

```
👤 "Por que a taxa de no-show subiu 30% esta semana?"

🤖 Identifiquei 3 fatores principais:

   1. Lembretes de WhatsApp não foram enviados segunda e terça
      (falha no sistema)
      → 12 das 15 faltas foram nesses dias

   2. Chuva forte segunda-feira
      → Entrevistas presenciais: 40% falta
      → Entrevistas online: apenas 8% falta

   3. Horários concentrados 15h-17h
      → Esse horário sempre tem +25% de falta
      → Melhor horário: 9h-11h (12% falta)

   💡 RECOMENDAÇÕES:
   • Verificar sistema de lembretes (urgente)
   • Priorizar entrevistas online em dias de chuva
   • Realocar entrevistas para período da manhã
```

**Outros exemplos de perguntas:**

- "Qual canal de captação tem melhor custo-benefício?"
- "Quantos candidatos vou precisar no próximo trimestre?"
- "Qual perfil de candidato tem melhor taxa de permanência?"
- "Se eu investir 30% mais em Instagram, qual o retorno esperado?"

**Ferramentas que a IA usa:**
- Consultar banco de dados
- Calcular estatísticas e correlações
- Comparar períodos
- Gerar gráficos
- Simular cenários

**Resultados:**

| Métrica | Antes | Depois |
|---------|-------|--------|
| Tempo para análise complexa | 2-4 horas | 30-60 segundos |
| Decisões baseadas em dados | 20-30% | 80%+ |

**Depende de:**
- Acesso ao banco de dados do PrimeCare
- Séries temporais históricas (6-12 meses)
- GPT-4 ou Claude 3.5 Sonnet com function calling

---

## BLOCO 5: Humanização de Relatórios

### O Problema

300 relatórios por dia enviados às famílias (150 cuidadores × 2 turnos). 70% têm erros de português e texto mecânico. 15% das famílias reclamam da comunicação. Responsável gasta 5h por semana respondendo dúvidas sobre relatórios. Impossível revisar 300 relatórios manualmente.

### A Solução

Sistema com 2 agentes IA que intercepta relatórios do PrimeCare, reescreve com qualidade profissional e envia em dois formatos: mensagem humanizada + PDF técnico.

**Como funciona:**

**Agente 1 (Gerador):**
Pega o texto mecânico do cuidador e gera dois formatos:

Entrada:
```
"paciente almoçou bem tomou remedio assistiu tv"
```

Saída 1 - Mensagem humanizada (WhatsApp/Email):
```
Boa tarde, família! 🌤️

A Dona Maria teve uma tarde muito agradável. Pela manhã, ela
acordou bem disposta e colaborou bastante durante o banho.
No almoço, saboreou o frango com legumes que tanto gosta e
comeu praticamente tudo - sinal de que está se alimentando
muito bem!

Às 14h administrei os medicamentos conforme a prescrição,
sem nenhuma dificuldade. Durante a tarde, ela aproveitou
para assistir sua novela favorita, bem tranquila e confortável.

Ela está descansando agora. Foi um dia muito positivo! ❤️

Com carinho,
João Oliveira
```

Saída 2 - PDF técnico estruturado:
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
Alimentação: Adequada (90%)
Hidratação: Normal (1,5L)
Humor: Estável, colaborativo
Mobilidade: Deambulando com auxílio
Dor: Não referida

⚠️ ALERTAS: Nenhum
```

**Agente 2 (Validador):**
Verifica se está tudo correto antes de enviar.

Critérios:
- ✅ Todas informações do original presentes
- ✅ Nenhuma informação inventada
- ✅ Tom adequado (profissional + caloroso)
- ✅ Zero erros de português
- ✅ Coerência temporal/lógica

Se reprovar: Sistema tenta novamente (até 2x)
Se ainda reprovar: Notifica responsável para revisão manual
Se não revisado em 30min: Envia relatório original com disclaimer

**Estratégia híbrida garante:** Família NUNCA fica sem relatório.

**Resultados:**

| Métrica | Antes | Depois |
|---------|-------|--------|
| Relatórios com erros de português | 70% | 0% |
| Reclamações de famílias | 15% | 4-5% |
| Tempo responsável em follow-up | 5h/semana | 30min/semana |
| Taxa aprovação automática | - | 94%+ |

**Depende de:**
- API PrimeCare (endpoint de relatórios)
- OpenAI GPT-4 (2 agentes: Gerador + Validador)
- WhatsApp Business API ou Email

---

## BLOCO 6: Assistente de Expectativas Inteligente

### O Problema

150 guardiões precisam bater ponto digital para ganhar prêmio mensal. Apenas 70% conseguem (adesão). 45 pessoas perdem o prêmio por esquecimento, não por má fé. Responsável gasta 5h por semana enviando lembretes manuais. Sistema atual trata todos iguais (não adapta).

### A Solução

Sistema que aprende o comportamento de cada guardião (últimos 7 dias) e adapta a comunicação.

**Classificação por comportamento:**

**🟢 VERDE (0-10% de falha) = ASSÍDUO**

Pessoa confiável. Não precisa de lembrete preventivo.

Estratégia: Voto de confiança
- Envia lembrete APENAS se falhar (anômalo)
- Tom: Preocupação genuína

Exemplo:
```
📱 "Oi Maria! Está tudo bem? Vi que você não bateu
    o ponto hoje. Aconteceu algo?"
```

**🟡 AMARELO (11-50% de falha) = TEM FALHADO**

Pessoa em desenvolvimento. Precisa de apoio.

Estratégia: Preventivo + corretivo
- Envia lembrete ANTES (15 minutos antes do ponto)
- Se não bater, envia lembrete CORRETIVO

Exemplo:
```
📱 6h45: "Bom dia João! Seu plantão começa às 7h.
          Lembre de bater o ponto! 📱"

📱 7h15 (se não bateu): "Oi João, lembre de bater
                        o ponto! 😊"
```

**🔴 VERMELHO (51-100% de falha) = FALHA SEMPRE**

Pessoa precisa de suporte intensivo.

Estratégia: Preventivo com ênfase + alerta de risco
- Lembrete preventivo menciona consequências
- Lembrete corretivo é rápido e enfático
- Dashboard alerta o responsável

Exemplo:
```
📱 6h45: "⚠️ Atenção Pedro! Seu plantão começa às 7h.

          NÃO ESQUEÇA DE BATER O PONTO!

          Você já esqueceu 5 vezes este mês.
          Se falhar mais 2 vezes, perde o prêmio. 💰"

📱 7h05 (se não bateu): "Pedro! Vi que ainda não bateu
                        o ponto. Bate agora para não
                        perder o prêmio! 🚨"

🔔 Dashboard: "🔴 Pedro em risco - 5 falhas este mês"
```

**Personalização por momento:**

O sistema analisa cada momento separadamente (entrada, almoço, saída).

Exemplo: Guardião "Ana"
- Entrada 7h: 0% falha → 🟢 (só corretivo se falhar)
- Almoço 12h: 43% falha → 🟡 (preventivo + corretivo)
- Saída 19h: 14% falha → 🟡 (preventivo + corretivo)

Ana só recebe lembretes sobre almoço e saída.

**Framework reutilizável:**

Este não é "apenas para ponto". Funciona para qualquer expectativa:
- Enviar relatório diário
- Confirmar presença em entrevista
- Responder pesquisa de satisfação

**Resultados:**

| Métrica | Antes | Depois |
|---------|-------|--------|
| Adesão ao ponto | 70% | 95%+ |
| Guardiões com prêmio | 105/150 | 142/150 |
| Tempo gestão manual | 5h/semana | 30min/semana |

**Depende de:**
- API PrimeCare (dados de ponto, escalas)
- WhatsApp Business API
- Cálculo de score a cada 6h

---

## BLOCO 7: Matching Inteligente Candidato-Assistido

### O Problema

Base com 4.487 currículos + anos de histórico subutilizada. Responsável gasta 2-4 horas procurando candidato adequado por caso. Seleção baseada em memória limitada e intuição. Impossível comparar 4.487 candidatos manualmente.

### A Solução

Sistema que analisa todos os 4.487 candidatos em 2-5 minutos (background) e retorna os 5 melhores com score e explicação.

**Como funciona (4 fases):**

**Fase 1: Solicitação (5 minutos)**

Responsável preenche formulário simples:
- Nome do assistido
- Idade, região
- Condição de saúde (Alzheimer, Parkinson, Diabetes...)
- Necessidades (medicação, curativos, sondas)
- Horário (diurno/noturno/12h/24h)

Clica em [Buscar Candidatos]

Sistema mostra:
```
"Estamos analisando 4.487 candidatos.
 Isso leva 2-5 minutos.
 Te avisamos quando estiver pronto! 📱"
```

Responsável pode fazer outras coisas.

**Fase 2: Processamento (2-5 min, background)**

Sistema trabalha em background:
1. Filtra por critérios eliminatórios (horário compatível, região)
2. Calcula score com 6 critérios ponderados
3. Gera explicação humanizada do porquê cada um é boa escolha
4. Rankeia e seleciona top 5

**Score (0-100%):**
```
30%  Experiência relevante (anos com a condição, NPS)
20%  Proximidade geográfica (≤3km = máximo)
15%  Disponibilidade horário (imediato = máximo)
15%  Habilidades técnicas (% que possui)
10%  Histórico de sucesso (taxa permanência)
10%  Soft Skills (empatia, paciência)
```

**Fase 3: Notificação**

WhatsApp + Dashboard:
```
📱 "✅ Match pronto!

    Encontramos os melhores candidatos para
    Dona Maria Silva (Alzheimer, Centro, 24h)

    Top 5 candidatos com score 87%+
    [Ver Resultados]"
```

**Fase 4: Resultados**

```
#1 Maria Santos          SCORE: 94% ⭐⭐⭐

📍 2.1km (Centro) • 💼 8 anos experiência
📞 (32) 99999-1234 • ✅ Disponível hoje

✅ POR QUE É BOA ESCOLHA:
• 3 anos cuidando de Alzheimer (NPS 9.2)
• Mora a 2km, chega em 10min em emergência
• Disponível plantão 24h (início imediato)
• Alta empatia e paciência (entrevista 2023)
• Sabe administrar medicação oral e injetável

⚠️ PONTOS DE ATENÇÃO:
• Nenhum

📊 BREAKDOWN DO SCORE:
Experiência 30% | Proximidade 20% |
Disponibilidade 15% | Habilidades 15% |
Histórico 10% | Soft Skills 10%

[Ver Currículo] [Ver Entrevista] [ACIONAR]

─────────────────────────────────────

#2 João Oliveira         SCORE: 87% ⭐⭐

📍 5.3km (São Mateus) • 💼 5 anos experiência
📞 (32) 98888-5678 • ✅ Disponível amanhã

✅ POR QUE É BOA ESCOLHA:
• 18 meses com demência (NPS 8.7)
• Certificado Cuidador de Idosos (2023)
• Proativo e comunicativo
• 12 matches anteriores, taxa sucesso 83%

⚠️ PONTOS DE ATENÇÃO:
• Mora 5km (15min de carro, depende trânsito)
• Experiência com Alzheimer mais curta (18m)

[Ver Currículo] [Ver Entrevista] [ACIONAR]

... #3, #4, #5 ...
```

**Casos de uso:**

Caso 1 - Urgente: Cliente liga às 9h → Match pronto às 9h08 → Candidato acionado às 9h12 → No local às 10h30
Caso 2 - Múltiplos: 3 matches solicitados de uma vez → Todos prontos em 5-6 minutos
Caso 3 - Preventivo: Solicita na sexta para segunda → Segunda o match já está pronto

**Resultados:**

| Métrica | Antes | Meta 6 meses |
|---------|-------|--------------|
| Tempo para encontrar candidato | 2-4h | 15min |
| Taxa aceitação 1º candidato | Desconhecida | 75% |
| Cumprimento meta 48h | Irregular | 95% |

**Depende de:**
- API PrimeCare: `/api/curriculos`, `/api/funcionarios`
- Memória de Entrevista (soft skills)
- Histórico de matches anteriores
- GPT-4 ou Claude (agente com tools)

---

## BLOCO 8: Plataforma de Gestão para o CiaPrime

### O Problema

Cada solução isolada criaria interface própria. Equipe teria que aprender N sistemas diferentes. Impossível ter visão integrada. Notificações fragmentadas em múltiplos canais.

### A Solução

Plataforma centralizada com 4 módulos reutilizáveis. Todas as 7 soluções se integram a estes módulos.

**4 Módulos:**

**1. 📊 Dashboards**
- Visualização de métricas e KPIs
- Gráficos, filtros, exportação
- Atualização em tempo real
- Usado por: Todas as soluções para suas métricas específicas

**2. 🔔 Notificações**
- Alertas proativos multi-canal (WhatsApp, in-app, email)
- Priorização: 🔴 Crítica, 🟡 Média, 🟢 Baixa
- Acionável (clique leva para ação necessária)

Exemplo:
```
📱 WhatsApp:

⚠️ ALERTA MÉDIO - Relatório

Relatório de Dona Maria Silva precisa de atenção urgente.

Motivo: Omitiu administração de medicação
Tentativas automáticas: 2/2 (reprovadas)

[Revisar Agora]

Tempo para fallback: 28 minutos
```

**3. 💬 Insights + Chat**
- Chat em linguagem natural
- IA responde perguntas estratégicas
- Insights proativos diários
- Histórico de conversas

**4. ✅ Fila de Aprovações**
- Espaço operacional para validação humana
- Preview lado a lado (original vs. proposto)
- Ações rápidas (aprovar/rejeitar/editar)
- Timer de urgência

Exemplo:
```
┌─────────────────────────────────────┐
│ ✅ FILA DE APROVAÇÕES - 3 ITENS     │
├─────────────────────────────────────┤
│                                      │
│ 🔴 URGENTE - 15 min restantes       │
│ Tipo: Relatório - Dona Maria Silva  │
│ Motivo: Omitiu medicação (2 tent.)  │
│ [Ver Original] [Ver IA] [Editar]    │
│ [✓ Aprovar] [✗ Rejeitar]            │
│                                      │
│ 🟡 MÉDIO - 2h restantes             │
│ Tipo: Candidato - Pedro Santos      │
│ Motivo: Score 75% (abaixo de 80%)   │
│ [Ver Currículo] [✓ Convocar]        │
│                                      │
│ 🟢 BAIXO - 24h restantes            │
│ Tipo: Escala - Conflito alocação    │
│ [Ver Conflito] [Resolver]           │
│                                      │
└─────────────────────────────────────┘
```

**Como as soluções usam a plataforma:**

| Solução | Dashboards | Notificações | Chat IA | Fila |
|---------|------------|--------------|---------|------|
| Recrutamento | Funil, no-show | Candidato não confirmou | "Taxa no-show?" | Score <80% |
| Relatórios | Enviados/aprovados | Precisa revisão | "Guardiões melhor NPS?" | Reprovado 2x |
| Expectativas | Adesão ao ponto | Guardião em risco | "Por que Ana falha?" | Exceções |
| Matching | Análises solicitadas | Match pronto | "Por que 94%?" | - |

**Benefícios:**

Para a equipe:
- Um só lugar para tudo
- Interface consistente
- Acesso mobile

Para a gestão:
- Visão integrada de todos KPIs
- Auditoria completa
- ROI mensurável

Para tecnologia:
- Componentes reutilizáveis
- Reduz redundância
- Acelera desenvolvimento

**Depende de:**
- React/Vue.js (frontend)
- n8n (orquestração)
- Node.js (backend)
- MongoDB, Redis
- PrimeCare API

---

## RODAPÉ

### Roadmap

**Fase 1 (Meses 1-2): Quick Wins**
- Recrutamento Automatizado
- Humanização de Relatórios
- Dashboard Analítico
- Plataforma (fundação)

Impacto: Economia 15-20h/semana, -70% no-show, -70% reclamações

**Fase 2 (Meses 3-6): Otimização**
- Memória de Entrevista
- Chat Analítico com IA
- Assistente de Expectativas
- Matching Inteligente

Impacto: Adesão ponto 70%→95%, matching 2-4h→15min, decisões 80% data-driven

**Fase 3 (Meses 7-12): Expansão**
- Automação comercial
- Integração social media
- Treinamento equipe
- Otimização contínua

---

### Status Atual

**Fase:** Documentação e Planejamento (Fase 0)

**Concluído:**
- ✅ 18 endpoints PrimeCare mapeados
- ✅ 8 soluções especificadas
- ✅ Arquitetura técnica definida
- ✅ Custos e ROI calculados

**Próximo:** Validação com stakeholders → Início Fase 1

---

### Stack Tecnológico

| Camada | Tecnologia |
|--------|------------|
| Frontend | React/Vue.js + PWA |
| Orquestração | n8n |
| Backend | Node.js + Express |
| IA | OpenAI GPT-4, Claude |
| Busca Vetorial | Qdrant |
| Cache | MongoDB |
| Fila | Redis |
| Comunicação | WhatsApp Business API |
| Sistema Central | PrimeCare API |

**Custo Operacional:** R$ 780/mês
**ROI:** 11-17x (R$ 9.000-13.000/mês de retorno)

---

### Contato

**Documentação completa:**
- `/docs/atlas/projeto/` - Especificação detalhada de cada solução
- `effort/on/primecare-api/` - 18 endpoints documentados

**Para aprovar e iniciar:**
1. Revisar com stakeholders
2. Validar prioridades
3. Confirmar acesso API PrimeCare
4. Agendar kickoff Fase 1

---

**Elaborado por:** CODR Studio para Cia Cuidadores
**Versão:** 1.0
**Data:** 2025-10-14
