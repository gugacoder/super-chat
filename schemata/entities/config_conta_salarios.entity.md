---
entity: config_conta_salarios
type:
  - entity
  - entidade
domain: financeiro
table_name: config_conta_salarios
related_to:
  - contas_gerenciais
tags:
  - configuracao
  - salarios
  - contabilidade
  - contas_financeiras
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table config_conta_salarios

## Descrição Semântica

- CCS-DS-001: Definição de Tabela: A tabela config_conta_salarios tem os campos id, codigo_conta_guardioes, codigo_conta_administrativo, created_at, updated_at
- CCS-DS-002: Definição de Tabela: A tabela config_conta_salarios é responsável por armazenar configurações de contas gerenciais utilizadas para registro de salários no sistema
- CCS-DS-003: Definição de Tabela: A tabela config_conta_salarios possui chave primária UUID representada pelo campo id
- CCS-DS-004: Definição de Tabela: A tabela config_conta_salarios armazena códigos de contas gerenciais para categorização de salários por tipo de funcionário (guardiões e administrativo)
- CCS-DS-005: Definição de Tabela: A tabela config_conta_salarios possui controles de auditoria via campos created_at e updated_at
- CCS-DS-006: Definição de Tabela: A tabela config_conta_salarios garante unicidade através do campo id (chave primária)
- CCS-DS-007: Definição de Tabela: A tabela config_conta_salarios é uma tabela de configuração singleton que define mapeamento entre categorias de funcionários e contas contábeis
- CCS-DS-008: Definição de Tabela: A tabela config_conta_salarios não possui campo tenant_id sendo uma configuração global compartilhada entre todas as unidades
- CCS-DS-009: Definição de Tabela: A tabela config_conta_salarios permite diferenciação contábil entre salários operacionais e administrativos
- CCS-DS-010: Definição de Tabela: A tabela config_conta_salarios contém 1 registro no ambiente de produção indicando configuração única e global do sistema
- CCS-DS-011: Definição de Tabela: A tabela config_conta_salarios é uma tabela singleton contendo apenas um registro de configuração global
- CCS-DS-012: Definição de Tabela: A tabela config_conta_salarios define o mapeamento entre categorias de funcionários e contas contábeis para lançamento automático de salários
- CCS-DS-013: Definição de Tabela: A tabela config_conta_salarios permite diferenciação contábil entre salários de guardiões (funcionários operacionais de cuidado) e administrativos (staff de suporte)
- CCS-DS-014: Definição de Tabela: A tabela config_conta_salarios não suporta multi-tenancy sendo configuração compartilhada globalmente entre todas as unidades do sistema
- CCS-DS-015: Definição de Tabela: A tabela config_conta_salarios exige que os códigos de conta referenciem contas gerenciais válidas e ativas no sistema
- CCS-DS-016: Definição de Tabela: A tabela config_conta_salarios é utilizada por processos de folha de pagamento para automatizar lançamentos contábeis de salários
- CCS-DS-017: Definição de Tabela: A tabela config_conta_salarios mantém separação clara entre custos operacionais (guardiões) e custos administrativos (administrativo) para análise de DRE
- CCS-DS-018: Definição de Tabela: A tabela config_conta_salarios é fundamental para segregação correta de despesas com pessoal no plano de contas

## Sinônimos

- CCS-SN-001: Definição de Sinônimos: A tabela config_conta_salarios é sinônimo de: configuração de conta de salário, configurações de conta de salários, configuração de folha de pagamento, mapeamento de contas salariais, configuração contábil de salários
- CCS-SN-002: Definição de Sinônimos: O campo codigo_conta_guardioes da tabela config_conta_salarios é sinônimo de: conta de cuidadores, conta de profissionais de saúde, conta operacional de guardiões
- CCS-SN-003: Definição de Sinônimos: O campo codigo_conta_administrativo da tabela config_conta_salarios é sinônimo de: conta administrativa, conta de back-office, conta de staff administrativo

## Campos

### Identificação
- CCS-CP-ID-001: Definição de Campo: O campo id da tabela config_conta_salarios é a chave primária do tipo char(36) UUID que identifica unicamente a configuração de contas salariais

### Financeiro
- CCS-CP-FN-001: Definição de Campo: O campo codigo_conta_guardioes da tabela config_conta_salarios é varchar(8) obrigatório que armazena o código da conta gerencial para registro de salários de guardiões/cuidadores
- CCS-CP-FN-002: Definição de Campo: O campo codigo_conta_administrativo da tabela config_conta_salarios é varchar(8) obrigatório que armazena o código da conta gerencial para registro de salários de funcionários administrativos

### Sistema
- CCS-CP-SY-001: Definição de Campo: O campo created_at da tabela config_conta_salarios é timestamp opcional que registra a data e hora de criação do registro de configuração
- CCS-CP-SY-002: Definição de Campo: O campo updated_at da tabela config_conta_salarios é timestamp opcional que registra a data e hora da última atualização da configuração

## Relacionamentos

- CCS-RL-001: Definição de Relacionamento: A tabela config_conta_salarios referencia logicamente contas_gerenciais através do campo codigo_conta_guardioes que deve corresponder ao campo codigo em contas_gerenciais
- CCS-RL-002: Definição de Relacionamento: A tabela config_conta_salarios referencia logicamente contas_gerenciais através do campo codigo_conta_administrativo que deve corresponder ao campo codigo em contas_gerenciais
- CCS-RL-003: Definição de Relacionamento: A tabela config_conta_salarios não possui chaves estrangeiras formais mas mantém relacionamento implícito via códigos de contas

## Valores possíveis

- CCS-VP-001: Definição de Valores Possível: O campo codigo_conta_guardioes da tabela config_conta_salarios deve conter um código válido de 8 caracteres correspondente a uma conta gerencial ativa
- CCS-VP-002: Definição de Valores Possível: O campo codigo_conta_administrativo da tabela config_conta_salarios deve conter um código válido de 8 caracteres correspondente a uma conta gerencial ativa
