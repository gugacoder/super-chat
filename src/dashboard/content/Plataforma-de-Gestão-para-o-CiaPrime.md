# Plataforma de Gestão para o CiaPrime

## O Problema

Cada solução isolada criaria interface própria. Equipe teria que aprender N sistemas diferentes. Impossível ter visão integrada do negócio. Notificações fragmentadas em múltiplos canais. Nenhuma consistência de experiência ou arquitetura.

---

## Como a Solução Funciona

Plataforma centralizada que unifica todas as soluções através de 4 módulos reutilizáveis. Cada solução se integra a estes módulos conforme suas necessidades. Um só lugar para acessar tudo.

---

## 4 Módulos da Plataforma

### Módulo 1: Dashboards 📊

**O que é:**

Painéis visuais com métricas, KPIs e status em tempo real de todas as operações automatizadas.

**Características:**
- Visualização de dados agregados
- Gráficos e indicadores visuais
- Filtros por período, equipe, assistido
- Exportação de relatórios
- Atualização em tempo real

**Usado por:** Todas as soluções para visualizar métricas relevantes ao seu domínio.

**Exemplo:**

```
┌─────────────────────────────────────────────────────┐
│ 📊 DASHBOARD GERAL - 13 DE OUTUBRO DE 2025         │
├─────────────────────────────────────────────────────┤
│                                                      │
│ 🎯 RECRUTAMENTO                                      │
│ ├─ Currículos hoje: 38                              │
│ ├─ Entrevistas agendadas: 12                        │
│ └─ Taxa de conversão: 87% ↗️                         │
│                                                      │
│ 📝 RELATÓRIOS                                        │
│ ├─ Enviados hoje: 285/300                           │
│ ├─ Aprovação automática: 94%                        │
│ └─ Aguardando revisão: 3                            │
│                                                      │
│ 👥 OPERAÇÃO                                          │
│ ├─ Guardiões ativos: 167                            │
│ ├─ Assistidos ativos: 81                            │
│ ├─ Escalas hoje: 145                                │
│ └─ 🔴 Em risco de perder prêmio: 8                  │
└─────────────────────────────────────────────────────┘
```

---

### Módulo 2: Notificações 🔔

**O que é:**

Sistema de alertas proativos enviados via WhatsApp ou interface da plataforma quando situações críticas ou importantes acontecem.

**Características:**
- Envio multi-canal: WhatsApp, email, push
- Priorização por severidade: baixa, média, alta, crítica
- Acionável: clique leva para ação necessária
- Histórico completo de notificações
- Configurável por usuário e papel

**Tipos de notificação:**

**🔴 Crítica (ação imediata):**
- Candidato com score alto aguardando aprovação há 2h
- Relatório reprovado 2x pelo validador
- Assistido com padrão crítico detectado: recusa de medicação
- Guardião nível vermelho não bateu ponto e está em risco

**🟡 Média (ação em até 30min):**
- Candidato faltou à entrevista: iniciar reagendamento
- Relatório precisa de revisão humana
- Mudança de padrão em assistido: apetite reduzido 2 dias

**🟢 Baixa (informativa):**
- Novo candidato cadastrado
- Relatório semanal disponível
- Meta de adesão ao ponto atingida

**Exemplo:**

```
📱 WhatsApp para o responsável:

⚠️ ALERTA MÉDIO - Relatório

Relatório de Dona Maria Silva precisa de
atenção urgente.

Motivo: Omitiu administração de medicação
Tentativas automáticas: 2/2 (reprovadas)

[Revisar Agora] → link para fila de aprovações

Tempo para fallback: 28 minutos
```

---

### Módulo 3: Insights + Chat 💬

**O que é:**

Interface conversacional com IA que permite fazer perguntas sobre dados do PrimeCare e receber análises inteligentes em linguagem natural.

**Características:**
- Chat em linguagem natural
- IA acessa dados em tempo real
- Gera gráficos e tabelas sob demanda
- Histórico de conversas salvo
- Sugestões proativas de análises

**Exemplos de uso:**

**Pergunta simples:**
```
👤 "Quantos candidatos se inscreveram esta semana?"

🤖 "Foram 142 candidatos de segunda a hoje (sexta).
    Isso representa um aumento de 23% em relação à
    semana passada (115 candidatos)."
```

