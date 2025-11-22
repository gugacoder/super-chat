---
entity: reclamacoes_assistidos
type:
  - entity
  - entidade
table_name: reclamacoes_assistidos
related_to:
  - users
  - assistidos
  - funcionarios
domain: qualidade
tags:
  - qualidade
  - reclamacao
  - assistido
  - funcionario
  - ocorrencia
  - soft-delete
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table reclamacoes_assistidos

## Descrição Semântica

- RAS-DS-001: A tabela reclamacoes_assistidos é responsável por armazenar reclamações relacionadas ao atendimento de assistidos
- RAS-DS-002: A tabela reclamacoes_assistidos possui chave primária UUID representada pelo campo id
- RAS-DS-003: A tabela reclamacoes_assistidos armazena dados sobre data da ocorrência, descrição, envolvidos e quem registrou a reclamação
- RAS-DS-004: A tabela reclamacoes_assistidos possui controles de auditoria via campos created_at, updated_at e deleted_at
- RAS-DS-005: A tabela reclamacoes_assistidos garante unicidade através do campo id (chave primária)
- RAS-DS-006: A tabela reclamacoes_assistidos possui controles de soft delete via campo deleted_at
- RAS-DS-007: A tabela reclamacoes_assistidos mantém informações para gestão de qualidade e resolução de conflitos
- RAS-DS-008: A tabela reclamacoes_assistidos permite rastrear reclamações envolvendo assistidos e funcionários
- RAS-DS-009: A tabela reclamacoes_assistidos preserva histórico completo através de soft delete e relacionamentos SET NULL

## Sinônimos

- RAS-SN-001: A tabela reclamacoes_assistidos é sinônimo de: reclamação de assistido, reclamações de assistidos, queixas de assistidos, reclamações de clientes, incidentes com assistidos, feedbacks negativos
- RAS-SN-002: O campo data_ocorrencia é sinônimo de: data do incidente, quando ocorreu, data da reclamação
- RAS-SN-003: O campo user_id é sinônimo de: quem registrou, identificador do relator, responsável pelo registro
- RAS-SN-004: O campo assistido_id é sinônimo de: cliente envolvido, paciente relacionado, assistido reclamante
- RAS-SN-005: O campo funcionario_id é sinônimo de: cuidador envolvido, profissional relacionado, funcionário reclamado
- RAS-SN-006: O campo descricao é sinônimo de: relato, detalhes da reclamação, descrição do incidente

## Campos

### Identificação (CP-ID)

- RAS-CP-ID-001: O campo id da tabela reclamacoes_assistidos é a chave primária UUID do tipo char(36)
- RAS-CP-ID-002: O campo user_id da tabela reclamacoes_assistidos é uma chave estrangeira UUID opcional do tipo char(36) que referencia a tabela users
- RAS-CP-ID-003: O campo assistido_id da tabela reclamacoes_assistidos é uma chave estrangeira UUID opcional do tipo char(36) que referencia a tabela assistidos
- RAS-CP-ID-004: O campo funcionario_id da tabela reclamacoes_assistidos é uma chave estrangeira UUID opcional do tipo char(36) que referencia a tabela funcionarios

### Operacional (CP-OP)

- RAS-CP-OP-001: O campo data_ocorrencia da tabela reclamacoes_assistidos é um campo date obrigatório que registra quando o incidente ocorreu
- RAS-CP-OP-002: O campo descricao da tabela reclamacoes_assistidos é um campo text obrigatório que contém os detalhes da reclamação

### Sistema (CP-SY)

- RAS-CP-SY-001: O campo created_at da tabela reclamacoes_assistidos é um timestamp que registra a data e hora de criação do registro
- RAS-CP-SY-002: O campo updated_at da tabela reclamacoes_assistidos é um timestamp que registra a data e hora da última atualização
- RAS-CP-SY-003: O campo deleted_at da tabela reclamacoes_assistidos é um timestamp que registra a data e hora da exclusão lógica (soft delete)

## Relacionamentos

- RAS-RL-001: A tabela reclamacoes_assistidos se relaciona com users através do campo user_id com DELETE SET NULL
- RAS-RL-002: A tabela reclamacoes_assistidos se relaciona com assistidos através do campo assistido_id com DELETE SET NULL
- RAS-RL-003: A tabela reclamacoes_assistidos se relaciona com funcionarios através do campo funcionario_id com DELETE SET NULL
- RAS-RL-004: A tabela reclamacoes_assistidos preserva registros históricos mesmo quando entidades relacionadas são excluídas (SET NULL)

## Valores possíveis

Não há campos com valores enumerados ou restritos nesta tabela além dos tipos textuais e datas livres.

## Regras de Negócio

- RAS-RN-001: A tabela reclamacoes_assistidos permite registrar e gerenciar reclamações relacionadas ao atendimento de assistidos
- RAS-RN-002: Todos os relacionamentos possuem DELETE SET NULL para preservar histórico de reclamações mesmo quando entidades são excluídas
- RAS-RN-003: A tabela reclamacoes_assistidos possui soft delete (deleted_at) permitindo recuperação de registros excluídos acidentalmente
- RAS-RN-004: O campo user_id é opcional, permitindo reclamações anônimas ou registradas por sistemas automáticos
- RAS-RN-005: O campo assistido_id é opcional para permitir reclamações gerais não vinculadas a um assistido específico
- RAS-RN-006: O campo funcionario_id é opcional para permitir reclamações que não envolvem funcionários específicos
- RAS-RN-007: A data_ocorrencia pode ser diferente do created_at, permitindo registro retroativo de incidentes
- RAS-RN-008: A tabela reclamacoes_assistidos é fundamental para gestão de qualidade e melhoria contínua dos serviços
- RAS-RN-009: O soft delete permite manter histórico completo de reclamações para análise de tendências e padrões
