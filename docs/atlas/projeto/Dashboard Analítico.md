---
up: [Dores e Soluções]
related: [Chat Analítico com IA, Plataforma de Gestão para o CiaPrime]
tags: [solução, analytics, dashboard, bi, métricas, visualização]
name: "Dashboard Analítico"
description: "Dashboard web com métricas em tempo real do processo de recrutamento e operações para decisões baseadas em dados"
created_at: "2025-10-13"
modified_at: "2025-10-13"
---

# Dashboard Analítico

Detalhamento de [[Dores e Soluções]].

## Dor que Resolve

**Falta de estatísticas e gestão do processo seletivo**

Hoje a Cia Cuidadores opera no escuro:
- Não sabe quantos candidatos viram entrevistas
- Não sabe quanto tempo leva para contratar
- Não identifica onde está o gargalo
- Não consegue otimizar o processo
- Decisões são baseadas em intuição, não em dados

**Impacto:** Operação reativa, desperdício de tempo e dinheiro, impossibilidade de melhorar.

---

## O Produto

**Dashboard web sempre atualizado com números do processo de recrutamento.**

Raquel abre o navegador, vê os números em tempo real, identifica problemas, toma decisões.

---

## O que Tem no Dashboard

### 1. Funil de Recrutamento

**O que é:**
Visualização do fluxo completo mostrando onde os candidatos estão no processo.

**Card Visual:**
```
┌────────────────────────────────────────────┐
│  🔄 FUNIL DE RECRUTAMENTO                  │
├────────────────────────────────────────────┤
│                                             │
│  Currículos Cadastrados                    │
│  ████████████████████████████  4.487       │
│                                             │
│           ↓  23% converteram                │
│                                             │
│  Entrevistas Realizadas                    │
│  ████████  1.047                           │
│                                             │
│           ↓  16% converteram                │
│                                             │
│  Contratações Efetivadas                   │
│  ███  167                                  │
│                                             │
│  Taxa de Conversão Final: 3.7%             │
└────────────────────────────────────────────┘
```

**Como resolve a dor:**
- Raquel vê EXATAMENTE onde candidatos estão "vazando" do processo
- Identifica se o problema é atrair candidatos, fazer entrevistas ou efetivar contratação
- Substitui intuição ("acho que muita gente desiste") por dados concretos ("77% dos candidatos não chegam à entrevista")

---

### 2. KPIs do Mês

**O que é:**
Cards com números grandes mostrando performance do mês atual vs mês anterior.

**Card Visual:**
```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│  📋 CURRÍCULOS│  📅 ENTREVISTAS│ ✅ CONTRATAÇÕES│ 📊 CONVERSÃO│
├──────────────┼──────────────┼──────────────┼──────────────┤
│              │              │              │              │
│     142      │      68      │      12      │    8.5%      │
│              │              │              │              │
│   +15% ↑     │    +8% ↑     │    -5% ↓     │   -2% ↓      │
│  vs set/25   │  vs set/25   │  vs set/25   │  vs set/25   │
│              │              │              │              │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

**Como resolve a dor:**
- Raquel sabe SE o processo está melhorando ou piorando em cada etapa
- Identifica problemas emergentes rapidamente (ex: contratações caíram 5%)
- Toma decisões corretivas no mesmo mês, não espera 3 meses para perceber
- Substitui "não sei se está funcionando" por "sei exatamente o que mudou"

---

### 3. Evolução Temporal

**O que é:**
Gráfico de linha mostrando os últimos 6 meses para identificar tendências.

**Card Visual:**
```
┌─────────────────────────────────────────────────────────┐
│  📈 EVOLUÇÃO ÚLTIMOS 6 MESES                            │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  200│                            ●                      │
│     │                          ●   ● Currículos         │
│  150│              ●         ●                          │
│     │            ●   ●     ●                            │
│  100│      ●   ●       ● ●         ◆                    │
│     │    ●                   ◆   ◆   ◆ Entrevistas     │
│   50│  ◆   ◆   ◆   ◆   ◆   ◆                           │
│     │■   ■   ■   ■   ■   ■           ■ Contratações    │
│    0└────┴────┴────┴────┴────┴────                     │
│      mai  jun  jul  ago  set  out                       │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

