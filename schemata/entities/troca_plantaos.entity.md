---
entity: troca_plantaos
type:
  - entity
  - entidade
table_name: troca_plantaos
related_to:
  - funcionarios
  - calendario_escalas
domain: operacional
tags:
  - troca_plantao
  - escalas
  - substituicao
  - operacional
  - gestao_turnos
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table troca_plantaos

## Descrição Semântica

- TPL-DS-001: Definição de Tabela: A tabela troca_plantaos tem os campos id, solicitante_id, solicitado_id, escala_id, startDate, endDate, status, created_at, updated_at
- TPL-DS-002: Definição de Tabela: A tabela troca_plantaos é responsável por armazenar as solicitações de troca de plantão entre funcionários cuidadores
- TPL-DS-003: Definição de Campo: O campo id da tabela troca_plantaos é a chave primária UUID que identifica unicamente cada solicitação de troca
- TPL-DS-004: Definição de Tabela: A tabela troca_plantaos armazena dados sobre solicitante, solicitado, período da troca e status da solicitação
- TPL-DS-005: Definição de Tabela: A tabela troca_plantaos possui controles de auditoria via os campos created_at e updated_at
- TPL-DS-006: Definição de Tabela: A tabela troca_plantaos mantém informações operacionais sobre negociações de troca de horários entre funcionários
- TPL-DS-007: Definição de Tabela: A tabela troca_plantaos gerencia o ciclo de vida de solicitações desde a criação até aceite ou recusa

## Sinônimos

- TPL-SN-001: Definição de Sinônimos: A tabela troca_plantaos é sinônimo de: troca de plantão, troca plantão, permuta de plantões, substituição de horários, swap de turnos, negociação de escalas
- TPL-SN-002: Definição de Sinônimos: O campo solicitante_id da tabela troca_plantaos é sinônimo de: funcionário solicitante, quem pede a troca, originador da solicitação
- TPL-SN-003: Definição de Sinônimos: O campo solicitado_id da tabela troca_plantaos é sinônimo de: funcionário solicitado, quem recebe a solicitação, destinatário da troca
- TPL-SN-004: Definição de Sinônimos: O campo escala_id da tabela troca_plantaos é sinônimo de: plantão original, escala a ser trocada, agendamento
- TPL-SN-005: Definição de Sinônimos: O campo startDate da tabela troca_plantaos é sinônimo de: início do plantão, data/hora inicial, começo do turno
- TPL-SN-006: Definição de Sinônimos: O campo endDate da tabela troca_plantaos é sinônimo de: fim do plantão, data/hora final, término do turno
- TPL-SN-007: Definição de Sinônimos: O campo status da tabela troca_plantaos é sinônimo de: situação, estado da solicitação, resultado

## Campos

### Identificação

- TPL-CP-ID-001: Definição de Campo: O campo id da tabela troca_plantaos é do tipo char(36) e representa a chave primária UUID que identifica unicamente cada solicitação de troca
- TPL-CP-ID-002: Definição de Campo: O campo solicitante_id da tabela troca_plantaos é do tipo char(36), obrigatório, e representa a chave estrangeira que identifica o funcionário que solicita a troca
- TPL-CP-ID-003: Definição de Campo: O campo solicitado_id da tabela troca_plantaos é do tipo char(36), obrigatório, e representa a chave estrangeira que identifica o funcionário para quem a troca é solicitada
- TPL-CP-ID-004: Definição de Campo: O campo escala_id da tabela troca_plantaos é do tipo char(36), opcional, e representa a chave estrangeira que identifica a escala original do solicitante

### Período da Troca

- TPL-CP-OT-001: Definição de Campo: O campo startDate da tabela troca_plantaos é do tipo datetime, obrigatório, e armazena a data e hora de início do plantão a ser trocado
- TPL-CP-OT-002: Definição de Campo: O campo endDate da tabela troca_plantaos é do tipo datetime, obrigatório, e armazena a data e hora de término do plantão a ser trocado

### Controle de Status

- TPL-CP-OP-001: Definição de Campo: O campo status da tabela troca_plantaos é do tipo varchar(191), obrigatório, com valor padrão 'pendente', e indica o estado atual da solicitação de troca

### Sistema

