---
entity: migrations
type:
  - entity
  - entidade
table_name: migrations
related_to: []
domain: infraestrutura_sistema
tags:
  - sistema
  - banco_dados
  - controle_versao
  - gerenciamento_schema
  - laravel
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table migrations

## Descrição Semântica

- MIG-DS-001: Definição de Tabela: A tabela migrations tem os campos id, migration, batch
- MIG-DS-002: Definição de Tabela: A tabela migrations é responsável por armazenar registro de migrações de banco de dados executadas no sistema
- MIG-DS-003: Definição de Tabela: A tabela migrations possui chave primária auto-incremental int unsigned representada pelo campo id
- MIG-DS-004: Definição de Tabela: A tabela migrations armazena nome do arquivo de migração e número do lote (batch) de execução
- MIG-DS-005: Definição de Tabela: A tabela migrations não possui campos created_at e updated_at pois é tabela de controle interno do framework
- MIG-DS-006: Definição de Tabela: A tabela migrations garante unicidade através do campo id (chave primária)
- MIG-DS-007: Definição de Tabela: A tabela migrations não possui campo tenant_id sendo compartilhada globalmente para controle de estrutura do banco
- MIG-DS-008: Definição de Tabela: A tabela migrations é uma tabela de sistema padrão do Laravel para controle de versionamento de esquema de banco de dados
- MIG-DS-009: Definição de Tabela: A tabela migrations agrupa migrações por lotes permitindo rollback organizado de alterações
- MIG-DS-010: Definição de Tabela: A tabela migrations é parte do sistema de migrations do Laravel para controle de versionamento de banco de dados
- MIG-DS-011: Definição de Tabela: A tabela migrations registra cada arquivo de migração executado permitindo rastreamento do histórico de alterações
- MIG-DS-012: Definição de Tabela: A tabela migrations agrupa migrações por batch permitindo rollback de lotes específicos através do comando "migrate:rollback"
- MIG-DS-013: Definição de Tabela: A tabela migrations previne re-execução de migrações já aplicadas ao banco de dados
- MIG-DS-014: Definição de Tabela: A tabela migrations com 374 registros indica sistema com longo histórico de evolução e manutenção de esquema
- MIG-DS-015: Definição de Tabela: A tabela migrations é criada automaticamente pelo Laravel na primeira execução do comando "migrate"
- MIG-DS-016: Definição de Tabela: A tabela migrations não deve ser manipulada manualmente pois é gerenciada exclusivamente pelo framework Laravel
- MIG-DS-017: Definição de Tabela: A tabela migrations permite verificação de quais migrações foram aplicadas através do comando "migrate:status"
- MIG-DS-018: Definição de Tabela: A tabela migrations não possui multi-tenancy pois controla estrutura global do banco de dados

## Sinônimos

- MIG-SN-001: Definição de Sinônimos: A tabela migrations é sinônimo de: migração, migrações, controle de versão de banco, histórico de schema, registro de alterações de estrutura
- MIG-SN-002: Definição de Sinônimos: O campo migration da tabela migrations é sinônimo de: nome da migração, arquivo de migração, script de alteração
- MIG-SN-003: Definição de Sinônimos: O campo batch da tabela migrations é sinônimo de: lote de execução, grupo de migrações, versão do deploy

## Campos

### Identificação
- MIG-CP-ID-001: Definição de Campo: O campo id da tabela migrations é a chave primária do tipo int unsigned auto-incremental que identifica unicamente cada migração executada

### Outros
- MIG-CP-OT-001: Definição de Campo: O campo migration da tabela migrations é varchar(191) obrigatório que armazena o nome completo do arquivo de migração executado
- MIG-CP-OT-002: Definição de Campo: O campo batch da tabela migrations é int obrigatório que armazena o número do lote em que a migração foi executada

## Relacionamentos

- MIG-RL-001: Definição de Relacionamento: A tabela migrations não possui relacionamentos com outras tabelas sendo tabela de controle interno do framework
- MIG-RL-002: Definição de Relacionamento: A tabela migrations é utilizada pelo comando "php artisan migrate" para rastrear quais migrações já foram executadas

## Valores possíveis

- MIG-VP-001: Definição de Valores Possível: O campo migration da tabela migrations contém nomes de arquivo no formato: "YYYY_MM_DD_HHMMSS_descricao_da_migracao"
- MIG-VP-002: Definição de Valores Possível: O campo batch da tabela migrations contém números sequenciais inteiros representando diferentes momentos de execução de migrações (1, 2, 3, ...)
- MIG-VP-003: Definição de Valores Possível: O campo migration da tabela migrations pode conter valores como: "2023_01_15_100000_create_users_table", "2023_01_15_100001_create_unidades_table"
