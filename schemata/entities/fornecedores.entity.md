---
entity: fornecedores
type:
  - entity
  - entidade
table_name: fornecedores
related_to:
  - fornecedores_unidades
  - contas_pagar
domain: financeiro
tags:
  - fornecedores
  - parceiros
  - compras
  - contas_pagar
  - cadastro
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table fornecedores

## Descrição Semântica

- FOR-DS-001: Definição de Tabela: A tabela fornecedores tem os campos id, matricula, descricao, cnpj, cpf, cep, logradouro, numero, complemento, bairro, cidade, estado, ativo, created_at, updated_at
- FOR-DS-002: Definição de Tabela: A tabela fornecedores é responsável por armazenar o cadastro de fornecedores e prestadores de serviços
- FOR-DS-003: Definição de Tabela: A tabela fornecedores possui chave primária UUID representada pelo campo id
- FOR-DS-004: Definição de Tabela: A tabela fornecedores armazena dados sobre identificação, documentos fiscais, endereço e status de ativação dos fornecedores
- FOR-DS-005: Definição de Tabela: A tabela fornecedores possui controles de auditoria via campos created_at e updated_at
- FOR-DS-006: Definição de Tabela: A tabela fornecedores garante unicidade através dos campos id (chave primária), matricula, cnpj e cpf
- FOR-DS-007: Definição de Tabela: A tabela fornecedores suporta tanto pessoas jurídicas (CNPJ) quanto pessoas físicas (CPF) como fornecedores
- FOR-DS-008: Definição de Tabela: A tabela fornecedores mantém informações operacionais de status através do campo ativo
- FOR-DS-009: Definição de Tabela: A tabela fornecedores possui matrícula sequencial auto-incrementada para identificação numérica
- FOR-DS-010: Definição de Tabela: A tabela fornecedores exige que cada registro tenha uma descrição obrigatória para identificação
- FOR-DS-011: Definição de Tabela: A tabela fornecedores garante que cada fornecedor tenha uma matrícula única e sequencial através de auto-increment
- FOR-DS-012: Definição de Tabela: A tabela fornecedores suporta vinculação com múltiplas unidades através da tabela fornecedores_unidades
- FOR-DS-013: Definição de Campo: O campo matricula da tabela fornecedores representa o código numérico sequencial do fornecedor iniciando em 241
- FOR-DS-014: Definição de Campo: O campo cnpj da tabela fornecedores armazena o CNPJ do fornecedor pessoa jurídica com formatação
- FOR-DS-015: Definição de Campo: O campo cpf da tabela fornecedores armazena o CPF do fornecedor pessoa física com formatação
- FOR-DS-016: Definição de Campo: O campo descricao da tabela fornecedores armazena a razão social ou nome do fornecedor
- FOR-DS-017: Definição de Campo: O campo ativo da tabela fornecedores indica se o fornecedor está ativo (1) ou inativo (0)

## Sinônimos

- FOR-SN-001: Definição de Sinônimos: A tabela fornecedores é sinônimo de: fornecedor, cadastro de fornecedores, parceiros comerciais, prestadores de serviço, vendors, suppliers
- FOR-SN-002: Definição de Sinônimos: O campo descricao da tabela fornecedores é sinônimo de: razão social, nome do fornecedor, denominação, identificação
- FOR-SN-003: Definição de Sinônimos: O campo ativo da tabela fornecedores é sinônimo de: habilitado, status, ativado, em operação
- FOR-SN-004: Definição de Sinônimos: O campo cnpj da tabela fornecedores é sinônimo de: cadastro nacional pessoa jurídica, documento empresa, identificação fiscal PJ
- FOR-SN-005: Definição de Sinônimos: O campo cpf da tabela fornecedores é sinônimo de: cadastro pessoa física, documento, identificação fiscal PF
- FOR-SN-006: Definição de Sinônimos: O campo matricula da tabela fornecedores é sinônimo de: código do fornecedor, número sequencial, identificador numérico

## Campos

### Identificação

