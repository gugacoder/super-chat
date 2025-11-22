---
entity: calendario_escalas_supervisao
type:
  - entity
  - entidade
table_name: calendario_escalas_supervisao
related_to:
  - funcionarios
  - assistidos
  - unidades
domain: operacional
tags:
  - calendario
  - supervisao
  - agendamento
  - supervisores
  - gestao_operacional
  - escalas
  - visitas
  - auditoria_qualidade
  - multi_tenancy
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table calendario_escalas_supervisao

## Descrição Semântica

- CES-DS-001: Definição de Tabela: A tabela calendario_escalas_supervisao tem os campos id, tenant_id, funcionario_id, assistido_id, startDate, endDate, allDay, title, description, recurrence, recurrenceException, created_at, updated_at
- CES-DS-002: Definição de Tabela: A tabela calendario_escalas_supervisao é responsável por armazenar escalas de trabalho de supervisores incluindo visitas programadas a assistidos e períodos de supervisão
- CES-DS-003: Definição de Tabela: A tabela calendario_escalas_supervisao possui chave primária UUID representada pelo campo id
- CES-DS-004: Definição de Tabela: A tabela calendario_escalas_supervisao armazena dados sobre data/hora de início e fim da atividade, funcionário supervisor, assistido visitado (opcional), título e descrição do evento, informações de recorrência, e indicador de dia inteiro
- CES-DS-005: Definição de Tabela: A tabela calendario_escalas_supervisao possui controles de auditoria via campos created_at e updated_at
- CES-DS-006: Definição de Tabela: A tabela calendario_escalas_supervisao garante unicidade através do campo id (chave primária)
- CES-DS-007: Definição de Tabela: A tabela calendario_escalas_supervisao suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CES-DS-008: Definição de Tabela: A tabela calendario_escalas_supervisao permite múltiplas atividades por supervisor através de registros distintos
- CES-DS-009: Definição de Tabela: A tabela calendario_escalas_supervisao suporta recorrência de eventos através dos campos recurrence e recurrenceException
- CES-DS-010: Definição de Tabela: A tabela calendario_escalas_supervisao permite agendamento de visitas de supervisão com horários específicos ou dia inteiro
- CES-DS-011: Definição de Tabela: A tabela calendario_escalas_supervisao suporta recorrência de atividades permitindo criação de agendas repetitivas de supervisão
- CES-DS-012: Definição de Tabela: A tabela calendario_escalas_supervisao permite registro de exceções à recorrência para ajustes pontuais no calendário
- CES-DS-013: Definição de Tabela: A tabela calendario_escalas_supervisao permite atividades genéricas sem assistido específico (assistido_id NULL) representando supervisão geral ou administrativa
- CES-DS-014: Definição de Tabela: A tabela calendario_escalas_supervisao diferencia-se de calendario_escalas por ser específica para supervisores não para cuidadores diretos
- CES-DS-016: Definição de Tabela: A tabela calendario_escalas_supervisao é ferramenta para garantia de qualidade através de visitas programadas aos assistidos
- CES-DS-017: Definição de Tabela: A tabela calendario_escalas_supervisao permite planejamento estratégico de auditorias e inspeções de qualidade
- CES-DS-018: Definição de Tabela: A tabela calendario_escalas_supervisao calcula automaticamente duração da supervisão através da diferença entre endDate e startDate

## Sinônimos

- CES-SN-001: Definição de Sinônimos: A tabela calendario_escalas_supervisao é sinônimo de: calendário de escalas de supervisão, calendários de escalas de supervisão, agenda de supervisão, visitas programadas, calendário de supervisores, escalas de inspeção
- CES-SN-002: Definição de Sinônimos: O campo funcionario_id da tabela calendario_escalas_supervisao é sinônimo de: supervisor, coordenador, gestor de qualidade
- CES-SN-003: Definição de Sinônimos: O campo assistido_id da tabela calendario_escalas_supervisao é sinônimo de: paciente visitado, residente inspecionado
- CES-SN-004: Definição de Sinônimos: O campo startDate da tabela calendario_escalas_supervisao é sinônimo de: início da visita, hora de chegada, começo da supervisão
- CES-SN-005: Definição de Sinônimos: O campo endDate da tabela calendario_escalas_supervisao é sinônimo de: fim da visita, hora de saída, término da supervisão
- CES-SN-006: Definição de Sinônimos: O campo allDay da tabela calendario_escalas_supervisao é sinônimo de: dia inteiro, jornada completa, período integral

