---
entity: contas_receber
type:
  - entity
  - entidade
table_name: contas_receber
related_to:
  - contas_gerenciais
  - metodo_pagamentos
  - ocorrencias_escala
  - unidades
  - contratantes
domain: financeiro
tags:
  - contas a receber
  - receitas
  - recebimentos
  - faturamento
  - gestão financeira
  - fluxo de caixa
created_at: 2025-01-17
modified_at: 2025-01-17
---

# Table contas_receber

## Descrição Semântica

- CTR-DS-001: A tabela contas_receber é responsável por registrar todos os direitos financeiros e receitas a serem recebidas pela organização
- CTR-DS-002: A tabela contas_receber possui chave primária UUID representada pelo campo id
- CTR-DS-003: A tabela contas_receber armazena dados sobre vencimento, emissão, valores, juros, multas, descontos, classificação contábil e clientes dos recebíveis
- CTR-DS-004: A tabela contas_receber possui controles de auditoria via campos created_at e updated_at
- CTR-DS-005: A tabela contas_receber garante rastreabilidade através do num_documento que identifica unicamente cada título a receber
- CTR-DS-006: A tabela contas_receber suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CTR-DS-007: A tabela contas_receber mantém informações operacionais como tipo de receita, método de recebimento, controle de editabilidade e origem automática
- CTR-DS-008: A tabela contas_receber suporta relacionamento polimórfico através dos campos fornecedor_id e fornecedor_type permitindo vincular diferentes tipos de clientes/pagadores
- CTR-DS-010: A tabela contas_receber pode vincular-se a ocorrências de escala para receitas relacionadas a eventos de plantão ou atendimento

## Sinônimos

- CTR-SN-001: A tabela contas_receber é sinônimo de: conta a receber, direitos a receber, receitas a receber, títulos a receber, faturamento, ativo financeiro
- CTR-SN-002: O campo num_documento é sinônimo de: número da fatura, número da nota fiscal, código do documento, número de referência
- CTR-SN-003: O campo data_vencimento é sinônimo de: vencimento, data de recebimento, prazo de pagamento
- CTR-SN-004: O campo data_emissao é sinônimo de: data de faturamento, data de lançamento, data de registro
- CTR-SN-005: O campo valor é sinônimo de: valor principal, montante, quantia, valor bruto, valor faturado
- CTR-SN-006: O campo multa_atraso é sinônimo de: multa por inadimplência, penalidade, multa moratória
- CTR-SN-007: O campo juros_mes é sinônimo de: juros de mora, taxa de juros, encargo financeiro
- CTR-SN-008: O campo automatico é sinônimo de: gerado automaticamente, lançamento automático, faturamento automático
- CTR-SN-009: O campo fornecedor_id é sinônimo de: cliente_id, pagador_id, contratante_id (no contexto de recebíveis)

## Campos

### Identificação (CP-ID)

- CTR-CP-ID-001: O campo id da tabela contas_receber é a chave primária do tipo UUID (char 36) que identifica unicamente cada conta a receber
- CTR-CP-ID-002: O campo num_documento da tabela contas_receber é do tipo varchar(50) obrigatório que armazena o número único do documento ou título a receber
- CTR-CP-ID-003: O campo conta_gerencial_id da tabela contas_receber é chave estrangeira do tipo UUID (char 36) obrigatória que classifica contabilmente a receita
- CTR-CP-ID-004: O campo tenant_id da tabela contas_receber é chave estrangeira do tipo bigint unsigned que identifica a unidade proprietária da conta
- CTR-CP-ID-005: O campo metodo_pagamento_id da tabela contas_receber é chave estrangeira do tipo UUID (char 36) nullable que identifica a forma de recebimento
- CTR-CP-ID-006: O campo ocorrencia_escala_id da tabela contas_receber é chave estrangeira do tipo UUID (char 36) nullable que vincula a receita a uma ocorrência de escala
- CTR-CP-ID-007: O campo fornecedor_id da tabela contas_receber é do tipo UUID (char 36) nullable que armazena o ID do cliente/pagador em relacionamento polimórfico
- CTR-CP-ID-008: O campo fornecedor_type da tabela contas_receber é do tipo varchar(191) nullable que armazena o tipo/classe do cliente/pagador em relacionamento polimórfico

