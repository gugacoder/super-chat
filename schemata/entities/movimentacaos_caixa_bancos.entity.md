---
entity: movimentacaos_caixa_bancos
type:
  - entity
  - entidade
table_name: movimentacaos_caixa_bancos
related_to:
  - caixa_bancos
  - contas_gerenciais
  - metodo_pagamentos
  - users
  - contas_pagar
  - contas_receber
  - fornecedores
domain: gestao_financeira
tags:
  - financeiro
  - fluxo_caixa
  - transacoes
  - contabilidade
  - pagamentos
  - recebimentos
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table movimentacaos_caixa_bancos

## Descrição Semântica

- MCP-DS-001: Definição de Tabela: A tabela movimentacaos_caixa_bancos tem os campos id, data_movimentacao, natureza, valor, desconto, juros, multa, competencia_mes, competencia_ano, tipo_movimentacao, tipo_desconto, descricao, observacao, data_referencia, caixa_banco_id, metodo_pagamento_id, conta_gerencial_id, user_id, conta_pagar_id, conta_receber_id, fornecedor_id, tipo_fornecedor, fornecedor_type, entrada, parcela, created_at, updated_at
- MCP-DS-002: Definição de Tabela: A tabela movimentacaos_caixa_bancos é responsável por armazenar todas as movimentações financeiras (entradas e saídas) de caixas e contas bancárias
- MCP-DS-003: Definição de Tabela: A tabela movimentacaos_caixa_bancos possui chave primária UUID representada pelo campo id
- MCP-DS-004: Definição de Tabela: A tabela movimentacaos_caixa_bancos armazena dados completos de transações incluindo valor, natureza, competência, encargos financeiros (juros, multa, desconto) e vinculações com contas a pagar/receber
- MCP-DS-005: Definição de Tabela: A tabela movimentacaos_caixa_bancos possui controles de auditoria via campos created_at e updated_at
- MCP-DS-006: Definição de Tabela: A tabela movimentacaos_caixa_bancos garante unicidade através do campo id (chave primária)
- MCP-DS-007: Definição de Tabela: A tabela movimentacaos_caixa_bancos suporta relacionamento polimórfico através de fornecedor_id e fornecedor_type permitindo vinculação com diferentes tipos de entidades
- MCP-DS-008: Definição de Tabela: A tabela movimentacaos_caixa_bancos registra competência contábil separadamente da data de movimentação através de competencia_mes e competencia_ano
- MCP-DS-009: Definição de Tabela: A tabela movimentacaos_caixa_bancos suporta multi-tenancy indireto através do relacionamento com caixa_bancos que possui tenant_id
- MCP-DS-010: Definição de Tabela: A tabela movimentacaos_caixa_bancos é o registro central de todas as transações financeiras do sistema
- MCP-DS-011: Definição de Tabela: A tabela movimentacaos_caixa_bancos vincula movimentações a contas a pagar ou contas a receber quando aplicável
- MCP-DS-012: Definição de Tabela: A tabela movimentacaos_caixa_bancos calcula valor líquido considerando: valor + juros + multa - desconto
- MCP-DS-013: Definição de Tabela: A tabela movimentacaos_caixa_bancos separa data de movimentação (regime caixa) de competência (regime competência)
- MCP-DS-014: Definição de Tabela: A tabela movimentacaos_caixa_bancos com 7630 registros indica operação financeira muito ativa
- MCP-DS-015: Definição de Tabela: A tabela movimentacaos_caixa_bancos permite rastreamento de responsabilidade através do campo user_id
- MCP-DS-016: Definição de Tabela: A tabela movimentacaos_caixa_bancos é essencial para fluxo de caixa, DRE e conciliação bancária
- MCP-DS-017: Definição de Tabela: A tabela movimentacaos_caixa_bancos permite parcelamento através do campo parcela para controle de pagamentos/recebimentos parcelados

## Sinônimos