- TPL-CP-SY-001: Definição de Campo: O campo created_at da tabela troca_plantaos é do tipo timestamp e registra a data e hora de criação da solicitação
- TPL-CP-SY-002: Definição de Campo: O campo updated_at da tabela troca_plantaos é do tipo timestamp e registra a data e hora da última atualização do registro

## Relacionamentos

- TPL-RL-001: Definição de Relacionamento: A tabela troca_plantaos se relaciona com a tabela funcionarios através do campo solicitante_id, estabelecendo uma relação N:1 onde múltiplas trocas podem ser solicitadas por um funcionário
- TPL-RL-002: Definição de Relacionamento: A tabela troca_plantaos se relaciona com a tabela funcionarios através do campo solicitado_id, estabelecendo uma relação N:1 onde múltiplas trocas podem ser solicitadas para um funcionário
- TPL-RL-003: Definição de Relacionamento: A tabela troca_plantaos se relaciona opcionalmente com a tabela calendario_escalas através do campo escala_id, estabelecendo uma relação N:1
- TPL-RL-004: Definição de Relacionamento: A tabela troca_plantaos possui constraint troca_plantaos_solicitante_id_foreign que garante a integridade referencial com a tabela funcionarios
- TPL-RL-005: Definição de Relacionamento: A tabela troca_plantaos possui constraint troca_plantaos_solicitado_id_foreign que garante a integridade referencial com a tabela funcionarios
- TPL-RL-006: Definição de Relacionamento: A tabela troca_plantaos possui constraint troca_plantaos_escala_id_foreign que garante a integridade referencial com a tabela calendario_escalas

## Valores possíveis

- TPL-VP-001: Definição de Valores Possível: O campo status da tabela troca_plantaos pode ter valores como: "pendente" (aguardando resposta), "aceito" (troca confirmada), "recusado" (troca negada), "cancelado" (solicitação cancelada)
- TPL-VP-002: Definição de Valores Possível: O campo status da tabela troca_plantaos tem valor padrão "pendente" ao criar nova solicitação
- TPL-VP-003: Definição de Valores Possível: O campo escala_id da tabela troca_plantaos pode ser NULL quando a troca não está vinculada a uma escala específica existente
- TPL-VP-004: Definição de Valores Possível: O campo startDate e o campo endDate da tabela troca_plantaos definem o intervalo de tempo do plantão, normalmente seguindo padrão de turnos como 23:00 às 11:00

## Regras de Negócio

- TPL-RN-001: Definição de Tabela: A tabela troca_plantaos exige que cada solicitação identifique claramente o funcionário solicitante e o funcionário solicitado
- TPL-RN-002: Definição de Campo: O campo status da tabela troca_plantaos inicia com valor "pendente" ao ser criada a solicitação
- TPL-RN-003: Definição de Campo: O campo status da tabela troca_plantaos pode ser alterado para "aceito" quando o funcionário solicitado aceita a troca
- TPL-RN-004: Definição de Campo: O campo status da tabela troca_plantaos pode ser alterado para "recusado" quando o funcionário solicitado recusa a troca
- TPL-RN-005: Definição de Campo: O campo status da tabela troca_plantaos pode ser alterado para "cancelado" quando o funcionário solicitante cancela a solicitação antes de ser aceita ou recusada
- TPL-RN-006: Definição de Campo: O campo startDate e o campo endDate da tabela troca_plantaos definem claramente o período do plantão a ser trocado
- TPL-RN-007: Definição de Campo: O campo escala_id da tabela troca_plantaos permite rastrear qual escala original está sendo negociada
- TPL-RN-008: Definição de Tabela: A tabela troca_plantaos quando tem troca aceita exige que a escala original seja atualizada para refletir a mudança de funcionário
- TPL-RN-009: Definição de Tabela: A tabela troca_plantaos mantém histórico completo de todas as negociações de troca entre funcionários
- TPL-RN-010: Definição de Campo: O campo updated_at da tabela troca_plantaos é atualizado quando há mudança de status (aceite ou recusa)
- TPL-RN-011: Definição de Tabela: A tabela troca_plantaos permite que gestores acompanhem e auditem as trocas de plantão entre funcionários
- TPL-RN-012: Definição de Tabela: A tabela troca_plantaos com solicitações aceitas indica acordos formalizados entre funcionários para permuta de horários
- TPL-RN-013: Definição de Tabela: A tabela troca_plantaos registra não apenas trocas aceitas mas também solicitações recusadas ou canceladas para auditoria
