---
module: escalas
type: user_stories
domain: gestao_operacional
tags:
  - escalas
  - plantoes
  - supervisao
  - horas_extras
  - ocorrencias
  - relatorios
created_at: 2025-10-24
modified_at: 2025-11-18
---

# User Stories - Módulo Escalas

> **Documento de Engenharia Reversa**
> **Módulo**: Escalas
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## US018: Criar Escala de Trabalho

**Como** coordenador de operações
**Quero** criar e gerenciar escalas de trabalho dos guardiões
**Para** garantir cobertura adequada de atendimento aos assistidos

### Critérios de Sucesso
- Sistema exige seleção de assistido e período (data/hora início e fim)
- Permite associar funcionário/guardião à escala
- Permite definir turno de trabalho (matutino, vespertino, noturno)
- Suporta configuração de recorrência para escalas repetitivas
- Permite adicionar descrição com observações importantes
- Valida conflitos de horário para o mesmo funcionário
- Aplica filtro automático por tenant_id

### Campos Identificados

**Obrigatórios (*)**:
- Assistido (dropdown)
- Data/Hora de Início
- Data/Hora de Fim
- Título da Escala
- Tenant ID (automático)

**Opcionais**:
- Funcionário/Guardião (dropdown)
- Turno (dropdown)
- Descrição
- Recorrência (configuração)
- Exceções de Recorrência
- Ocorrência (tipo/categoria)
- Escala de Referência (para substituições)

### Rotas
- `/escalas` - Gerenciamento principal
- `/escala` - Visualização para impressão

---

## US019: Gerenciar Escala de Supervisão

**Como** gestor administrativo
**Quero** criar escalas específicas para supervisores
**Para** garantir supervisão adequada das equipes de guardiões

### Critérios de Sucesso
- Sistema valida que funcionário possui perfil de supervisor
- Permite definir área/equipe de supervisão
- Gera visualização específica para impressão
- Permite configurar rodízio de supervisores
- Mantém histórico de supervisões realizadas

### Campos Específicos
- Supervisor (dropdown - apenas perfil supervisor)
- Área de Supervisão
- Equipe Supervisionada
- Tipo de Supervisão (presencial/remota)

### Rotas
- `/escala-supervisao` - Gerenciamento
- `/imprimir-escala-supervisao` - Impressão formatada

---

## US020: Gerar Recibo de Horas Extras

**Como** profissional financeiro
**Quero** gerar recibos de horas extras das escalas
**Para** processar pagamentos adicionais corretamente

### Critérios de Sucesso
- Sistema calcula automaticamente horas extras baseado na escala
- Identifica trabalho em feriados e fins de semana
- Aplica percentuais diferenciados conforme legislação
- Gera recibo com detalhamento das horas
- Permite aprovação por supervisor
- Integra com módulo financeiro para pagamento

### Informações do Recibo
- Funcionário
- Período
- Horas normais vs extras
- Percentual aplicado
- Valor calculado
- Justificativa
- Aprovações necessárias

### Rota
`/recibo-extra`

---

## US021: Visualizar Relatórios de Escalas

**Como** coordenador ou gestor
**Quero** visualizar relatórios consolidados de escalas
**Para** analisar cobertura, ocupação e custos operacionais

### Critérios de Sucesso
- Relatório por período selecionado
- Filtros por assistido, funcionário, unidade
- Estatísticas de cobertura (% preenchimento)
- Análise de ocorrências e faltas
- Indicadores de horas extras
- Exportação em PDF e Excel
- Gráficos de ocupação

### Tipos de Relatórios
- Escalas por Assistido
- Escalas por Funcionário
- Análise de Cobertura
- Ocorrências e Substituições
- Horas Extras Consolidadas
- Custos por Período

### Rota
`/relatorios`

---

## US022: Registrar Ocorrências na Escala

**Como** supervisor ou coordenador
**Quero** registrar ocorrências durante a execução das escalas
**Para** manter histórico de eventos e justificar alterações

### Critérios de Sucesso
- Permite registrar diferentes tipos de ocorrência
- Exige descrição detalhada do evento
- Registra data/hora da ocorrência
- Associa responsável pelo registro
- Permite anexar documentos comprobatórios
- Notifica gestores sobre ocorrências críticas
- Mantém histórico completo auditável

### Tipos de Ocorrências
- Atraso
- Falta sem justificativa
- Falta justificada
- Substituição de funcionário
- Emergência médica
- Intercorrência com assistido
- Alteração de horário
- Cancelamento de escala

### Campos da Ocorrência
- Tipo (dropdown)
- Descrição detalhada*
- Data/Hora*
- Funcionário envolvido
- Providências tomadas
- Anexos
- Necessita substituição (sim/não)

---

**Total**: 5 user stories (US018-US022)
**Rotas documentadas**: 6 rotas do módulo de escalas
**Última atualização**: 2025-10-24