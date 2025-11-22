---
entity: caixa_bancos
type:
  - entity
  - entidade
table_name: caixa_bancos
related_to:
  - unidades
  - movimentacaos_caixa_bancos
domain: financeiro
tags:
  - contabilidade
  - bancos
  - gestao_caixa
  - controle_financeiro
  - contas_correntes
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table caixa_bancos

## Descrição Semântica

- CAB-DS-001: Definição de Campo: A tabela caixa_bancos possui os campos: id, tenant_id, descricao, tipo, num_banco, cod_caixa, agencia, conta_corrente, ativo, created_at, updated_at
- CAB-DS-002: Definição de Tabela: A tabela caixa_bancos é responsável por cadastrar contas financeiras da organização incluindo caixas físicos e contas bancárias
- CAB-DS-003: Definição de Tabela: A tabela caixa_bancos possui chave primária UUID representada pelo campo id
- CAB-DS-004: Definição de Tabela: A tabela caixa_bancos armazena descrição única da conta, tipo (caixa ou banco), status ativo/inativo, dados bancários (número do banco, agência, conta corrente) e código de caixa
- CAB-DS-005: Definição de Tabela: A tabela caixa_bancos possui controles de auditoria via campos created_at e updated_at
- CAB-DS-006: Definição de Tabela: A tabela caixa_bancos garante unicidade através do campo descricao
- CAB-DS-007: Definição de Tabela: A tabela caixa_bancos suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CAB-DS-008: Definição de Tabela: A tabela caixa_bancos mantém informações operacionais como status ativo/inativo para controle de contas em uso

## Sinônimos

- CAB-SN-001: Definição de Sinônimos: A tabela caixa_bancos é sinônimo de: caixa banco, caixas bancos, contas financeiras, cadastro de contas, plano de contas, contas correntes e caixas
- CAB-SN-002: Definição de Sinônimos: O campo descricao da tabela caixa_bancos é sinônimo de: nome da conta, identificação da conta, descrição financeira
- CAB-SN-003: Definição de Sinônimos: O campo tipo da tabela caixa_bancos é sinônimo de: classificação da conta, modalidade
- CAB-SN-004: Definição de Sinônimos: O campo num_banco da tabela caixa_bancos é sinônimo de: código do banco, código FEBRABAN, número da instituição bancária
- CAB-SN-005: Definição de Sinônimos: O campo cod_caixa da tabela caixa_bancos é sinônimo de: código do caixa, identificador do caixa físico
- CAB-SN-006: Definição de Sinônimos: O campo agencia da tabela caixa_bancos é sinônimo de: agência bancária, código da agência
- CAB-SN-007: Definição de Sinônimos: O campo conta_corrente da tabela caixa_bancos é sinônimo de: número da conta, conta bancária
- CAB-SN-008: Definição de Sinônimos: O campo ativo da tabela caixa_bancos é sinônimo de: status, situação da conta, em uso

## Campos

### Identificação
- CAB-CP-ID-001: O campo id da tabela caixa_bancos é a chave primária do tipo char(36) UUID que identifica unicamente cada conta financeira
- CAB-CP-ID-002: O campo descricao da tabela caixa_bancos é varchar(70) obrigatório e único que armazena o nome ou descrição da conta
- CAB-CP-ID-003: O campo tenant_id da tabela caixa_bancos é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)

### Financeiro
- CAB-CP-FN-001: O campo tipo da tabela caixa_bancos é enum('caixa','banco') obrigatório que classifica se é um caixa físico ou conta bancária
- CAB-CP-FN-002: O campo num_banco da tabela caixa_bancos é varchar(3) opcional que armazena o código FEBRABAN de 3 dígitos do banco
- CAB-CP-FN-003: O campo cod_caixa da tabela caixa_bancos é varchar(20) opcional que identifica o código do caixa físico
- CAB-CP-FN-004: O campo agencia da tabela caixa_bancos é varchar(20) opcional que registra o número da agência bancária
- CAB-CP-FN-005: O campo conta_corrente da tabela caixa_bancos é varchar(20) opcional que armazena o número da conta corrente

### Operacional
- CAB-CP-OP-001: O campo ativo da tabela caixa_bancos é tinyint(1) obrigatório com padrão 1 que indica se a conta está ativa no sistema

### Sistema
- CAB-CP-SY-001: O campo tenant_id da tabela caixa_bancos é a referência à unidade para isolamento multi-tenant
- CAB-CP-SY-002: O campo created_at da tabela caixa_bancos é timestamp opcional que registra a data e hora de criação do registro
- CAB-CP-SY-003: O campo updated_at da tabela caixa_bancos é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CAB-RL-001: Definição de Relacionamento: A tabela caixa_bancos se relaciona com a tabela unidades através do campo tenant_id para isolamento multi-tenant
- CAB-RL-002: Definição de Relacionamento: A tabela caixa_bancos é referenciada pela tabela movimentacaos_caixa_bancos para registro de transações financeiras
- CAB-RL-003: Definição de Relacionamento: A tabela caixa_bancos possui índice caixa_bancos_tenant_id_foreign para otimizar consultas por unidade
- CAB-RL-004: Definição de Relacionamento: A tabela caixa_bancos possui índice caixa_bancos_descricao_unique para garantir unicidade da descrição

## Valores possíveis

- CAB-VP-001: Definição de Valores Possíveis: O campo tipo da tabela caixa_bancos pode ter os valores: 'caixa' (caixa físico), 'banco' (conta bancária)
- CAB-VP-002: Definição de Valores Possíveis: O campo ativo da tabela caixa_bancos pode ter os valores: 1 (conta ativa), 0 (conta inativa)
- CAB-VP-003: Definição de Valores Possíveis: O campo num_banco da tabela caixa_bancos aceita códigos FEBRABAN como: '001' (Banco do Brasil), '237' (Bradesco), '341' (Itaú), '104' (Caixa Econômica), '033' (Santander)
- CAB-VP-004: Definição de Valores Possíveis: O campo descricao da tabela caixa_bancos aceita descrições como: "Caixa Principal", "Banco do Brasil - CC 12345", "Bradesco Folha de Pagamento"

## Regras de Negócio

- CAB-RN-001: A tabela caixa_bancos exige descrição única garantindo que não haja duplicação de nomes de contas
- CAB-RN-002: A tabela caixa_bancos diferencia contas através do campo tipo permitindo separação entre caixas físicos e contas bancárias
- CAB-RN-003: A tabela caixa_bancos exige preenchimento de num_banco, agencia e conta_corrente quando tipo é 'banco'
- CAB-RN-004: A tabela caixa_bancos exige preenchimento de cod_caixa quando tipo é 'caixa'
- CAB-RN-005: A tabela caixa_bancos permite inativação de contas através do campo ativo sem necessidade de exclusão física
- CAB-RN-006: A tabela caixa_bancos é base para sistema de controle de fluxo de caixa e movimentações financeiras
- CAB-RN-008: A tabela caixa_bancos serve como plano de contas simplificado para controle de entradas e saídas
- CAB-RN-009: A tabela caixa_bancos é isolada por tenant permitindo que cada unidade gerencie suas próprias contas
