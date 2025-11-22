---
entity: folha_importacao_itens
type:
  - entity
  - entidade
table_name: folha_importacao_itens
related_to:
  - folha_importacoes
  - unidades
  - funcionarios
domain: recursos_humanos
tags:
  - folha_pagamento
  - importacao
  - recursos_humanos
  - pagamento
  - validacao
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table folha_importacao_itens

## Descrição Semântica

- FII-DS-001: Definição de Tabela: A tabela folha_importacao_itens tem os campos id, tenant_id, folha_importacao_id, cpf, nome, valor, data_pagamento, status, mensagem_erro, created_at, updated_at
- FII-DS-002: Definição de Tabela: A tabela folha_importacao_itens é responsável por armazenar os itens individuais de cada importação de folha de pagamento
- FII-DS-003: Definição de Tabela: A tabela folha_importacao_itens possui chave primária UUID representada pelo campo id
- FII-DS-004: Definição de Tabela: A tabela folha_importacao_itens armazena dados sobre funcionários, valores de pagamento, datas e status de validação para cada linha importada
- FII-DS-005: Definição de Tabela: A tabela folha_importacao_itens possui controles de auditoria via campos created_at e updated_at
- FII-DS-006: Definição de Tabela: A tabela folha_importacao_itens garante unicidade através do campo id (chave primária)
- FII-DS-007: Definição de Tabela: A tabela folha_importacao_itens suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- FII-DS-008: Definição de Tabela: A tabela folha_importacao_itens suporta cascata de exclusão, sendo automaticamente removida quando a importação pai é excluída
- FII-DS-009: Definição de Tabela: A tabela folha_importacao_itens mantém informações operacionais de status e mensagens de erro para validação de dados importados
- FII-DS-010: Definição de Tabela: A tabela folha_importacao_itens permite rastreamento detalhado de cada linha do arquivo de folha de pagamento importado
- FII-DS-011: Definição de Tabela: A tabela folha_importacao_itens exige que cada registro esteja associado a uma unidade válida através do campo tenant_id
- FII-DS-012: Definição de Tabela: A tabela folha_importacao_itens exige que cada item esteja associado a uma importação pai válida através do campo folha_importacao_id
- FII-DS-013: Definição de Tabela: A tabela folha_importacao_itens implementa cascata de exclusão, sendo removida automaticamente quando a importação pai é excluída
- FII-DS-014: Definição de Tabela: A tabela folha_importacao_itens permite rastreamento individual de cada linha importada, facilitando identificação e correção de erros
- FII-DS-015: Definição de Tabela: A tabela folha_importacao_itens atualmente não possui registros no sistema, indicando que pode estar em fase de implementação ou aguardando primeira importação
- FII-DS-016: Definição de Tabela: A tabela folha_importacao_itens permite que múltiplos itens sejam processados em lote através da importação, facilitando o processamento de folhas de pagamento com muitos funcionários
- FII-DS-017: Definição de Campo: O campo folha_importacao_id da tabela folha_importacao_itens identifica a importação pai à qual o item pertence
- FII-DS-018: Definição de Campo: O campo cpf da tabela folha_importacao_itens armazena o CPF do funcionário sem formatação (apenas dígitos)
- FII-DS-019: Definição de Campo: O campo nome da tabela folha_importacao_itens armazena o nome completo do funcionário conforme consta no arquivo importado
- FII-DS-020: Definição de Campo: O campo valor da tabela folha_importacao_itens armazena o valor do pagamento com precisão de 2 casas decimais
- FII-DS-021: Definição de Campo: O campo data_pagamento da tabela folha_importacao_itens armazena a data prevista ou realizada do pagamento
- FII-DS-022: Definição de Campo: O campo status da tabela folha_importacao_itens indica se o item passou pela validação
- FII-DS-023: Definição de Campo: O campo mensagem_erro da tabela folha_importacao_itens armazena a descrição do erro quando o status é 'inválido'

## Sinônimos

- FII-SN-001: Definição de Sinônimos: A tabela folha_importacao_itens é sinônimo de: item de importação de folha, itens de folha importada, linhas de pagamento importadas, registros de folha, detalhes de importação de folha
- FII-SN-002: Definição de Sinônimos: O campo folha_importacao_id da tabela folha_importacao_itens é sinônimo de: importação pai, lote de importação, processo de importação
- FII-SN-003: Definição de Sinônimos: O campo nome da tabela folha_importacao_itens é sinônimo de: nome do funcionário, nome completo, identificação pessoal
- FII-SN-004: Definição de Sinônimos: O campo cpf da tabela folha_importacao_itens é sinônimo de: documento, identificação fiscal, cadastro pessoa física
- FII-SN-005: Definição de Sinônimos: O campo valor da tabela folha_importacao_itens é sinônimo de: valor do pagamento, montante, valor líquido, remuneração
- FII-SN-006: Definição de Sinônimos: O campo data_pagamento da tabela folha_importacao_itens é sinônimo de: data de pagamento, vencimento, data de crédito
- FII-SN-007: Definição de Sinônimos: O campo status da tabela folha_importacao_itens é sinônimo de: situação da validação, estado do item, resultado da verificação
- FII-SN-008: Definição de Sinônimos: O campo mensagem_erro da tabela folha_importacao_itens é sinônimo de: descrição do erro, motivo da invalidação, feedback de validação