**Como resolve a dor:**
- Raquel identifica padrões sazonais ("sempre cai em julho")
- Vê se investimento em marketing está gerando resultado ao longo do tempo
- Planeja captação com antecedência baseado em histórico
- Substitui "acho que está igual" por "cresceu 45% em 6 meses"

---

### 4. Taxa de No-Show

**O que é:**
Alerta visual mostrando quantas pessoas estão faltando nas entrevistas.

**Card Visual:**
```
┌────────────────────────────────────────────┐
│  ⚠️  TAXA DE NO-SHOW                       │
├────────────────────────────────────────────┤
│                                             │
│              28%                            │
│       (Esta Semana)                         │
│                                             │
│  ████████████████░░░░░░░░░░  28 de 100     │
│                                             │
│  📊 Detalhes:                               │
│  • 28 entrevistas agendadas                │
│  • 8 faltas                                │
│  • 20 realizadas                           │
│                                             │
│  🎯 Meta: <18%                              │
│  🔴 Status: ACIMA DA META                  │
│                                             │
└────────────────────────────────────────────┘
```

**Como resolve a dor:**
- Raquel mede o impacto dos lembretes automáticos (funcionou ou não?)
- Identifica se o problema está piorando antes de virar crise
- Justifica investimento em soluções (ex: automação de WhatsApp)
- Substitui "muita gente falta" por "28% de no-show, acima dos 18% normal"

---

### 5. Tempo Médio de Contratação

**O que é:**
Medidor mostrando se está cumprindo a meta crítica de 48h.

**Card Visual:**
```
┌────────────────────────────────────────────┐
│  ⏱️  TEMPO MÉDIO DE CONTRATAÇÃO            │
├────────────────────────────────────────────┤
│                                             │
│          6.2 dias                           │
│                                             │
│  ├────────┼────────┼────────┤              │
│  0d      2d       4d       6d      8d       │
│       🎯 Meta            📍 Atual           │
│      (2 dias)           (6.2d)              │
│                                             │
│  🔴 54% acima da meta                       │
│                                             │
│  Últimas 10 contratações:                   │
│  8d • 5d • 4d • 9d • 7d • 3d • 6d • 8d     │
│                                             │
└────────────────────────────────────────────┘
```

**Como resolve a dor:**
- Raquel vê se está cumprindo a meta CRÍTICA de ter cuidador em 48h
- Identifica quais contratações estão demorando muito
- Toma ações corretivas (ex: reativar candidatos já aprovados)
- Substitui "acho que demora muito" por "estamos 54% acima da meta de 2 dias"

---

### 6. Performance por Canal

**O que é:**
Comparação lado a lado de qual canal de captação está trazendo melhores resultados.

**Card Visual:**
```
┌────────────────────────────────────────────────────────┐
│  📱 PERFORMANCE POR CANAL                              │
├────────────────────────────────────────────────────────┤
│                                                         │
│  Instagram                        🥇 MELHOR            │
│  89 candidatos → 8 contratações                        │
│  ████████████████████  9.0%                            │
│  Custo estimado: R$ 12,50/candidato                    │
│                                                         │
│  Facebook                                               │
│  42 candidatos → 3 contratações                        │
│  ██████████████  7.1%                                  │
│  Custo estimado: R$ 18,30/candidato                    │
│                                                         │
│  Indicação                                              │
│  11 candidatos → 1 contratação                         │
│  ████████████████████  9.1%                            │
│  Custo: R$ 0,00                                        │
│                                                         │
│  💡 Instagram tem melhor custo-benefício               │
│                                                         │
└────────────────────────────────────────────────────────┘
```

**Como resolve a dor:**
- Raquel decide ONDE investir o budget de marketing com dados concretos
- Para de desperdiçar dinheiro em canais ineficientes
- Justifica decisões para o financeiro ("Instagram tem ROI 2.6x melhor")
- Substitui "acho que Instagram funciona" por "Instagram: 9%, Facebook: 7.1%"

---

### 7. Melhor Horário para Entrevistas

**O que é:**
Análise de qual horário tem menor taxa de falta.