- MCP-SN-001: Definição de Sinônimos: A tabela movimentacaos_caixa_bancos é sinônimo de: movimentação de caixa banco, movimentações de caixa bancos, lançamentos financeiros, transações bancárias, fluxo de caixa, registros de pagamentos e recebimentos
- MCP-SN-002: Definição de Sinônimos: O campo data_movimentacao da tabela movimentacaos_caixa_bancos é sinônimo de: data de transação, data efetiva, data de pagamento
- MCP-SN-003: Definição de Sinônimos: O campo natureza da tabela movimentacaos_caixa_bancos é sinônimo de: tipo de fluxo, direção do movimento, classificação entrada/saída
- MCP-SN-004: Definição de Sinônimos: O campo valor da tabela movimentacaos_caixa_bancos é sinônimo de: montante, quantia, valor da transação
- MCP-SN-005: Definição de Sinônimos: O campo desconto da tabela movimentacaos_caixa_bancos é sinônimo de: abatimento, redução, bonificação
- MCP-SN-006: Definição de Sinônimos: O campo juros da tabela movimentacaos_caixa_bancos é sinônimo de: encargos financeiros, taxa de mora
- MCP-SN-007: Definição de Sinônimos: O campo multa da tabela movimentacaos_caixa_bancos é sinônimo de: penalidade, acréscimo por atraso

## Campos

### Identificação
- MCP-CP-ID-001: Definição de Campo: O campo id da tabela movimentacaos_caixa_bancos é a chave primária do tipo char(36) UUID que identifica unicamente cada movimentação
- MCP-CP-ID-002: Definição de Campo: O campo caixa_banco_id da tabela movimentacaos_caixa_bancos é chave estrangeira char(36) UUID obrigatória que referencia a conta em caixa_bancos(id)
- MCP-CP-ID-003: Definição de Campo: O campo metodo_pagamento_id da tabela movimentacaos_caixa_bancos é chave estrangeira char(36) UUID obrigatória que referencia o método em metodo_pagamentos(id)
- MCP-CP-ID-004: Definição de Campo: O campo conta_gerencial_id da tabela movimentacaos_caixa_bancos é chave estrangeira char(36) UUID obrigatória que referencia a categoria em contas_gerenciais(id)
- MCP-CP-ID-005: Definição de Campo: O campo user_id da tabela movimentacaos_caixa_bancos é chave estrangeira char(36) UUID opcional que referencia o responsável em users(id)
- MCP-CP-ID-006: Definição de Campo: O campo conta_pagar_id da tabela movimentacaos_caixa_bancos é chave estrangeira char(36) UUID opcional que referencia a despesa em contas_pagar(id)
- MCP-CP-ID-007: Definição de Campo: O campo conta_receber_id da tabela movimentacaos_caixa_bancos é chave estrangeira char(36) UUID opcional que referencia a receita em contas_receber(id)
- MCP-CP-ID-008: Definição de Campo: O campo fornecedor_id da tabela movimentacaos_caixa_bancos é char(36) UUID opcional que referencia entidades via relacionamento polimórfico

### Financeiro
- MCP-CP-FN-001: Definição de Campo: O campo valor da tabela movimentacaos_caixa_bancos é decimal(10,2) obrigatório que armazena o valor principal da movimentação
- MCP-CP-FN-002: Definição de Campo: O campo desconto da tabela movimentacaos_caixa_bancos é decimal(10,2) obrigatório que armazena o valor de desconto aplicado
- MCP-CP-FN-003: Definição de Campo: O campo juros da tabela movimentacaos_caixa_bancos é decimal(10,2) obrigatório que armazena o valor de juros incorrido
- MCP-CP-FN-004: Definição de Campo: O campo multa da tabela movimentacaos_caixa_bancos é decimal(10,2) obrigatório que armazena o valor de multa aplicada
- MCP-CP-FN-005: Definição de Campo: O campo parcela da tabela movimentacaos_caixa_bancos é int opcional que registra o número da parcela em pagamentos parcelados

### Operacional
- MCP-CP-OP-001: Definição de Campo: O campo natureza da tabela movimentacaos_caixa_bancos é enum('entrada','saida') obrigatório que classifica a direção do fluxo financeiro
- MCP-CP-OP-002: Definição de Campo: O campo tipo_movimentacao da tabela movimentacaos_caixa_bancos é varchar(191) obrigatório que especifica o tipo de transação
- MCP-CP-OP-003: Definição de Campo: O campo tipo_desconto da tabela movimentacaos_caixa_bancos é varchar(191) obrigatório que classifica o tipo de desconto aplicado
- MCP-CP-OP-004: Definição de Campo: O campo entrada da tabela movimentacaos_caixa_bancos é tinyint(1) opcional que indica se é entrada (redundante com natureza)

