---
entity: contas_pagar
type:
  - entity
  - entidade
table_name: contas_pagar
related_to:
  - contas_gerenciais
  - metodo_pagamentos
  - ocorrencias_escala
  - unidades
  - fornecedores
domain: financeiro
tags:
  - contas a pagar
  - despesas
  - pagamentos
  - obrigações financeiras
  - gestão financeira
  - fluxo de caixa
created_at: 2025-01-17
modified_at: 2025-01-17
---

# Table contas_pagar

## Descrição Semântica

- CTP-DS-001: Definição de Tabela: A tabela contas_pagar tem os campos id, num_documento, conta_gerencial_id, tenant_id, metodo_pagamento_id, ocorrencia_escala_id, fornecedor_id, fornecedor_type, valor, multa_atraso, juros_mes, desconto, tipo_desconto, valor_entrada, data_vencimento, data_emissao, data_entrada, data_ocorrencia, tipo, isEditable, automatico, observacao, data_inicial, data_final, data_inativacao, created_at e updated_at
- CTP-DS-002: Definição de Tabela: A tabela contas_pagar é responsável por registrar todas as obrigações financeiras e despesas a serem pagas pela organização
- CTP-DS-003: Definição de Tabela: A tabela contas_pagar possui chave primária UUID representada pelo campo id
- CTP-DS-004: Definição de Tabela: A tabela contas_pagar armazena dados sobre vencimento, emissão, valores, juros, multas, descontos, classificação contábil e fornecedores das obrigações
- CTP-DS-005: Definição de Tabela: A tabela contas_pagar possui controles de auditoria via campos created_at e updated_at
- CTP-DS-006: Definição de Tabela: A tabela contas_pagar garante rastreabilidade através do num_documento que identifica unicamente cada título a pagar
- CTP-DS-007: Definição de Tabela: A tabela contas_pagar suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CTP-DS-008: Definição de Tabela: A tabela contas_pagar mantém informações operacionais como tipo de despesa, método de pagamento, controle de editabilidade e origem automática
- CTP-DS-009: Definição de Tabela: A tabela contas_pagar suporta relacionamento polimórfico através dos campos fornecedor_id e fornecedor_type permitindo vincular diferentes tipos de fornecedores
- CTP-DS-011: Definição de Tabela: A tabela contas_pagar pode vincular-se a ocorrências de escala para despesas relacionadas a eventos de plantão ou atendimento
- CTP-DS-012: Definição de Tabela: A tabela contas_pagar exige que data_emissao seja anterior ou igual a data_vencimento (validação em nível de aplicação)
- CTP-DS-013: Definição de Tabela: A tabela contas_pagar com automatico=1 geralmente têm isEditable=0 para prevenir alterações manuais em lançamentos automáticos
- CTP-DS-014: Definição de Tabela: A tabela contas_pagar com tipo_desconto='PORCENTAGEM' deve ter desconto entre 0 e 100
- CTP-DS-015: Definição de Tabela: A tabela contas_pagar com tipo_desconto='VALOR' deve ter desconto menor ou igual ao valor principal
- CTP-DS-016: Definição de Tabela: A tabela contas_pagar vinculada a ocorrencia_escala_id é excluída automaticamente se a ocorrência for deletada (CASCADE)
- CTP-DS-017: Definição de Tabela: A tabela contas_pagar com data_vencimento vencida deve calcular multa e juros automaticamente na exibição do valor total
- CTP-DS-018: Definição de Tabela: A tabela contas_pagar com valor_entrada preenchido representa pagamentos parcelados onde houve entrada inicial
- CTP-DS-019: Definição de Tabela: A tabela contas_pagar com data_inicial e data_final preenchidas representa despesas recorrentes ou periódicas
- CTP-DS-020: Definição de Tabela: A tabela contas_pagar com data_inativacao preenchida não deve aparecer em relatórios de contas ativas a pagar
- CTP-DS-021: Definição de Tabela: A tabela contas_pagar deve ter num_documento único por unidade (tenant_id) para evitar duplicação de títulos
- CTP-DS-022: Definição de Tabela: A tabela contas_pagar alimenta relatórios de fluxo de caixa, DRE, aging de fornecedores e controles de inadimplência
- CTP-DS-023: Definição de Tabela: A tabela contas_pagar é essencial para gestão de obrigações, planejamento financeiro e análise de desempenho econômico

## Sinônimos