**Card Visual:**
```
┌────────────────────────────────────────────┐
│  🕐 TAXA DE NO-SHOW POR HORÁRIO            │
├────────────────────────────────────────────┤
│                                             │
│  09h  ████  12%  ✅ MELHOR HORÁRIO         │
│  10h  █████  15%                           │
│  11h  ███████  18%                         │
│  14h  ████████████████  28%                │
│  15h  ██████████████████  32%              │
│  16h  ███████████████████████  35%         │
│                                             │
│  💡 Manhã tem 2.9x menos faltas que tarde  │
│                                             │
│  Recomendação:                              │
│  Priorizar agendamentos entre 9h-11h       │
│                                             │
└────────────────────────────────────────────┘
```

**Como resolve a dor:**
- Raquel agenda entrevistas no horário certo e reduz no-show drasticamente
- Economiza tempo da equipe (menos reentrevistas por falta)
- Cumpre a meta de 48h mais facilmente (menos atrasos por faltas)
- Substitui "acho que manhã é melhor" por "manhã tem 12% de falta vs 35% à tarde"

---

### 8. Candidatos para Reativar

**O que é:**
Lista de candidatos já aprovados mas não contratados, prontos para acionar.

**Card Visual:**
```
┌────────────────────────────────────────────────────────┐
│  👥 CANDIDATOS PARA REATIVAR                           │
├────────────────────────────────────────────────────────┤
│                                                         │
│  15 candidatos aprovados há mais de 30 dias            │
│                                                         │
│  ┌──────────────────────────────────────────────────┐ │
│  │ Maria Silva                      📞 (32) 99999-1234│ │
│  │ Aprovada há 45 dias (28/08/2025)                  │ │
│  │ Técnica enfermagem, 8 anos exp.                   │ │
│  │ [Ver Currículo] [Enviar WhatsApp]                 │ │
│  └──────────────────────────────────────────────────┘ │
│                                                         │
│  ┌──────────────────────────────────────────────────┐ │
│  │ João Santos                      📞 (32) 98888-5678│ │
│  │ Aprovado há 38 dias (04/09/2025)                  │ │
│  │ Cuidador idosos, 5 anos exp.                      │ │
│  │ [Ver Currículo] [Enviar WhatsApp]                 │ │
│  └──────────────────────────────────────────────────┘ │
│                                                         │
│  ... mais 13 candidatos                                │
│                                                         │
│  [Exportar Lista CSV] [Enviar para Todos]              │
│                                                         │
└────────────────────────────────────────────────────────┘
```

**Como resolve a dor:**
- Raquel não perde candidatos já triados quando surge vaga urgente
- Evita repetir todo o processo de captação e entrevista
- Cumpre a meta de 48h mais facilmente (candidatos pré-aprovados)
- Substitui "não lembro quem estava aprovado" por "15 candidatos prontos, Maria Silva aprovada há 45 dias"

---

### 9. Status Operacional

**O que é:**
Visão do que está acontecendo AGORA e nos próximos dias.

**Card Visual:**
```
┌────────────────────────────────────────────┐
│  📅 STATUS OPERACIONAL (PRÓXIMOS 7 DIAS)   │
├────────────────────────────────────────────┤
│                                             │
│  Hoje (Seg 13/10)                           │
│  • 3 entrevistas agendadas                 │
│  • 8 novos currículos ontem                │
│                                             │
│  Esta Semana                                │
│  • 15 entrevistas agendadas                │
│  • 12 currículos em análise                │
│                                             │
│  Situação Atual                             │
│  • 167 funcionários ativos                 │
│  • 42 candidatos em processo               │
│                                             │
│  ⚠️  Próxima semana: apenas 3 entrevistas  │
│      agendadas (abaixo da média de 15)     │
│                                             │
└────────────────────────────────────────────┘
```

**Como resolve a dor:**
- Raquel sabe O QUE VAI ACONTECER nos próximos dias (não só o que já passou)
- Identifica problemas ANTES de virarem crise ("próxima semana vazia")
- Gerencia operação diária com previsibilidade
- Substitui "não sei o que vem pela frente" por "15 entrevistas esta semana, 3 na próxima"

---

### 10. Alertas Inteligentes

