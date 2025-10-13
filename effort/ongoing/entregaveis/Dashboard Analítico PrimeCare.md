# Dashboard Analítico PrimeCare

## O que é

Plataforma de Business Intelligence que extrai, processa e visualiza automaticamente todos os dados do PrimeCare, transformando informações dispersas em insights acionáveis através de dashboards interativos, relatórios automatizados e alertas inteligentes para gestão estratégica da Cia Cuidadores.

## Como funciona

### 1. Pipeline de Dados (ETL Automatizado)

Sistema roda automaticamente em segundo plano extraindo dados do PrimeCare:

**Frequência de atualização:**
- **Dados críticos (em tempo real):** A cada 5 minutos
  - Escalas ativas
  - Registros de ponto do dia
  - Alertas operacionais

- **Dados operacionais (curto prazo):** A cada 1 hora
  - Novos currículos
  - Entrevistas agendadas
  - Propostas comerciais

- **Dados analíticos (longo prazo):** A cada 6 horas
  - Histórico completo de candidatos
  - Dados financeiros
  - Contratos e serviços

**Processo de extração:**

```
1. EXTRAÇÃO (Extract)
   ├─ Conecta nos 18 endpoints da API PrimeCare
   ├─ Faz cache local dos dados (evita sobrecarga)
   ├─ Detecta mudanças desde última extração
   └─ Registra log de sucesso/falha

2. TRANSFORMAÇÃO (Transform)
   ├─ Limpa dados duplicados ou inconsistentes
   ├─ Calcula métricas derivadas (taxas, médias, tendências)
   ├─ Enriquece com contexto (ex: CEP → cidade/estado)
   ├─ Normaliza formatos (datas, telefones, valores)
   └─ Cria agregações (por dia/semana/mês)

3. CARREGAMENTO (Load)
   ├─ Salva em banco otimizado para analytics (PostgreSQL)
   ├─ Cria índices para consultas rápidas
   ├─ Mantém histórico (não sobrescreve dados antigos)
   └─ Notifica sistema que dados estão prontos
```

**Dados processados:**
- **Candidatos:** 4.487 currículos, 1.047 entrevistas, 74 admitidos
- **Funcionários:** 720 totais, 167 ativos, 553 inativos
- **Assistidos:** 186 ativos, 260 contratantes (famílias)
- **Comercial:** 1.276 propostas, 516 serviços, 202 contratos
- **Financeiro:** 4.931 contas a pagar, 4.216 contas a receber
- **Escalas e Ponto:** Registros diários de 167 guardiões

### 2. Dashboard Recrutamento e Seleção

**Página dedicada ao processo seletivo completo:**

#### 2.1. Visão Geral (Cards de KPI)

```
┌──────────────────────────────────────────────────────────┐
│  📊 FUNIL DE RECRUTAMENTO - ÚLTIMOS 30 DIAS              │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  4.487 Currículos      →    1.047 Entrevistas    →   74 Admitidos │
│  Cadastrados (100%)         Agendadas (23,3%)        (1,6%)        │
│                                                           │
│  ⚠️ Gargalo identificado: 76,7% dos candidatos não      │
│     chegam na entrevista (principal causa: falta de      │
│     interação no WhatsApp)                               │
└──────────────────────────────────────────────────────────┘

┌─────────────┬─────────────┬─────────────┬─────────────┐
│ Candidatos  │ Entrevistas │ Taxa de     │ Tempo Médio │
│ Últimos 30d │ Agendadas   │ Conversão   │ Contratação │
│             │             │             │             │
│     987     │     245     │    24,8%    │   18 dias   │
│  (+5% mês)  │  (-12% mês) │  (-8% mês)  │  (+3 dias)  │
└─────────────┴─────────────┴─────────────┴─────────────┘
```

#### 2.2. Gráfico de Funil Detalhado

**Funil interativo com drill-down:**

```
Candidatos Cadastrados (4.487)
    ↓ -3.440 (76,7%) ⚠️ Não entraram em contato
Contato Estabelecido (1.047)
    ↓ -973 (92,9%) ⚠️ Não compareceram na entrevista
Entrevistas Realizadas (74)
    ↓ (100%) ✅ Todos aprovados
Admitidos (74)
```

**Clicando em cada etapa, mostra:**
- Lista de candidatos naquele status
- Tempo médio na etapa
- Principais motivos de saída
- Perfil demográfico (idade, cidade, experiência)

#### 2.3. Análise de Conversão

