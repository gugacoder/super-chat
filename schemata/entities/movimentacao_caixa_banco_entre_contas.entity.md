---
entity: movimentacao_caixa_banco_entre_contas
type:
  - entity
  - entidade
table_name: movimentacao_caixa_banco_entre_contas
related_to:
  - caixa_bancos
  - users
  - metodo_pagamentos
  - contas_gerenciais
domain: gestao_financeira
tags:
  - financeiro
  - fluxo_caixa
  - transferencias_bancarias
  - transacoes
  - contabilidade
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table movimentacao_caixa_banco_entre_contas

## Descrição Semântica

- MBE-DS-001: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas tem os campos id, data_movimentacao, valor, tipo, user_id, caixa_banco_id, metodo_pagamento_id, conta_gerencial_id, observacao, data_referencia, created_at, updated_at
- MBE-DS-002: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas é responsável por armazenar transferências e movimentações financeiras entre diferentes contas bancárias ou caixas
- MBE-DS-003: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas possui chave primária UUID representada pelo campo id
- MBE-DS-004: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas armazena data, valor, tipo de movimentação, método de pagamento, conta bancária envolvida e usuário responsável
- MBE-DS-005: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas possui controles de auditoria via campos created_at e updated_at
- MBE-DS-006: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas garante unicidade através do campo id (chave primária)
- MBE-DS-007: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas permite vinculação com conta gerencial para categorização contábil das movimentações
- MBE-DS-008: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas armazena data de referência separada da data de movimentação para controle contábil
- MBE-DS-009: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas suporta multi-tenancy indireto através do relacionamento com caixa_bancos
- MBE-DS-010: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas registra todas as transferências e movimentações entre contas bancárias e caixas do sistema
- MBE-DS-011: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas rastreia responsabilidade através do campo user_id identificando quem realizou a movimentação
- MBE-DS-012: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas permite categorização contábil através do vínculo com contas_gerenciais
- MBE-DS-013: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas com 926 registros indica movimentação financeira ativa entre contas
- MBE-DS-014: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas separa data de movimentação (efetiva) de data de referência (competência) para controle contábil
- MBE-DS-015: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas exige método de pagamento para rastreamento de como a transferência foi realizada
- MBE-DS-016: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas permite observações para documentar motivos e contexto das transferências
- MBE-DS-017: Definição de Tabela: A tabela movimentacao_caixa_banco_entre_contas é essencial para conciliação bancária e fluxo de caixa

## Sinônimos

- MBE-SN-001: Definição de Sinônimos: A tabela movimentacao_caixa_banco_entre_contas é sinônimo de: movimentação de caixa banco entre contas, movimentações de caixa banco entre contas, transferências entre contas, movimentações internas, transações entre bancos
- MBE-SN-002: Definição de Sinônimos: O campo data_movimentacao da tabela movimentacao_caixa_banco_entre_contas é sinônimo de: data da transação, data efetiva, data de execução
- MBE-SN-003: Definição de Sinônimos: O campo valor da tabela movimentacao_caixa_banco_entre_contas é sinônimo de: montante, quantia transferida, valor da movimentação
- MBE-SN-004: Definição de Sinônimos: O campo tipo da tabela movimentacao_caixa_banco_entre_contas é sinônimo de: natureza da movimentação, categoria de transação, classificação
- MBE-SN-005: Definição de Sinônimos: O campo observacao da tabela movimentacao_caixa_banco_entre_contas é sinônimo de: comentário, nota, descrição adicional
- MBE-SN-006: Definição de Sinônimos: O campo data_referencia da tabela movimentacao_caixa_banco_entre_contas é sinônimo de: data contábil, competência, período de referência

## Campos

