---
entity: contratantes
type:
  - entity
  - entidade
table_name: contratantes
related_to:
  - unidades
  - contratos
domain: gestao_contratos
tags:
  - contratantes
  - clientes
  - dados_pessoais
  - endereco
  - contato
  - comercial
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table contratantes

## Descrição Semântica

- CTE-DS-001: A tabela contratantes é responsável por armazenar dados de pessoas físicas ou jurídicas que contratam serviços de cuidado para assistidos
- CTE-DS-002: A tabela contratantes possui chave primária UUID representada pelo campo id
- CTE-DS-003: A tabela contratantes armazena dados completos sobre identificação (CPF, RG, CNPJ), dados pessoais (nome, sexo, data de nascimento), informações de contato (telefone, email) e endereço completo do contratante
- CTE-DS-004: A tabela contratantes possui controles de auditoria via campos created_at e updated_at
- CTE-DS-005: A tabela contratantes garante unicidade através dos campos email, matricula e cpf (quando informado)
- CTE-DS-006: A tabela contratantes suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CTE-DS-007: A tabela contratantes mantém informações operacionais através do campo ativo e possui sistema de matrícula auto-incrementável
- CTE-DS-008: A tabela contratantes suporta tanto pessoas físicas (CPF) quanto jurídicas (CNPJ)

## Sinônimos

- CTE-SN-001: A tabela contratantes é sinônimo de: contratante, clientes, tomadores de serviço, responsáveis financeiros, pagadores, família responsável
- CTE-SN-002: O campo nome da tabela contratantes é sinônimo de: razão social, nome completo, denominação
- CTE-SN-003: O campo cpf da tabela contratantes é sinônimo de: documento, cadastro pessoa física, identificação fiscal
- CTE-SN-004: O campo cnpj da tabela contratantes é sinônimo de: cadastro nacional pessoa jurídica, identificação empresarial
- CTE-SN-005: O campo email da tabela contratantes é sinônimo de: correio eletrônico, e-mail, endereço eletrônico
- CTE-SN-006: O campo num_celular da tabela contratantes é sinônimo de: telefone, celular, contato, whatsapp
- CTE-SN-007: O campo matricula da tabela contratantes é sinônimo de: código do cliente, número de cadastro, identificação interna
- CTE-SN-008: Os campos de endereço da tabela contratantes (cep, logradouro, num_residencia, cidade, bairro, estado, complemento) são sinônimos de: localização, residência, domicílio

## Campos

### Identificação (CP-ID)
- CTE-CP-ID-001: O campo id da tabela contratantes é a chave primária do tipo char(36) UUID que identifica unicamente cada contratante
- CTE-CP-ID-002: O campo matricula da tabela contratantes é bigint unsigned auto_increment obrigatório e único que serve como identificador numérico sequencial do contratante
- CTE-CP-ID-003: O campo cpf da tabela contratantes é varchar(15) opcional e único que armazena o CPF do contratante pessoa física
- CTE-CP-ID-004: O campo cnpj da tabela contratantes é varchar(18) opcional que armazena o CNPJ do contratante pessoa jurídica
- CTE-CP-ID-005: O campo rg da tabela contratantes é varchar(15) obrigatório que armazena o número do RG do contratante
- CTE-CP-ID-006: O campo tenant_id da tabela contratantes é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)

### Dados Pessoais (CP-PS)
- CTE-CP-PS-001: O campo nome da tabela contratantes é varchar(50) obrigatório que armazena o nome completo ou razão social do contratante
- CTE-CP-PS-002: O campo sexo da tabela contratantes é char(1) obrigatório que identifica o gênero do contratante pessoa física
- CTE-CP-PS-003: O campo data_nascimento da tabela contratantes é date obrigatório que registra a data de nascimento do contratante pessoa física

### Contato (CP-CT)
- CTE-CP-CT-001: O campo num_celular da tabela contratantes é varchar(20) obrigatório que armazena o número de telefone celular do contratante
- CTE-CP-CT-002: O campo email da tabela contratantes é varchar(60) obrigatório e único que armazena o endereço de email do contratante