**Gráfico de linha (últimos 6 meses):**
```
Taxa de Conversão Mensal

100% ┤
     │
 80% ┤
     │                  ● Maio: 28%
 60% ┤              ●
     │          ●       ● Junho: 25%
 40% ┤      ●           ● Julho: 23%  ⚠️ Tendência de queda
     │  ●               ● Agosto: 21%
 20% ┤                  ● Setembro: 23%
     │
  0% └─────┬─────┬─────┬─────┬─────┬─────
       Abr  Mai  Jun  Jul  Ago  Set
```

**Insights automáticos:**
- ⚠️ Taxa de conversão caiu 18% desde abril
- 📊 Principais causas: falta de follow-up (45%), desistências (30%)
- 💡 Oportunidade: Automação WhatsApp pode recuperar 15 pontos percentuais

#### 2.4. Tempo Médio por Etapa

**Tabela com benchmark:**
```
┌────────────────────────┬────────┬───────────┬──────────┐
│ Etapa                  │ Atual  │ Meta      │ Status   │
├────────────────────────┼────────┼───────────┼──────────┤
│ Cadastro → 1º Contato  │ 3 dias │ 24 horas  │ 🔴 -200% │
│ Contato → Entrevista   │ 5 dias │ 48 horas  │ 🔴 -400% │
│ Entrevista → Admissão  │ 2 dias │ 24 horas  │ 🟡 -100% │
│ TOTAL                  │ 18 dias│ 5 dias    │ 🔴 -260% │
└────────────────────────┴────────┴───────────┴──────────┘
```

#### 2.5. Perfil dos Candidatos

**Gráficos de distribuição:**

**Por cidade:**
```
Juiz de Fora:    ████████████████████ 72% (3.230)
Outras MG:       ██████ 18% (808)
Outros estados:  ████ 10% (449)
```

**Por experiência:**
```
Com experiência:        ██████████████ 62% (2.782)
Sem experiência:        ████████ 38% (1.705)
```

**Por disponibilidade:**
```
Integral (12x36):       ████████████ 55% (2.468)
Diarista:               ██████ 25% (1.122)
Noturno:                ████ 15% (673)
Outros:                 █ 5% (224)
```

#### 2.6. Habilidades Técnicas (Top 10)

```
┌────────────────────┬──────────────────────────┐
│ Habilidade         │ Candidatos com skill     │
├────────────────────┼──────────────────────────┤
│ Alzheimer          │ ████████████ 1.890 (42%) │
│ Acamado            │ ██████████ 1.570 (35%)   │
│ Banho no leito     │ █████████ 1.345 (30%)    │
│ Medicação          │ ████████ 1.210 (27%)     │
│ Mobilidade         │ ███████ 1.120 (25%)      │
│ Sonda              │ ██████ 985 (22%)         │
│ Alimentação        │ █████ 890 (20%)          │
│ Pós-cirúrgico      │ ████ 780 (17%)           │
│ Curativos          │ ███ 670 (15%)            │
│ Fisioterapia       │ ██ 560 (12%)             │
└────────────────────┴──────────────────────────┘
```

**Insights:**
- 💡 42% têm experiência com Alzheimer (alta demanda)
- ⚠️ Apenas 12% com fisioterapia (baixa oferta vs demanda)

#### 2.7. Alertas e Recomendações

**Cards de alerta em tempo real:**

```
🚨 ATENÇÃO: 87 candidatos aguardando contato há mais de 7 dias
   → Ação sugerida: Ativar automação WhatsApp

⚠️ Taxa de comparecimento em entrevistas: 7,1% (muito baixa)
   → Benchmark mercado: 40-60%
   → Ação: Implementar lembretes 24h e 2h antes

💡 Pico de candidaturas: Terças e Quartas (38% do total)
   → Oportunidade: Concentrar triagens nesses dias

📊 Tempo médio contratação: 18 dias (meta: 5 dias)
   → Gargalo: Falta de follow-up rápido
```

### 3. Dashboard Operacional

**Monitoramento da operação dia-a-dia:**

#### 3.1. Status Geral (Tempo Real)

```
┌──────────────────────────────────────────────────────────┐
│  ⏰ OPERAÇÃO - 12 OUT 2025 - 14:35                       │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  🟢 167 Guardiões Ativos    🏥 186 Assistidos           │
│     142 em plantão (85%)       181 com cobertura (97%)   │
│     18 folga/férias (11%)      5 sem guardião ⚠️         │
│     7 disponíveis (4%)                                    │
│                                                           │
│  📍 Plantões Hoje: 156                                   │
│     148 iniciados (95%) ✅                                │
│     8 não iniciados (5%) ⚠️                               │
└──────────────────────────────────────────────────────────┘
```

#### 3.2. Mapa de Escalas (Visão Semanal)

