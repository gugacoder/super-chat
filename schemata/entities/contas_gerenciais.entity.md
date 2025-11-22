---
entity: contas_gerenciais
type:
  - entity
  - entidade
domain: financeiro
table_name: contas_gerenciais
related_to:
  - contas_gerenciais
  - unidades
  - contas_dre
  - contas_pagar
  - contas_receber
tags:
  - plano_de_contas
  - contabilidade
  - gestao_financeira
  - receitas
  - despesas
  - classificacao_contabil
  - hierarquia
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table contas_gerenciais

## Descrição Semântica

- CTG-DS-001: Definição de Tabela: A tabela contas_gerenciais tem os campos id, tenant_id, codigo, descricao, legenda, conta_gerencial_id, ativo, entrada_receita, entrada_despesa, conta_fixa, conta_variavel, gerar_provisao_financeira, ratear_por_centro_custo, conta_global, created_at, updated_at
- CTG-DS-002: Definição de Tabela: A tabela contas_gerenciais é responsável por armazenar o plano de contas gerencial utilizado para classificação de receitas e despesas
- CTG-DS-003: Definição de Tabela: A tabela contas_gerenciais possui chave primária UUID representada pelo campo id
- CTG-DS-004: Definição de Tabela: A tabela contas_gerenciais armazena dados sobre código, descrição, tipo de movimentação, características operacionais e hierarquia das contas contábeis
- CTG-DS-005: Definição de Tabela: A tabela contas_gerenciais possui controles de auditoria via campos created_at e updated_at
- CTG-DS-006: Definição de Tabela: A tabela contas_gerenciais garante unicidade através do campo id como chave primária
- CTG-DS-007: Definição de Tabela: A tabela contas_gerenciais suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CTG-DS-008: Definição de Tabela: A tabela contas_gerenciais mantém informações operacionais como ativo, tipo de entrada (receita/despesa), natureza (fixa/variável) e configurações de provisão e rateio
- CTG-DS-009: Definição de Tabela: A tabela contas_gerenciais suporta estrutura hierárquica através do auto-relacionamento via conta_gerencial_id permitindo contas e subcontas
- CTG-DS-010: Definição de Tabela: A tabela contas_gerenciais permite contas globais (conta_global=1) que podem ser compartilhadas entre unidades
- CTG-DS-011: Definição de Tabela: A tabela contas_gerenciais permite que uma conta seja classificada simultaneamente como entrada_receita=1 e entrada_despesa=1 para contas mistas
- CTG-DS-012: Definição de Tabela: A tabela contas_gerenciais permite que uma conta seja classificada como conta_fixa=1 e conta_variavel=1 simultaneamente (embora seja raro)
- CTG-DS-013: Definição de Tabela: A tabela contas_gerenciais mantém registros com ativo=0 no sistema para histórico mas não devem aparecer em seleções de contas para novos lançamentos
- CTG-DS-014: Definição de Tabela: A tabela contas_gerenciais suporta estrutura hierárquica ilimitada através do auto-relacionamento, permitindo múltiplos níveis de subcontas
- CTG-DS-015: Definição de Tabela: A tabela contas_gerenciais impede exclusão de contas pai que possuem subcontas através da constraint ON DELETE RESTRICT
- CTG-DS-016: Definição de Tabela: A tabela contas_gerenciais com conta_global=1 representa contas padrão que podem ser utilizadas por múltiplas unidades (embora cada registro ainda tenha um tenant_id)
- CTG-DS-017: Definição de Tabela: A tabela contas_gerenciais com gerar_provisao_financeira=1 deve automaticamente criar lançamentos de provisão quando valores forem registrados nesta conta
- CTG-DS-018: Definição de Tabela: A tabela contas_gerenciais com ratear_por_centro_custo=1 permite que valores lançados sejam distribuídos proporcionalmente entre diferentes centros de custo
- CTG-DS-019: Definição de Tabela: A tabela contas_gerenciais exige que o campo codigo seja único por tenant_id (constraint implícita na operação)
- CTG-DS-020: Definição de Tabela: A tabela contas_gerenciais é fundamental para organização contábil, controle financeiro, geração de relatórios DRE e análises de custos
- CTG-DS-021: Definição de Campo: O campo codigo da tabela contas_gerenciais é varchar(8) obrigatório que representa o código numérico ou alfanumérico da conta no plano de contas
- CTG-DS-022: Definição de Campo: O campo descricao da tabela contas_gerenciais é varchar(191) obrigatório que armazena o nome completo e descritivo da conta contábil
- CTG-DS-023: Definição de Campo: O campo legenda da tabela contas_gerenciais é varchar(200) opcional que armazena informações complementares ou instruções sobre o uso da conta
- CTG-DS-024: Definição de Campo: O campo ativo da tabela contas_gerenciais é tinyint(1) com valor padrão 1 que indica se a conta está disponível para uso
- CTG-DS-025: Definição de Campo: O campo entrada_receita da tabela contas_gerenciais é tinyint(1) com valor padrão 0 que indica se a conta aceita lançamentos de receita
- CTG-DS-026: Definição de Campo: O campo entrada_despesa da tabela contas_gerenciais é tinyint(1) com valor padrão 0 que indica se a conta aceita lançamentos de despesa
- CTG-DS-027: Definição de Campo: O campo conta_fixa da tabela contas_gerenciais é tinyint(1) com valor padrão 0 que classifica a conta como custo/despesa fixa
- CTG-DS-028: Definição de Campo: O campo conta_variavel da tabela contas_gerenciais é tinyint(1) com valor padrão 0 que classifica a conta como custo/despesa variável
- CTG-DS-029: Definição de Campo: O campo gerar_provisao_financeira da tabela contas_gerenciais é tinyint(1) com valor padrão 0 que indica se lançamentos nesta conta devem gerar provisões financeiras automáticas
- CTG-DS-030: Definição de Campo: O campo ratear_por_centro_custo da tabela contas_gerenciais é tinyint(1) com valor padrão 0 que indica se valores desta conta podem ser rateados entre centros de custo
- CTG-DS-031: Definição de Campo: O campo conta_global da tabela contas_gerenciais é tinyint(1) com valor padrão 0 que indica se a conta é compartilhada globalmente entre unidades

