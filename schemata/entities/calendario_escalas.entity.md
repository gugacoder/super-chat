---
entity: calendario_escalas
type:
  - entity
  - entidade
table_name: calendario_escalas
related_to:
  - assistidos
  - funcionarios
  - unidades
  - troca_plantaos
  - ocorrencias_escala
domain: operacional
tags:
  - calendario
  - plantoes
  - escalas
  - agendamento
  - cuidadores
  - gestao_equipe
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table calendario_escalas

## Descrição Semântica

- CAE-DS-001: Definição de Campo: A tabela calendario_escalas possui os campos: id, tenant_id, assistido_id, funcionario_id, startDate, endDate, dayLong, title, description, recurrence, recurrenceException, turnoId, ocorrenciaId, escala_id_referente, troca_plantao_id, created_at, updated_at
- CAE-DS-002: Definição de Tabela: A tabela calendario_escalas é responsável por armazenar escalas de trabalho dos cuidadores incluindo alocação de funcionários para assistidos em períodos específicos
- CAE-DS-003: Definição de Tabela: A tabela calendario_escalas possui chave primária UUID representada pelo campo id
- CAE-DS-004: Definição de Tabela: A tabela calendario_escalas armazena data/hora de início e fim do plantão, assistido atendido, funcionário escalado, título e descrição do evento, informações de recorrência, turno, ocorrências, referência a escalas trocadas
- CAE-DS-005: Definição de Tabela: A tabela calendario_escalas possui controles de auditoria via campos created_at e updated_at
- CAE-DS-006: Definição de Tabela: A tabela calendario_escalas não possui campos de unicidade além da chave primária permitindo múltiplas escalas por funcionário e assistido
- CAE-DS-007: Definição de Tabela: A tabela calendario_escalas suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CAE-DS-008: Definição de Tabela: A tabela calendario_escalas mantém informações operacionais como turno, ocorrências, e indicador de plantão integral (dayLong)

## Sinônimos

- CAE-SN-001: Definição de Sinônimos: A tabela calendario_escalas é sinônimo de: calendário de escala, calendários de escalas, plantões, escalas de trabalho, alocação de cuidadores, agenda de atendimento, calendário de trabalho
- CAE-SN-002: Definição de Sinônimos: O campo funcionario_id da tabela calendario_escalas é sinônimo de: cuidador, guardião, profissional escalado
- CAE-SN-003: Definição de Sinônimos: O campo assistido_id da tabela calendario_escalas é sinônimo de: paciente, pessoa assistida, residente
- CAE-SN-004: Definição de Sinônimos: O campo startDate da tabela calendario_escalas é sinônimo de: início do plantão, hora de entrada, começo da escala
- CAE-SN-005: Definição de Sinônimos: O campo endDate da tabela calendario_escalas é sinônimo de: fim do plantão, hora de saída, término da escala
- CAE-SN-006: Definição de Sinônimos: O campo dayLong da tabela calendario_escalas é sinônimo de: plantão integral, dia inteiro, 24 horas
- CAE-SN-007: Definição de Sinônimos: O campo turnoId da tabela calendario_escalas é sinônimo de: período, horário de trabalho, jornada
- CAE-SN-008: Definição de Sinônimos: O campo ocorrenciaId da tabela calendario_escalas é sinônimo de: incidente, evento especial, situação
- CAE-SN-009: Definição de Sinônimos: O campo troca_plantao_id da tabela calendario_escalas é sinônimo de: substituição, permuta de plantão

## Campos

### Identificação
- CAE-CP-ID-001: O campo id da tabela calendario_escalas é a chave primária do tipo char(36) UUID que identifica unicamente cada escala de trabalho
- CAE-CP-ID-002: O campo tenant_id da tabela calendario_escalas é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)
- CAE-CP-ID-003: O campo assistido_id da tabela calendario_escalas é chave estrangeira char(36) UUID obrigatória que referencia o assistido em assistidos(id)
- CAE-CP-ID-004: O campo funcionario_id da tabela calendario_escalas é chave estrangeira char(36) UUID opcional que referencia o funcionário em funcionarios(id)
- CAE-CP-ID-005: O campo escala_id_referente da tabela calendario_escalas é char(36) UUID opcional que referencia outra escala relacionada
- CAE-CP-ID-006: O campo troca_plantao_id da tabela calendario_escalas é chave estrangeira char(36) UUID opcional que referencia troca de plantão em troca_plantaos(id)

### Agendamento
- CAE-CP-OT-001: O campo startDate da tabela calendario_escalas é datetime obrigatório que marca o início do plantão ou escala
- CAE-CP-OT-002: O campo endDate da tabela calendario_escalas é datetime obrigatório que marca o fim do plantão ou escala
- CAE-CP-OT-003: O campo dayLong da tabela calendario_escalas é bigint obrigatório com padrão 0 que indica se é plantão de dia inteiro (1) ou parcial (0)
- CAE-CP-OT-004: O campo title da tabela calendario_escalas é varchar(200) obrigatório que contém título ou resumo da escala
- CAE-CP-OT-005: O campo description da tabela calendario_escalas é text opcional que armazena descrição detalhada ou observações da escala

