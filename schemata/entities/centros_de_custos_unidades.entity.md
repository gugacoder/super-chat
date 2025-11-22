---
entity: centros_de_custos_unidades
type:
  - entity
  - entidade
table_name: centros_de_custos_unidades
related_to:
  - centros_de_custos
  - unidades
domain: financeiro
tags:
  - financeiro
  - centro_custo
  - unidade
  - multi_tenancy
  - relacionamento
  - associacao
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table centros_de_custos_unidades

## Descrição Semântica

- CCU-DS-001: Definição de Tabela: A tabela centros_de_custos_unidades tem os campos id, centro_de_custo_id, tenant_id
- CCU-DS-002: Definição de Tabela: A tabela centros_de_custos_unidades possui chave primária auto-incremental representada pelo campo id
- CCU-DS-003: Definição de Tabela: A tabela centros_de_custos_unidades armazena dados sobre a associação de centros de custo com unidades específicas do sistema
- CCU-DS-004: Definição de Tabela: A tabela centros_de_custos_unidades não possui controles de auditoria via campos created_at e updated_at
- CCU-DS-005: Definição de Tabela: A tabela centros_de_custos_unidades garante unicidade através do campo id (chave primária)
- CCU-DS-006: Definição de Tabela: A tabela centros_de_custos_unidades suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CCU-DS-007: Definição de Tabela: A tabela centros_de_custos_unidades é uma tabela de relacionamento N:N entre centros de custo e unidades
- CCU-DS-008: Definição de Tabela: A tabela centros_de_custos_unidades permite que um centro de custo seja associado a múltiplas unidades e vice-versa
- CCU-DS-009: Definição de Tabela: A tabela centros_de_custos_unidades permite compartilhamento de centros de custo entre diferentes unidades operacionais
- CCU-DS-010: Definição de Tabela: A tabela centros_de_custos_unidades permite a associação de múltiplos centros de custo a uma mesma unidade
- CCU-DS-011: Definição de Tabela: A tabela centros_de_custos_unidades permite que um centro de custo seja compartilhado entre diferentes unidades
- CCU-DS-012: Definição de Tabela: A tabela centros_de_custos_unidades não possui controles de soft delete
- CCU-DS-013: Definição de Tabela: A tabela centros_de_custos_unidades não registra informações de auditoria sobre quando a associação foi criada ou modificada
- CCU-DS-014: Definição de Tabela: A tabela centros_de_custos_unidades é essencial para segmentação de custos por unidade operacional

## Sinônimos

- CCU-SN-001: Definição de Sinônimos: A tabela centros_de_custos_unidades é sinônimo de: centro de custo unidade, centros de custo unidades, associação de centros de custo, vínculo de centros de custo com unidades, mapeamento de centros de custo por unidade
- CCU-SN-002: Definição de Sinônimos: O campo centro_de_custo_id da tabela centros_de_custos_unidades é sinônimo de: referência ao centro de custo, identificador do centro de custo, ID do centro de custo
- CCU-SN-003: Definição de Sinônimos: O campo tenant_id da tabela centros_de_custos_unidades é sinônimo de: unidade, filial, identificador da unidade operacional

## Campos

### Identificação
- CCU-CP-ID-001: Definição de Campo: O campo id da tabela centros_de_custos_unidades é a chave primária auto-incremental do tipo bigint unsigned que identifica unicamente cada associação
- CCU-CP-ID-002: Definição de Campo: O campo centro_de_custo_id da tabela centros_de_custos_unidades é uma chave estrangeira do tipo char(36) UUID que referencia a tabela centros_de_custos
- CCU-CP-ID-003: Definição de Campo: O campo tenant_id da tabela centros_de_custos_unidades é uma chave estrangeira do tipo bigint unsigned que referencia a tabela unidades

## Relacionamentos

- CCU-RL-001: Definição de Relacionamento: A tabela centros_de_custos_unidades se relaciona com a tabela centros_de_custo

## Valores possíveis

- CCU-VP-001: Definição de Valores Possível: O campo id da tabela centros_de_custos_unidades é gerado automaticamente de forma sequencial
