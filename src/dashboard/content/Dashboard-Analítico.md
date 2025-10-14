# Dashboard Analítico

## O Problema

A operação acontece no escuro. Não há métricas consolidadas sobre o processo seletivo. Impossível identificar onde estão os gargalos. Impossível medir se ações estão funcionando. Decisões são baseadas em intuição e não em dados.

---

## Como a Solução Funciona

Dashboard web que mostra métricas do processo de recrutamento em tempo real. A equipe abre o navegador e vê os números consolidados. O sistema atualiza automaticamente os dados a cada 6 horas.

---

## 10 Indicadores do Dashboard

### 1. Funil de Recrutamento

Mostra onde os candidatos estão no processo e onde estão saindo.

```
Currículos Cadastrados
████████████████████████████  4.487

         ↓  23% converteram

Entrevistas Realizadas
████████  1.047

         ↓  16% converteram

Contratações Efetivadas
███  167

Taxa de Conversão Final: 3.7%
```

Permite identificar exatamente em qual etapa os candidatos estão saindo do processo. Se 77% dos candidatos não chegam à entrevista, o problema está na triagem ou no contato inicial. Se chegam à entrevista mas não são contratados, o problema está na qualidade da seleção ou nas condições oferecidas.

---

### 2. KPIs do Mês

Mostra performance do mês atual comparada ao mês anterior.

```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│  CURRÍCULOS  │  ENTREVISTAS │ CONTRATAÇÕES │   CONVERSÃO  │
├──────────────┼──────────────┼──────────────┼──────────────┤
│     142      │      68      │      12      │    8.5%      │
│   +15% ↑     │    +8% ↑     │    -5% ↓     │   -2% ↓      │
│  vs set/25   │  vs set/25   │  vs set/25   │  vs set/25   │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

Cada número mostra se está melhorando ou piorando em relação ao mês anterior. Permite identificar problemas emergentes rapidamente. Se contratações caíram 5%, é possível tomar ações corretivas no mesmo mês.

---

### 3. Evolução Temporal

Gráfico de linha dos últimos 6 meses para identificar tendências.

```
200│                            ●
   │                          ●   ● Currículos
150│              ●         ●
   │            ●   ●     ●
100│      ●   ●       ● ●         ◆
   │    ●                   ◆   ◆   ◆ Entrevistas
 50│  ◆   ◆   ◆   ◆   ◆   ◆
   │■   ■   ■   ■   ■   ■           ■ Contratações
  0└────┴────┴────┴────┴────┴────
    mai  jun  jul  ago  set  out