### Recorrência
- CAE-CP-OT-006: O campo recurrence da tabela calendario_escalas é varchar(200) opcional que define padrão de recorrência do evento (diário, semanal, mensal)
- CAE-CP-OT-007: O campo recurrenceException da tabela calendario_escalas é text opcional que registra exceções à regra de recorrência (datas puladas)

### Operacional
- CAE-CP-OP-001: O campo turnoId da tabela calendario_escalas é tinyint opcional que identifica o turno de trabalho (manhã, tarde, noite)
- CAE-CP-OP-002: O campo ocorrenciaId da tabela calendario_escalas é tinyint opcional que registra ocorrências ou eventos especiais durante o plantão

### Sistema
- CAE-CP-SY-001: O campo tenant_id da tabela calendario_escalas é a referência à unidade para isolamento multi-tenant
- CAE-CP-SY-002: O campo created_at da tabela calendario_escalas é timestamp opcional que registra a data e hora de criação do registro
- CAE-CP-SY-003: O campo updated_at da tabela calendario_escalas é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CAE-RL-001: Definição de Relacionamento: A tabela calendario_escalas se relaciona com a tabela assistidos através do campo assistido_id identificando quem será atendido
- CAE-RL-002: Definição de Relacionamento: A tabela calendario_escalas se relaciona com a tabela funcionarios através do campo funcionario_id identificando o cuidador escalado
- CAE-RL-003: Definição de Relacionamento: A tabela calendario_escalas se relaciona com a tabela unidades através do campo tenant_id para isolamento multi-tenant
- CAE-RL-004: Definição de Relacionamento: A tabela calendario_escalas se relaciona com a tabela troca_plantaos através do campo troca_plantao_id com constraint ON DELETE CASCADE
- CAE-RL-005: Definição de Relacionamento: A tabela calendario_escalas possui índice calendario_escalas_assistido_id_foreign para otimizar consultas por assistido
- CAE-RL-006: Definição de Relacionamento: A tabela calendario_escalas possui índice calendario_escalas_funcionario_id_foreign para otimizar consultas por funcionário
- CAE-RL-007: Definição de Relacionamento: A tabela calendario_escalas possui índice calendario_escalas_tenant_id_foreign para otimizar consultas por unidade
- CAE-RL-008: Definição de Relacionamento: A tabela calendario_escalas possui auto-relacionamento através do campo escala_id_referente para vincular escalas relacionadas

## Valores possíveis

- CAE-VP-001: Definição de Valores Possíveis: O campo dayLong da tabela calendario_escalas pode ter os valores: 0 (plantão parcial), 1 (plantão de 24 horas ou dia inteiro)
- CAE-VP-002: Definição de Valores Possíveis: O campo turnoId da tabela calendario_escalas pode ter valores como: 1 (manhã), 2 (tarde), 3 (noite), 4 (integral)
- CAE-VP-003: Definição de Valores Possíveis: O campo recurrence da tabela calendario_escalas pode ter padrões como: "FREQ=DAILY" (diário), "FREQ=WEEKLY;BYDAY=MO,WE,FR" (semanal em dias específicos), "FREQ=MONTHLY" (mensal)
- CAE-VP-004: Definição de Valores Possíveis: O campo title da tabela calendario_escalas aceita descrições como: "Plantão - Assistido João Silva", "Escala Noturna", "Atendimento Integral"

## Regras de Negócio

- CAE-RN-001: A tabela calendario_escalas permite alocação de funcionário para assistido em períodos específicos de tempo
- CAE-RN-002: A tabela calendario_escalas suporta recorrência de eventos permitindo criação de escalas repetitivas (diárias, semanais, mensais)
- CAE-RN-003: A tabela calendario_escalas permite registro de exceções à recorrência para ajustes pontuais
- CAE-RN-004: A tabela calendario_escalas vincula-se a trocas de plantão excluindo escala quando troca é cancelada (CASCADE DELETE)
- CAE-RN-005: A tabela calendario_escalas permite escalas sem funcionário alocado (funcionario_id NULL) representando vagas abertas
- CAE-RN-006: A tabela calendario_escalas classifica plantões por turno (manhã, tarde, noite) através do campo turnoId
- CAE-RN-007: A tabela calendario_escalas registra ocorrências durante plantões através do campo ocorrenciaId
- CAE-RN-009: A tabela calendario_escalas permite vinculação entre escalas através do campo escala_id_referente para rastreamento de mudanças
- CAE-RN-010: A tabela calendario_escalas é fundamental para coordenação de cuidados garantindo cobertura contínua aos assistidos
- CAE-RN-011: A tabela calendario_escalas calcula automaticamente duração do plantão através da diferença entre endDate e startDate
