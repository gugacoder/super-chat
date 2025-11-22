---
entity: prescricao_medicos
type:
  - entity
  - entidade
table_name: prescricao_medicos
related_to:
  - assistidos
  - medicamentos
  - unidades
  - prescricao_medico_horarios
domain: documentacao_cuidados
tags:
  - prescricoes
  - medicacao
  - tratamento_medico
  - saude
  - multi_tenancy
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table prescricao_medicos

## Descrição Semântica

- PRM-DS-001: A tabela prescricao_medicos é responsável por armazenar prescrições médicas de medicamentos para pacientes assistidos
- PRM-DS-002: A tabela prescricao_medicos possui chave primária UUID representada pelo campo id
- PRM-DS-003: A tabela prescricao_medicos armazena dados completos sobre medicamento prescrito, dosagem, via de administração, frequência, quantidade, dias da semana, período de tratamento e observações médicas
- PRM-DS-004: A tabela prescricao_medicos possui controles de auditoria via campos created_at e updated_at
- PRM-DS-005: A tabela prescricao_medicos garante unicidade através do campo id
- PRM-DS-006: A tabela prescricao_medicos suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- PRM-DS-007: A tabela prescricao_medicos permite definir tratamentos temporários através de data_inicio e data_termino
- PRM-DS-008: A tabela prescricao_medicos possui cascade delete para assistido e medicamento garantindo integridade referencial

## Sinônimos

- PRM-SN-001: A tabela prescricao_medicos é sinônimo de: prescrição médica, prescrições médicas, receitas médicas, ordens de medicação, plano terapêutico medicamentoso
- PRM-SN-002: O campo medicamento_id da tabela prescricao_medicos é sinônimo de: droga prescrita, fármaco, remédio
- PRM-SN-003: O campo dosagem da tabela prescricao_medicos é sinônimo de: dose, concentração, quantidade por administração
- PRM-SN-004: O campo via da tabela prescricao_medicos é sinônimo de: via de administração, rota de administração, forma de aplicação
- PRM-SN-005: O campo frequencia da tabela prescricao_medicos é sinônimo de: intervalo de administração, periodicidade, posologia
- PRM-SN-006: O campo quantidade da tabela prescricao_medicos é sinônimo de: número de unidades, quantidade por dose
- PRM-SN-007: O campo dias_semana da tabela prescricao_medicos é sinônimo de: dias de administração, cronograma semanal
- PRM-SN-008: O campo data_inicio da tabela prescricao_medicos é sinônimo de: início do tratamento, começo da medicação
- PRM-SN-009: O campo data_termino da tabela prescricao_medicos é sinônimo de: fim do tratamento, término da medicação, data de suspensão

## Campos

### Identificação

- PRM-CP-ID-001: O campo id da tabela prescricao_medicos é a chave primária char(36) UUID que identifica unicamente cada prescrição médica
- PRM-CP-ID-002: O campo assistido_id da tabela prescricao_medicos é chave estrangeira char(36) UUID obrigatória que referencia o paciente em assistidos(id)
- PRM-CP-ID-003: O campo medicamento_id da tabela prescricao_medicos é chave estrangeira char(36) UUID obrigatória que referencia o medicamento em medicamentos(id)
- PRM-CP-ID-004: O campo tenant_id da tabela prescricao_medicos é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id) **[MULTI-TENANCY]**

### Operacional

- PRM-CP-OP-001: O campo dosagem da tabela prescricao_medicos é varchar(60) opcional que especifica a dose do medicamento
- PRM-CP-OP-002: O campo via da tabela prescricao_medicos é tinyint opcional que categoriza a via de administração do medicamento
- PRM-CP-OP-003: O campo frequencia da tabela prescricao_medicos é tinyint opcional que define a periodicidade de administração
- PRM-CP-OP-004: O campo quantidade da tabela prescricao_medicos é varchar(4) opcional que indica a quantidade de unidades por administração
- PRM-CP-OP-005: O campo dias_semana da tabela prescricao_medicos é varchar(20) opcional que especifica em quais dias da semana o medicamento deve ser administrado
- PRM-CP-OP-006: O campo data_inicio da tabela prescricao_medicos é date opcional que registra quando o tratamento deve começar
- PRM-CP-OP-007: O campo data_termino da tabela prescricao_medicos é date opcional que registra quando o tratamento deve terminar
- PRM-CP-OP-008: O campo observacao da tabela prescricao_medicos é text opcional que armazena observações médicas adicionais sobre a prescrição