**Calendário interativo:**
```
        SEG  TER  QUA  QUI  SEX  SAB  DOM
João    🟢   🟢   ⚪   🟢   🟢   ⚪   🟢   12x36
Maria   🟢   🟢   🟢   🟢   🟢   ⚪   ⚪   5x2
Pedro   🟢   ⚪   🟢   ⚪   🟢   ⚪   🟢   Escala A
Ana     🟡   🟢   🟢   🟢   🟢   🟢   ⚪   (1 atraso)
...

🟢 Plantão cumprido   ⚪ Folga   🟡 Atraso   🔴 Falta
```

**Clicando em cada dia, mostra:**
- Horário do plantão
- Assistido atendido
- Registros de ponto (entrada/saída)
- Observações e ocorrências

#### 3.3. Adesão ao Ponto (Dashboard)

```
┌─────────────────────────────────────────────────────────┐
│  📊 ADESÃO AO PONTO - SETEMBRO 2025                     │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Adesão Geral: 70% (117 de 167 guardiões)               │
│  Meta: 95%  ⚠️ 25 pontos abaixo da meta                 │
│                                                          │
│  ✅ Excelente (95-100%):  45 guardiões (27%)            │
│  🟢 Bom (80-94%):         72 guardiões (43%)            │
│  🟡 Regular (60-79%):     30 guardiões (18%)            │
│  🔴 Crítico (<60%):       20 guardiões (12%) ⚠️         │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

**Top 5 melhores e Top 5 piores:**
```
🏆 TOP 5 - MELHOR ADESÃO          ⚠️ TOP 5 - PIOR ADESÃO
1. Maria Santos    100% (30/30)   1. Carlos Silva    45% (9/20)
2. João Oliveira   100% (28/28)   2. Ana Costa       48% (12/25)
3. Pedro Lima      97%  (29/30)   3. José Mendes     52% (13/25)
4. Julia Souza     97%  (27/28)   4. Paula Santos    55% (11/20)
5. Lucas Dias      93%  (28/30)   5. Rita Oliveira   58% (14/24)

💡 Ação: Enviar mensagem motivacional para grupo "Crítico"
```

#### 3.4. Alertas Operacionais

**Lista em tempo real:**
```
🚨 CRÍTICO (3)
❌ Sr. José (Centro) - Sem guardião escalado para amanhã
❌ João Silva - Não registrou entrada no plantão das 7h
❌ Dona Clara - Guardião Ana Costa faltou hoje (sem aviso)

⚠️ ATENÇÃO (8)
⚠️ Maria Santos - Plantão estendido há 2h (hora extra)
⚠️ Pedro Costa - 3 atrasos consecutivos esta semana
⚠️ Vó Maria - Guardião trocou 2x este mês (instabilidade)
...

ℹ️ INFORMATIVO (12)
ℹ️ 5 assistidos completam 6 meses de contrato esta semana
ℹ️ 12 guardiões com aniversário de admissão este mês
...
```

### 4. Dashboard Financeiro

**Visão estratégica de custos e receitas:**

#### 4.1. Resumo Financeiro (Mês Atual)

```
┌──────────────────────────────────────────────────────────┐
│  💰 FINANCEIRO - SETEMBRO 2025                           │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  Receita Bruta:      R$ 850.000    (+8% vs ago)  ✅     │
│  Custos Pessoal:     R$ 520.000    (+5% vs ago)         │
│  Outras Despesas:    R$ 180.000    (+2% vs ago)         │
│  ──────────────────────────────────────────────          │
│  Lucro Líquido:      R$ 150.000    (+22% vs ago) 🎉     │
│  Margem:             17,6%         (+2pp vs ago)         │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

#### 4.2. Contas a Receber e a Pagar

**Status de inadimplência:**
```
┌────────────────────┬──────────┬──────────┬──────────┐
│                    │ Em Dia   │ Vencidas │ Total    │
├────────────────────┼──────────┼──────────┼──────────┤
│ Contas a Receber   │ R$ 320k  │ R$ 85k   │ R$ 405k  │
│                    │  (79%)   │  (21%)⚠️ │          │
├────────────────────┼──────────┼──────────┼──────────┤
│ Contas a Pagar     │ R$ 140k  │ R$ 12k   │ R$ 152k  │
│                    │  (92%)   │  (8%)    │          │
└────────────────────┴──────────┴──────────┴──────────┘

⚠️ Inadimplência: 21% (acima da meta de 10%)
💡 Ação sugerida: Implementar cobrança automática via WhatsApp
```

**Top 10 maiores inadimplentes:**
```
1. Maria Silva           R$ 12.500  (45 dias)
2. José Santos           R$ 10.200  (30 dias)
3. Família Oliveira      R$ 8.900   (60 dias) 🔴
...
```