### Financeiro (CP-FN)

- CTR-CP-FN-001: O campo valor da tabela contas_receber é do tipo decimal(10,2) obrigatório que armazena o valor principal do recebível em reais
- CTR-CP-FN-002: O campo multa_atraso da tabela contas_receber é do tipo decimal(10,2) obrigatório que armazena o valor ou percentual de multa para inadimplência
- CTR-CP-FN-003: O campo juros_mes da tabela contas_receber é do tipo decimal(10,2) obrigatório que armazena o valor ou percentual de juros mensal por atraso
- CTR-CP-FN-004: O campo desconto da tabela contas_receber é do tipo decimal(10,2) nullable com valor padrão 0.00 que armazena o valor ou percentual de desconto concedido
- CTR-CP-FN-005: O campo tipo_desconto da tabela contas_receber é do tipo enum('PORCENTAGEM','VALOR') nullable que define se o desconto é percentual ou em valor fixo
- CTR-CP-FN-006: O campo valor_entrada da tabela contas_receber é do tipo decimal(10,2) nullable que armazena o valor de entrada em recebimentos parcelados
- CTR-CP-FN-007: O campo data_vencimento da tabela contas_receber é do tipo date obrigatório que registra a data limite para recebimento sem encargos
- CTR-CP-FN-008: O campo data_emissao da tabela contas_receber é do tipo date obrigatório que registra quando o documento foi emitido ou faturado
- CTR-CP-FN-009: O campo data_entrada da tabela contas_receber é do tipo date nullable que registra quando o recebimento de entrada foi realizado
- CTR-CP-FN-010: O campo data_ocorrencia da tabela contas_receber é do tipo date nullable que registra quando o fato gerador da receita ocorreu

### Operacional (CP-OP)

- CTR-CP-OP-001: O campo tipo da tabela contas_receber é do tipo varchar(191) obrigatório com valor padrão 'CLIENTE' que classifica a origem ou natureza da receita
- CTR-CP-OP-002: O campo isEditable da tabela contas_receber é do tipo tinyint(1) com valor padrão 1 que indica se o registro pode ser editado manualmente
- CTR-CP-OP-003: O campo automatico da tabela contas_receber é do tipo tinyint(1) com valor padrão 0 que indica se o lançamento foi gerado automaticamente pelo sistema
- CTR-CP-OP-004: O campo observacao da tabela contas_receber é do tipo text nullable que armazena informações complementares ou notas sobre a conta
- CTR-CP-OP-005: O campo data_inicial da tabela contas_receber é do tipo date nullable que registra o início de um período relacionado à receita
- CTR-CP-OP-006: O campo data_final da tabela contas_receber é do tipo date nullable que registra o fim de um período relacionado à receita
- CTR-CP-OP-007: O campo data_inativacao da tabela contas_receber é do tipo date nullable que registra quando a conta foi inativada ou cancelada

### Sistema (CP-SY)

- CTR-CP-SY-001: O campo created_at da tabela contas_receber é do tipo timestamp nullable que registra quando a conta foi criada
- CTR-CP-SY-002: O campo updated_at da tabela contas_receber é do tipo timestamp nullable que registra a última atualização da conta
- CTR-CP-SY-003: O campo tenant_id da tabela contas_receber implementa isolamento multi-tenant garantindo que cada unidade tenha suas próprias contas a receber **[MULTI-TENANCY]**

## Relacionamentos

