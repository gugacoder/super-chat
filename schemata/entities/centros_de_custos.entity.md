---
entity: centros_de_custos
type:
  - entity
  - entidade
table_name: centros_de_custos
related_to:
  - centro_de_custo_conta_gerencial
  - centros_de_custos_unidades
domain: financeiro
tags:
  - centro_custo
  - contabilidade
  - gestao_custos
  - financeiro
  - soft_delete
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table centros_de_custos

## Descrição Semântica

- CDC-DS-001: Definição de Tabela: A tabela centros_de_custos tem os campos id, descricao, ativo, created_at, updated_at
- CDC-DS-002: Definição de Tabela: A tabela centros_de_custos possui chave primária UUID representada pelo campo id
- CDC-DS-003: Definição de Tabela: A tabela centros_de_custos armazena dados sobre a descrição e status ativo de cada centro de custo
- CDC-DS-004: Definição de Tabela: A tabela centros_de_custos possui controles de auditoria via campos created_at e updated_at
- CDC-DS-005: Definição de Tabela: A tabela centros_de_custos garante unicidade através do campo descricao com constraint unique
- CDC-DS-006: Definição de Tabela: A tabela centros_de_custos não possui campo tenant_id direto sendo associada a unidades através da tabela centros_de_custos_unidades
- CDC-DS-007: Definição de Tabela: A tabela centros_de_custos mantém informações operacionais através do campo ativo para soft delete **[SOFT-DELETE]**
- CDC-DS-008: Definição de Tabela: A tabela centros_de_custos permite desativação de centros de custo sem perder histórico contábil
- CDC-DS-009: Definição de Tabela: A tabela centros_de_custos é fundamental para o sistema de contabilidade gerencial e rastreabilidade de custos
- CDC-DS-010: Definição de Tabela: A tabela centros_de_custos exige descrição única para cada centro de custo evitando ambiguidades
- CDC-DS-011: Definição de Tabela: A tabela centros_de_custos cria registros ativos por padrão com valor ativo igual a 1
- CDC-DS-012: Definição de Tabela: A tabela centros_de_custos utiliza soft delete através do campo ativo ao invés de excluir registros fisicamente
- CDC-DS-013: Definição de Tabela: A tabela centros_de_custos permite desativação de centros de custo sem perder histórico contábil
- CDC-DS-014: Definição de Tabela: A tabela centros_de_custos é essencial para classificação e rastreamento de despesas e receitas na organização
- CDC-DS-015: Definição de Tabela: A tabela centros_de_custos suporta hierarquia ou agrupamento de custos através de relacionamentos com contas gerenciais
- CDC-DS-016: Definição de Tabela: A tabela centros_de_custos permite análise de desempenho financeiro por departamento ou unidade de negócio

## Sinônimos

- CDC-SN-001: Definição de Sinônimos: A tabela centros_de_custos é sinônimo de: centro de custo, centros de custo, departamentos de custo, CC, unidades de negócio
- CDC-SN-002: Definição de Sinônimos: O campo descricao da tabela centros_de_custos é sinônimo de: nome do centro de custo, identificação do CC, denominação
- CDC-SN-003: Definição de Sinônimos: O campo ativo da tabela centros_de_custos é sinônimo de: habilitado, em uso, disponível, status

## Campos

### Identificação
- CDC-CP-ID-001: Definição de Campo: O campo id da tabela centros_de_custos é do tipo char(36) UUID, chave primária, obrigatório, que identifica unicamente cada centro de custo
- CDC-CP-ID-002: Definição de Campo: O campo descricao da tabela centros_de_custos é do tipo varchar(70), obrigatório com constraint unique, que armazena a descrição única do centro de custo

### Operacional
- CDC-CP-OP-001: Definição de Campo: O campo ativo da tabela centros_de_custos é do tipo tinyint(1), obrigatório com valor padrão 1, que indica se o centro de custo está ativo no sistema

### Sistema
- CDC-CP-SY-001: Definição de Campo: O campo created_at da tabela centros_de_custos é do tipo timestamp, opcional, que registra a data e hora de criação do registro
- CDC-CP-SY-002: Definição de Campo: O campo updated_at da tabela centros_de_custos é do tipo timestamp, opcional, que registra a data e hora da última atualização

## Relacionamentos

- CDC-RL-001: Definição de Relacionamento: A tabela 

## Valores possíveis

- CDC-VP-001: Definição de Valores Possível: O campo ativo da tabela centros_de_custos pode ter os valores: 1 (ativo/habilitado) ou 0 (inativo/desabilitado)
- CDC-VP-002: Definição de Valores Possível: O campo ativo da tabela centros_de_custos possui valor padrão 1 criando novos centros de custos como ativos por padrão
- CDC-VP-003: Definição de Valores Possível: O campo descricao da tabela centros_de_custos aceita até 70 caracteres e deve ter valor único no sistema
