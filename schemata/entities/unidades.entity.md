---
entity: unidades
type:
  - entity
  - entidade
table_name: unidades
related_to:
  - unidades
  - funcionarios
  - assistidos
  - users
domain: organizacao
tags:
  - unidades
  - filiais
  - estabelecimentos
  - multi_tenancy
  - organizacoes
  - empresas
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table unidades

## Descrição Semântica

- UND-DS-001: Definição de Tabela: A tabela unidades tem os campos id, tenant_id, nome, razao_social, cnpj_empresa, email, nome_responsavel, instagram, cep, nome_rua, numero, cidade, bairro, estado, complemento, documento, contrato, dt_abertura, data_inicio, data_renovacao, ativo, created_at, updated_at, deleted_at
- UND-DS-002: Definição de Tabela: A tabela unidades é responsável por armazenar informações sobre unidades organizacionais, filiais ou estabelecimentos do sistema
- UND-DS-003: Definição de Campo: O campo id da tabela unidades é a chave primária auto-incrementada do tipo bigint unsigned que identifica unicamente cada unidade
- UND-DS-004: Definição de Tabela: A tabela unidades armazena dados cadastrais, endereço, informações contratuais e controle de vigência das unidades
- UND-DS-005: Definição de Tabela: A tabela unidades possui controles de auditoria via os campos created_at, updated_at e deleted_at (soft delete)
- UND-DS-006: Definição de Tabela: A tabela unidades garante unicidade através dos campos cnpj_empresa e email
- UND-DS-007: Definição de Tabela: A tabela unidades é a entidade central do modelo multi-tenancy do sistema **[MULTI-TENANCY]**
- UND-DS-008: Definição de Tabela: A tabela unidades mantém auto-relacionamento através do campo tenant_id permitindo hierarquia de unidades
- UND-DS-010: Definição de Tabela: A tabela unidades é referenciada por praticamente todas as entidades do sistema através do campo tenant_id
- UND-DS-011: Definição de Tabela: A tabela unidades implementa soft delete através do campo deleted_at

## Sinônimos

- UND-SN-001: Definição de Sinônimos: A tabela unidades é sinônimo de: unidade, filiais, estabelecimentos, organizações, empresas, tenants, clientes
- UND-SN-002: Definição de Sinônimos: O campo nome da tabela unidades é sinônimo de: nome fantasia, identificação, denominação
- UND-SN-003: Definição de Sinônimos: O campo razao_social da tabela unidades é sinônimo de: razão social, nome empresarial, denominação legal
- UND-SN-004: Definição de Sinônimos: O campo cnpj_empresa da tabela unidades é sinônimo de: CNPJ, cadastro nacional pessoa jurídica, identificação fiscal
- UND-SN-005: Definição de Sinônimos: O campo nome_responsavel da tabela unidades é sinônimo de: gestor, responsável legal, administrador
- UND-SN-006: Definição de Sinônimos: O campo dt_abertura da tabela unidades é sinônimo de: data de abertura, data de constituição, data de fundação
- UND-SN-007: Definição de Sinônimos: O campo data_inicio da tabela unidades é sinônimo de: início de contrato, data de ativação, data de vigência
- UND-SN-008: Definição de Sinônimos: O campo data_renovacao da tabela unidades é sinônimo de: renovação de contrato, vencimento, próxima renovação

## Campos

### Identificação (CP-ID)

- UND-CP-ID-001: Definição de Campo: O campo id da tabela unidades é a chave primária do tipo bigint unsigned auto-increment que identifica unicamente cada unidade
- UND-CP-ID-002: Definição de Campo: O campo cnpj_empresa da tabela unidades é do tipo varchar(20) obrigatório único que armazena o CNPJ da unidade
- UND-CP-ID-003: Definição de Campo: O campo email da tabela unidades é do tipo varchar(60) obrigatório único que armazena o email corporativo da unidade
- UND-CP-ID-004: Definição de Campo: O campo razao_social da tabela unidades é do tipo varchar(60) obrigatório que armazena a razão social da empresa
- UND-CP-ID-005: Definição de Campo: O campo nome da tabela unidades é do tipo varchar(60) obrigatório que armazena o nome fantasia ou identificador da unidade
- UND-CP-ID-006: Definição de Campo: O campo tenant_id da tabela unidades é chave estrangeira do tipo bigint unsigned nullable que permite hierarquia de unidades (auto-relacionamento)

### Dados Pessoais (CP-PS)

- UND-CP-PS-001: Definição de Campo: O campo nome_responsavel da tabela unidades é do tipo varchar(60) obrigatório que armazena o nome do responsável ou gestor da unidade

### Contato (CP-CT)

- UND-CP-CT-001: Definição de Campo: O campo instagram da tabela unidades é do tipo varchar(60) nullable que armazena o perfil do Instagram da unidade

### Endereço (CP-EN)