#### 4.3. Custo por Assistido

**Análise de rentabilidade:**
```
┌────────────────────┬──────────┬──────────┬──────────┐
│ Tipo de Serviço    │ Receita  │ Custo    │ Margem   │
├────────────────────┼──────────┼──────────┼──────────┤
│ 12x36 (Integral)   │ R$ 5.200 │ R$ 3.800 │ 27% ✅   │
│ 24h (Plantão)      │ R$ 8.500 │ R$ 6.200 │ 27% ✅   │
│ Diarista (8h/dia)  │ R$ 3.200 │ R$ 2.600 │ 19% 🟡   │
│ Noturno (12h)      │ R$ 4.800 │ R$ 3.500 │ 27% ✅   │
└────────────────────┴──────────┴──────────┴──────────┘

💡 Insight: Diarista tem margem 30% menor que integral
   Oportunidade: Revisar precificação ou otimizar custos
```

#### 4.4. Produtividade dos Guardiões

**Ranking de horas trabalhadas:**
```
┌────────────────────┬──────────┬──────────┬──────────┐
│ Guardião           │ Horas/mês│ Valor/h  │ Receita  │
├────────────────────┼──────────┼──────────┼──────────┤
│ João Silva         │ 360h     │ R$ 18,50 │ R$ 6.660 │
│ Maria Santos       │ 336h     │ R$ 19,20 │ R$ 6.451 │
│ Pedro Costa        │ 312h     │ R$ 17,80 │ R$ 5.554 │
│ ...                │          │          │          │
├────────────────────┼──────────┼──────────┼──────────┤
│ MÉDIA              │ 288h     │ R$ 18,10 │ R$ 5.213 │
└────────────────────┴──────────┴──────────┴──────────┘
```

#### 4.5. Evolução Histórica (Últimos 12 meses)

**Gráfico de área:**
```
R$ (milhares)

900 ┤                              ┌─ Receita
    │                          ┌───┘
800 ┤                      ┌───┘
    │                  ┌───┘
700 ┤              ┌───┘
    │          ┌───┘
600 ┤      ┌───┘      ┌─ Custo Total
    │  ┌───┘      ┌───┘
500 ┤──┘      ┌───┘
    │
    └──┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───
      Out Nov Dez Jan Fev Mar Abr Mai Jun Jul Ago Set

📈 Crescimento: +28% em receita nos últimos 12 meses
💰 Lucro médio mensal: R$ 135k (+18% vs ano anterior)
```

### 5. Dashboard Qualidade e Compliance

**Satisfação, reclamações e conformidade:**

#### 5.1. NPS e Satisfação dos Clientes

```
┌──────────────────────────────────────────────────────────┐
│  ⭐ SATISFAÇÃO - SETEMBRO 2025                           │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  NPS Geral: 72 (Zona de Excelência) ✅                  │
│  Meta: 70  (+2 pontos acima da meta)                     │
│                                                           │
│  Promotores (9-10):    140 famílias (75%) 🟢            │
│  Neutros (7-8):        35 famílias (19%)  🟡            │
│  Detratores (0-6):     11 famílias (6%)   🔴            │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

**Evolução mensal:**
```
NPS
 80 ┤        ● 76
    │    ●       ● 72
 70 ┤●       ●
    │
 60 ┤
    └──┬───┬───┬───┬───┬───┬───
      Abr Mai Jun Jul Ago Set

Tendência: Estável (+0,8 pontos/mês)
```

#### 5.2. Motivos de Insatisfação (Top 5)

```
Detratores: O que causou nota baixa?

1. Troca frequente de guardião:  ████████ 36% (4 casos)
2. Atrasos e faltas:              ██████ 27% (3 casos)
3. Problemas de comunicação:      ████ 18% (2 casos)
4. Qualidade do relatório:        ██ 9% (1 caso)
5. Preço alto:                    ██ 9% (1 caso)

💡 Quick win: Humanização de Relatórios pode eliminar 9% dos detratores
💡 Oportunidade: Sistema de Matching reduz trocas em 50%
```

#### 5.3. Reclamações e Ocorrências

```
┌────────────────────────┬─────────┬──────────┬──────────┐
│ Tipo de Ocorrência     │ Set/25  │ Ago/25   │ Variação │
├────────────────────────┼─────────┼──────────┼──────────┤
│ Atraso/Falta           │ 18      │ 22       │ -18% ✅  │
│ Conflito familiar      │ 8       │ 12       │ -33% ✅  │
│ Erro de medicação      │ 2       │ 1        │ +100% ⚠️ │
│ Queda do assistido     │ 1       │ 0        │ +1   ⚠️ │
│ Outros                 │ 5       │ 7        │ -29% ✅  │
├────────────────────────┼─────────┼──────────┼──────────┤
│ TOTAL                  │ 34      │ 42       │ -19% ✅  │
└────────────────────────┴─────────┴──────────┴──────────┘

