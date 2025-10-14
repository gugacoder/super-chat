---
up: [Arquitetura de Soluções, Dores e Soluções]
related:
  - Recrutamento Automatizado
  - Memória de Entrevista
  - Dashboard Analítico
  - Chat Analítico com IA
  - Humanização de Relatórios
  - Assistente de Expectativas Inteligente
tags: [solução, plataforma, infraestrutura, unificação, gestão, dashboards, notificações]
name: "Plataforma de Gestão para o CiaPrime"
description: "Plataforma centralizada que unifica todas as soluções de automação com 4 módulos: dashboards, notificações, chat IA e fila de aprovações"
created_at: "2025-10-13"
modified_at: "2025-10-13"
---

# Plataforma de Gestão para o CiaPrime

Detalhamento de [[Dores e Soluções]].

## Visão Geral

Plataforma centralizada que unifica a operação e gestão de todas as soluções de automação da Cia Cuidadores. Funciona como o "centro de controle" onde a equipe monitora processos automatizados, recebe alertas inteligentes, aprova ações críticas e interage com dados através de IA.

**Conceito:** Em vez de cada solução ter seu próprio sistema isolado, todas compartilham a mesma plataforma com componentes reutilizáveis.

---

## 4 Módulos Principais

### 1. Dashboards 📊

**O que é:**
Painéis visuais com métricas, KPIs e status em tempo real de todas as operações automatizadas.

**Características:**
- Visualização de dados agregados
- Gráficos e indicadores visuais
- Filtros por período, equipe, assistido
- Exportação de relatórios
- Atualização em tempo real

**Usado por:** Todas as soluções para visualizar métricas relevantes ao seu domínio

**Exemplo visual:**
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
│                                                      │
└─────────────────────────────────────────────────────┘
```

---

### 2. Notificações 🔔

**O que é:**
Sistema de alertas proativos enviados via WhatsApp ou interface da plataforma quando situações críticas ou importantes acontecem.

**Características:**
- Envio multi-canal (WhatsApp, email, push)
- Priorização por severidade (baixa/média/alta/crítica)
- Acionável (clique leva para ação necessária)
- Histórico completo de notificações
- Configurável por usuário/papel

**Tipos de notificação:**

**🔴 Crítica (ação imediata):**
- Candidato com score alto aguardando aprovação há 2h
- Relatório reprovado 2x pelo validador
- Assistido com padrão crítico detectado (recusa de medicação)
- Guardião nível vermelho não bateu ponto e está em risco de perder prêmio

**🟡 Média (ação em até 30min):**
- Candidato faltou à entrevista (iniciar reagendamento)
- Relatório precisa de revisão humana
- Mudança de padrão em assistido (apetite reduzido 2 dias)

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

**Usado por:** Todas as soluções para alertas proativos conforme regras de negócio específicas

---

### 3. Insights + Chat 💬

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
👤 Responsável: "Quantos candidatos se inscreveram esta semana?"

🤖 IA: "Foram 142 candidatos de segunda a hoje (sexta).
      Isso representa um aumento de 23% em relação à
      semana passada (115 candidatos)."
```

**Pergunta complexa:**
```
👤 Responsável: "Qual guardião tem melhor taxa de satisfação
          das famílias nos últimos 3 meses?"

🤖 IA: "Analisando os relatórios dos últimos 3 meses:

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
🤖 IA (notificação matinal):

"Bom dia! Alguns insights de hoje:

📈 Recrutamento está 30% acima da média mensal
⚠️ Taxa de no-show subiu de 25% para 32% esta semana
   → Sugestão: Aumentar frequência de lembretes?

✅ Satisfação com relatórios: 8.9/10 (recorde!)

[Explorar mais insights]"
```

**Usado por:** Todas as soluções para análise conversacional de dados em linguagem natural

---

### 4. Fila de Aprovações/Revisões ✅

**O que é:**
Área de trabalho onde itens que precisam de validação humana ficam aguardando ação da equipe. Não é apenas visualização (dashboard) nem apenas alerta (notificação), mas sim um **espaço operacional** para aprovar/rejeitar/editar.