- UND-CP-EN-001: Definição de Campo: O campo cep da tabela unidades é do tipo varchar(10) nullable que armazena o código postal
- UND-CP-EN-002: Definição de Campo: O campo nome_rua da tabela unidades é do tipo varchar(100) nullable que armazena o logradouro
- UND-CP-EN-003: Definição de Campo: O campo numero da tabela unidades é do tipo int nullable que armazena o número do estabelecimento
- UND-CP-EN-004: Definição de Campo: O campo cidade da tabela unidades é do tipo varchar(30) nullable que armazena o município
- UND-CP-EN-005: Definição de Campo: O campo bairro da tabela unidades é do tipo varchar(30) nullable que armazena o bairro
- UND-CP-EN-006: Definição de Campo: O campo estado da tabela unidades é do tipo varchar(2) nullable que armazena a sigla da UF
- UND-CP-EN-007: Definição de Campo: O campo complemento da tabela unidades é do tipo varchar(45) nullable que armazena informações adicionais do endereço

### Documentos (CP-DC)

- UND-CP-DC-001: Definição de Campo: O campo documento da tabela unidades é do tipo varchar(60) obrigatório que armazena referência a documentos da unidade
- UND-CP-DC-002: Definição de Campo: O campo contrato da tabela unidades é do tipo varchar(60) obrigatório que armazena referência ao contrato da unidade

### Operacional (CP-OP)

- UND-CP-OP-001: Definição de Campo: O campo dt_abertura da tabela unidades é do tipo date obrigatório que registra a data de abertura/constituição da unidade
- UND-CP-OP-002: Definição de Campo: O campo data_inicio da tabela unidades é do tipo date obrigatório que registra o início da vigência contratual
- UND-CP-OP-003: Definição de Campo: O campo data_renovacao da tabela unidades é do tipo date obrigatório que registra a data de renovação ou vencimento do contrato
- UND-CP-OP-004: Definição de Campo: O campo ativo da tabela unidades é do tipo tinyint(1) obrigatório com valor padrão 1 que indica se a unidade está ativa

### Sistema (CP-SY)

- UND-CP-SY-001: Definição de Campo: O campo created_at da tabela unidades é do tipo timestamp nullable que registra quando a unidade foi criada
- UND-CP-SY-002: Definição de Campo: O campo updated_at da tabela unidades é do tipo timestamp nullable que registra a última atualização da unidade
- UND-CP-SY-003: Definição de Campo: O campo deleted_at da tabela unidades é do tipo timestamp nullable que implementa soft delete (exclusão lógica)

## Relacionamentos

- UND-RL-001: Definição de Relacionamento: A tabela unidades possui auto-relacionamento através do campo tenant_id permitindo hierarquia de unidades (matriz e filiais)
- UND-RL-002: Definição de Relacionamento: A tabela unidades é referenciada pela tabela funcionarios através do campo tenant_id definindo a unidade de cada colaborador
- UND-RL-003: Definição de Relacionamento: A tabela unidades é referenciada pela tabela assistidos através do campo tenant_id definindo a unidade que atende cada assistido
- UND-RL-004: Definição de Relacionamento: A tabela unidades é referenciada por praticamente todas as tabelas do sistema implementando multi-tenancy
- UND-RL-005: Definição de Relacionamento: A tabela unidades se relaciona com a tabela users através da tabela unidades_users para controle de acesso

## Valores possíveis

- UND-VP-001: Definição de Valores Possível: O campo ativo da tabela unidades pode ter os valores: 0 (inativa), 1 (ativa - padrão)
- UND-VP-002: Definição de Valores Possível: O campo estado da tabela unidades aceita siglas de UF brasileiras: AC, AL, AM, AP, BA, CE, DF, ES, GO, MA, MG, MS, MT, PA, PB, PE, PI, PR, RJ, RN, RO, RR, RS, SC, SE, SP, TO
- UND-VP-003: Definição de Valores Possível: O campo cnpj_empresa da tabela unidades contém CNPJ formatado (ex: '12.345.678/0001-90')
- UND-VP-004: Definição de Valores Possível: O campo deleted_at da tabela unidades pode ser NULL (ativo) ou timestamp (excluído logicamente)

## Regras de Negócio

- UND-RN-001: Definição de Tabela: A tabela unidades exige CNPJ e email únicos em todo o sistema
- UND-RN-002: Definição de Campo: O campo ativo da tabela unidades com valor 0 representa unidades desativadas mas mantidas no histórico
- UND-RN-003: Definição de Campo: O campo deleted_at da tabela unidades com valor preenchido representa unidades excluídas logicamente (soft delete)
- UND-RN-004: Definição de Campo: O campo tenant_id da tabela unidades com valor preenchido indica unidade subordinada a outra (filial de matriz)
- UND-RN-005: Definição de Campo: O campo tenant_id da tabela unidades com valor NULL indica unidade matriz ou independente
- UND-RN-006: Definição de Campo: O campo data_renovacao da tabela unidades deve ser posterior ao campo data_inicio (validação em nível de aplicação)
- UND-RN-007: Definição de Tabela: A tabela unidades é a base do modelo multi-tenancy garantindo isolamento de dados entre organizações
- UND-RN-008: Definição de Tabela: A tabela unidades não deve permitir exclusão física se houver dados vinculados em outras tabelas
- UND-RN-009: Definição de Tabela: A tabela unidades com 20 registros representa as organizações/filiais ativas no sistema
- UND-RN-010: Definição de Tabela: A tabela unidades alimenta controle de acesso, segregação de dados e billing/faturamento por unidade
- UND-RN-011: Definição de Tabela: A tabela unidades é essencial para compliance, auditoria e gestão de múltiplas organizações