**O que é:**
Banner no topo que chama atenção para problemas críticos.

**Card Visual:**
```
┌─────────────────────────────────────────────────────────┐
│  ⚠️  ALERTAS ATIVOS (3)                                 │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  🔴 CRÍTICO                                              │
│  Taxa de no-show subiu para 28% (normal: 18%)           │
│  Ação: Verificar se lembretes estão sendo enviados      │
│                                                          │
│  🟡 ATENÇÃO                                              │
│  12 candidatos aprovados há mais de 30 dias sem         │
│  acionamento                                             │
│  Ação: Revisar lista e reativar candidatos              │
│                                                          │
│  🔵 INSIGHT                                              │
│  Instagram com desempenho 27% melhor que Facebook       │
│  Ação: Considerar realocar budget de marketing          │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

**Como resolve a dor:**
- Raquel não precisa ficar analisando tudo - os problemas APARECEM para ela
- Identifica anomalias antes de virarem crise ("no-show subiu 30%")
- Recebe recomendações acionáveis, não só números
- Substitui operação reativa por proativa (vê o problema no dia que acontece, não 1 mês depois)

---

## O que Raquel Consegue Fazer

### Decisões que passam a ser baseadas em dados:

**Antes:** "Acho que Instagram funciona melhor"
**Depois:** "Instagram tem 9% de conversão, Facebook tem 7% - vou investir mais em Instagram"

**Antes:** "Muita gente falta na entrevista"
**Depois:** "28% de no-show - vou implementar lembretes automáticos"

**Antes:** "Tenho candidatos aprovados, mas não lembro quem"
**Depois:** "15 candidatos aprovados disponíveis - vou acionar Maria Silva que foi aprovada há 45 dias"

**Antes:** "Não sei se estamos melhorando"
**Depois:** "Conversão subiu 2% este mês - estratégia está funcionando"

---

## Dados Necessários do PrimeCare

Para o dashboard funcionar, precisamos extrair via API:

### Essenciais (MVP):
- `/api/curriculos` - Currículos cadastrados (com data de cadastro)
- `/api/entrevistas` - Entrevistas realizadas (com data, status, resultado)
- `/api/funcionarios` - Funcionários contratados (com data de admissão)

### Desejáveis (V2):
- Campo "origem" em currículos (Instagram, Facebook, Indicação)
- Campo "horário" em entrevistas
- Campo "status" em entrevistas (agendada, realizada, faltou)
- Relação currículo → entrevista → funcionário (rastreabilidade)

### A validar:
Precisamos confirmar se esses campos existem nos dados do PrimeCare. Se não existirem, o dashboard terá funcionalidades limitadas.

---

## Frequência de Atualização

**Dados atualizados automaticamente a cada 6 horas.**

Raquel abre o dashboard e vê sempre os números mais recentes sem precisar fazer nada.

---

## Acesso

**URL web acessível de qualquer dispositivo (computador, tablet, celular).**

Exemplo: `https://dashboard.ciacuidadores.com.br`

Login simples (usuário + senha).

---

## Estatísticas que Devem Ser Coletadas

Para o dashboard funcionar, precisamos coletar os seguintes dados do PrimeCare:

### 1. Dados de Currículos

**Necessário para:** Funil, KPIs do Mês, Evolução Temporal, Performance por Canal

**O que coletar:**
- ID único do currículo
- Data/hora de cadastro
- Canal de origem (Instagram, Facebook, Indicação, Site, Outro)
- Status atual (novo, em análise, aprovado, reprovado, contratado)
- Dados básicos do candidato (nome, telefone, experiência)

**Frequência:** Sincronizar a cada 6 horas

---

### 2. Dados de Entrevistas

**Necessário para:** Funil, Taxa de No-Show, Tempo de Contratação, Melhor Horário, Status Operacional

**O que coletar:**
- ID único da entrevista
- ID do currículo relacionado (rastreabilidade)
- Data/hora agendada
- Data/hora realizada (se ocorreu)
- Horário da entrevista (9h, 10h, 14h, etc)
- Status (agendada, realizada, faltou, cancelada, remarcada)
- Resultado (aprovado, reprovado, aguardando decisão)
- Observações/motivos