**Características:**
- Lista priorizada de itens pendentes
- Preview lado a lado (original vs. proposto)
- Ações rápidas (aprovar/rejeitar/editar)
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
│                                                       │
└──────────────────────────────────────────────────────┘
```

**Tipos de itens na fila:**

Cada solução define seus próprios itens e regras de aprovação. Exemplos genéricos:

**Itens automáticos:**
- Conteúdo gerado por IA que precisa revisão
- Decisões algorítmicas com baixa confiança
- Conflitos detectados automaticamente

**Itens manuais:**
- Exceções que requerem julgamento humano
- Casos de negócio não cobertos por regras
- Decisões estratégicas de alto impacto

**Características comuns:**
- Preview do contexto completo
- Ações disponíveis (aprovar/rejeitar/editar)
- Timer de urgência
- Fallback automático quando necessário

**Métricas da fila:**
- Tempo médio de resolução
- Taxa de aprovação humana vs. IA
- Itens que chegaram ao timeout (fallback)
- Distribuição por tipo e prioridade

---

## Como as Soluções Usam a Plataforma

Cada solução documenta em seu próprio arquivo como utiliza os 4 módulos da plataforma. Consulte:

- **Recrutamento Automatizado** → `Recrutamento Automatizado.md`
- **Humanização de Relatórios** → `Humanização de Relatórios.md`
- **Assistente de Expectativas Inteligente** → `Assistente de Expectativas Inteligente.md`
- **Dashboard Analítico** → `Dashboard Analítico.md`
- **Chat Analítico com IA** → `Chat Analítico com IA.md`
- **Memória de Entrevista** → `Memória de Entrevista.md`

**Padrão de uso:** Todas as soluções utilizam os 4 módulos conforme suas necessidades específicas:
- **Dashboards** para visualização de métricas
- **Notificações** para alertas e lembretes
- **Insights + Chat** para análise e perguntas
- **Fila de Aprovações** quando necessitam validação humana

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
│  │   Memória    │  │  Chat IA     │                        │
│  │  Entrevista  │  │   Raciocínio │                        │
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

## Personas e Casos de Uso

### Responsável pela Administração

**Manhã (08h):**
1. Abre **Dashboard** → Vê resumo do dia
2. Lê **Notificação**: "3 candidatos não confirmaram entrevista de hoje"
3. Entra na **Fila de Aprovações** → Cancela horários e libera agenda
4. Usa **Chat IA**: "Qual a taxa de no-show esta semana?"

**Tarde (14h):**
1. Recebe **Notificação** WhatsApp: "Relatório de Dona Maria precisa de revisão"
2. Abre **Fila de Aprovações** → Vê relatório original vs. IA
3. Edita um parágrafo e aprova
4. Volta ao **Dashboard** → Monitora envios de relatórios do turno

**Noite (19h):**
1. **Insight proativo** chega: "Taxa de satisfação com relatórios bateu recorde"
2. Usa **Chat IA**: "Quais guardiões contribuíram para essa melhoria?"
3. Agenda reconhecimento para equipe baseado na análise

---

### Supervisora de Campo

**Durante o dia:**
1. Usa **Dashboard** mobile → Monitora guardiões em campo
2. Recebe **Notificação** 🔴: "Pedro (nível vermelho) não bateu ponto - em risco de perder prêmio"
3. Liga para Pedro e registra justificativa
4. Usa **Chat IA**: "Pedro já teve problemas com ponto antes?"
5. Vê no **Dashboard**: 8 guardiões em nível vermelho hoje

---

### Analista Financeiro

**Final do mês:**
1. Abre **Dashboard Financeiro** → KPIs de faturamento
2. Usa **Chat IA**: "Qual o custo médio por assistido neste mês?"
3. Exporta relatório automático para diretoria
4. **Insight proativo**: "3 contas vencidas sem notificação enviada"

---

## Benefícios da Plataforma Unificada

### ✅ Para a Equipe

**Experiência única:**
- Um só lugar para acessar tudo
- Interface consistente entre soluções
- Reduz curva de aprendizado
- Menos sistemas para gerenciar

**Eficiência:**
- Priorização inteligente de tarefas
- Reduz troca de contexto
- Notificações consolidadas
- Acesso mobile para equipe em campo

---

### ✅ Para a Gestão

**Visão integrada:**
- Todos os KPIs em um lugar
- Correlação entre diferentes áreas
- Identificação de gargalos sistêmicos
- Decisões baseadas em dados completos

**Controle:**
- Auditoria completa de ações
- Rastreabilidade de decisões
- Métricas de uso da plataforma
- ROI mensurável por solução

---

### ✅ Para a Tecnologia

**Arquitetura reutilizável:**
- Componentes compartilhados
- Reduz redundância de código
- Facilita manutenção
- Acelera desenvolvimento de novas soluções

**Escalabilidade:**
- Adicionar nova solução = conectar aos 4 módulos
- Infraestrutura compartilhada
- Custos otimizados

---

## Tecnologias Base

**Frontend:**
- Interface web responsiva (desktop + mobile)
- Framework: React ou Vue.js
- Componentes reutilizáveis
- PWA (Progressive Web App) para acesso offline

**Backend:**
- Orquestração: n8n
- API Gateway: Node.js + Express
- Cache: MongoDB (já configurado)
- Fila de mensagens: Redis (para notificações)

**IA:**
- OpenAI GPT-4 (geração e análise)
- Claude API (raciocínio complexo)
- RAG com Qdrant (busca vetorial)

**Integrações:**
- PrimeCare API
- WhatsApp Business API
- Email (SMTP)
- Calendário (Google Calendar)

---

## Roadmap de Implementação

### Fase 1: Fundação (2 semanas)
- Estrutura básica da plataforma
- Sistema de autenticação
- Layout responsivo dos 4 módulos
- Integração com PrimeCare (leitura)

### Fase 2: Módulos Essenciais (3 semanas)
- Dashboard com KPIs básicos
- Sistema de notificações (WhatsApp + in-app)
- Fila de aprovações com ações básicas
- Primeira solução integrada: Relatórios

### Fase 3: Inteligência (3 semanas)
- Chat com IA funcional
- Insights proativos
- Segunda solução integrada: Recrutamento
- Análise de padrões

### Fase 4: Expansão (2 semanas)
- Demais soluções integradas
- Dashboard personalizado por usuário
- Mobile app (PWA)
- Treinamento da equipe

---

## Métricas de Sucesso

**Adoção:**
- 90%+ da equipe usando diariamente
- Tempo médio na plataforma: 30+ min/dia
- Taxa de resolução na fila: 95%+

**Eficiência:**
- Redução de 70% no tempo de tarefas manuais
- Resposta a alertas em < 15 min
- 80%+ das decisões tomadas com dados da plataforma

**Satisfação:**
- NPS da equipe: 8+
- Redução de reclamações sobre ferramentas
- Aumento de autonomia operacional

---

**Última atualização:** 2025-10-13
**Status:** Conceito em planejamento
