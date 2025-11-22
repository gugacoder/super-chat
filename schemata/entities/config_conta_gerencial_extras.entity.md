---
entity: config_conta_gerencial_extras
type:
  - entity
  - entidade
domain: financeiro
table_name: config_conta_gerencial_extras
related_to:
  - contas_gerenciais
tags:
  - financeiro
  - configuracao
  - conta_gerencial
  - extras
  - despesas_extras
created_at: 2025-01-17
modified_at: 2025-01-17
---

# Table config_conta_gerencial_extras

## Descrição Semântica

- CGE-DS-001: Definição de Tabela: A tabela config_conta_gerencial_extras tem os campos id, codigo_conta_gerencial, descricao, created_at, updated_at
- CGE-DS-002: Definição de Tabela: A tabela config_conta_gerencial_extras é responsável por armazenar configurações de contas gerenciais para lançamentos de despesas extras
- CGE-DS-003: Definição de Tabela: A tabela config_conta_gerencial_extras possui chave primária UUID representada pelo campo id
- CGE-DS-004: Definição de Tabela: A tabela config_conta_gerencial_extras armazena dados sobre mapeamento de tipos de despesas extras para contas gerenciais específicas
- CGE-DS-005: Definição de Tabela: A tabela config_conta_gerencial_extras possui controles de auditoria via campos created_at e updated_at
- CGE-DS-006: Definição de Tabela: A tabela config_conta_gerencial_extras garante unicidade através do campo id (chave primária)
- CGE-DS-007: Definição de Tabela: A tabela config_conta_gerencial_extras mantém informações operacionais como descrição e código da conta gerencial vinculada
- CGE-DS-008: Definição de Tabela: A tabela config_conta_gerencial_extras permite associar diferentes tipos de extras a contas gerenciais apropriadas
- CGE-DS-009: Definição de Tabela: A tabela config_conta_gerencial_extras facilita a contabilização automática de despesas extras por natureza
- CGE-DS-010: Definição de Tabela: A tabela config_conta_gerencial_extras vincula categorias de despesas ao plano de contas gerenciais do sistema
- CGE-DS-011: Definição de Tabela: A tabela config_conta_gerencial_extras permite configurar para qual conta gerencial cada tipo de despesa extra deve ser lançada
- CGE-DS-012: Definição de Tabela: A tabela config_conta_gerencial_extras exige referência válida a uma conta gerencial através do campo codigo_conta_gerencial
- CGE-DS-013: Definição de Tabela: A tabela config_conta_gerencial_extras não possui controles de soft delete permitindo exclusão direta de registros
- CGE-DS-014: Definição de Tabela: A tabela config_conta_gerencial_extras facilita a contabilização automática de despesas extras ao associá-las a contas gerenciais apropriadas
- CGE-DS-015: Definição de Tabela: A tabela config_conta_gerencial_extras permite diferentes tipos de extras serem configurados para serem lançados em diferentes contas gerenciais conforme a natureza da despesa
- CGE-DS-016: Definição de Tabela: A tabela config_conta_gerencial_extras é fundamental para segregação correta de despesas extras no plano de contas

## Sinônimos

- CGE-SN-001: Definição de Sinônimos: A tabela config_conta_gerencial_extras é sinônimo de: configuração de conta gerencial de extra, configurações de conta gerencial de extras, configuração de extras gerenciais, mapeamento de despesas extras, vinculação de extras a contas
- CGE-SN-002: Definição de Sinônimos: O campo descricao da tabela config_conta_gerencial_extras é sinônimo de: nome do extra, tipo de despesa extra, categoria de extra
- CGE-SN-003: Definição de Sinônimos: O campo codigo_conta_gerencial da tabela config_conta_gerencial_extras é sinônimo de: código da conta, referência da conta gerencial, identificador da conta

## Campos

### Identificação
- CGE-CP-ID-001: Definição de Campo: O campo id da tabela config_conta_gerencial_extras é a chave primária do tipo char(36) UUID que identifica unicamente cada configuração de extra
- CGE-CP-ID-002: Definição de Campo: O campo codigo_conta_gerencial da tabela config_conta_gerencial_extras é varchar(191) obrigatório que referencia o código de uma conta gerencial

### Operacional
- CGE-CP-OP-001: Definição de Campo: O campo descricao da tabela config_conta_gerencial_extras é varchar(70) obrigatório que identifica o tipo de despesa extra

### Sistema
- CGE-CP-SY-001: Definição de Campo: O campo created_at da tabela config_conta_gerencial_extras é timestamp opcional que registra a data e hora de criação do registro
- CGE-CP-SY-002: Definição de Campo: O campo updated_at da tabela config_conta_gerencial_extras é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CGE-RL-001: Definição de Relacionamento: A tabela config_conta_gerencial_extras se relaciona com contas_gerenciais através do campo codigo_conta_gerencial vinculando tipos de extras a contas específicas
- CGE-RL-002: Definição de Relacionamento: A tabela config_conta_gerencial_extras permite mapear tipos de despesas extras para contas gerenciais específicas do plano de contas

## Valores possíveis

- CGE-VP-001: Definição de Valores Possível: O campo descricao da tabela config_conta_gerencial_extras aceita até 70 caracteres para identificação do tipo de despesa extra