🚨 ALERTA: Erro de medicação aumentou 100% (de 1 para 2)
   → Ação: Revisar protocolo e treinar equipe
```

#### 5.4. Compliance LGPD

```
┌──────────────────────────────────────────────────────────┐
│  🔒 CONFORMIDADE LGPD                                    │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  ✅ Consentimentos coletados:     186/186 (100%)        │
│  ✅ Políticas aceitas:            167/167 (100%)        │
│  ⚠️ Dados sensíveis criptografados: 98%                 │
│  ✅ Logs de acesso auditados:     Sim                   │
│  ✅ Direito ao esquecimento:      12 solicitações/ano   │
│                                                           │
└──────────────────────────────────────────────────────────┘

⚠️ Ação necessária: Criptografar 4 registros restantes
```

#### 5.5. Segurança do Trabalho

```
Acidentes de Trabalho - Últimos 12 meses

Quedas:                 ████ 4 casos
Lesões musculares:      ██ 2 casos
Cortes/perfurações:     █ 1 caso
Outros:                 █ 1 caso

Total: 8 casos (5,9 por 100 funcionários/ano)
Benchmark setor: 12-15 casos ✅ Abaixo da média
```

### 6. Relatórios Automatizados Mensais

**Sistema envia automaticamente relatórios por email:**

#### 6.1. Relatório Executivo (Para Raquel e Gestores)

**Enviado todo dia 1º de cada mês às 8h:**

```
📧 DE: sistema@ciacuidadores.com.br
📧 PARA: raquel@ciacuidadores.com.br, igor@..., ignacia@...
📧 ASSUNTO: Relatório Executivo - Setembro 2025

───────────────────────────────────────────────────
📊 RESUMO EXECUTIVO - SETEMBRO 2025
───────────────────────────────────────────────────

✅ DESTAQUES POSITIVOS
• Receita: R$ 850k (+8% vs ago, +28% vs ano)
• NPS: 72 (acima da meta de 70)
• Adesão ao ponto: 70% → 75% (+5pp melhoria)
• Reclamações: -19% vs mês anterior

⚠️ PONTOS DE ATENÇÃO
• Inadimplência: 21% (acima da meta de 10%)
• Taxa de conversão recrutamento: 23% (queda de 8%)
• 5 assistidos sem guardião escalado para próxima semana

💡 RECOMENDAÇÕES
1. Implementar automação WhatsApp (reduz conversão)
2. Intensificar cobrança de inadimplentes
3. Revisar precificação do serviço diarista (margem baixa)

📈 INDICADORES-CHAVE
Receita:            R$ 850.000 (meta: R$ 800k) ✅
Lucro:              R$ 150.000 (margem 17,6%)
Guardiões ativos:   167 (meta: 160) ✅
Assistidos ativos:  186 (meta: 180) ✅
NPS:                72 (meta: 70) ✅

Ver dashboard completo: https://dashboard.ciacuidadores.com.br
───────────────────────────────────────────────────

🤖 Relatório gerado automaticamente pelo Dashboard Analítico PrimeCare
```

#### 6.2. Relatório de Recrutamento (Para Raquel e RH)

**Enviado toda segunda-feira às 9h:**

```
📧 ASSUNTO: Relatório Semanal Recrutamento - Semana 40/2025

───────────────────────────────────────────────────
👥 RECRUTAMENTO - SEMANA 40 (30/SET - 06/OUT)
───────────────────────────────────────────────────

📊 NÚMEROS DA SEMANA
Novos currículos:       245 (-5% vs semana anterior)
Entrevistas agendadas:  57 (+12% vs semana anterior) ✅
Admissões:              6 (meta semanal: 5) ✅
Taxa de conversão:      24,5% (+1,5pp melhoria) ✅

🎯 FUNIL DETALHADO
245 Cadastros → 57 Entrevistas (23,3%) → 6 Admissões (2,4%)

⚠️ GARGALOS IDENTIFICADOS
• 188 candidatos (77%) não chegaram na entrevista
  → Principal causa: falta de follow-up (143 casos)

• Tempo médio cadastro→admissão: 19 dias (meta: 5)
  → Gargalo: demora no primeiro contato (média 4 dias)