- CTR-RL-001: A tabela contas_receber se relaciona com contas_gerenciais através do campo conta_gerencial_id em relacionamento muitos-para-um obrigatório
- CTR-RL-002: A tabela contas_receber se relaciona com unidades através do campo tenant_id em relacionamento muitos-para-um obrigatório
- CTR-RL-003: A tabela contas_receber se relaciona com metodo_pagamentos através do campo metodo_pagamento_id em relacionamento muitos-para-um opcional
- CTR-RL-004: A tabela contas_receber se relaciona com ocorrencias_escala através do campo ocorrencia_escala_id em relacionamento muitos-para-um opcional com ON DELETE CASCADE
- CTR-RL-005: A tabela contas_receber possui relacionamento polimórfico com clientes/contratantes através dos campos fornecedor_id e fornecedor_type
- CTR-RL-006: A tabela contas_receber permite exclusão em cascata ao remover ocorrencia_escala vinculada

## Valores possíveis

- CTR-VP-001: O campo isEditable da tabela contas_receber pode ter os valores: 0 (não editável), 1 (editável - padrão)
- CTR-VP-002: O campo automatico da tabela contas_receber pode ter os valores: 0 (manual - padrão), 1 (automático)
- CTR-VP-003: O campo tipo da tabela contas_receber pode ter valores como: 'CLIENTE' (padrão), 'CONTRATANTE', 'SERVICO', 'MENSALIDADE', 'AVULSO', entre outros
- CTR-VP-004: O campo tipo_desconto da tabela contas_receber pode ter os valores: 'PORCENTAGEM' (desconto percentual), 'VALOR' (desconto em valor fixo), NULL (sem desconto)
- CTR-VP-005: O campo fornecedor_type da tabela contas_receber pode ter valores como: 'App\\Models\\Contratante', 'App\\Models\\Assistido', entre outros (polimórfico)
- CTR-VP-006: O campo valor da tabela contas_receber suporta valores até 99.999.999,99 (10 dígitos, 2 decimais)
- CTR-VP-007: O campo multa_atraso da tabela contas_receber geralmente contém percentuais (ex: 2.00 para 2%) ou valores fixos
- CTR-VP-008: O campo juros_mes da tabela contas_receber geralmente contém percentuais mensais (ex: 1.00 para 1% ao mês)

## Regras de Negócio

- CTR-RN-001: A tabela contas_receber exige que data_emissao seja anterior ou igual a data_vencimento (validação em nível de aplicação)
- CTR-RN-002: Registros da tabela contas_receber com automatico=1 geralmente têm isEditable=0 para prevenir alterações manuais em lançamentos automáticos de faturamento
- CTR-RN-003: A tabela contas_receber com tipo_desconto='PORCENTAGEM' deve ter desconto entre 0 e 100
- CTR-RN-004: A tabela contas_receber com tipo_desconto='VALOR' deve ter desconto menor ou igual ao valor principal
- CTR-RN-005: A tabela contas_receber vinculada a ocorrencia_escala_id é excluída automaticamente se a ocorrência for deletada (CASCADE)
- CTR-RN-006: A tabela contas_receber com data_vencimento vencida pode calcular multa e juros automaticamente quando aplicável
- CTR-RN-007: A tabela contas_receber com valor_entrada preenchido representa recebimentos parcelados onde houve entrada inicial
- CTR-RN-008: A tabela contas_receber com data_inicial e data_final preenchidas representa receitas recorrentes ou periódicas
- CTR-RN-009: A tabela contas_receber com data_inativacao preenchida não deve aparecer em relatórios de contas ativas a receber
- CTR-RN-010: A tabela contas_receber deve ter num_documento único por unidade (tenant_id) para evitar duplicação de títulos
- CTR-RN-011: A tabela contas_receber alimenta relatórios de fluxo de caixa, DRE, aging de clientes e controles de inadimplência
- CTR-RN-012: A tabela contas_receber é essencial para gestão de recebíveis, planejamento financeiro e análise de performance comercial
- CTR-RN-013: A tabela contas_receber compartilha estrutura espelhada com contas_pagar, diferindo principalmente no tipo padrão e contexto de uso