### Outros
- MCP-CP-OT-001: Definição de Campo: O campo data_movimentacao da tabela movimentacaos_caixa_bancos é date obrigatório que registra a data efetiva da transação
- MCP-CP-OT-002: Definição de Campo: O campo competencia_mes da tabela movimentacaos_caixa_bancos é int obrigatório que registra o mês de competência contábil (1-12)
- MCP-CP-OT-003: Definição de Campo: O campo competencia_ano da tabela movimentacaos_caixa_bancos é int obrigatório que registra o ano de competência contábil
- MCP-CP-OT-004: Definição de Campo: O campo data_referencia da tabela movimentacaos_caixa_bancos é date opcional que registra data de referência alternativa
- MCP-CP-OT-005: Definição de Campo: O campo descricao da tabela movimentacaos_caixa_bancos é varchar(100) opcional que armazena descrição da movimentação
- MCP-CP-OT-006: Definição de Campo: O campo observacao da tabela movimentacaos_caixa_bancos é varchar(200) opcional que armazena observações adicionais
- MCP-CP-OT-007: Definição de Campo: O campo tipo_fornecedor da tabela movimentacaos_caixa_bancos é varchar(191) opcional que especifica o tipo de fornecedor no relacionamento polimórfico
- MCP-CP-OT-008: Definição de Campo: O campo fornecedor_type da tabela movimentacaos_caixa_bancos é varchar(191) opcional que armazena a classe do modelo no relacionamento polimórfico

### Sistema
- MCP-CP-SY-001: Definição de Campo: O campo created_at da tabela movimentacaos_caixa_bancos é timestamp opcional que registra a data e hora de criação do registro
- MCP-CP-SY-002: Definição de Campo: O campo updated_at da tabela movimentacaos_caixa_bancos é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- MCP-RL-001: Definição de Relacionamento: A tabela movimentacaos_caixa_bancos se relaciona com caixa_bancos através do campo caixa_banco_id identificando a conta movimentada
- MCP-RL-002: Definição de Relacionamento: A tabela movimentacaos_caixa_bancos se relaciona com contas_gerenciais através do campo conta_gerencial_id para categorização contábil
- MCP-RL-003: Definição de Relacionamento: A tabela movimentacaos_caixa_bancos se relaciona com metodo_pagamentos através do campo metodo_pagamento_id identificando a forma de pagamento
- MCP-RL-004: Definição de Relacionamento: A tabela movimentacaos_caixa_bancos se relaciona com users através do campo user_id identificando o responsável pela movimentação
- MCP-RL-005: Definição de Relacionamento: A tabela movimentacaos_caixa_bancos se relaciona com contas_pagar através do campo conta_pagar_id vinculando pagamentos a despesas
- MCP-RL-006: Definição de Relacionamento: A tabela movimentacaos_caixa_bancos se relaciona com contas_receber através do campo conta_receber_id vinculando recebimentos a receitas
- MCP-RL-007: Definição de Relacionamento: A tabela movimentacaos_caixa_bancos implementa relacionamento polimórfico através de fornecedor_id e fornecedor_type para vincular diferentes entidades
- MCP-RL-008: Definição de Relacionamento: A tabela movimentacaos_caixa_bancos possui múltiplos índices para otimização de consultas por conta, fornecedor, método, usuário e vinculações

## Valores possíveis

- MCP-VP-001: Definição de Valores Possível: O campo natureza da tabela movimentacaos_caixa_bancos pode ter os valores: 'entrada' (receitas/recebimentos), 'saida' (despesas/pagamentos)
- MCP-VP-002: Definição de Valores Possível: O campo competencia_mes da tabela movimentacaos_caixa_bancos pode ter valores de 1 a 12 representando os meses do ano
- MCP-VP-003: Definição de Valores Possível: O campo tipo_movimentacao da tabela movimentacaos_caixa_bancos pode ter valores como: "pagamento", "recebimento", "transferência", "estorno", "ajuste"
- MCP-VP-004: Definição de Valores Possível: O campo tipo_desconto da tabela movimentacaos_caixa_bancos pode ter valores como: "percentual", "valor fixo", "antecipação", "negociação"
- MCP-VP-005: Definição de Valores Possível: O campo entrada da tabela movimentacaos_caixa_bancos pode ter os valores: 1 (entrada), 0 (saída), NULL
- MCP-VP-006: Definição de Valores Possível: O campo fornecedor_type da tabela movimentacaos_caixa_bancos pode conter nomes de classes Laravel como: "App\\Models\\Fornecedor", "App\\Models\\Contratante"