### Sistema

- PRM-CP-SY-001: O campo created_at da tabela prescricao_medicos é timestamp opcional que registra a data e hora de criação da prescrição
- PRM-CP-SY-002: O campo updated_at da tabela prescricao_medicos é timestamp opcional que registra a data e hora da última atualização

## Relacionamentos

- PRM-RL-001: A tabela prescricao_medicos se relaciona com assistidos através do campo assistido_id com ON DELETE CASCADE
- PRM-RL-002: A tabela prescricao_medicos se relaciona com medicamentos através do campo medicamento_id com ON DELETE CASCADE
- PRM-RL-003: A tabela prescricao_medicos se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- PRM-RL-004: A tabela prescricao_medicos é referenciada por prescricao_medico_horarios para definir horários específicos de administração
- PRM-RL-005: A tabela prescricao_medicos possui índice prescricao_medicos_tenant_id_foreign para otimizar consultas por unidade
- PRM-RL-006: A tabela prescricao_medicos possui índice prescricao_medicos_medicamento_id_foreign para otimizar consultas por medicamento
- PRM-RL-007: A tabela prescricao_medicos possui índice prescricao_medicos_assistido_id_foreign para otimizar consultas por paciente

## Valores possíveis

- PRM-VP-001: O campo dosagem da tabela prescricao_medicos aceita formatos como: "10mg", "5ml", "1 comprimido", "2 gotas", "1/2 envelope"
- PRM-VP-002: O campo via da tabela prescricao_medicos pode ter valores como: 1 (oral), 2 (intravenosa), 3 (intramuscular), 4 (subcutânea), 5 (tópica), 6 (ocular), 7 (nasal), 8 (retal)
- PRM-VP-003: O campo frequencia da tabela prescricao_medicos pode ter valores como: 1 (uma vez ao dia), 2 (duas vezes ao dia), 3 (três vezes ao dia), 4 (quatro vezes ao dia), 8 (SOS - se necessário)
- PRM-VP-004: O campo quantidade da tabela prescricao_medicos aceita até 4 caracteres para valores como: "1", "2", "1.5", "0.5"
- PRM-VP-005: O campo dias_semana da tabela prescricao_medicos pode conter valores como: "2,3,4,5,6" (segunda a sexta), "1,7" (final de semana), "todos" (todos os dias)
- PRM-VP-006: O campo data_inicio da tabela prescricao_medicos aceita datas no formato: YYYY-MM-DD
- PRM-VP-007: O campo data_termino da tabela prescricao_medicos aceita datas no formato: YYYY-MM-DD e deve ser posterior a data_inicio

## Regras de Negócio

- PRM-RN-001: A tabela prescricao_medicos registra prescrições médicas completas incluindo medicamento, dose, via, frequência e duração
- PRM-RN-002: A tabela prescricao_medicos permite tratamentos com duração definida através de data_inicio e data_termino
- PRM-RN-003: A tabela prescricao_medicos permite tratamentos contínuos deixando data_termino em NULL
- PRM-RN-004: A tabela prescricao_medicos permite especificar dias específicos da semana para administração através do campo dias_semana
- PRM-RN-005: A tabela prescricao_medicos categoriza via de administração e frequência através de códigos numéricos
- PRM-RN-006: A tabela prescricao_medicos possui cascade delete garantindo exclusão automática ao remover assistido ou medicamento
- PRM-RN-007: A tabela prescricao_medicos serve como base para geração de horários específicos de administração via prescricao_medico_horarios
- PRM-RN-008: A tabela prescricao_medicos é fundamental para controle de medicamentos e segurança do paciente
- PRM-RN-009: A tabela prescricao_medicos armazena dados sensíveis de saúde (PHI) sujeitos à LGPD
