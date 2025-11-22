---
entity: subgrupos_dre
type:
  - entity
  - entidade
table_name: subgrupos_dre
related_to:
  - grupos_dre
  - unidades
  - contas_dre
domain: financeiro
tags:
  - contabilidade
  - dre
  - relatorios_financeiros
  - configuracao
  - estrutura_financeira
  - multi_tenancy
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table subgrupos_dre

## Descrição Semântica

- SGD-DS-001: A tabela subgrupos_dre é responsável por armazenar subgrupos de contas para estruturação e organização do DRE (Demonstração do Resultado do Exercício)
- SGD-DS-002: A tabela subgrupos_dre possui chave primária UUID representada pelo campo id
- SGD-DS-003: A tabela subgrupos_dre armazena descrição, código, tipo de mostragem (soma/subtração/totalizador), visibilidade e vinculação com grupo pai
- SGD-DS-004: A tabela subgrupos_dre possui controles de auditoria via campos created_at e updated_at
- SGD-DS-005: A tabela subgrupos_dre suporta multi-tenancy através do campo tenant_id permitindo estrutura DRE específica por unidade
- SGD-DS-007: A tabela subgrupos_dre permite controle de visibilidade para ocultar subgrupos em relatórios sem exclusão
- SGD-DS-008: A tabela subgrupos_dre define comportamento de cálculo através do campo tipo_mostragem (soma, subtração ou totalizador)

## Sinônimos

- SGD-SN-001: A tabela subgrupos_dre é sinônimo de: subgrupo DRE, subgrupos DRE, subcategorias DRE, subgrupos contábeis, subdivisões de resultado, categorias financeiras
- SGD-SN-002: O campo descricao é sinônimo de: nome do subgrupo, título da categoria, denominação
- SGD-SN-003: O campo codigo é sinônimo de: código contábil, identificador, referência
- SGD-SN-004: O campo tipo_mostragem é sinônimo de: operação matemática, tipo de cálculo, comportamento de totalização
- SGD-SN-005: O campo visivel é sinônimo de: ativo, exibir, mostrar em relatórios

## Campos

### Identificação
- SGD-CP-ID-001: O campo id da tabela subgrupos_dre é a chave primária do tipo char(36) UUID que identifica unicamente cada subgrupo DRE
- SGD-CP-ID-002: O campo grupo_dre_id da tabela subgrupos_dre é chave estrangeira char(36) UUID obrigatória que referencia o grupo pai em grupos_dre(id)
- SGD-CP-ID-003: O campo tenant_id da tabela subgrupos_dre é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)
- SGD-CP-ID-004: O campo codigo da tabela subgrupos_dre é varchar(191) obrigatório que armazena código ou identificador do subgrupo

### Operacional
- SGD-CP-OP-001: O campo descricao da tabela subgrupos_dre é varchar(60) obrigatório que armazena o nome ou descrição do subgrupo
- SGD-CP-OP-002: O campo tipo_mostragem da tabela subgrupos_dre é enum obrigatório que define como o subgrupo é calculado ('soma', 'subtracao', 'totalizador')
- SGD-CP-OP-003: O campo visivel da tabela subgrupos_dre é tinyint(1) obrigatório com padrão 1 que indica se o subgrupo aparece em relatórios

### Sistema
- SGD-CP-SY-001: O campo tenant_id da tabela subgrupos_dre é a referência à unidade para isolamento multi-tenant
- SGD-CP-SY-002: O campo created_at da tabela subgrupos_dre é timestamp opcional que registra a data e hora de criação do registro
- SGD-CP-SY-003: O campo updated_at da tabela subgrupos_dre é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- SGD-RL-001: A tabela subgrupos_dre se relaciona com grupos_dre através do campo grupo_dre_id criando hierarquia de grupos e subgrupos
- SGD-RL-002: A tabela subgrupos_dre se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- SGD-RL-003: A tabela subgrupos_dre possui constraint subgrupos_dre_grupo_dre_id_foreign garantindo integridade referencial com grupos_dre
- SGD-RL-004: A tabela subgrupos_dre possui constraint subgrupos_dre_tenant_id_foreign garantindo integridade referencial com unidades
- SGD-RL-005: A tabela subgrupos_dre possui índice subgrupos_dre_grupo_dre_id_foreign para otimizar consultas por grupo
- SGD-RL-006: A tabela subgrupos_dre possui índice subgrupos_dre_tenant_id_foreign para otimizar consultas por unidade
- SGD-RL-007: A tabela subgrupos_dre é referenciada por contas_dre para categorização de contas contábeis

## Valores possíveis

- SGD-VP-001: O campo tipo_mostragem pode ter os valores: 'soma' (totaliza valores somando), 'subtracao' (totaliza valores subtraindo), 'totalizador' (linha de total)
- SGD-VP-002: O campo visivel pode ter os valores: 1 (exibir em relatórios), 0 (ocultar em relatórios)
- SGD-VP-003: O campo codigo pode conter valores como: "1.1", "2.3", "3.1.1", identificadores hierárquicos de subgrupos
- SGD-VP-004: O campo descricao pode conter valores como: "Receita Bruta", "Deduções", "Custos Operacionais", "Despesas Administrativas"

## Regras de Negócio

- SGD-RN-001: A tabela subgrupos_dre permite estruturação hierárquica do DRE através de relacionamento com grupos_dre
- SGD-RN-002: A tabela subgrupos_dre define comportamento de cálculo permitindo somas, subtrações ou totalizadores
- SGD-RN-003: A tabela subgrupos_dre com 127 registros indica estrutura detalhada e granular de categorização contábil
- SGD-RN-004: A tabela subgrupos_dre suporta multi-tenancy permitindo que cada unidade tenha estrutura DRE personalizada
- SGD-RN-005: A tabela subgrupos_dre permite ocultar subgrupos sem exclusão através do campo visivel
- SGD-RN-006: A tabela subgrupos_dre tipo_mostragem 'soma' indica que valores devem ser somados ao total do grupo
- SGD-RN-007: A tabela subgrupos_dre tipo_mostragem 'subtracao' indica que valores devem ser subtraídos do total do grupo (ex: deduções)
- SGD-RN-008: A tabela subgrupos_dre tipo_mostragem 'totalizador' indica linha de subtotal ou total acumulado
- SGD-RN-009: A tabela subgrupos_dre é essencial para geração de relatórios DRE estruturados e padronizados
- SGD-RN-010: A tabela subgrupos_dre permite códigos customizados através do campo codigo para integração com planos de contas externos
- SGD-RN-011: A tabela subgrupos_dre agrupa contas_dre em categorias para apresentação organizada em relatórios financeiros