### Identificação
- MBE-CP-ID-001: Definição de Campo: O campo id da tabela movimentacao_caixa_banco_entre_contas é a chave primária do tipo char(36) UUID que identifica unicamente cada movimentação
- MBE-CP-ID-002: Definição de Campo: O campo user_id da tabela movimentacao_caixa_banco_entre_contas é chave estrangeira char(36) UUID obrigatória que referencia o usuário responsável em users(id)
- MBE-CP-ID-003: Definição de Campo: O campo caixa_banco_id da tabela movimentacao_caixa_banco_entre_contas é chave estrangeira char(36) UUID obrigatória que referencia a conta bancária em caixa_bancos(id)
- MBE-CP-ID-004: Definição de Campo: O campo metodo_pagamento_id da tabela movimentacao_caixa_banco_entre_contas é chave estrangeira char(36) UUID obrigatória que referencia o método em metodo_pagamentos(id)
- MBE-CP-ID-005: Definição de Campo: O campo conta_gerencial_id da tabela movimentacao_caixa_banco_entre_contas é chave estrangeira char(36) UUID opcional que referencia a conta contábil em contas_gerenciais(id)

### Financeiro
- MBE-CP-FN-001: Definição de Campo: O campo valor da tabela movimentacao_caixa_banco_entre_contas é decimal(10,2) obrigatório que armazena o montante da movimentação financeira

### Operacional
- MBE-CP-OP-001: Definição de Campo: O campo tipo da tabela movimentacao_caixa_banco_entre_contas é varchar(191) obrigatório que classifica a natureza da movimentação (entrada, saída, transferência)

### Outros
- MBE-CP-OT-001: Definição de Campo: O campo data_movimentacao da tabela movimentacao_caixa_banco_entre_contas é date obrigatório que registra a data efetiva da movimentação
- MBE-CP-OT-002: Definição de Campo: O campo data_referencia da tabela movimentacao_caixa_banco_entre_contas é date opcional que registra a data de competência contábil da movimentação
- MBE-CP-OT-003: Definição de Campo: O campo observacao da tabela movimentacao_caixa_banco_entre_contas é varchar(200) opcional que armazena comentários ou descrição da movimentação

### Sistema
- MBE-CP-SY-001: Definição de Campo: O campo created_at da tabela movimentacao_caixa_banco_entre_contas é timestamp opcional que registra a data e hora de criação do registro
- MBE-CP-SY-002: Definição de Campo: O campo updated_at da tabela movimentacao_caixa_banco_entre_contas é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- MBE-RL-001: Definição de Relacionamento: A tabela movimentacao_caixa_banco_entre_contas se relaciona com caixa_bancos através do campo caixa_banco_id identificando a conta envolvida
- MBE-RL-002: Definição de Relacionamento: A tabela movimentacao_caixa_banco_entre_contas se relaciona com users através do campo user_id identificando o responsável pela movimentação
- MBE-RL-003: Definição de Relacionamento: A tabela movimentacao_caixa_banco_entre_contas se relaciona com metodo_pagamentos através do campo metodo_pagamento_id identificando a forma de pagamento
- MBE-RL-004: Definição de Relacionamento: A tabela movimentacao_caixa_banco_entre_contas se relaciona com contas_gerenciais através do campo conta_gerencial_id para categorização contábil
- MBE-RL-005: Definição de Relacionamento: A tabela movimentacao_caixa_banco_entre_contas possui constraint fk_metodo_pagamento_id garantindo integridade referencial com metodo_pagamentos
- MBE-RL-006: Definição de Relacionamento: A tabela movimentacao_caixa_banco_entre_contas possui múltiplos índices para otimização de consultas por usuário, conta, método e conta gerencial

## Valores possíveis

- MBE-VP-001: Definição de Valores Possível: O campo tipo da tabela movimentacao_caixa_banco_entre_contas pode ter valores como: "entrada", "saída", "transferência", "depósito", "saque"
- MBE-VP-002: Definição de Valores Possível: O campo valor da tabela movimentacao_caixa_banco_entre_contas deve ser positivo representando montante da movimentação
- MBE-VP-003: Definição de Valores Possível: O campo data_movimentacao da tabela movimentacao_caixa_banco_entre_contas deve ser uma data válida não futura
- MBE-VP-004: Definição de Valores Possível: O campo data_referencia da tabela movimentacao_caixa_banco_entre_contas pode ser diferente de data_movimentacao para ajustes contábeis
- MBE-VP-005: Definição de Valores Possível: O campo observacao da tabela movimentacao_caixa_banco_entre_contas pode conter textos descritivos sobre motivo ou detalhes da movimentação
