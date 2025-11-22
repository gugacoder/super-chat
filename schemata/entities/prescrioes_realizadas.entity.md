---
entity: prescrioes_realizadas
type:
  - entity
  - entidade
table_name: prescrioes_realizadas
related_to:
  - assistidos
  - prescricao_enfermagems
  - prescricao_medicos
  - prescricao_dietas
  - users
  - prescricao_medico_horarios
domain: documentacao_cuidados
tags:
  - prescricoes
  - execucao
  - medicacao
  - tratamento
  - documentacao
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table prescrioes_realizadas

## Descrição Semântica

- PRZ-DS-001: A tabela prescrioes_realizadas é responsável por registrar a execução efetiva de prescrições médicas, de enfermagem e dietas
- PRZ-DS-002: A tabela prescrioes_realizadas possui chave primária UUID representada pelo campo id
- PRZ-DS-003: A tabela prescrioes_realizadas armazena dados sobre qual prescrição foi realizada (médica, enfermagem ou dieta), assistido, cuidador responsável, horário previsto e observações da execução
- PRZ-DS-004: A tabela prescrioes_realizadas possui controles de auditoria via campos created_at e updated_at
- PRZ-DS-005: A tabela prescrioes_realizadas garante unicidade através do campo id
- PRZ-DS-006: A tabela prescrioes_realizadas não possui suporte a multi-tenancy explícito mas herda através do assistido
- PRZ-DS-007: A tabela prescrioes_realizadas permite registrar execução de três tipos de prescrições através de campos opcionais
- PRZ-DS-008: A tabela prescrioes_realizadas registra o profissional que executou através do campo guardiao_id

## Sinônimos

- PRZ-SN-001: A tabela prescrioes_realizadas é sinônimo de: prescrição realizada, prescrições realizadas, execuções de prescrição, administrações realizadas, registro de aplicação, checagem de medicamento
- PRZ-SN-002: O campo prescricao_medica_id da tabela prescrioes_realizadas é sinônimo de: prescrição de medicamento executada, administração de droga
- PRZ-SN-003: O campo prescricao_enfermagem_id da tabela prescrioes_realizadas é sinônimo de: cuidado de enfermagem executado, procedimento realizado
- PRZ-SN-004: O campo prescricao_dieta_id da tabela prescrioes_realizadas é sinônimo de: refeição oferecida, dieta administrada
- PRZ-SN-005: O campo guardiao_id da tabela prescrioes_realizadas é sinônimo de: cuidador executor, profissional que administrou, responsável pela aplicação
- PRZ-SN-006: O campo horario_id da tabela prescrioes_realizadas é sinônimo de: horário agendado, momento previsto da administração
- PRZ-SN-007: O campo observacao da tabela prescrioes_realizadas é sinônimo de: notas da execução, intercorrências, anotações do cuidador

## Campos

### Identificação

- PRZ-CP-ID-001: O campo id da tabela prescrioes_realizadas é a chave primária char(36) UUID que identifica unicamente cada registro de execução
- PRZ-CP-ID-002: O campo assistido_id da tabela prescrioes_realizadas é char(36) UUID obrigatório que referencia o paciente
- PRZ-CP-ID-003: O campo prescricao_enfermagem_id da tabela prescrioes_realizadas é char(36) UUID opcional que referencia a prescrição de enfermagem executada
- PRZ-CP-ID-004: O campo prescricao_medica_id da tabela prescrioes_realizadas é char(36) UUID opcional que referencia a prescrição médica executada
- PRZ-CP-ID-005: O campo prescricao_dieta_id da tabela prescrioes_realizadas é char(36) UUID opcional que referencia a dieta administrada
- PRZ-CP-ID-006: O campo guardiao_id da tabela prescrioes_realizadas é chave estrangeira char(36) UUID opcional que referencia o cuidador em users(id)
- PRZ-CP-ID-007: O campo horario_id da tabela prescrioes_realizadas é char(36) UUID opcional que referencia o horário programado

### Operacional

- PRZ-CP-OP-001: O campo observacao da tabela prescrioes_realizadas é text opcional que armazena observações sobre a execução

### Sistema

- PRZ-CP-SY-001: O campo created_at da tabela prescrioes_realizadas é timestamp opcional que registra a data e hora exata da execução
- PRZ-CP-SY-002: O campo updated_at da tabela prescrioes_realizadas é timestamp opcional que registra a última atualização

## Relacionamentos

- PRZ-RL-001: A tabela prescrioes_realizadas se relaciona implicitamente com assistidos através do campo assistido_id
- PRZ-RL-002: A tabela prescrioes_realizadas se relaciona implicitamente com prescricao_enfermagems através do campo prescricao_enfermagem_id
- PRZ-RL-003: A tabela prescrioes_realizadas se relaciona implicitamente com prescricao_medicos através do campo prescricao_medica_id
- PRZ-RL-004: A tabela prescrioes_realizadas se relaciona implicitamente com prescricao_dietas através do campo prescricao_dieta_id
- PRZ-RL-005: A tabela prescrioes_realizadas se relaciona com users através do campo guardiao_id identificando o executor
- PRZ-RL-006: A tabela prescrioes_realizadas possui índice prescrioes_realizadas_guardiao_id_foreign para otimizar consultas por cuidador

## Valores possíveis

- PRZ-VP-001: Apenas um dos três campos de prescrição (prescricao_enfermagem_id, prescricao_medica_id, prescricao_dieta_id) deve estar preenchido por registro
- PRZ-VP-002: O campo observacao da tabela prescrioes_realizadas aceita texto livre para documentar intercorrências, recusas, reações adversas

## Regras de Negócio

- PRZ-RN-001: A tabela prescrioes_realizadas documenta a execução efetiva de prescrições médicas, de enfermagem e dietas
- PRZ-RN-002: A tabela prescrioes_realizadas exige que exatamente uma das três referências de prescrição esteja preenchida
- PRZ-RN-003: A tabela prescrioes_realizadas registra o profissional responsável pela execução através do campo guardiao_id
- PRZ-RN-004: A tabela prescrioes_realizadas permite vincular a execução ao horário programado através do campo horario_id
- PRZ-RN-005: A tabela prescrioes_realizadas utiliza created_at como timestamp da execução efetiva da prescrição
- PRZ-RN-006: A tabela prescrioes_realizadas é fundamental para compliance regulatório e rastreabilidade de cuidados
- PRZ-RN-007: A tabela prescrioes_realizadas permite auditoria completa de administração de medicamentos e procedimentos
- PRZ-RN-008: A tabela prescrioes_realizadas armazena dados sensíveis de saúde (PHI) sujeitos à LGPD