**Pergunta complexa:**
```
👤 "Qual guardião tem melhor taxa de satisfação
    das famílias nos últimos 3 meses?"

🤖 "Analisando os relatórios dos últimos 3 meses:

    1º João Silva - NPS 9.2 (45 relatórios)
    2º Ana Costa - NPS 8.9 (38 relatórios)
    3º Pedro Santos - NPS 8.7 (52 relatórios)

    Destaques do João:
    • 100% de adesão ao ponto
    • Zero reclamações de famílias
    • Feedbacks mencionam 'carinhoso' e 'atencioso'

    [Ver detalhes completos]"
```

**Insights proativos:**
```
🤖 (notificação matinal):

"Bom dia! Alguns insights de hoje:

📈 Recrutamento está 30% acima da média mensal
⚠️ Taxa de no-show subiu de 25% para 32% esta semana
   → Sugestão: Aumentar frequência de lembretes?

✅ Satisfação com relatórios: 8.9/10 (recorde!)

[Explorar mais insights]"
```

---

### Módulo 4: Fila de Aprovações/Revisões ✅

**O que é:**

Área de trabalho onde itens que precisam de validação humana ficam aguardando ação da equipe. Não é apenas visualização nem apenas alerta, mas sim um espaço operacional para aprovar, rejeitar ou editar.

**Características:**
- Lista priorizada de itens pendentes
- Preview lado a lado: original vs proposto
- Ações rápidas: aprovar, rejeitar, editar
- Timer de urgência
- Histórico de decisões
- Delegação de tarefas

**Estrutura visual:**

```
┌──────────────────────────────────────────────────────┐
│ ✅ FILA DE APROVAÇÕES                                │
├──────────────────────────────────────────────────────┤
│                                                       │
│ ⚠️ 3 ITENS AGUARDANDO REVISÃO                        │
│                                                       │
│ ┌─────────────────────────────────────────────────┐ │
│ │ 🔴 URGENTE - 15 min restantes                   │ │
│ │                                                  │ │
│ │ Tipo: Relatório - Dona Maria Silva              │ │
│ │ Motivo: Omitiu medicação (2 tentativas IA)      │ │
│ │ Guardião: João Oliveira                          │ │
│ │                                                  │ │
│ │ [Ver Original] [Ver Versão IA] [Editar]         │ │
│ │ [✓ Aprovar]  [✗ Rejeitar]  [⟲ Retry IA]        │ │
│ └─────────────────────────────────────────────────┘ │
│                                                       │
│ ┌─────────────────────────────────────────────────┐ │
│ │ 🟡 MÉDIO - 2h restantes                         │ │
│ │                                                  │ │
│ │ Tipo: Candidato - Pedro Santos                  │ │
│ │ Motivo: Score 75% (abaixo de 80%)               │ │
│ │ Currículo: 4 anos experiência, sem certificação │ │
│ │                                                  │ │
│ │ [Ver Currículo Completo]                        │ │
│ │ [✓ Convocar]  [✗ Rejeitar]  [💬 Pedir Info]    │ │
│ └─────────────────────────────────────────────────┘ │
│                                                       │
│ ┌─────────────────────────────────────────────────┐ │
│ │ 🟢 BAIXO - 24h restantes                        │ │
│ │                                                  │ │
│ │ Tipo: Escala - Conflito de alocação             │ │
│ │ Problema: 2 guardiões agendados mesmo horário   │ │
│ │                                                  │ │
│ │ [Ver Conflito] [Resolver]                       │ │
│ └─────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────┘
```

**Tipos de itens na fila:**

Cada solução define seus próprios itens e regras de aprovação.

**Itens automáticos:**
- Conteúdo gerado por IA que precisa revisão
- Decisões algorítmicas com baixa confiança
- Conflitos detectados automaticamente

**Itens manuais:**
- Exceções que requerem julgamento humano
- Casos de negócio não cobertos por regras
- Decisões estratégicas de alto impacto

---

## Como as Soluções Usam a Plataforma

Cada solução utiliza os 4 módulos conforme suas necessidades específicas:

| Solução | Dashboards | Notificações | Chat IA | Fila |
|---------|------------|--------------|---------|------|
| **Recrutamento** | Funil, no-show, conversão | Candidato não confirmou | "Taxa no-show esta semana?" | Candidato score <80% |
| **Relatórios** | Enviados/aprovados hoje | Relatório precisa revisão | "Guardiões com melhor NPS?" | Relatório reprovado 2x |
| **Expectativas** | Adesão ao ponto em tempo real | Guardião vermelho em risco | "Por que Ana falha no almoço?" | Exceções reportadas |
| **Matching** | Análises solicitadas/concluídas | Match pronto | "Por que Maria teve 94%?" | - |
| **Dashboard** | É o próprio dashboard | Alertas inteligentes | Análises dos dados | - |
| **Memória** | - | Resumo pronto | Buscar candidato com X skill | - |
| **Chat** | - | - | É o próprio chat | - |

---

## Personas e Casos de Uso

### Responsável pela Administração

**Manhã (08h):**
1. Abre Dashboard → Vê resumo do dia
2. Lê Notificação: "3 candidatos não confirmaram entrevista de hoje"
3. Entra na Fila de Aprovações → Cancela horários e libera agenda
4. Usa Chat IA: "Qual a taxa de no-show esta semana?"

**Tarde (14h):**
1. Recebe Notificação WhatsApp: "Relatório de Dona Maria precisa de revisão"
2. Abre Fila de Aprovações → Vê relatório original vs IA
3. Edita um parágrafo e aprova
4. Volta ao Dashboard → Monitora envios de relatórios do turno

**Noite (19h):**
1. Insight proativo chega: "Taxa de satisfação com relatórios bateu recorde"
2. Usa Chat IA: "Quais guardiões contribuíram para essa melhoria?"
3. Agenda reconhecimento para equipe baseado na análise

---

### Supervisora de Campo

**Durante o dia:**
1. Usa Dashboard mobile → Monitora guardiões em campo
2. Recebe Notificação 🔴: "Pedro (nível vermelho) não bateu ponto - em risco de perder prêmio"
3. Liga para Pedro e registra justificativa
4. Usa Chat IA: "Pedro já teve problemas com ponto antes?"
5. Vê no Dashboard: 8 guardiões em nível vermelho hoje

---

### Analista Financeiro

**Final do mês:**
1. Abre Dashboard Financeiro → KPIs de faturamento
2. Usa Chat IA: "Qual o custo médio por assistido neste mês?"
3. Exporta relatório automático para diretoria
4. Insight proativo: "3 contas vencidas sem notificação enviada"

---

## Interface Unificada

**Para a equipe:**
- Um só lugar para acessar tudo
- Interface consistente entre soluções
- Reduz curva de aprendizado
- Acesso mobile para equipe em campo

**Para a gestão:**
- Visão integrada de todos KPIs
- Auditoria completa de ações
- ROI mensurável por solução
- Rastreabilidade de decisões

**Para tecnologia:**
- Componentes reutilizáveis
- Reduz redundância de código
- Facilita manutenção
- Acelera desenvolvimento de novas soluções

---

## Arquitetura Conceitual

```
┌─────────────────────────────────────────────────────────────┐
│                  PLATAFORMA DE GESTÃO DO CIAPRIME           │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  Dashboards  │  │ Notificações │  │ Insights+Chat│     │
│  │      📊      │  │      🔔      │  │      💬      │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Fila de Aprovações/Revisões ✅               │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                    CAMADA DE INTEGRAÇÃO                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Recrutamento │  │  Relatórios  │  │   Análise    │     │
│  │     Bot      │  │   Humaniz.   │  │   PrimeCare  │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐                        │
│  │   Memória    │  │  Matching    │                        │
│  │  Entrevista  │  │  Inteligente │                        │
│  └──────────────┘  └──────────────┘                        │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                    FONTES DE DADOS                           │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  PrimeCare   │  │   WhatsApp   │  │   MongoDB    │     │
│  │     API      │  │  Business    │  │   (cache)    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Acesso

**URL web:** Acessível de qualquer dispositivo - computador, tablet ou celular.

**Login:** Usuário e senha. Permissões configuráveis por papel.

**Mobile:** PWA (Progressive Web App) para acesso offline quando necessário.