## Campos

### Identificação
- CES-CP-ID-001: Definição de Campo: O campo id da tabela calendario_escalas_supervisao é a chave primária do tipo char(36) UUID que identifica unicamente cada atividade de supervisão
- CES-CP-ID-002: Definição de Campo: O campo tenant_id da tabela calendario_escalas_supervisao é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)
- CES-CP-ID-003: Definição de Campo: O campo funcionario_id da tabela calendario_escalas_supervisao é chave estrangeira char(36) UUID obrigatória que referencia o supervisor em funcionarios(id)
- CES-CP-ID-004: Definição de Campo: O campo assistido_id da tabela calendario_escalas_supervisao é chave estrangeira char(36) UUID opcional que referencia o assistido em assistidos(id)

### Operacional
- CES-CP-OP-001: Definição de Campo: O campo startDate da tabela calendario_escalas_supervisao é datetime obrigatório que marca o início da atividade de supervisão
- CES-CP-OP-002: Definição de Campo: O campo endDate da tabela calendario_escalas_supervisao é datetime obrigatório que marca o fim da atividade de supervisão
- CES-CP-OP-003: Definição de Campo: O campo allDay da tabela calendario_escalas_supervisao é tinyint(1) obrigatório com padrão 0 que indica se é atividade de dia inteiro (1) ou período específico (0)
- CES-CP-OP-004: Definição de Campo: O campo title da tabela calendario_escalas_supervisao é varchar(200) obrigatório que contém título ou resumo da atividade
- CES-CP-OP-005: Definição de Campo: O campo description da tabela calendario_escalas_supervisao é text opcional que armazena descrição detalhada ou objetivos da supervisão
- CES-CP-OP-006: Definição de Campo: O campo recurrence da tabela calendario_escalas_supervisao é varchar(200) opcional que define padrão de recorrência do evento (diário, semanal, mensal)
- CES-CP-OP-007: Definição de Campo: O campo recurrenceException da tabela calendario_escalas_supervisao é text opcional que registra exceções à regra de recorrência (datas puladas)

### Sistema
- CES-CP-SY-001: Definição de Campo: O campo tenant_id da tabela calendario_escalas_supervisao é a referência à unidade para isolamento multi-tenant
- CES-CP-SY-002: Definição de Campo: O campo created_at da tabela calendario_escalas_supervisao é timestamp opcional que registra a data e hora de criação do registro
- CES-CP-SY-003: Definição de Campo: O campo updated_at da tabela calendario_escalas_supervisao é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CES-RL-001: Definição de Relacionamento: A tabela calendario_escalas_supervisao se relaciona com funcionarios através do campo funcionario_id identificando o supervisor
- CES-RL-002: Definição de Relacionamento: A tabela calendario_escalas_supervisao se relaciona opcionalmente com assistidos através do campo assistido_id identificando visitas específicas
- CES-RL-003: Definição de Relacionamento: A tabela calendario_escalas_supervisao se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- CES-RL-004: Definição de Relacionamento: A tabela calendario_escalas_supervisao possui índice calendario_escalas_supervisao_funcionario_id_foreign para otimizar consultas por supervisor
- CES-RL-005: Definição de Relacionamento: A tabela calendario_escalas_supervisao possui índice calendario_escalas_supervisao_assistido_id_foreign para otimizar consultas por assistido
- CES-RL-006: Definição de Relacionamento: A tabela calendario_escalas_supervisao possui índice calendario_escalas_supervisao_tenant_id_foreign para otimizar consultas por unidade

## Valores possíveis

- CES-VP-001: Definição de Valores Possível: O campo allDay da tabela calendario_escalas_supervisao pode ter os valores: 0 (período específico com horários definidos), 1 (atividade de dia inteiro)
- CES-VP-002: Definição de Valores Possível: O campo recurrence da tabela calendario_escalas_supervisao pode ter padrões como: "FREQ=DAILY" (visitas diárias), "FREQ=WEEKLY;BYDAY=MO,WE,FR" (supervisão semanal em dias específicos), "FREQ=MONTHLY" (mensal)
- CES-VP-003: Definição de Valores Possível: O campo title da tabela calendario_escalas_supervisao aceita até 200 caracteres com descrições como: "Visita de Supervisão - João Silva", "Auditoria de Qualidade", "Reunião de Alinhamento"
