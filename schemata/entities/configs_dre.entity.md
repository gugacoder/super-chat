---
entity: configs_dre
type:
  - entity
  - entidade
domain: financeiro
table_name: configs_dre
related_to:
  - unidades
tags:
  - dre
  - configuracao
  - demonstracao_resultado
  - contabilidade
  - gestao_financeira
  - entidades_legais
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table configs_dre

## Descrição Semântica

- CFD-DS-001: Definição de Tabela: A tabela configs_dre tem os campos id, tenant_id, descricao, created_at, updated_at
- CFD-DS-002: Definição de Tabela: A tabela configs_dre é responsável por armazenar as configurações de entidades legais ou divisões para as quais relatórios DRE (Demonstração do Resultado do Exercício) são gerados
- CFD-DS-003: Definição de Tabela: A tabela configs_dre possui chave primária UUID representada pelo campo id
- CFD-DS-004: Definição de Tabela: A tabela configs_dre armazena dados sobre denominações de empresas ou divisões que precisam de relatórios DRE separados
- CFD-DS-005: Definição de Tabela: A tabela configs_dre possui controles de auditoria via campos created_at e updated_at
- CFD-DS-006: Definição de Tabela: A tabela configs_dre garante unicidade através do campo id como chave primária
- CFD-DS-007: Definição de Tabela: A tabela configs_dre suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CFD-DS-008: Definição de Tabela: A tabela configs_dre permite que uma mesma unidade tenha múltiplas configurações DRE para diferentes entidades legais
- CFD-DS-009: Definição de Tabela: A tabela configs_dre mantém informações sobre as entidades corporativas do grupo empresarial que requerem demonstrativos financeiros individualizados
- CFD-DS-010: Definição de Tabela: A tabela configs_dre permite que uma mesma unidade tenha múltiplas configurações para diferentes entidades legais do grupo
- CFD-DS-011: Definição de Tabela: A tabela configs_dre representa a camada mais alta da hierarquia de organização do DRE, acima de grupos_dre, subgrupos_dre e contas_dre
- CFD-DS-012: Definição de Tabela: A tabela configs_dre permite gerar demonstrativos financeiros segregados por entidade legal, facilitando consolidações e análises por empresa
- CFD-DS-013: Definição de Tabela: A tabela configs_dre suporta estruturas de holdings ou grupos empresariais onde múltiplas empresas operam sob gestão centralizada mas requerem demonstrativos separados
- CFD-DS-014: Definição de Tabela: A tabela configs_dre é essencial para compliance fiscal e contábil, permitindo relatórios individualizados por CNPJ ou entidade legal
- CFD-DS-015: Definição de Tabela: A tabela configs_dre facilita análise comparativa de desempenho entre diferentes empresas ou divisões do grupo empresarial
- CFD-DS-016: Definição de Campo: O campo descricao da tabela configs_dre é varchar(60) obrigatório que armazena a denominação da entidade legal ou divisão para a qual o DRE é gerado

## Sinônimos

- CFD-SN-001: Definição de Sinônimos: A tabela configs_dre é sinônimo de: configuração de DRE, configurações de DRE, configurações de demonstração de resultado, entidades DRE, divisões contábeis, empresas do grupo
- CFD-SN-002: Definição de Sinônimos: O campo descricao da tabela configs_dre é sinônimo de: razão social, nome da empresa, denominação da entidade, identificação corporativa

## Campos

### Identificação

- CFD-CP-ID-001: Definição de Campo: O campo id da tabela configs_dre é a chave primária do tipo char(36) UUID que identifica unicamente cada configuração DRE
- CFD-CP-ID-002: Definição de Campo: O campo tenant_id da tabela configs_dre é chave estrangeira bigint unsigned obrigatória que identifica a unidade à qual a configuração pertence

### Operacional

- CFD-CP-OP-001: Definição de Campo: O campo descricao da tabela configs_dre é varchar(60) obrigatório que armazena a denominação da entidade legal ou divisão para a qual o DRE é gerado

### Sistema

- CFD-CP-SY-001: Definição de Campo: O campo tenant_id da tabela configs_dre é a referência à unidade para isolamento multi-tenant **[MULTI-TENANCY]**
- CFD-CP-SY-002: Definição de Campo: O campo created_at da tabela configs_dre é timestamp opcional que registra a data e hora de criação do registro
- CFD-CP-SY-003: Definição de Campo: O campo updated_at da tabela configs_dre é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CFD-RL-001: Definição de Relacionamento: A tabela configs_dre se relaciona com unidades através do campo tenant_id estabelecendo uma relação N:1 onde múltiplas configurações DRE podem pertencer a uma unidade
- CFD-RL-002: Definição de Relacionamento: A tabela configs_dre possui índice configs_dre_tenant_id_foreign para otimizar consultas por unidade
- CFD-RL-003: Definição de Relacionamento: A tabela configs_dre possui constraint configs_dre_tenant_id_foreign que garante a integridade referencial com a tabela unidades

## Valores possíveis

- CFD-VP-001: Definição de Valores Possível: O campo descricao da tabela configs_dre pode conter valores como: "MP CIA LTDA", "CIA FRANCHISING", "CURSO CUIDADORES", "RACHEL C M PEREIRA E CIA LTDA", "RM E CIA LTDA", "CIA PRIME CARE"
- CFD-VP-002: Definição de Valores Possível: O campo descricao da tabela configs_dre contém razões sociais ou nomes de entidades corporativas do grupo empresarial