## Sinônimos

- CTG-SN-001: Definição de Sinônimos: A tabela contas_gerenciais é sinônimo de: conta gerencial, contas gerenciais, plano de contas, plano contábil, classificação contábil, categorias financeiras, contas financeiras
- CTG-SN-002: Definição de Sinônimos: O campo codigo da tabela contas_gerenciais é sinônimo de: código contábil, número da conta, classificação contábil
- CTG-SN-003: Definição de Sinônimos: O campo descricao da tabela contas_gerenciais é sinônimo de: nome da conta, título, denominação, descrição contábil
- CTG-SN-004: Definição de Sinônimos: O campo entrada_receita da tabela contas_gerenciais é sinônimo de: aceita receita, permite receita, conta de receita
- CTG-SN-005: Definição de Sinônimos: O campo entrada_despesa da tabela contas_gerenciais é sinônimo de: aceita despesa, permite despesa, conta de despesa
- CTG-SN-006: Definição de Sinônimos: O campo conta_fixa da tabela contas_gerenciais é sinônimo de: custo fixo, despesa fixa, gasto fixo
- CTG-SN-007: Definição de Sinônimos: O campo conta_variavel da tabela contas_gerenciais é sinônimo de: custo variável, despesa variável, gasto variável
- CTG-SN-008: Definição de Sinônimos: O campo ratear_por_centro_custo da tabela contas_gerenciais é sinônimo de: rateável, permite rateio, distribuível
- CTG-SN-009: Definição de Sinônimos: O campo conta_global da tabela contas_gerenciais é sinônimo de: conta compartilhada, conta padrão, conta matriz

## Campos

### Identificação

- CTG-CP-ID-001: Definição de Campo: O campo id da tabela contas_gerenciais é a chave primária do tipo char(36) UUID que identifica unicamente cada conta gerencial
- CTG-CP-ID-002: Definição de Campo: O campo codigo da tabela contas_gerenciais é varchar(8) obrigatório que representa o código numérico ou alfanumérico da conta no plano de contas
- CTG-CP-ID-003: Definição de Campo: O campo conta_gerencial_id da tabela contas_gerenciais é chave estrangeira char(36) UUID opcional que referencia a conta pai em estrutura hierárquica (auto-relacionamento)
- CTG-CP-ID-004: Definição de Campo: O campo tenant_id da tabela contas_gerenciais é chave estrangeira bigint unsigned obrigatória que identifica a unidade proprietária da conta

### Operacional

