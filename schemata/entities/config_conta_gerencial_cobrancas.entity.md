---
entity: config_conta_gerencial_cobrancas
type:
  - entity
  - entidade
domain: financeiro
table_name: config_conta_gerencial_cobrancas
related_to:
  - contas_gerenciais
tags:
  - financeiro
  - configuracao
  - cobranca
  - conta_gerencial
  - juros
  - multa
created_at: 2025-01-17
modified_at: 2025-01-17
---

# Table config_conta_gerencial_cobrancas

## Descrição Semântica

- CGC-DS-001: Definição de Tabela: A tabela config_conta_gerencial_cobrancas tem os campos id, codigo_conta_gerencial, descricao, multa_atraso, juros_mes, created_at, updated_at
- CGC-DS-002: Definição de Tabela: A tabela config_conta_gerencial_cobrancas é responsável por armazenar configurações de cobrança associadas a contas gerenciais
- CGC-DS-003: Definição de Tabela: A tabela config_conta_gerencial_cobrancas possui chave primária UUID representada pelo campo id
- CGC-DS-004: Definição de Tabela: A tabela config_conta_gerencial_cobrancas armazena dados sobre multas, juros e regras de cobrança aplicáveis a contas gerenciais específicas
- CGC-DS-005: Definição de Tabela: A tabela config_conta_gerencial_cobrancas possui controles de auditoria via campos created_at e updated_at
- CGC-DS-006: Definição de Tabela: A tabela config_conta_gerencial_cobrancas garante unicidade através do campo id (chave primária)
- CGC-DS-007: Definição de Tabela: A tabela config_conta_gerencial_cobrancas mantém informações operacionais como descrição, percentuais de multa e juros
- CGC-DS-008: Definição de Tabela: A tabela config_conta_gerencial_cobrancas vincula configurações de cobrança a códigos de contas gerenciais específicas
- CGC-DS-009: Definição de Tabela: A tabela config_conta_gerencial_cobrancas permite parametrização flexível de regras financeiras por conta gerencial
- CGC-DS-010: Definição de Tabela: A tabela config_conta_gerencial_cobrancas armazena percentuais de multa e juros com precisão de 2 casas decimais
- CGC-DS-011: Definição de Tabela: A tabela config_conta_gerencial_cobrancas permite configurar parâmetros de cobrança específicos para diferentes contas gerenciais
- CGC-DS-012: Definição de Tabela: A tabela config_conta_gerencial_cobrancas exige valores definidos para multa_atraso e juros_mes mesmo que sejam zero
- CGC-DS-013: Definição de Tabela: A tabela config_conta_gerencial_cobrancas não possui controles de soft delete permitindo exclusão direta de registros
- CGC-DS-014: Definição de Tabela: A tabela config_conta_gerencial_cobrancas permite diferentes configurações de cobrança aplicadas a diferentes contas gerenciais
- CGC-DS-015: Definição de Tabela: A tabela config_conta_gerencial_cobrancas é fundamental para cálculo automático de encargos financeiros em contas a receber

## Sinônimos

- CGC-SN-001: Definição de Sinônimos: A tabela config_conta_gerencial_cobrancas é sinônimo de: configuração de conta gerencial de cobrança, configurações de conta gerencial de cobranças, configuração de cobrança de contas, regras de cobrança gerencial, parâmetros de cobrança financeira
- CGC-SN-002: Definição de Sinônimos: O campo descricao da tabela config_conta_gerencial_cobrancas é sinônimo de: nome da configuração, título da regra de cobrança, identificação textual
- CGC-SN-003: Definição de Sinônimos: O campo multa_atraso da tabela config_conta_gerencial_cobrancas é sinônimo de: percentual de multa, taxa de mora, penalidade por atraso
- CGC-SN-004: Definição de Sinônimos: O campo juros_mes da tabela config_conta_gerencial_cobrancas é sinônimo de: juros mensais, taxa de juros, percentual de juros ao mês
- CGC-SN-005: Definição de Sinônimos: O campo codigo_conta_gerencial da tabela config_conta_gerencial_cobrancas é sinônimo de: código da conta, referência da conta gerencial, identificador da conta

## Campos

### Identificação
- CGC-CP-ID-001: Definição de Campo: O campo id da tabela config_conta_gerencial_cobrancas é a chave primária do tipo char(36) UUID que identifica unicamente cada configuração de cobrança
- CGC-CP-ID-002: Definição de Campo: O campo codigo_conta_gerencial da tabela config_conta_gerencial_cobrancas é varchar(191) obrigatório que referencia o código de uma conta gerencial

### Operacional
- CGC-CP-OP-001: Definição de Campo: O campo descricao da tabela config_conta_gerencial_cobrancas é varchar(70) obrigatório que identifica textualmente a configuração de cobrança

### Financeiro
- CGC-CP-FN-001: Definição de Campo: O campo multa_atraso da tabela config_conta_gerencial_cobrancas é decimal(10,2) obrigatório que define o percentual de multa aplicado em caso de atraso no pagamento
- CGC-CP-FN-002: Definição de Campo: O campo juros_mes da tabela config_conta_gerencial_cobrancas é decimal(10,2) obrigatório que define o percentual de juros mensais aplicado

### Sistema
- CGC-CP-SY-001: Definição de Campo: O campo created_at da tabela config_conta_gerencial_cobrancas é timestamp opcional que registra a data e hora de criação do registro
- CGC-CP-SY-002: Definição de Campo: O campo updated_at da tabela config_conta_gerencial_cobrancas é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CGC-RL-001: Definição de Relacionamento: A tabela config_conta_gerencial_cobrancas se relaciona com contas_gerenciais através do campo codigo_conta_gerencial vinculando configurações de cobrança a contas específicas
- CGC-RL-002: Definição de Relacionamento: A tabela config_conta_gerencial_cobrancas permite múltiplas configurações de cobrança para diferentes contas gerenciais do sistema

## Valores possíveis

- CGC-VP-001: Definição de Valores Possível: O campo multa_atraso da tabela config_conta_gerencial_cobrancas aceita valores decimais representando percentuais como 2.00 para 2% ou 5.50 para 5.5%
- CGC-VP-002: Definição de Valores Possível: O campo juros_mes da tabela config_conta_gerencial_cobrancas aceita valores decimais representando percentuais de juros mensais como 1.00 para 1% ou 0.50 para 0.5%
- CGC-VP-003: Definição de Valores Possível: O campo descricao da tabela config_conta_gerencial_cobrancas aceita até 70 caracteres para identificação da configuração
