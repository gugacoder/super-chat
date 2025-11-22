---
entity: contas_dre
type:
  - entity
  - entidade
domain: financeiro
table_name: contas_dre
related_to:
  - subgrupos_dre
  - contas_gerenciais
  - unidades
tags:
  - dre
  - contabilidade
  - relatorio_financeiro
  - demonstracao_resultado
  - gestao_financeira
  - mapeamento_contas
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table contas_dre

## Descrição Semântica

- CTD-DS-001: Definição de Tabela: A tabela contas_dre tem os campos id, subgrupo_dre_id, conta_gerencial_id, tenant_id, visivel, created_at, updated_at
- CTD-DS-002: Definição de Tabela: A tabela contas_dre é responsável por mapear contas gerenciais dentro da estrutura de Demonstração do Resultado do Exercício (DRE)
- CTD-DS-003: Definição de Tabela: A tabela contas_dre possui chave primária UUID representada pelo campo id
- CTD-DS-004: Definição de Tabela: A tabela contas_dre armazena dados sobre a associação entre contas gerenciais e subgrupos da DRE para cada unidade
- CTD-DS-005: Definição de Tabela: A tabela contas_dre possui controles de auditoria via campos created_at e updated_at
- CTD-DS-006: Definição de Tabela: A tabela contas_dre garante unicidade através do campo id como chave primária
- CTD-DS-007: Definição de Tabela: A tabela contas_dre suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CTD-DS-008: Definição de Tabela: A tabela contas_dre mantém informações operacionais através do campo visivel que controla a exibição da conta no relatório DRE
- CTD-DS-009: Definição de Tabela: A tabela contas_dre permite estruturar hierarquicamente as contas gerenciais dentro dos subgrupos da DRE
- CTD-DS-010: Definição de Tabela: A tabela contas_dre permite que uma mesma conta gerencial seja classificada em diferentes subgrupos DRE para diferentes unidades
- CTD-DS-011: Definição de Tabela: A tabela contas_dre permite que registros tenham o campo visivel alterado para ocultar contas específicas da DRE sem excluir o mapeamento
- CTD-DS-012: Definição de Tabela: A tabela contas_dre garante que cada unidade (tenant_id) possa ter sua própria estrutura de classificação DRE independente
- CTD-DS-013: Definição de Tabela: A tabela contas_dre não possui constraint de unicidade explícita, permitindo que a mesma conta gerencial seja associada múltiplas vezes ao mesmo subgrupo (se necessário para diferentes contextos)
- CTD-DS-014: Definição de Tabela: A tabela contas_dre é fundamental para geração de relatórios DRE que estruturam receitas, custos, despesas e resultado do exercício
- CTD-DS-015: Definição de Tabela: A tabela contas_dre suporta a organização contábil necessária para análise gerencial e compliance fiscal das unidades
- CTD-DS-016: Definição de Tabela: A tabela contas_dre permite flexibilidade na estruturação do relatório DRE através do controle de visibilidade de contas
- CTD-DS-017: Definição de Campo: O campo visivel da tabela contas_dre é tinyint(1) com valor padrão 1 que controla se a conta deve ser exibida nos relatórios DRE

## Sinônimos

- CTD-SN-001: Definição de Sinônimos: A tabela contas_dre é sinônimo de: conta DRE, contas DRE, mapeamento DRE, estrutura DRE, classificação contábil DRE, vinculação conta gerencial DRE
- CTD-SN-002: Definição de Sinônimos: O campo subgrupo_dre_id da tabela contas_dre é sinônimo de: categoria DRE, classificação DRE, grupo contábil DRE
- CTD-SN-003: Definição de Sinônimos: O campo conta_gerencial_id da tabela contas_dre é sinônimo de: conta contábil, conta financeira, plano de contas
- CTD-SN-004: Definição de Sinônimos: O campo visivel da tabela contas_dre é sinônimo de: ativo, habilitado, exibível, apresentável no relatório
- CTD-SN-005: Definição de Sinônimos: O campo tenant_id da tabela contas_dre é sinônimo de: unidade, filial, organização, empresa

## Campos

### Identificação

- CTD-CP-ID-001: Definição de Campo: O campo id da tabela contas_dre é a chave primária do tipo char(36) UUID que identifica unicamente cada associação entre conta gerencial e subgrupo DRE
- CTD-CP-ID-002: Definição de Campo: O campo subgrupo_dre_id da tabela contas_dre é chave estrangeira char(36) UUID obrigatória que referencia o subgrupo da DRE ao qual a conta gerencial está vinculada
- CTD-CP-ID-003: Definição de Campo: O campo conta_gerencial_id da tabela contas_dre é chave estrangeira char(36) UUID obrigatória que referencia a conta gerencial sendo classificada na estrutura DRE
- CTD-CP-ID-004: Definição de Campo: O campo tenant_id da tabela contas_dre é chave estrangeira bigint unsigned obrigatória que identifica a unidade proprietária do mapeamento DRE

### Operacional

- CTD-CP-OP-001: Definição de Campo: O campo visivel da tabela contas_dre é tinyint(1) com valor padrão 1 que controla se a conta deve ser exibida nos relatórios DRE

### Sistema

- CTD-CP-SY-001: Definição de Campo: O campo tenant_id da tabela contas_dre é a referência à unidade para isolamento multi-tenant **[MULTI-TENANCY]**
- CTD-CP-SY-002: Definição de Campo: O campo created_at da tabela contas_dre é timestamp opcional que registra quando o mapeamento foi criado
- CTD-CP-SY-003: Definição de Campo: O campo updated_at da tabela contas_dre é timestamp opcional que registra a última atualização do mapeamento

## Relacionamentos

- CTD-RL-001: Definição de Relacionamento: A tabela contas_dre se relaciona com subgrupos_dre através do campo subgrupo_dre_id em relacionamento N:1
- CTD-RL-002: Definição de Relacionamento: A tabela contas_dre se relaciona com contas_gerenciais através do campo conta_gerencial_id em relacionamento N:1
- CTD-RL-003: Definição de Relacionamento: A tabela contas_dre se relaciona com unidades através do campo tenant_id em relacionamento N:1
- CTD-RL-004: Definição de Relacionamento: A tabela contas_dre participa da estrutura hierárquica de DRE onde grupos_dre contém subgrupos_dre que por sua vez classificam contas_gerenciais

## Valores possíveis

- CTD-VP-001: Definição de Valores Possível: O campo visivel da tabela contas_dre pode ter os valores: 0 (não visível no relatório), 1 (visível no relatório - padrão)
- CTD-VP-002: Definição de Valores Possível: O campo id da tabela contas_dre contém valores UUID no formato xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
- CTD-VP-003: Definição de Valores Possível: O campo subgrupo_dre_id da tabela contas_dre contém valores UUID válidos que devem existir na tabela subgrupos_dre
- CTD-VP-004: Definição de Valores Possível: O campo conta_gerencial_id da tabela contas_dre contém valores UUID válidos que devem existir na tabela contas_gerenciais