**Frequência:** Sincronizar a cada 6 horas

---

### 3. Dados de Contratações

**Necessário para:** Funil, KPIs do Mês, Tempo de Contratação, Evolução Temporal

**O que coletar:**
- ID único do funcionário
- ID da entrevista relacionada (rastreabilidade)
- ID do currículo original (rastreabilidade completa)
- Data de admissão
- Data de demissão (se aplicável)
- Status (ativo, inativo, afastado)
- Tipo de contrato

**Frequência:** Sincronizar a cada 6 horas

---

### 4. Dados de Serviços (Matching)

**Necessário para:** Análise de Matching (futuro), Status Operacional

**O que coletar:**
- ID único do serviço
- ID do funcionário (cuidador)
- ID do assistido (cliente)
- Data de início
- Data de fim (se aplicável)
- Status (ativo, encerrado, pausado)
- Motivo de encerramento (se aplicável)
- Duração em dias

**Frequência:** Sincronizar a cada 6 horas

---

### 5. Dados Calculados (Métricas Derivadas)

**Armazenar histórico para comparações:**

**Diariamente:**
- Total de currículos cadastrados hoje
- Total de entrevistas agendadas/realizadas hoje
- Total de faltas hoje
- Total de contratações hoje

**Semanalmente:**
- Taxa de no-show da semana
- Total de entrevistas agendadas para próxima semana
- Candidatos em processo

**Mensalmente:**
- Taxa de conversão currículo → entrevista
- Taxa de conversão entrevista → contratação
- Taxa de conversão final (currículo → contratação)
- Tempo médio de contratação
- Performance por canal (conversão + volume)
- No-show rate por horário

**Frequência:** Calcular diariamente às 23h

---

### 6. Configurações e Thresholds

**Para gerar alertas inteligentes:**

**Valores de referência (a calibrar com Raquel):**
- Taxa de no-show normal: 18%
- Meta de tempo de contratação: 2 dias (48h úteis)
- Meta de conversão final: 10%
- Mínimo de entrevistas por semana: 15
- Tempo máximo sem acionar candidato aprovado: 30 dias

**Frequência:** Configurável, revisar mensalmente

---

### 7. Rastreabilidade Completa

**Essencial para todas as análises:**

O dashboard precisa conseguir rastrear a jornada completa:

```
Currículo #1234
    ↓ (cadastrado em 01/10 via Instagram)
Entrevista #5678
    ↓ (agendada 03/10 às 10h, compareceu, aprovado)
Funcionário #9012
    ↓ (admitido em 05/10)
Serviço #3456
    ↓ (iniciou 06/10 com Cliente #7890)
```

**Campos de relacionamento necessários:**
- `curriculos.id` → `entrevistas.curriculo_id`
- `entrevistas.id` → `funcionarios.entrevista_id`
- `funcionarios.id` → `servicos.funcionario_id`

---

## Checklist de Validação

Antes de começar o desenvolvimento, confirmar com o PrimeCare:

### Dados Disponíveis:
- [ ] Currículos têm campo de origem/canal?
- [ ] Entrevistas têm data/hora agendada E data/hora realizada?
- [ ] Entrevistas têm status (agendada, realizada, faltou)?
- [ ] Entrevistas têm horário separado (não só data)?
- [ ] Entrevistas têm resultado (aprovado/reprovado)?
- [ ] Há relacionamento entre currículo → entrevista → funcionário?
- [ ] Funcionários têm data de admissão?
- [ ] Serviços têm data início/fim?

### Dados que NÃO existem (precisarão de workaround):
- [ ] Listar campos ausentes
- [ ] Definir como coletar/inferir esses dados
- [ ] Ajustar escopo do dashboard conforme dados disponíveis

---

## Próximo Passo

**Validar quais dados existem no PrimeCare.**

Ações:
1. Analisar JSONs em `.tmp/` para ver campos disponíveis
2. Revisar documentação em `effort/on/primecare-api/`
3. Fazer testes na API para confirmar estrutura
4. Criar matriz: [Métrica × Dados Necessários × Disponível?]
5. Definir escopo final do MVP baseado em dados reais

Depois disso, definimos o que entra no MVP e o que fica pra V2.