- CTP-SN-001: Definição de Sinônimos: A tabela contas_pagar é sinônimo de: conta a pagar, obrigações a pagar, despesas a pagar, contas a liquidar, títulos a pagar, passivo financeiro
- CTP-SN-002: Definição de Sinônimos: O campo num_documento da tabela contas_pagar é sinônimo de: número do título, número da nota, código do documento, número de referência
- CTP-SN-003: Definição de Sinônimos: O campo data_vencimento da tabela contas_pagar é sinônimo de: vencimento, data de pagamento, prazo final
- CTP-SN-004: Definição de Sinônimos: O campo data_emissao da tabela contas_pagar é sinônimo de: data de lançamento, data de registro, data de origem
- CTP-SN-005: Definição de Sinônimos: O campo valor da tabela contas_pagar é sinônimo de: valor principal, montante, quantia, valor bruto
- CTP-SN-006: Definição de Sinônimos: O campo multa_atraso da tabela contas_pagar é sinônimo de: penalidade, multa por atraso, multa moratória
- CTP-SN-007: Definição de Sinônimos: O campo juros_mes da tabela contas_pagar é sinônimo de: juros mensal, taxa de juros, encargo financeiro
- CTP-SN-008: Definição de Sinônimos: O campo automatico da tabela contas_pagar é sinônimo de: gerado automaticamente, lançamento automático, sistema gerado
- CTP-SN-009: Definição de Sinônimos: O campo isEditable da tabela contas_pagar é sinônimo de: editável, modificável, permite alteração

## Campos

### Identificação (CP-ID)

- CTP-CP-ID-001: Definição de Campo: O campo id da tabela contas_pagar é a chave primária do tipo UUID (char 36) que identifica unicamente cada conta a pagar
- CTP-CP-ID-002: Definição de Campo: O campo num_documento da tabela contas_pagar é do tipo varchar(50) obrigatório que armazena o número único do documento ou título a pagar
- CTP-CP-ID-003: Definição de Campo: O campo conta_gerencial_id da tabela contas_pagar é chave estrangeira do tipo UUID (char 36) obrigatória que classifica contabilmente a despesa
- CTP-CP-ID-004: Definição de Campo: O campo tenant_id da tabela contas_pagar é chave estrangeira do tipo bigint unsigned que identifica a unidade proprietária da conta
- CTP-CP-ID-005: Definição de Campo: O campo metodo_pagamento_id da tabela contas_pagar é chave estrangeira do tipo UUID (char 36) nullable que identifica a forma de pagamento
- CTP-CP-ID-006: Definição de Campo: O campo ocorrencia_escala_id da tabela contas_pagar é chave estrangeira do tipo UUID (char 36) nullable que vincula a despesa a uma ocorrência de escala
- CTP-CP-ID-007: Definição de Campo: O campo fornecedor_id da tabela contas_pagar é do tipo UUID (char 36) nullable que armazena o ID do fornecedor em relacionamento polimórfico
- CTP-CP-ID-008: Definição de Campo: O campo fornecedor_type da tabela contas_pagar é do tipo varchar(191) nullable que armazena o tipo/classe do fornecedor em relacionamento polimórfico

### Financeiro (CP-FN)

- CTP-CP-FN-001: Definição de Campo: O campo valor da tabela contas_pagar é do tipo decimal(10,2) obrigatório que armazena o valor principal da obrigação em reais
- CTP-CP-FN-002: Definição de Campo: O campo multa_atraso da tabela contas_pagar é do tipo decimal(10,2) obrigatório que armazena o valor ou percentual de multa por atraso
- CTP-CP-FN-003: Definição de Campo: O campo juros_mes da tabela contas_pagar é do tipo decimal(10,2) obrigatório que armazena o valor ou percentual de juros mensal
- CTP-CP-FN-004: Definição de Campo: O campo desconto da tabela contas_pagar é do tipo decimal(10,2) nullable com valor padrão 0.00 que armazena o valor ou percentual de desconto
- CTP-CP-FN-005: Definição de Campo: O campo tipo_desconto da tabela contas_pagar é do tipo enum('PORCENTAGEM','VALOR') nullable que define se o desconto é percentual ou em valor fixo
- CTP-CP-FN-006: Definição de Campo: O campo valor_entrada da tabela contas_pagar é do tipo decimal(10,2) nullable que armazena o valor de entrada em pagamentos parcelados
- CTP-CP-FN-007: Definição de Campo: O campo data_vencimento da tabela contas_pagar é do tipo date obrigatório que registra a data limite para pagamento sem encargos
- CTP-CP-FN-008: Definição de Campo: O campo data_emissao da tabela contas_pagar é do tipo date obrigatório que registra quando o documento foi emitido ou lançado
- CTP-CP-FN-009: Definição de Campo: O campo data_entrada da tabela contas_pagar é do tipo date nullable que registra quando o pagamento de entrada foi realizado
- CTP-CP-FN-010: Definição de Campo: O campo data_ocorrencia da tabela contas_pagar é do tipo date nullable que registra quando o fato gerador da despesa ocorreu

