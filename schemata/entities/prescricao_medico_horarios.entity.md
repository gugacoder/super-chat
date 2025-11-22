---
entity: prescricao_medico_horarios
type:
  - entity
  - entidade
table_name: prescricao_medico_horarios
related_to:
  - prescricao_medicos
  - prescrioes_realizadas
domain: documentacao_cuidados
tags:
  - prescricao_medica
  - horarios
  - medicamentos
  - administracao
  - cronograma
  - saude
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table prescricao_medico_horarios

## Descrição Semântica

- PMH-DS-001: A tabela prescricao_medico_horarios é responsável por armazenar os horários específicos de administração para cada prescrição médica
- PMH-DS-002: A tabela prescricao_medico_horarios possui chave primária UUID representada pelo campo id
- PMH-DS-003: A tabela prescricao_medico_horarios armazena dados sobre horários individuais de administração vinculados a prescrições médicas
- PMH-DS-004: A tabela prescricao_medico_horarios possui controles de auditoria via campos created_at e updated_at
- PMH-DS-005: A tabela prescricao_medico_horarios garante unicidade através do campo id
- PMH-DS-006: A tabela prescricao_medico_horarios possui campo tenant_id como int nullable sem chave estrangeira formal
- PMH-DS-007: A tabela prescricao_medico_horarios é automaticamente excluída quando a prescrição médica associada é removida (CASCADE)
- PMH-DS-008: A tabela prescricao_medico_horarios permite múltiplos horários para uma mesma prescrição médica

## Sinônimos

- PMH-SN-001: A tabela prescricao_medico_horarios é sinônimo de: horário de prescrição médica, horários de prescrição médica, horários de medicação, cronograma de administração, schedule de medicamentos, horários prescritos
- PMH-SN-002: O campo horario da tabela prescricao_medico_horarios é sinônimo de: hora de administração, momento de aplicação, timestamp de medicação
- PMH-SN-003: O campo prescricao_medico_id da tabela prescricao_medico_horarios é sinônimo de: prescrição médica, medicamento prescrito, ordem médica

## Campos

### Identificação

- PMH-CP-ID-001: O campo id da tabela prescricao_medico_horarios é a chave primária char(36) UUID que identifica unicamente cada horário de prescrição
- PMH-CP-ID-002: O campo prescricao_medico_id da tabela prescricao_medico_horarios é chave estrangeira char(36) UUID obrigatória que referencia a prescrição em prescricao_medicos(id)
- PMH-CP-ID-003: O campo tenant_id da tabela prescricao_medico_horarios é int opcional sem constraint de chave estrangeira

### Operacional

- PMH-CP-OP-001: O campo horario da tabela prescricao_medico_horarios é varchar(60) opcional que armazena o horário específico de administração

### Sistema

- PMH-CP-SY-001: O campo created_at da tabela prescricao_medico_horarios é timestamp opcional que registra quando o horário foi criado
- PMH-CP-SY-002: O campo updated_at da tabela prescricao_medico_horarios é timestamp opcional que registra a última atualização do horário

## Relacionamentos

- PMH-RL-001: A tabela prescricao_medico_horarios se relaciona com prescricao_medicos através do campo prescricao_medico_id com ON DELETE CASCADE
- PMH-RL-002: A tabela prescricao_medico_horarios permite múltiplos horários para uma mesma prescrição através de relacionamento um-para-muitos
- PMH-RL-003: A tabela prescricao_medico_horarios é utilizada por prescrioes_realizadas para registrar administrações em horários específicos

## Valores possíveis

- PMH-VP-001: O campo horario da tabela prescricao_medico_horarios pode conter valores como: '08:00', '14:00', '20:00', '06:00', '12:00', '18:00', '22:00'
- PMH-VP-002: O campo horario da tabela prescricao_medico_horarios pode conter descrições como: 'Antes do café', 'Após almoço', 'Ao deitar', 'Se necessário'
- PMH-VP-003: O campo tenant_id da tabela prescricao_medico_horarios pode ser NULL ou conter valores int representando unidades

## Regras de Negócio

- PMH-RN-001: A tabela prescricao_medico_horarios permite que uma prescrição médica tenha múltiplos horários de administração
- PMH-RN-002: A tabela prescricao_medico_horarios é excluída automaticamente quando a prescrição médica vinculada é removida (CASCADE)
- PMH-RN-003: A tabela prescricao_medico_horarios define momentos específicos para administração do medicamento através do campo horario
- PMH-RN-004: A tabela prescricao_medico_horarios deve ter horarios distintos para a mesma prescrição evitando duplicação
- PMH-RN-005: A tabela prescricao_medico_horarios alimenta check-lists de administração de medicamentos e alertas para cuidadores
- PMH-RN-006: A tabela prescricao_medico_horarios é fundamental para garantir cumprimento preciso de prescrições médicas e segurança na administração
- PMH-RN-007: A tabela prescricao_medico_horarios permite flexibilidade ao separar horários da prescrição principal, facilitando ajustes sem modificar a prescrição base
- PMH-RN-008: A tabela prescricao_medico_horarios armazena informações protegidas de saúde (PHI) sujeitas à LGPD