👤 PERFIL DOS ADMITIDOS ESTA SEMANA
• 100% com experiência prévia
• 83% de Juiz de Fora
• 67% disponíveis para 12x36
• Habilidades top: Alzheimer (5), Acamado (4), Medicação (6)

💡 AÇÕES RECOMENDADAS
1. Contatar 188 candidatos que não vieram (automação)
2. Priorizar follow-up em até 24h do cadastro
3. Enviar lembretes 24h antes das entrevistas

Ver detalhes: https://dashboard.ciacuidadores.com.br/recrutamento
───────────────────────────────────────────────────
```

#### 6.3. Relatório Financeiro (Para Raquel e Contador)

**Enviado dia 5 de cada mês:**

```
📧 ASSUNTO: Relatório Financeiro - Setembro 2025

───────────────────────────────────────────────────
💰 FINANCEIRO - SETEMBRO 2025
───────────────────────────────────────────────────

RESUMO MENSAL
Receita Bruta:      R$ 850.000,00
(-) Custos Pessoal: R$ 520.000,00 (61,2%)
(-) Outras Despesas:R$ 180.000,00 (21,2%)
────────────────────────────────────
(=) Lucro Líquido:  R$ 150.000,00 (17,6%)

COMPARAÇÃO MÊS ANTERIOR
Receita:  +R$ 63.000 (+8%)  ✅
Custos:   +R$ 25.000 (+5%)
Lucro:    +R$ 27.000 (+22%) 🎉

CONTAS A RECEBER
Total:              R$ 405.000,00
Em dia:             R$ 320.000,00 (79%)
Vencidas:           R$ 85.000,00 (21%) ⚠️

Top 5 inadimplentes: (anexo detalhado)
1. Maria Silva      R$ 12.500 (45 dias)
2. José Santos      R$ 10.200 (30 dias)
...

CONTAS A PAGAR
Total:              R$ 152.000,00
Em dia:             R$ 140.000,00 (92%)
Vencidas:           R$ 12.000,00 (8%)

📎 ANEXOS:
• Extrato detalhado por cliente (CSV)
• Planilha contas a receber (Excel)
• Planilha contas a pagar (Excel)

───────────────────────────────────────────────────
```

#### 6.4. Relatório de Operações (Para Gestores)

**Enviado diariamente às 18h:**

```
📧 ASSUNTO: Resumo Operacional - 12 OUT 2025

───────────────────────────────────────────────────
📊 OPERAÇÃO - 12 OUT 2025
───────────────────────────────────────────────────

STATUS GERAL
✅ 148 plantões iniciados no horário (95%)
⚠️ 8 plantões não iniciados (5%)
🔴 2 faltas sem aviso
⚠️ 4 atrasos (>15 min)

ALERTAS CRÍTICOS (3)
🚨 João Silva - Não registrou entrada (7h)
🚨 Sr. José - Sem guardião para amanhã
🚨 Ana Costa - Faltou sem aviso

ADESÃO AO PONTO HOJE
Registros esperados: 312 (156 plantões × 2)
Registros feitos:    296
Taxa de adesão:      95% ✅ (acima da meta)

PRÓXIMAS 24H
Plantões amanhã:     158
Guardiões escalados: 153 ✅
Sem cobertura:       5 ⚠️ (AÇÃO NECESSÁRIA)

AÇÕES PENDENTES
[ ] Contatar João Silva (ausência)
[ ] Escalar substituto para Sr. José
[ ] Investigar falta de Ana Costa
[ ] Cobrir 5 plantões descobertos amanhã
[ ] Atualizar escalas da próxima semana

───────────────────────────────────────────────────
```

### 7. Alertas Inteligentes

**Sistema envia notificações automáticas via WhatsApp/Email:**

#### 7.1. Alertas de Anomalias

**Quando algo sai do padrão esperado:**

```
📱 ALERTA WHATSAPP - 14:30

⚠️ ANOMALIA DETECTADA

Taxa de conversão recrutamento caiu 35% esta semana
(de 24% para 15,6%)

Causa provável: Problemas no formulário de cadastro
Evidência: 78 acessos sem finalização

Ação sugerida: Verificar formulário online
Link: https://gt.ciacuidadores.com.br
```

#### 7.2. Alertas de Meta

**Quando KPI se aproxima ou ultrapassa meta:**

```
📧 EMAIL - 17:45

🎉 META ATINGIDA!

Adesão ao ponto atingiu 95% neste mês (meta: 95%)
Maior índice dos últimos 6 meses!

Destaques:
• 159 guardiões com adesão >90%
• Apenas 8 guardiões abaixo de 70%

Parabéns à equipe! 👏
```

#### 7.3. Alertas Preditivos

**Quando IA identifica tendências preocupantes:**

```
📱 ALERTA WHATSAPP - 10:00

