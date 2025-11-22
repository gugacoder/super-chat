---
entity: folha_importacoes
type:
  - entity
  - entidade
table_name: folha_importacoes
related_to:
  - unidades
  - folha_importacao_itens
domain: recursos_humanos
tags:
  - folha_pagamento
  - importacao
  - recursos_humanos
  - processamento
  - arquivos
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table folha_importacoes

## Descrição Semântica

- FIM-DS-001: Definição de Tabela: A tabela folha_importacoes tem os campos id, tenant_id, arquivo, status, total_registros, erros, created_at, updated_at
- FIM-DS-002: Definição de Tabela: A tabela folha_importacoes é responsável por armazenar o controle de importações de arquivos de folha de pagamento
- FIM-DS-003: Definição de Tabela: A tabela folha_importacoes possui chave primária UUID representada pelo campo id
- FIM-DS-004: Definição de Tabela: A tabela folha_importacoes armazena dados sobre arquivos importados, status de processamento, contadores e erros encontrados
- FIM-DS-005: Definição de Tabela: A tabela folha_importacoes possui controles de auditoria via campos created_at e updated_at
- FIM-DS-006: Definição de Tabela: A tabela folha_importacoes garante unicidade através do campo id (chave primária)
- FIM-DS-007: Definição de Tabela: A tabela folha_importacoes suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- FIM-DS-008: Definição de Tabela: A tabela folha_importacoes utiliza campo JSON para armazenar erros detalhados de forma estruturada
- FIM-DS-009: Definição de Tabela: A tabela folha_importacoes funciona como cabeçalho/master para os itens detalhados armazenados em folha_importacao_itens
- FIM-DS-010: Definição de Tabela: A tabela folha_importacoes mantém informações operacionais de status e rastreamento de processamento de importações
- FIM-DS-011: Definição de Tabela: A tabela folha_importacoes exige que cada registro esteja associado a uma unidade válida através do campo tenant_id
- FIM-DS-012: Definição de Tabela: A tabela folha_importacoes permite rastreamento completo do ciclo de vida de cada importação através dos campos de status e timestamps
- FIM-DS-013: Definição de Tabela: A tabela folha_importacoes atualmente não possui registros no sistema, indicando que pode estar em fase de implementação ou aguardando primeira importação
- FIM-DS-014: Definição de Tabela: A tabela folha_importacoes com uso de JSON no campo erros permite flexibilidade para armazenar diferentes tipos e quantidades de erros sem alterar a estrutura da tabela
- FIM-DS-015: Definição de Campo: O campo arquivo da tabela folha_importacoes armazena o nome ou caminho do arquivo importado
- FIM-DS-016: Definição de Campo: O campo status da tabela folha_importacoes indica o estado atual do processamento da importação
- FIM-DS-017: Definição de Campo: O campo total_registros da tabela folha_importacoes armazena a quantidade total de registros processados no arquivo
- FIM-DS-018: Definição de Campo: O campo erros da tabela folha_importacoes armazena um objeto JSON com detalhes estruturados dos erros encontrados durante o processamento

## Sinônimos

- FIM-SN-001: Definição de Sinônimos: A tabela folha_importacoes é sinônimo de: importação de folha, importações de folha, lotes de importação de folha, processos de importação de pagamento, uploads de folha, cargas de folha
- FIM-SN-002: Definição de Sinônimos: O campo arquivo da tabela folha_importacoes é sinônimo de: nome do arquivo, path do arquivo, arquivo enviado, documento importado
- FIM-SN-003: Definição de Sinônimos: O campo status da tabela folha_importacoes é sinônimo de: situação do processamento, estado da importação, etapa do processo
- FIM-SN-004: Definição de Sinônimos: O campo total_registros da tabela folha_importacoes é sinônimo de: quantidade de registros, número de linhas, contador de itens, total de funcionários
- FIM-SN-005: Definição de Sinônimos: O campo erros da tabela folha_importacoes é sinônimo de: log de erros, falhas de processamento, problemas identificados, inconsistências

## Campos

### Identificação

- FIM-CP-ID-001: Definição de Campo: O campo id da tabela folha_importacoes é do tipo char(36) e representa a chave primária UUID que identifica unicamente cada importação
- FIM-CP-ID-002: Definição de Campo: O campo tenant_id da tabela folha_importacoes é do tipo bigint unsigned e representa a chave estrangeira que identifica a unidade à qual a importação pertence

### Dados do Arquivo

- FIM-CP-DC-001: Definição de Campo: O campo arquivo da tabela folha_importacoes é do tipo varchar(191), obrigatório, e armazena o nome ou caminho do arquivo importado

### Controle de Processamento

- FIM-CP-OP-001: Definição de Campo: O campo status da tabela folha_importacoes é do tipo enum('pendente','processando','concluido','erro'), obrigatório, com valor padrão 'pendente', e indica o estado atual do processamento da importação
- FIM-CP-OP-002: Definição de Campo: O campo total_registros da tabela folha_importacoes é do tipo int unsigned, obrigatório, com valor padrão 0, e armazena a quantidade total de registros processados no arquivo
- FIM-CP-OP-003: Definição de Campo: O campo erros da tabela folha_importacoes é do tipo json, opcional, e armazena um objeto JSON com detalhes estruturados dos erros encontrados durante o processamento

### Sistema

- FIM-CP-SY-001: Definição de Campo: O campo created_at da tabela folha_importacoes é do tipo timestamp e registra a data e hora de criação do registro (início da importação)
- FIM-CP-SY-002: Definição de Campo: O campo updated_at da tabela folha_importacoes é do tipo timestamp e registra a data e hora da última atualização do registro (última mudança de status)

## Relacionamentos

- FIM-RL-001: Definição de Relacionamento: A tabela folha_importacoes se relaciona com a tabela unidades através do campo tenant_id, estabelecendo uma relação N:1 onde múltiplas importações podem pertencer a uma unidade
- FIM-RL-002: Definição de Relacionamento: A tabela folha_importacoes possui constraint folha_importacoes_tenant_id_foreign que garante a integridade referencial com a tabela unidades
- FIM-RL-003: Definição de Relacionamento: A tabela folha_importacoes se relaciona com a tabela folha_importacao_itens estabelecendo uma relação 1:N onde uma importação possui múltiplos itens
- FIM-RL-004: Definição de Relacionamento: A tabela folha_importacoes funciona como tabela pai na relação master-detail com a tabela folha_importacao_itens

## Valores possíveis

- FIM-VP-001: Definição de Valores Possível: O campo status da tabela folha_importacoes pode ter os valores: 'pendente' (importação criada, aguardando processamento), 'processando' (importação em andamento), 'concluido' (processamento finalizado com sucesso), 'erro' (processamento finalizado com falhas)
- FIM-VP-002: Definição de Valores Possível: O campo status da tabela folha_importacoes tem valor padrão 'pendente' ao criar uma nova importação
- FIM-VP-003: Definição de Valores Possível: O campo total_registros da tabela folha_importacoes inicia com valor 0 e é atualizado durante o processamento com a quantidade de registros identificados no arquivo
- FIM-VP-004: Definição de Valores Possível: O campo erros da tabela folha_importacoes é NULL quando não há erros ou status é 'pendente', e contém estrutura JSON com detalhes quando status é 'erro'
- FIM-VP-005: Definição de Valores Possível: O campo erros da tabela folha_importacoes pode conter informações como linha do erro, tipo de erro, mensagem descritiva e dados do registro com problema