- FOR-CP-ID-001: Definição de Campo: O campo id da tabela fornecedores é do tipo char(36) e representa a chave primária UUID que identifica unicamente cada fornecedor
- FOR-CP-ID-002: Definição de Campo: O campo matricula da tabela fornecedores é do tipo bigint unsigned, obrigatório, auto-increment e único, e representa o código numérico sequencial do fornecedor iniciando em 241
- FOR-CP-ID-003: Definição de Campo: O campo cnpj da tabela fornecedores é do tipo varchar(191), opcional e único, e armazena o CNPJ do fornecedor pessoa jurídica com formatação
- FOR-CP-ID-004: Definição de Campo: O campo cpf da tabela fornecedores é do tipo varchar(191), opcional e único, e armazena o CPF do fornecedor pessoa física com formatação

### Dados Básicos

- FOR-CP-OT-001: Definição de Campo: O campo descricao da tabela fornecedores é do tipo varchar(100), obrigatório, e armazena a razão social ou nome do fornecedor

### Endereço

- FOR-CP-EN-001: Definição de Campo: O campo cep da tabela fornecedores é do tipo varchar(191), opcional, e armazena o código de endereçamento postal
- FOR-CP-EN-002: Definição de Campo: O campo logradouro da tabela fornecedores é do tipo varchar(191), opcional, e armazena o nome da rua, avenida ou via pública
- FOR-CP-EN-003: Definição de Campo: O campo numero da tabela fornecedores é do tipo varchar(191), opcional, e armazena o número do endereço
- FOR-CP-EN-004: Definição de Campo: O campo complemento da tabela fornecedores é do tipo varchar(191), opcional, e armazena informações adicionais do endereço como apartamento, sala, bloco
- FOR-CP-EN-005: Definição de Campo: O campo bairro da tabela fornecedores é do tipo varchar(191), opcional, e armazena o bairro ou distrito
- FOR-CP-EN-006: Definição de Campo: O campo cidade da tabela fornecedores é do tipo varchar(191), opcional, e armazena o município
- FOR-CP-EN-007: Definição de Campo: O campo estado da tabela fornecedores é do tipo varchar(191), opcional, e armazena a unidade federativa (UF)

### Operacional

- FOR-CP-OP-001: Definição de Campo: O campo ativo da tabela fornecedores é do tipo tinyint(1), obrigatório, com valor padrão 1, e indica se o fornecedor está ativo (1) ou inativo (0)

### Sistema

- FOR-CP-SY-001: Definição de Campo: O campo created_at da tabela fornecedores é do tipo timestamp e registra a data e hora de criação do registro
- FOR-CP-SY-002: Definição de Campo: O campo updated_at da tabela fornecedores é do tipo timestamp e registra a data e hora da última atualização do registro

## Relacionamentos

- FOR-RL-001: Definição de Relacionamento: A tabela fornecedores se relaciona com a tabela fornecedores_unidades estabelecendo uma relação 1:N onde um fornecedor pode estar vinculado a múltiplas unidades
- FOR-RL-002: Definição de Relacionamento: A tabela fornecedores se relaciona conceitualmente com a tabela contas_pagar que registra as obrigações financeiras com fornecedores
- FOR-RL-003: Definição de Relacionamento: A tabela fornecedores possui unique key fornecedores_matricula_unique que garante unicidade do código numérico
- FOR-RL-004: Definição de Relacionamento: A tabela fornecedores possui unique key fornecedores_cnpj_unique que garante unicidade do CNPJ quando preenchido
- FOR-RL-005: Definição de Relacionamento: A tabela fornecedores possui unique key fornecedores_cpf_unique que garante unicidade do CPF quando preenchido

## Valores possíveis

- FOR-VP-001: Definição de Valores Possível: O campo ativo da tabela fornecedores pode ter os valores: 0 (fornecedor inativo, não disponível para novas operações) ou 1 (fornecedor ativo, disponível para operações)
- FOR-VP-002: Definição de Valores Possível: O campo ativo da tabela fornecedores tem valor padrão 1 ao criar um novo fornecedor
- FOR-VP-003: Definição de Valores Possível: O campo cnpj da tabela fornecedores pode conter CNPJ formatado (ex: "06.273.578/0001-06") ou ser NULL quando é pessoa física
- FOR-VP-004: Definição de Valores Possível: O campo cpf da tabela fornecedores pode conter CPF formatado ou ser NULL quando é pessoa jurídica
- FOR-VP-005: Definição de Valores Possível: O campo matricula da tabela fornecedores é auto-incrementado e atualmente está em 241
- FOR-VP-006: Definição de Valores Possível: O campo estado da tabela fornecedores aceita siglas de UF brasileiras ou pode ser NULL