🔮 PREVISÃO DE RISCO

Baseado em padrões históricos, há 78% de chance de:
• Taxa de conversão cair abaixo de 20% no próximo mês
• Inadimplência superar 25% em novembro

Fatores de risco:
- Aumento de 15% em candidatos sem follow-up
- Crescimento de 8% em contratos sem pagamento

Ações preventivas sugeridas:
1. Ativar automação WhatsApp (urgente)
2. Implementar cobrança automática
3. Revisar política de crédito

Ver análise completa: [link]
```

### 8. Exportação e Integração

**Ferramentas para análises avançadas:**

#### 8.1. Exportar Dados

**Interface de exportação:**
```
┌─────────────────────────────────────────────────┐
│ EXPORTAR DADOS                                  │
├─────────────────────────────────────────────────┤
│                                                  │
│ Selecionar dados:                                │
│ ☑ Candidatos (currículos)                       │
│ ☑ Entrevistas                                   │
│ ☐ Admissões                                     │
│ ☑ Guardiões ativos                              │
│ ☐ Escalas                                       │
│ ☑ Registros de ponto                            │
│                                                  │
│ Período: [01/09/2025] até [30/09/2025]          │
│                                                  │
│ Formato:  ○ Excel  ● CSV  ○ JSON  ○ PDF        │
│                                                  │
│         [Cancelar]  [Exportar] ✅               │
└─────────────────────────────────────────────────┘
```

#### 8.2. API para Integrações

**Endpoints disponíveis:**
```
GET /api/dashboard/kpis
    → Retorna KPIs principais em JSON

GET /api/dashboard/recrutamento/funil
    → Dados do funil de recrutamento

GET /api/dashboard/operacional/tempo-real
    → Status operacional em tempo real

GET /api/dashboard/financeiro/mes/{YYYY-MM}
    → Resumo financeiro do mês

POST /api/dashboard/export
    → Solicita exportação de dados (assíncrono)
```

**Exemplo de resposta:**
```json
{
  "periodo": "2025-09",
  "kpis": {
    "receita_bruta": 850000,
    "lucro_liquido": 150000,
    "margem": 0.176,
    "nps": 72,
    "guardioes_ativos": 167,
    "assistidos_ativos": 186,
    "taxa_conversao_recrutamento": 0.233
  },
  "metas": {
    "receita_atingida": true,
    "nps_atingido": true,
    "conversao_abaixo_meta": true
  }
}
```

### 9. Acesso e Permissões

**Controle de quem vê o quê:**

```
┌────────────────────┬──────┬──────┬──────┬──────┐
│ Dashboard          │Raquel│Igor  │Ignac.│Outros│
├────────────────────┼──────┼──────┼──────┼──────┤
│ Visão Geral        │  ✅  │  ✅  │  ✅  │  ✅  │
│ Recrutamento       │  ✅  │  ✅  │  🔒  │  🔒  │
│ Operacional        │  ✅  │  ✅  │  ✅  │  🔒  │
│ Financeiro         │  ✅  │  🔒  │  🔒  │  🔒  │
│ Qualidade          │  ✅  │  ✅  │  ✅  │  🔒  │
│ Relatórios Mensais │  ✅  │  ✅  │  ✅  │  🔒  │
│ Exportar Dados     │  ✅  │  🔒  │  🔒  │  🔒  │
│ Configurações      │  ✅  │  🔒  │  🔒  │  🔒  │
└────────────────────┴──────┴──────┴──────┴──────┘

