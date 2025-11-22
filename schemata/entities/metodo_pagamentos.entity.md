---
entity: metodo_pagamentos
type:
  - entity
  - entidade
table_name: metodo_pagamentos
related_to:
  - contas_pagar
  - contas_receber
  - movimentacaos_caixa_bancos
domain: configuracao_financeira
tags:
  - configuracao
  - metodos_pagamento
  - financeiro
  - transacoes
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table metodo_pagamentos

## Descrição Semântica

- MET-DS-001: Definição de Tabela: A tabela metodo_pagamentos tem os campos id, descricao, ativo, created_at, updated_at
- MET-DS-002: Definição de Tabela: A tabela metodo_pagamentos é responsável por armazenar cadastro de métodos e formas de pagamento aceitos pelo sistema
- MET-DS-003: Definição de Tabela: A tabela metodo_pagamentos possui chave primária UUID representada pelo campo id
- MET-DS-004: Definição de Tabela: A tabela metodo_pagamentos armazena descrição do método de pagamento e status ativo/inativo
- MET-DS-005: Definição de Tabela: A tabela metodo_pagamentos possui controles de auditoria via campos created_at e updated_at
- MET-DS-006: Definição de Tabela: A tabela metodo_pagamentos garante unicidade através do campo id (chave primária)
- MET-DS-007: Definição de Tabela: A tabela metodo_pagamentos não possui campo tenant_id sendo configuração global compartilhada entre todas as unidades
- MET-DS-008: Definição de Tabela: A tabela metodo_pagamentos permite ativação/desativação de métodos de pagamento através do campo ativo
- MET-DS-009: Definição de Tabela: A tabela metodo_pagamentos é uma tabela de domínio que padroniza formas de pagamento no sistema
- MET-DS-010: Definição de Tabela: A tabela metodo_pagamentos é configuração global compartilhada entre todas as unidades do sistema
- MET-DS-011: Definição de Tabela: A tabela metodo_pagamentos permite cadastro de múltiplos métodos de pagamento conforme necessidades operacionais
- MET-DS-012: Definição de Tabela: A tabela metodo_pagamentos permite desativação de métodos de pagamento sem exclusão do registro mantendo histórico
- MET-DS-013: Definição de Tabela: A tabela metodo_pagamentos com 9 registros indica cobertura adequada de formas de pagamento mais comuns no mercado brasileiro
- MET-DS-014: Definição de Tabela: A tabela metodo_pagamentos é utilizada como domínio de referência para seleção de forma de pagamento em transações financeiras
- MET-DS-015: Definição de Tabela: A tabela metodo_pagamentos não suporta multi-tenancy pois métodos de pagamento são padrões globais do sistema
- MET-DS-016: Definição de Tabela: A tabela metodo_pagamentos facilita padronização e categorização de transações financeiras através de lista controlada
- MET-DS-017: Definição de Tabela: A tabela metodo_pagamentos deve ter ao menos um método ativo para permitir registro de transações financeiras

## Sinônimos

- MET-SN-001: Definição de Sinônimos: A tabela metodo_pagamentos é sinônimo de: método de pagamento, métodos de pagamento, formas de pagamento, meios de pagamento, modalidades de pagamento, tipos de pagamento
- MET-SN-002: Definição de Sinônimos: O campo descricao da tabela metodo_pagamentos é sinônimo de: nome do método, forma de pagamento, tipo de transação
- MET-SN-003: Definição de Sinônimos: O campo ativo da tabela metodo_pagamentos é sinônimo de: habilitado, disponível, em uso, status

## Campos

### Identificação
- MET-CP-ID-001: Definição de Campo: O campo id da tabela metodo_pagamentos é a chave primária do tipo char(36) UUID que identifica unicamente cada método de pagamento

### Operacional
- MET-CP-OP-001: Definição de Campo: O campo descricao da tabela metodo_pagamentos é varchar(191) obrigatório que armazena o nome ou descrição do método de pagamento
- MET-CP-OP-002: Definição de Campo: O campo ativo da tabela metodo_pagamentos é tinyint(1) obrigatório com padrão 1 que indica se o método de pagamento está disponível para uso

### Sistema
- MET-CP-SY-001: Definição de Campo: O campo created_at da tabela metodo_pagamentos é timestamp opcional que registra a data e hora de criação do registro
- MET-CP-SY-002: Definição de Campo: O campo updated_at da tabela metodo_pagamentos é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- MET-RL-001: Definição de Relacionamento: A tabela metodo_pagamentos é referenciada por contas_pagar para registro do método de pagamento utilizado em cada despesa
- MET-RL-002: Definição de Relacionamento: A tabela metodo_pagamentos é referenciada por contas_receber para registro do método de pagamento utilizado em cada receita
- MET-RL-003: Definição de Relacionamento: A tabela metodo_pagamentos é referenciada por movimentacaos_caixa_bancos para categorização de transações financeiras
- MET-RL-004: Definição de Relacionamento: A tabela metodo_pagamentos não possui chaves estrangeiras sendo tabela de domínio independente

## Valores possíveis

- MET-VP-001: Definição de Valores Possível: O campo descricao da tabela metodo_pagamentos pode ter valores como: "Dinheiro", "PIX", "Cartão de Crédito", "Cartão de Débito", "Transferência Bancária", "Boleto", "Cheque", "Depósito", "Outros"
- MET-VP-002: Definição de Valores Possível: O campo ativo da tabela metodo_pagamentos pode ter os valores: 1 (método disponível para uso), 0 (método desabilitado)