### Operacional (CP-OP)

- CTP-CP-OP-001: Definição de Campo: O campo tipo da tabela contas_pagar é do tipo varchar(191) obrigatório com valor padrão 'FORNECEDOR' que classifica a origem ou natureza da despesa
- CTP-CP-OP-002: Definição de Campo: O campo isEditable da tabela contas_pagar é do tipo tinyint(1) com valor padrão 1 que indica se o registro pode ser editado manualmente
- CTP-CP-OP-003: Definição de Campo: O campo automatico da tabela contas_pagar é do tipo tinyint(1) com valor padrão 0 que indica se o lançamento foi gerado automaticamente pelo sistema
- CTP-CP-OP-004: Definição de Campo: O campo observacao da tabela contas_pagar é do tipo text nullable que armazena informações complementares ou notas sobre a conta
- CTP-CP-OP-005: Definição de Campo: O campo data_inicial da tabela contas_pagar é do tipo date nullable que registra o início de um período relacionado à despesa
- CTP-CP-OP-006: Definição de Campo: O campo data_final da tabela contas_pagar é do tipo date nullable que registra o fim de um período relacionado à despesa
- CTP-CP-OP-007: Definição de Campo: O campo data_inativacao da tabela contas_pagar é do tipo date nullable que registra quando a conta foi inativada ou cancelada

### Sistema (CP-SY)

- CTP-CP-SY-001: Definição de Campo: O campo created_at da tabela contas_pagar é do tipo timestamp nullable que registra quando a conta foi criada
- CTP-CP-SY-002: Definição de Campo: O campo updated_at da tabela contas_pagar é do tipo timestamp nullable que registra a última atualização da conta
- CTP-CP-SY-003: Definição de Campo: O campo tenant_id da tabela contas_pagar implementa isolamento multi-tenant garantindo que cada unidade tenha suas próprias contas a pagar **[MULTI-TENANCY]**

## Relacionamentos

- CTP-RL-001: Definição de Relacionamento: A tabela contas_pagar se relaciona com contas_gerenciais através do campo conta_gerencial_id em relacionamento muitos-para-um obrigatório
- CTP-RL-002: Definição de Relacionamento: A tabela contas_pagar se relaciona com unidades através do campo tenant_id em relacionamento muitos-para-um obrigatório
- CTP-RL-003: Definição de Relacionamento: A tabela contas_pagar se relaciona com metodo_pagamentos através do campo metodo_pagamento_id em relacionamento muitos-para-um opcional
- CTP-RL-004: Definição de Relacionamento: A tabela contas_pagar se relaciona com ocorrencias_escala através do campo ocorrencia_escala_id em relacionamento muitos-para-um opcional com ON DELETE CASCADE
- CTP-RL-005: Definição de Relacionamento: A tabela contas_pagar possui relacionamento polimórfico com fornecedores através dos campos fornecedor_id e fornecedor_type
- CTP-RL-006: Definição de Relacionamento: A tabela contas_pagar permite exclusão em cascata ao remover ocorrencia_escala vinculada

## Valores possíveis

- CTP-VP-001: Definição de Valores Possível: O campo isEditable da tabela contas_pagar pode ter os valores: 0 (não editável), 1 (editável - padrão)
- CTP-VP-002: Definição de Valores Possível: O campo automatico da tabela contas_pagar pode ter os valores: 0 (manual - padrão), 1 (automático)
- CTP-VP-003: Definição de Valores Possível: O campo tipo da tabela contas_pagar pode ter valores como: 'FORNECEDOR' (padrão), 'FUNCIONARIO', 'IMPOSTO', 'ALUGUEL', 'SERVICO', entre outros
- CTP-VP-004: Definição de Valores Possível: O campo tipo_desconto da tabela contas_pagar pode ter os valores: 'PORCENTAGEM' (desconto percentual), 'VALOR' (desconto em valor fixo), NULL (sem desconto)
- CTP-VP-005: Definição de Valores Possível: O campo fornecedor_type da tabela contas_pagar pode ter valores como: 'App\\Models\\Fornecedor', 'App\\Models\\Funcionario', entre outros (polimórfico)
- CTP-VP-006: Definição de Valores Possível: O campo valor da tabela contas_pagar suporta valores até 99.999.999,99 (10 dígitos, 2 decimais)
- CTP-VP-007: Definição de Valores Possível: O campo multa_atraso da tabela contas_pagar geralmente contém percentuais (ex: 2.00 para 2%) ou valores fixos dependendo da configuração
- CTP-VP-008: Definição de Valores Possível: O campo juros_mes da tabela contas_pagar geralmente contém percentuais mensais (ex: 1.00 para 1% ao mês)