✅ Acesso total    🔒 Sem acesso
```

## Problema que resolve

**Situação atual:**

**Falta de estatísticas e insights:**
- Raquel não tem dados consolidados sobre o processo seletivo
- Impossível saber taxa de conversão real (cadastros → admissões)
- Não há visibilidade sobre gargalos do funil
- Decisões baseadas em "sensação", não em dados

**Gestão operacional às cegas:**
- Não sabe quantos guardiões estão disponíveis em tempo real
- Descobre problemas de escala só quando cliente liga reclamando
- Impossível prever demanda ou identificar padrões
- Reativo ao invés de proativo

**Impossibilidade de otimização:**
- Não consegue identificar quais etapas do processo são mais lentas
- Não sabe quais guardiões têm melhor performance
- Não identifica tendências de inadimplência
- Não consegue medir impacto de ações (ex: novo processo de triagem)

**Relatórios mensais inexistentes:**
- Dados do PrimeCare dispersos em 18 endpoints diferentes
- Gerar relatório manual leva 4-6 horas
- Informações desatualizadas (relatório de setembro só fica pronto em outubro)
- Raquel não consegue tirar insights para melhorar segurança e financeiro

**Tempo excessivo em tarefas manuais:**
- 5h/semana gerando relatórios manuais
- 3h/semana consolidando dados de diferentes fontes
- 2h/semana criando apresentações para reuniões
- Total: 10h/semana (40h/mês) em trabalho que pode ser automatizado

**Dados de referência:**
- 18 endpoints da API PrimeCare (todos mapeados, mas subutilizados)
- 4.487 currículos + 1.047 entrevistas + 74 admissões = funil sem visibilidade
- 167 guardiões + 186 assistidos = operação sem monitoramento
- R$ 850k/mês em receita sem análise de rentabilidade por serviço

## Resultado esperado

**Visibilidade total da operação:**

- **Dados em tempo real:** Atualização a cada 5 minutos dos indicadores críticos
- **Funil visual:** Ver exatamente onde candidatos estão "travando" no processo
- **KPIs consolidados:** Todos os indicadores importantes em uma tela
- **Histórico completo:** Comparar performance atual vs meses/anos anteriores

**Tomada de decisão baseada em dados:**

- **Identificação de gargalos:** Saber ONDE melhorar (dados objetivos, não "sensação")
- **Previsões inteligentes:** IA alerta sobre tendências antes de virarem problemas
- **ROI de ações:** Medir impacto real de cada melhoria implementada
- **Benchmark interno:** Comparar performance de guardiões, serviços, regiões

**Eficiência operacional:**

- **Tempo liberado Raquel:** 10h/semana (40h/mês) que gastava em relatórios manuais
- **Relatórios automáticos:** Enviados por email sem intervenção humana
- **Alertas proativos:** Sistema avisa antes de problemas se tornarem crises
- **Exportação instantânea:** Dados para contador/auditor em 1 clique

**Qualidade da gestão:**

- **Insights mensais:** 10+ análises automáticas sobre padrões e oportunidades
- **Redução de 90%** no tempo de geração de relatórios (de 5h para 30min)
- **Visibilidade 100%** dos dados críticos acessíveis a qualquer momento
- **Decisões data-driven:** Aumento de 60% em decisões baseadas em dados (não intuição)

**Melhoria em indicadores-chave:**

- **Taxa de conversão recrutamento:** Identificar exato momento em que candidatos desistem
- **Adesão ao ponto:** Monitorar em tempo real e agir preventivamente
- **Inadimplência:** Detectar padrões e prever quem vai atrasar pagamento
- **NPS:** Identificar causas de insatisfação e agir antes de virar reclamação

**ROI financeiro:**

**Economia direta:**
- 10h/semana Raquel × R$ 80/h × 4 semanas = R$ 3.200/mês
- Redução de retrabalho e reentrevistas: R$ 800/mês
- Identificação de ineficiências: R$ 2.000/mês (estimado)
- **Total economizado: R$ 6.000/mês**

**Ganhos indiretos:**
- Decisões mais rápidas = mais agilidade competitiva
- Previsão de problemas = menos crises operacionais
- Insights sobre rentabilidade = ajuste de precificação
- **Ganho estimado: R$ 10.000-15.000/mês**

**Investimento estimado:**
- Setup: R$ 2.500 (desenvolvimento ETL + dashboards)
- Mensalidade: R$ 200 (servidor + manutenção)

**Payback: 1 mês** (R$ 2.500 ÷ R$ 6.000/mês de economia direta)

**ROI 12 meses:**
- Investimento: R$ 2.500 + (R$ 200 × 12) = R$ 4.900
- Retorno: (R$ 6.000 × 12) = R$ 72.000
- **ROI: 1.369%** (retorno de 14x o investimento)

**Intangíveis (não monetizados):**

- **Paz de espírito para Raquel:** Saber que está no controle da operação
- **Profissionalização:** Imagem de empresa data-driven e moderna
- **Escalabilidade:** Capacidade de crescer sem aumentar headcount administrativo
- **Compliance:** Auditoria automática para LGPD e trabalhista
- **Vantagem competitiva:** Tomar decisões mais rápidas que concorrência

---

**Nota técnica:** Este dashboard é classificado como **Estratégico** (Alto Impacto, Esforço Médio) e é a **4ª prioridade** na Fase 2 do roadmap. É pré-requisito para o Sistema de Matching Inteligente (usa os mesmos dados processados).

**Dependências técnicas:**
- Integração completa com 18 endpoints PrimeCare (já mapeados) ✅
- Servidor para ETL e armazenamento de dados históricos
- Framework de visualização (Streamlit ou Dash)
- Sistema de envio de emails automatizados