## Campos

### Identificação

- FII-CP-ID-001: Definição de Campo: O campo id da tabela folha_importacao_itens é do tipo char(36) e representa a chave primária UUID que identifica unicamente cada item importado
- FII-CP-ID-002: Definição de Campo: O campo tenant_id da tabela folha_importacao_itens é do tipo bigint unsigned e representa a chave estrangeira que identifica a unidade à qual o item pertence
- FII-CP-ID-003: Definição de Campo: O campo folha_importacao_id da tabela folha_importacao_itens é do tipo char(36), obrigatório, e representa a chave estrangeira que identifica a importação pai à qual o item pertence
- FII-CP-ID-004: Definição de Campo: O campo cpf da tabela folha_importacao_itens é do tipo varchar(11), obrigatório, e armazena o CPF do funcionário sem formatação (apenas dígitos)

### Dados Pessoais

- FII-CP-PS-001: Definição de Campo: O campo nome da tabela folha_importacao_itens é do tipo varchar(191), obrigatório, e armazena o nome completo do funcionário conforme consta no arquivo importado

### Dados Financeiros

- FII-CP-FN-001: Definição de Campo: O campo valor da tabela folha_importacao_itens é do tipo decimal(15,2), obrigatório, e armazena o valor do pagamento com precisão de 2 casas decimais
- FII-CP-FN-002: Definição de Campo: O campo data_pagamento da tabela folha_importacao_itens é do tipo date, obrigatório, e armazena a data prevista ou realizada do pagamento

### Operacional

- FII-CP-OP-001: Definição de Campo: O campo status da tabela folha_importacao_itens é do tipo enum('válido','inválido'), obrigatório, com valor padrão 'válido', e indica se o item passou pela validação
- FII-CP-OP-002: Definição de Campo: O campo mensagem_erro da tabela folha_importacao_itens é do tipo text, opcional, e armazena a descrição do erro quando o status é 'inválido'

### Sistema

- FII-CP-SY-001: Definição de Campo: O campo created_at da tabela folha_importacao_itens é do tipo timestamp e registra a data e hora de criação do registro
- FII-CP-SY-002: Definição de Campo: O campo updated_at da tabela folha_importacao_itens é do tipo timestamp e registra a data e hora da última atualização do registro

## Relacionamentos

- FII-RL-001: Definição de Relacionamento: A tabela folha_importacao_itens se relaciona com a tabela folha_importacoes através do campo folha_importacao_id, estabelecendo uma relação N:1 onde múltiplos itens pertencem a uma importação
- FII-RL-002: Definição de Relacionamento: A tabela folha_importacao_itens se relaciona com a tabela unidades através do campo tenant_id, estabelecendo uma relação N:1 onde múltiplos itens podem pertencer a uma unidade
- FII-RL-003: Definição de Relacionamento: A tabela folha_importacao_itens possui constraint folha_importacao_itens_folha_importacao_id_foreign com ON DELETE CASCADE que garante remoção automática dos itens quando a importação pai é excluída
- FII-RL-004: Definição de Relacionamento: A tabela folha_importacao_itens possui constraint folha_importacao_itens_tenant_id_foreign que garante a integridade referencial com a tabela unidades
- FII-RL-005: Definição de Relacionamento: A tabela folha_importacao_itens se relaciona conceitualmente com a tabela funcionarios através do campo cpf para identificação do colaborador

## Valores possíveis

- FII-VP-001: Definição de Valores Possível: O campo status da tabela folha_importacao_itens pode ter os valores: 'válido' (item passou pela validação e pode ser processado) ou 'inválido' (item contém erros e não pode ser processado)
- FII-VP-002: Definição de Valores Possível: O campo status da tabela folha_importacao_itens tem valor padrão 'válido', sendo alterado para 'inválido' durante o processo de validação quando erros são detectados
- FII-VP-003: Definição de Valores Possível: O campo cpf da tabela folha_importacao_itens deve conter exatamente 11 dígitos numéricos sem formatação
- FII-VP-004: Definição de Valores Possível: O campo valor da tabela folha_importacao_itens pode ter valores positivos representando pagamentos com precisão de até 2 casas decimais
- FII-VP-005: Definição de Valores Possível: O campo mensagem_erro da tabela folha_importacao_itens é NULL quando status é 'válido', e contém descrição do erro quando status é 'inválido'
