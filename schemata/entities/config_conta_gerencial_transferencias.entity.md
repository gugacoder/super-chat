---
entity: config_conta_gerencial_transferencias
type:
  - entity
  - entidade
domain: financeiro
table_name: config_conta_gerencial_transferencias
related_to:
  - contas_gerenciais
tags:
  - financeiro
  - configuracao
  - conta_gerencial
  - transferencia
  - caixa_banco
created_at: 2025-01-17
modified_at: 2025-01-17
---

# Table config_conta_gerencial_transferencias

## Descrição Semântica

- CGT-DS-001: Definição de Tabela: A tabela config_conta_gerencial_transferencias tem os campos id, codigo_conta_gerencial, descricao, created_at, updated_at
- CGT-DS-002: Definição de Tabela: A tabela config_conta_gerencial_transferencias é responsável por armazenar configurações de contas gerenciais para transferências financeiras entre contas
- CGT-DS-003: Definição de Tabela: A tabela config_conta_gerencial_transferencias possui chave primária UUID representada pelo campo id
- CGT-DS-004: Definição de Tabela: A tabela config_conta_gerencial_transferencias armazena dados sobre mapeamento de tipos de transferências para contas gerenciais específicas
- CGT-DS-005: Definição de Tabela: A tabela config_conta_gerencial_transferencias possui controles de auditoria via campos created_at e updated_at
- CGT-DS-006: Definição de Tabela: A tabela config_conta_gerencial_transferencias garante unicidade através do campo id (chave primária)
- CGT-DS-007: Definição de Tabela: A tabela config_conta_gerencial_transferencias mantém informações operacionais como descrição e código da conta gerencial vinculada
- CGT-DS-008: Definição de Tabela: A tabela config_conta_gerencial_transferencias permite associar operações de transferência bancária a contas gerenciais apropriadas
- CGT-DS-009: Definição de Tabela: A tabela config_conta_gerencial_transferencias difere de config_conta_gerencial_transferencia_unidades por tratar transferências entre contas financeiras
- CGT-DS-010: Definição de Tabela: A tabela config_conta_gerencial_transferencias facilita rastreamento contábil de movimentações entre contas bancárias
- CGT-DS-011: Definição de Tabela: A tabela config_conta_gerencial_transferencias permite configurar para qual conta gerencial cada tipo de transferência financeira deve ser lançada
- CGT-DS-012: Definição de Tabela: A tabela config_conta_gerencial_transferencias exige referência válida a uma conta gerencial através do campo codigo_conta_gerencial
- CGT-DS-013: Definição de Tabela: A tabela config_conta_gerencial_transferencias não possui controles de soft delete permitindo exclusão direta de registros
- CGT-DS-014: Definição de Tabela: A tabela config_conta_gerencial_transferencias facilita a contabilização automática de transferências entre contas bancárias
- CGT-DS-015: Definição de Tabela: A tabela config_conta_gerencial_transferencias permite diferentes tipos de transferências serem configurados para serem lançados em diferentes contas gerenciais conforme a natureza da operação
- CGT-DS-016: Definição de Tabela: A tabela config_conta_gerencial_transferencias difere de config_conta_gerencial_transferencia_unidades por tratar de transferências entre contas financeiras e não entre unidades organizacionais
- CGT-DS-017: Definição de Tabela: A tabela config_conta_gerencial_transferencias é fundamental para contabilização correta de movimentações financeiras entre contas de caixa e bancos

## Sinônimos

- CGT-SN-001: Definição de Sinônimos: A tabela config_conta_gerencial_transferencias é sinônimo de: configuração de conta gerencial de transferência, configurações de conta gerencial de transferências, configuração de transferências gerenciais, mapeamento de contas para transferências, vinculação de transferências a contas
- CGT-SN-002: Definição de Sinônimos: O campo descricao da tabela config_conta_gerencial_transferencias é sinônimo de: nome da configuração, tipo de transferência, identificação textual
- CGT-SN-003: Definição de Sinônimos: O campo codigo_conta_gerencial da tabela config_conta_gerencial_transferencias é sinônimo de: código da conta, referência da conta gerencial, identificador da conta

## Campos

### Identificação
- CGT-CP-ID-001: Definição de Campo: O campo id da tabela config_conta_gerencial_transferencias é a chave primária do tipo char(36) UUID que identifica unicamente cada configuração de transferência
- CGT-CP-ID-002: Definição de Campo: O campo codigo_conta_gerencial da tabela config_conta_gerencial_transferencias é varchar(20) obrigatório que referencia o código de uma conta gerencial

### Operacional
- CGT-CP-OP-001: Definição de Campo: O campo descricao da tabela config_conta_gerencial_transferencias é varchar(70) obrigatório que identifica textualmente o tipo de transferência

### Sistema
- CGT-CP-SY-001: Definição de Campo: O campo created_at da tabela config_conta_gerencial_transferencias é timestamp opcional que registra a data e hora de criação do registro
- CGT-CP-SY-002: Definição de Campo: O campo updated_at da tabela config_conta_gerencial_transferencias é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CGT-RL-001: Definição de Relacionamento: A tabela config_conta_gerencial_transferencias se relaciona com contas_gerenciais através do campo codigo_conta_gerencial vinculando tipos de transferências a contas específicas
- CGT-RL-002: Definição de Relacionamento: A tabela config_conta_gerencial_transferencias permite mapear tipos de operações de transferência para contas gerenciais específicas do plano de contas

## Valores possíveis

- CGT-VP-001: Definição de Valores Possível: O campo descricao da tabela config_conta_gerencial_transferencias aceita até 70 caracteres para identificação do tipo de transferência
