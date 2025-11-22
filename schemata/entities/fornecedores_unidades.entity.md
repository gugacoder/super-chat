---
entity: fornecedores_unidades
type:
  - entity
  - entidade
table_name: fornecedores_unidades
related_to:
  - fornecedores
  - unidades
domain: financeiro
tags:
  - fornecedores
  - unidades
  - relacionamento
  - multi_tenancy
  - vinculacao
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table fornecedores_unidades

## Descrição Semântica

- FUN-DS-001: Definição de Tabela: A tabela fornecedores_unidades tem os campos id, fornecedor_id, tenant_id, created_at, updated_at
- FUN-DS-002: Definição de Tabela: A tabela fornecedores_unidades é responsável por armazenar o relacionamento muitos-para-muitos entre fornecedores e unidades
- FUN-DS-003: Definição de Tabela: A tabela fornecedores_unidades possui chave primária auto-incrementada representada pelo campo id
- FUN-DS-004: Definição de Tabela: A tabela fornecedores_unidades armazena dados sobre quais fornecedores estão habilitados para operar em quais unidades
- FUN-DS-005: Definição de Tabela: A tabela fornecedores_unidades possui controles de auditoria via campos created_at e updated_at
- FUN-DS-006: Definição de Tabela: A tabela fornecedores_unidades garante unicidade através do campo id (chave primária)
- FUN-DS-007: Definição de Tabela: A tabela fornecedores_unidades suporta cascata de exclusão tanto para fornecedores quanto para unidades
- FUN-DS-008: Definição de Tabela: A tabela fornecedores_unidades funciona como tabela associativa (junction table) implementando relacionamento N:N
- FUN-DS-009: Definição de Tabela: A tabela fornecedores_unidades mantém informações operacionais sobre a vinculação entre entidades
- FUN-DS-010: Definição de Tabela: A tabela fornecedores_unidades exige que cada registro esteja associado a um fornecedor válido através do campo fornecedor_id
- FUN-DS-011: Definição de Tabela: A tabela fornecedores_unidades exige que cada registro esteja associado a uma unidade válida através do campo tenant_id
- FUN-DS-012: Definição de Tabela: A tabela fornecedores_unidades implementa cascata de exclusão bidirecional, sendo removida automaticamente quando o fornecedor ou a unidade é excluída
- FUN-DS-013: Definição de Tabela: A tabela fornecedores_unidades permite controle granular de acesso, habilitando fornecedores específicos apenas para unidades autorizadas
- FUN-DS-014: Definição de Tabela: A tabela fornecedores_unidades facilita a segregação de dados e operações em ambientes multi-tenant
- FUN-DS-015: Definição de Campo: O campo fornecedor_id da tabela fornecedores_unidades identifica o fornecedor vinculado
- FUN-DS-016: Definição de Campo: O campo tenant_id da tabela fornecedores_unidades identifica a unidade vinculada

## Sinônimos

- FUN-SN-001: Definição de Sinônimos: A tabela fornecedores_unidades é sinônimo de: fornecedor por unidade, fornecedores por unidade, vinculação fornecedor-unidade, associação de fornecedores, habilitação de fornecedores por unidade
- FUN-SN-002: Definição de Sinônimos: O campo fornecedor_id da tabela fornecedores_unidades é sinônimo de: identificador do fornecedor, referência ao parceiro, ID do vendor
- FUN-SN-003: Definição de Sinônimos: O campo tenant_id da tabela fornecedores_unidades é sinônimo de: identificador da unidade, filial, organização, empresa

## Campos

### Identificação

- FUN-CP-ID-001: Definição de Campo: O campo id da tabela fornecedores_unidades é do tipo bigint unsigned, obrigatório, auto-increment, e representa a chave primária sequencial que identifica unicamente cada vinculação
- FUN-CP-ID-002: Definição de Campo: O campo fornecedor_id da tabela fornecedores_unidades é do tipo char(36), obrigatório, e representa a chave estrangeira que identifica o fornecedor vinculado
- FUN-CP-ID-003: Definição de Campo: O campo tenant_id da tabela fornecedores_unidades é do tipo bigint unsigned, obrigatório, e representa a chave estrangeira que identifica a unidade vinculada

### Sistema

- FUN-CP-SY-001: Definição de Campo: O campo created_at da tabela fornecedores_unidades é do tipo timestamp e registra a data e hora de criação do vínculo
- FUN-CP-SY-002: Definição de Campo: O campo updated_at da tabela fornecedores_unidades é do tipo timestamp e registra a data e hora da última atualização do vínculo

## Relacionamentos

- FUN-RL-001: Definição de Relacionamento: A tabela fornecedores_unidades se relaciona com a tabela fornecedores através do campo fornecedor_id, estabelecendo uma relação N:1 onde múltiplas vinculações podem referenciar um fornecedor
- FUN-RL-002: Definição de Relacionamento: A tabela fornecedores_unidades se relaciona com a tabela unidades através do campo tenant_id, estabelecendo uma relação N:1 onde múltiplas vinculações podem referenciar uma unidade
- FUN-RL-003: Definição de Relacionamento: A tabela fornecedores_unidades possui constraint fornecedores_unidades_fornecedor_id_foreign com ON DELETE CASCADE que remove automaticamente os vínculos quando o fornecedor é excluído
- FUN-RL-004: Definição de Relacionamento: A tabela fornecedores_unidades possui constraint fornecedores_unidades_tenant_id_foreign com ON DELETE CASCADE que remove automaticamente os vínculos quando a unidade é excluída
- FUN-RL-005: Definição de Relacionamento: A tabela fornecedores_unidades implementa relacionamento muitos-para-muitos permitindo que um fornecedor opere em múltiplas unidades e uma unidade tenha múltiplos fornecedores

## Valores possíveis

- FUN-VP-001: Definição de Valores Possível: O campo id da tabela fornecedores_unidades é auto-incrementado e atualmente está em 1396
- FUN-VP-002: Definição de Valores Possível: O campo fornecedor_id da tabela fornecedores_unidades contém UUIDs válidos que existem na tabela fornecedores
- FUN-VP-003: Definição de Valores Possível: O campo tenant_id da tabela fornecedores_unidades contém IDs numéricos válidos que existem na tabela unidades
- FUN-VP-004: Definição de Valores Possível: O campo created_at da tabela fornecedores_unidades pode ser NULL em registros antigos que foram migrados sem timestamps
- FUN-VP-005: Definição de Valores Possível: O campo updated_at da tabela fornecedores_unidades pode ser NULL em registros antigos que foram migrados sem timestamps
