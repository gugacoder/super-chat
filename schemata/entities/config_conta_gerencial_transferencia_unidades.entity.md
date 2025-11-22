---
entity: config_conta_gerencial_transferencia_unidades
type:
  - entity
  - entidade
domain: financeiro
table_name: config_conta_gerencial_transferencia_unidades
related_to:
  - contas_gerenciais
  - unidades
tags:
  - financeiro
  - configuracao
  - conta_gerencial
  - transferencia
  - unidades
  - multi_tenancy
created_at: 2025-01-17
modified_at: 2025-01-17
---

# Table config_conta_gerencial_transferencia_unidades

## Descrição Semântica

- CTU-DS-001: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades tem os campos id, codigo_conta_gerencial, descricao, tipo, created_at, updated_at
- CTU-DS-002: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades é responsável por armazenar configurações de contas gerenciais para transferências entre unidades
- CTU-DS-003: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades possui chave primária UUID representada pelo campo id
- CTU-DS-004: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades armazena dados sobre mapeamento de tipos de transferência (origem, destino ou dupla) para contas gerenciais específicas
- CTU-DS-005: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades possui controles de auditoria via campos created_at e updated_at
- CTU-DS-006: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades garante unicidade através do campo id (chave primária)
- CTU-DS-007: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades mantém informações operacionais como descrição, código da conta gerencial e tipo de transferência
- CTU-DS-008: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades permite diferenciar contas para transferências de origem, destino ou bidirecionais
- CTU-DS-009: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades suporta configuração de transferências financeiras em ambiente multi-tenant
- CTU-DS-010: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades facilita rastreamento contábil de movimentações entre unidades
- CTU-DS-011: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades permite configurar contas gerenciais específicas para diferentes tipos de transferências entre unidades
- CTU-DS-012: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades exige referência válida a uma conta gerencial através do campo codigo_conta_gerencial
- CTU-DS-013: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades não possui controles de soft delete permitindo exclusão direta de registros
- CTU-DS-014: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades facilita a contabilização correta de transferências ao diferenciar entre movimentações de origem e destino
- CTU-DS-015: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades permite que o sistema aplique automaticamente a conta gerencial apropriada dependendo da direção da transferência
- CTU-DS-016: Definição de Tabela: A tabela config_conta_gerencial_transferencia_unidades é fundamental para rastreabilidade de movimentações financeiras entre unidades em ambiente multi-tenant

## Sinônimos

- CTU-SN-001: Definição de Sinônimos: A tabela config_conta_gerencial_transferencia_unidades é sinônimo de: configuração de conta gerencial de transferência de unidade, configurações de conta gerencial de transferência de unidades, configuração de transferências entre unidades, mapeamento de contas para transferências, vinculação de transferências a contas
- CTU-SN-002: Definição de Sinônimos: O campo descricao da tabela config_conta_gerencial_transferencia_unidades é sinônimo de: nome da configuração, descrição da transferência, identificação textual
- CTU-SN-003: Definição de Sinônimos: O campo codigo_conta_gerencial da tabela config_conta_gerencial_transferencia_unidades é sinônimo de: código da conta, referência da conta gerencial, identificador da conta
- CTU-SN-004: Definição de Sinônimos: O campo tipo da tabela config_conta_gerencial_transferencia_unidades é sinônimo de: direção da transferência, sentido da operação, categoria de transferência

## Campos

### Identificação
- CTU-CP-ID-001: Definição de Campo: O campo id da tabela config_conta_gerencial_transferencia_unidades é a chave primária do tipo char(36) UUID que identifica unicamente cada configuração de transferência
- CTU-CP-ID-002: Definição de Campo: O campo codigo_conta_gerencial da tabela config_conta_gerencial_transferencia_unidades é varchar(20) obrigatório que referencia o código de uma conta gerencial

### Operacional
- CTU-CP-OP-001: Definição de Campo: O campo descricao da tabela config_conta_gerencial_transferencia_unidades é varchar(70) obrigatório que identifica textualmente a configuração de transferência
- CTU-CP-OP-002: Definição de Campo: O campo tipo da tabela config_conta_gerencial_transferencia_unidades é enum obrigatório que define a direção da transferência entre unidades

### Sistema
- CTU-CP-SY-001: Definição de Campo: O campo created_at da tabela config_conta_gerencial_transferencia_unidades é timestamp opcional que registra a data e hora de criação do registro
- CTU-CP-SY-002: Definição de Campo: O campo updated_at da tabela config_conta_gerencial_transferencia_unidades é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CTU-RL-001: Definição de Relacionamento: A tabela config_conta_gerencial_transferencia_unidades se relaciona com contas_gerenciais através do campo codigo_conta_gerencial vinculando tipos de transferências a contas específicas
- CTU-RL-002: Definição de Relacionamento: A tabela config_conta_gerencial_transferencia_unidades se relaciona com unidades permitindo configuração de transferências financeiras entre diferentes unidades do sistema
- CTU-RL-003: Definição de Relacionamento: A tabela config_conta_gerencial_transferencia_unidades configura o comportamento contábil de transferências financeiras entre unidades

## Valores possíveis

- CTU-VP-001: Definição de Valores Possível: O campo tipo da tabela config_conta_gerencial_transferencia_unidades pode ter os valores: origem, destino ou dupla
- CTU-VP-002: Definição de Valores Possível: O valor origem no campo tipo da tabela config_conta_gerencial_transferencia_unidades indica que a conta gerencial será usada para registrar transferências que saem da unidade
- CTU-VP-003: Definição de Valores Possível: O valor destino no campo tipo da tabela config_conta_gerencial_transferencia_unidades indica que a conta gerencial será usada para registrar transferências que entram na unidade
- CTU-VP-004: Definição de Valores Possível: O valor dupla no campo tipo da tabela config_conta_gerencial_transferencia_unidades indica que a conta gerencial será usada tanto para transferências de entrada quanto de saída
- CTU-VP-005: Definição de Valores Possível: O campo descricao da tabela config_conta_gerencial_transferencia_unidades aceita até 70 caracteres para identificação da configuração
