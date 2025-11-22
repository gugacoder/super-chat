---
entity: reclamacoes_colegas
type:
  - entity
  - entidade
table_name: reclamacoes_colegas
related_to:
  - users
  - funcionarios
domain: recursos_humanos
tags:
  - rh
  - reclamacao
  - funcionario
  - conflito
  - ocorrencia
  - soft_delete
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table reclamacoes_colegas

## Descrição Semântica

- RCL-DS-001: A tabela reclamacoes_colegas é responsável por armazenar reclamações entre funcionários (colegas de trabalho)
- RCL-DS-002: A tabela reclamacoes_colegas possui chave primária UUID representada pelo campo id
- RCL-DS-003: A tabela reclamacoes_colegas armazena dados sobre data da ocorrência, descrição, reclamante e reclamado
- RCL-DS-004: A tabela reclamacoes_colegas possui controles de auditoria via campos created_at, updated_at e deleted_at
- RCL-DS-005: A tabela reclamacoes_colegas garante unicidade através do campo id (chave primária)
- RCL-DS-006: A tabela reclamacoes_colegas possui controles de soft delete via campo deleted_at
- RCL-DS-007: A tabela reclamacoes_colegas mantém informações para gestão de conflitos e clima organizacional
- RCL-DS-008: A tabela reclamacoes_colegas permite rastrear reclamações entre membros da equipe
- RCL-DS-009: A tabela reclamacoes_colegas preserva histórico completo através de soft delete e relacionamentos SET NULL

## Sinônimos

- RCL-SN-001: A tabela reclamacoes_colegas é sinônimo de: reclamação de colega, reclamações de colegas, queixas entre funcionários, conflitos internos, reclamações trabalhistas, incidentes entre colaboradores
- RCL-SN-002: O campo data_ocorrencia é sinônimo de: data do incidente, quando ocorreu, data da reclamação
- RCL-SN-003: O campo user_id é sinônimo de: quem registrou, identificador do relator, responsável pelo registro
- RCL-SN-004: O campo colega_id é sinônimo de: funcionário reclamante, quem reclamou, autor da queixa
- RCL-SN-005: O campo funcionario_id é sinônimo de: funcionário reclamado, alvo da reclamação, funcionário envolvido
- RCL-SN-006: O campo descricao é sinônimo de: relato, detalhes da reclamação, descrição do conflito

## Campos

### Identificação (CP-ID)

- RCL-CP-ID-001: O campo id da tabela reclamacoes_colegas é a chave primária UUID do tipo char(36)
- RCL-CP-ID-002: O campo user_id da tabela reclamacoes_colegas é uma chave estrangeira UUID opcional do tipo char(36) que referencia a tabela users
- RCL-CP-ID-003: O campo colega_id da tabela reclamacoes_colegas é uma chave estrangeira UUID opcional do tipo char(36) que referencia a tabela funcionarios
- RCL-CP-ID-004: O campo funcionario_id da tabela reclamacoes_colegas é uma chave estrangeira UUID opcional do tipo char(36) que referencia a tabela funcionarios

### Operacional (CP-OP)

- RCL-CP-OP-001: O campo data_ocorrencia da tabela reclamacoes_colegas é um campo date obrigatório que registra quando o incidente ocorreu
- RCL-CP-OP-002: O campo descricao da tabela reclamacoes_colegas é um campo text obrigatório que contém os detalhes da reclamação

### Sistema (CP-SY)

- RCL-CP-SY-001: O campo created_at da tabela reclamacoes_colegas é um timestamp que registra a data e hora de criação do registro
- RCL-CP-SY-002: O campo updated_at da tabela reclamacoes_colegas é um timestamp que registra a data e hora da última atualização
- RCL-CP-SY-003: O campo deleted_at da tabela reclamacoes_colegas é um timestamp que registra a data e hora da exclusão lógica (soft delete)

## Relacionamentos

- RCL-RL-001: A tabela reclamacoes_colegas se relaciona com users através do campo user_id com DELETE SET NULL
- RCL-RL-002: A tabela reclamacoes_colegas se relaciona com funcionarios através do campo colega_id com DELETE SET NULL
- RCL-RL-003: A tabela reclamacoes_colegas se relaciona com funcionarios através do campo funcionario_id com DELETE SET NULL
- RCL-RL-004: A tabela reclamacoes_colegas preserva registros históricos mesmo quando funcionários envolvidos são desligados (SET NULL)

## Valores possíveis

Não há campos com valores enumerados ou restritos nesta tabela além dos tipos textuais e datas livres.

## Regras de Negócio

- RCL-RN-001: A tabela reclamacoes_colegas permite registrar e gerenciar conflitos entre funcionários
- RCL-RN-002: Todos os relacionamentos possuem DELETE SET NULL para preservar histórico de reclamações mesmo quando funcionários são desligados
- RCL-RN-003: A tabela reclamacoes_colegas possui soft delete (deleted_at) permitindo recuperação de registros excluídos acidentalmente
- RCL-RN-004: O campo user_id é opcional, permitindo que o registro seja feito por sistemas automáticos ou supervisores
- RCL-RN-005: O campo colega_id é opcional para permitir reclamações anônimas ou gerais
- RCL-RN-006: O campo funcionario_id é opcional para permitir reclamações sobre situações gerais
- RCL-RN-007: A data_ocorrencia pode ser diferente do created_at, permitindo registro retroativo de incidentes
- RCL-RN-008: A tabela reclamacoes_colegas é fundamental para gestão de RH e resolução de conflitos internos
- RCL-RN-009: O soft delete permite manter histórico completo de reclamações para análise de padrões de comportamento
- RCL-RN-010: A distinção entre colega_id e funcionario_id sugere que um é o reclamante e outro é o reclamado