- CTG-CP-OP-001: Definição de Campo: O campo descricao da tabela contas_gerenciais é varchar(191) obrigatório que armazena o nome completo e descritivo da conta contábil
- CTG-CP-OP-002: Definição de Campo: O campo legenda da tabela contas_gerenciais é varchar(200) opcional que armazena informações complementares ou instruções sobre o uso da conta
- CTG-CP-OP-003: Definição de Campo: O campo ativo da tabela contas_gerenciais é tinyint(1) com valor padrão 1 que indica se a conta está disponível para uso
- CTG-CP-OP-004: Definição de Campo: O campo entrada_receita da tabela contas_gerenciais é tinyint(1) com valor padrão 0 que indica se a conta aceita lançamentos de receita
- CTG-CP-OP-005: Definição de Campo: O campo entrada_despesa da tabela contas_gerenciais é tinyint(1) com valor padrão 0 que indica se a conta aceita lançamentos de despesa
- CTG-CP-OP-006: Definição de Campo: O campo conta_fixa da tabela contas_gerenciais é tinyint(1) com valor padrão 0 que classifica a conta como custo/despesa fixa
- CTG-CP-OP-007: Definição de Campo: O campo conta_variavel da tabela contas_gerenciais é tinyint(1) com valor padrão 0 que classifica a conta como custo/despesa variável
- CTG-CP-OP-008: Definição de Campo: O campo gerar_provisao_financeira da tabela contas_gerenciais é tinyint(1) com valor padrão 0 que indica se lançamentos nesta conta devem gerar provisões financeiras automáticas
- CTG-CP-OP-009: Definição de Campo: O campo ratear_por_centro_custo da tabela contas_gerenciais é tinyint(1) com valor padrão 0 que indica se valores desta conta podem ser rateados entre centros de custo
- CTG-CP-OP-010: Definição de Campo: O campo conta_global da tabela contas_gerenciais é tinyint(1) com valor padrão 0 que indica se a conta é compartilhada globalmente entre unidades

### Sistema

- CTG-CP-SY-001: Definição de Campo: O campo tenant_id da tabela contas_gerenciais é a referência à unidade para isolamento multi-tenant **[MULTI-TENANCY]**
- CTG-CP-SY-002: Definição de Campo: O campo created_at da tabela contas_gerenciais é timestamp opcional que registra quando a conta foi criada
- CTG-CP-SY-003: Definição de Campo: O campo updated_at da tabela contas_gerenciais é timestamp opcional que registra a última atualização da conta

## Relacionamentos

- CTG-RL-001: Definição de Relacionamento: A tabela contas_gerenciais se relaciona com unidades através do campo tenant_id em relacionamento N:1
- CTG-RL-002: Definição de Relacionamento: A tabela contas_gerenciais possui auto-relacionamento através do campo conta_gerencial_id permitindo estrutura hierárquica de contas e subcontas (relacionamento pai-filho)
- CTG-RL-003: Definição de Relacionamento: A tabela contas_gerenciais é referenciada pela tabela contas_dre para classificação das contas na estrutura DRE
- CTG-RL-004: Definição de Relacionamento: A tabela contas_gerenciais é utilizada pelas tabelas contas_pagar e contas_receber para classificação contábil dos lançamentos financeiros
- CTG-RL-005: Definição de Relacionamento: A tabela contas_gerenciais possui constraint ON DELETE RESTRICT no auto-relacionamento impedindo exclusão de contas pai que possuem subcontas

## Valores possíveis

- CTG-VP-001: Definição de Valores Possível: O campo ativo da tabela contas_gerenciais pode ter os valores: 0 (inativa), 1 (ativa - padrão)
- CTG-VP-002: Definição de Valores Possível: O campo entrada_receita da tabela contas_gerenciais pode ter os valores: 0 (não aceita receita - padrão), 1 (aceita receita)
- CTG-VP-003: Definição de Valores Possível: O campo entrada_despesa da tabela contas_gerenciais pode ter os valores: 0 (não aceita despesa - padrão), 1 (aceita despesa)
- CTG-VP-004: Definição de Valores Possível: O campo conta_fixa da tabela contas_gerenciais pode ter os valores: 0 (não é fixa - padrão), 1 (é fixa)
- CTG-VP-005: Definição de Valores Possível: O campo conta_variavel da tabela contas_gerenciais pode ter os valores: 0 (não é variável - padrão), 1 (é variável)
- CTG-VP-006: Definição de Valores Possível: O campo gerar_provisao_financeira da tabela contas_gerenciais pode ter os valores: 0 (não gera provisão - padrão), 1 (gera provisão)
- CTG-VP-007: Definição de Valores Possível: O campo ratear_por_centro_custo da tabela contas_gerenciais pode ter os valores: 0 (não permite rateio - padrão), 1 (permite rateio)
- CTG-VP-008: Definição de Valores Possível: O campo conta_global da tabela contas_gerenciais pode ter os valores: 0 (conta local - padrão), 1 (conta global/compartilhada)
- CTG-VP-009: Definição de Valores Possível: O campo codigo da tabela contas_gerenciais pode ter valores numéricos (ex: 1.01.001) ou alfanuméricos (ex: REC001) com até 8 caracteres