### Endereço (CP-EN)
- CTE-CP-EN-001: O campo cep da tabela contratantes é varchar(10) obrigatório que armazena o código de endereçamento postal
- CTE-CP-EN-002: O campo logradouro da tabela contratantes é varchar(100) obrigatório que armazena o nome da rua, avenida ou praça
- CTE-CP-EN-003: O campo num_residencia da tabela contratantes é varchar(10) obrigatório que armazena o número do imóvel
- CTE-CP-EN-004: O campo cidade da tabela contratantes é varchar(35) obrigatório que armazena o nome da cidade
- CTE-CP-EN-005: O campo bairro da tabela contratantes é varchar(40) obrigatório que armazena o nome do bairro
- CTE-CP-EN-006: O campo estado da tabela contratantes é char(2) obrigatório que armazena a sigla da unidade federativa
- CTE-CP-EN-007: O campo complemento da tabela contratantes é varchar(45) opcional que armazena informações adicionais do endereço

### Operacional (CP-OP)
- CTE-CP-OP-001: O campo ativo da tabela contratantes é tinyint(1) obrigatório com valor padrão 1 que indica se o contratante está ativo no sistema

### Sistema (CP-SY)
- CTE-CP-SY-001: O campo tenant_id da tabela contratantes é a referência à unidade para isolamento multi-tenant
- CTE-CP-SY-002: O campo created_at da tabela contratantes é timestamp opcional que registra a data e hora de criação do registro
- CTE-CP-SY-003: O campo updated_at da tabela contratantes é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CTE-RL-001: A tabela contratantes se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- CTE-RL-002: A tabela contratantes se relaciona com contratos através do campo id sendo referenciada por contratos.contratante_id
- CTE-RL-003: A tabela contratantes possui índice contratantes_tenant_id_foreign para otimizar consultas por unidade
- CTE-RL-004: A tabela contratantes possui índice único contratantes_email_unique para garantir unicidade de emails
- CTE-RL-005: A tabela contratantes possui índice único contratantes_cpf_unique para garantir unicidade de CPFs
- CTE-RL-006: A tabela contratantes possui índice único contratantes_matricula_unique para garantir unicidade de matrículas

## Valores possíveis

- CTE-VP-001: O campo sexo da tabela contratantes pode ter os valores: 'M' (masculino), 'F' (feminino)
- CTE-VP-002: O campo estado da tabela contratantes aceita siglas de UF como: AC, AL, AP, AM, BA, CE, DF, ES, GO, MA, MT, MS, MG, PA, PB, PR, PE, PI, RJ, RN, RS, RO, RR, SC, SP, SE, TO
- CTE-VP-003: O campo ativo da tabela contratantes pode ter os valores: 1 (ativo, contratante habilitado), 0 (inativo, contratante desabilitado)
- CTE-VP-004: O campo cpf da tabela contratantes aceita até 15 caracteres no formato: "000.000.000-00" ou apenas dígitos
- CTE-VP-005: O campo cnpj da tabela contratantes aceita até 18 caracteres no formato: "00.000.000/0000-00" ou apenas dígitos
- CTE-VP-006: O campo cep da tabela contratantes aceita até 10 caracteres no formato: "00000-000" ou apenas dígitos
- CTE-VP-007: O campo num_celular da tabela contratantes aceita até 20 caracteres permitindo formatos variados: "(00) 00000-0000", "00000000000", etc
- CTE-VP-008: O campo matricula da tabela contratantes é auto-incrementado iniciando em 1 e atualmente em 315 conforme AUTO_INCREMENT

## Regras de Negócio

- CTE-RN-001: A tabela contratantes permite cadastro de pessoas físicas (com CPF) ou jurídicas (com CNPJ) como tomadores de serviço
- CTE-RN-002: A tabela contratantes exige email único para cada registro impedindo duplicação
- CTE-RN-003: A tabela contratantes exige CPF único quando informado impedindo duplicação de pessoas físicas
- CTE-RN-004: A tabela contratantes gera automaticamente número de matrícula sequencial para cada novo contratante
- CTE-RN-005: A tabela contratantes permite desabilitar contratantes através do campo ativo sem excluir dados históricos
- CTE-RN-006: A tabela contratantes armazena endereço completo obrigatório incluindo CEP, logradouro, número, cidade, bairro e estado
- CTE-RN-007: A tabela contratantes possui isolamento por unidade através de tenant_id permitindo gestão multi-tenant
- CTE-RN-009: A tabela contratantes é fundamental para o módulo de gestão de contratos sendo referenciada pela tabela contratos