```

Permite identificar padrões sazonais. Se sempre cai em julho, é possível planejar com antecedência. Mostra se investimentos em marketing estão gerando resultado ao longo do tempo.

---

### 4. Taxa de No-Show

Percentual de candidatos que faltam às entrevistas agendadas.

```
┌────────────────────────────────────────────┐
│  ⚠️  TAXA DE NO-SHOW                       │
├────────────────────────────────────────────┤
│              28%                            │
│       (Esta Semana)                         │
│                                             │
│  Detalhes:                                  │
│  • 28 entrevistas agendadas                │
│  • 8 faltas                                │
│  • 20 realizadas                           │
│                                             │
│  Meta: <18%                                 │
│  Status: ACIMA DA META                     │
└────────────────────────────────────────────┘
```

Medidor claro da taxa de faltas. Permite medir impacto de ações como lembretes automáticos. Se implementar lembretes e a taxa cair de 28% para 15%, é possível confirmar que funcionou.

---

### 5. Tempo Médio de Contratação

Quanto tempo leva desde o cadastro do candidato até a contratação.

```
┌────────────────────────────────────────────┐
│  ⏱️  TEMPO MÉDIO DE CONTRATAÇÃO            │
├────────────────────────────────────────────┤
│          6.2 dias                           │
│                                             │
│  ├────────┼────────┼────────┤              │
│  0d      2d       4d       6d      8d       │
│       🎯 Meta            📍 Atual           │
│      (2 dias)           (6.2d)              │
│                                             │
│  54% acima da meta                          │
│                                             │
│  Últimas 10 contratações:                   │
│  8d • 5d • 4d • 9d • 7d • 3d • 6d • 8d     │
└────────────────────────────────────────────┘
```

Mostra se a meta crítica de 48 horas está sendo cumprida. Lista as últimas contratações para identificar quais demoraram muito. Permite tomar ações específicas quando o tempo está muito acima da meta.

---

### 6. Performance por Canal

Compara resultados de cada canal de captação.

```
┌────────────────────────────────────────────────────────┐
│  📱 PERFORMANCE POR CANAL                              │
├────────────────────────────────────────────────────────┤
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
└────────────────────────────────────────────────────────┘
```

Mostra qual canal traz mais candidatos e qual tem melhor taxa de conversão. Inclui custo estimado por candidato quando aplicável. Permite decidir onde investir budget de marketing com base em dados concretos.

---

### 7. Melhor Horário para Entrevistas

Análise de taxa de no-show por horário.

```
┌────────────────────────────────────────────┐
│  🕐 TAXA DE NO-SHOW POR HORÁRIO            │
├────────────────────────────────────────────┤
│  09h  ████  12%  ✅ MELHOR HORÁRIO         │
│  10h  █████  15%                           │
│  11h  ███████  18%                         │
│  14h  ████████████████  28%                │
│  15h  ██████████████████  32%              │
│  16h  ███████████████████████  35%         │
│                                             │
│  Manhã tem 2.9x menos faltas que tarde     │
│                                             │
│  Recomendação:                              │
│  Priorizar agendamentos entre 9h-11h       │
└────────────────────────────────────────────┘
```

Mostra claramente que entrevistas da manhã têm taxa de falta muito menor. Permite priorizar horários com melhor resultado. Entrevistas às 9h têm 12% de falta enquanto às 16h têm 35%.

---

### 8. Candidatos para Reativar

Lista de candidatos já aprovados mas não contratados ainda.

```
┌────────────────────────────────────────────────────────┐
│  👥 CANDIDATOS PARA REATIVAR                           │
├────────────────────────────────────────────────────────┤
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
└────────────────────────────────────────────────────────┘
```

Mostra candidatos que já passaram pela triagem e entrevista mas não foram contratados ainda. Cada candidato aparece com data de aprovação, qualificação e contato direto. Permite acionar rapidamente quando surge vaga urgente.

---

### 9. Status Operacional

Visão do que está acontecendo hoje e nos próximos 7 dias.

```
┌────────────────────────────────────────────┐
│  📅 STATUS OPERACIONAL (PRÓXIMOS 7 DIAS)   │
├────────────────────────────────────────────┤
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
└────────────────────────────────────────────┘
```

Mostra o que vai acontecer nos próximos dias e não apenas o que já passou. Permite identificar problemas antes de virarem crise. Se a próxima semana está vazia de entrevistas, é possível agir com antecedência.

---

### 10. Alertas Inteligentes

Banner no topo que destaca problemas críticos.

```
┌─────────────────────────────────────────────────────────┐
│  ⚠️  ALERTAS ATIVOS (3)                                 │
├─────────────────────────────────────────────────────────┤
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
└─────────────────────────────────────────────────────────┘
```

Sistema identifica automaticamente anomalias e problemas. Cada alerta inclui uma ação recomendada. Alertas são classificados por criticidade: vermelho para crítico, amarelo para atenção, azul para insights.

---

## Como Funciona a Atualização

O sistema sincroniza dados automaticamente a cada 6 horas. Puxa informações de currículos cadastrados, entrevistas realizadas e contratações efetivadas. Calcula todas as métricas e atualiza os indicadores.

A equipe apenas abre o navegador e vê os números atualizados. Não precisa fazer nenhuma ação manual para atualizar.

---

## Acesso

Dashboard web acessível de qualquer dispositivo: computador, tablet ou celular. Login com usuário e senha.
