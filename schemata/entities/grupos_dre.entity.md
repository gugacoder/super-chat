---
entity: grupos_dre
type:
  - entity
  - entidade
table_name: grupos_dre
related_to:
  - configs_dre
  - subgrupos_dre
  - unidades
domain: financeiro
tags:
  - dre
  - demonstracao_resultado
  - contabilidade
  - relatorio_financeiro
  - estrutura_dre
  - grupos_contabeis
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table grupos_dre

## Descrição Semântica

- GDR-DS-001: Definição de Tabela: A tabela grupos_dre tem os campos id, config_dre_id, tenant_id, descricao, codigo, tipo_mostragem, created_at, updated_at
- GDR-DS-002: Definição de Tabela: A tabela grupos_dre é responsável por armazenar os grupos principais da estrutura de Demonstração do Resultado do Exercício (DRE)
- GDR-DS-003: Definição de Tabela: A tabela grupos_dre possui chave primária UUID representada pelo campo id
- GDR-DS-004: Definição de Tabela: A tabela grupos_dre armazena dados sobre descrição, código, tipo de cálculo e configuração de cada grupo da DRE
- GDR-DS-005: Definição de Tabela: A tabela grupos_dre possui controles de auditoria via campos created_at e updated_at
- GDR-DS-006: Definição de Tabela: A tabela grupos_dre garante hierarquia através da vinculação com a tabela configs_dre e composição pela tabela subgrupos_dre
- GDR-DS-007: Definição de Tabela: A tabela grupos_dre suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- GDR-DS-008: Definição de Tabela: A tabela grupos_dre mantém informações operacionais através do campo tipo_mostragem que define como os valores são calculados (soma, subtração ou totalizador)
- GDR-DS-010: Definição de Tabela: A tabela grupos_dre é a camada superior da estrutura hierárquica DRE: configs_dre → grupos_dre → subgrupos_dre → contas_dre → contas_gerenciais
- GDR-DS-011: Definição de Tabela: A tabela grupos_dre com tipo_mostragem='soma' indica que os valores dos subgrupos devem ser somados
- GDR-DS-012: Definição de Tabela: A tabela grupos_dre com tipo_mostragem='subtracao' indica que os valores dos subgrupos devem ser subtraídos do total anterior
- GDR-DS-013: Definição de Tabela: A tabela grupos_dre com tipo_mostragem='totalizador' indica uma linha de totalização que não possui valores próprios, apenas soma/subtrai grupos anteriores
- GDR-DS-014: Definição de Tabela: A tabela grupos_dre deve ter códigos únicos por config_dre_id para evitar duplicação na estrutura
- GDR-DS-015: Definição de Tabela: A tabela grupos_dre vinculada a uma config_dre_id forma a estrutura padrão de DRE para aquela configuração
- GDR-DS-016: Definição de Tabela: A tabela grupos_dre é essencial para organização e cálculo automatizado de relatórios DRE seguindo princípios contábeis
- GDR-DS-017: Definição de Tabela: A tabela grupos_dre permite customização da estrutura DRE por unidade através do tenant_id
- GDR-DS-018: Definição de Tabela: A tabela grupos_dre com 52 registros sugere múltiplas configurações DRE ou estrutura detalhada com vários grupos por unidade
- GDR-DS-019: Definição de Tabela: A tabela grupos_dre deve seguir uma ordem lógica de apresentação definida pelo código para geração correta do relatório DRE
- GDR-DS-020: Definição de Tabela: A tabela grupos_dre é fundamental para análise financeira, compliance contábil e tomada de decisões gerenciais

## Sinônimos

- GDR-SN-001: Definição de Sinônimos: A tabela grupos_dre é sinônimo de: grupo DRE, grupos DRE, categorias DRE, grupos de resultado, classificação contábil superior, agrupadores DRE
- GDR-SN-002: Definição de Sinônimos: O campo descricao da tabela grupos_dre é sinônimo de: nome do grupo, título, denominação, descrição do agrupador
- GDR-SN-003: Definição de Sinônimos: O campo codigo da tabela grupos_dre é sinônimo de: código contábil, classificação, identificador do grupo
- GDR-SN-004: Definição de Sinônimos: O campo tipo_mostragem da tabela grupos_dre é sinônimo de: tipo de cálculo, forma de apresentação, operação matemática, método de totalização
- GDR-SN-005: Definição de Sinônimos: O campo config_dre_id da tabela grupos_dre é sinônimo de: configuração DRE, template DRE, modelo de demonstrativo

## Campos

### Identificação (CP-ID)

- GDR-CP-ID-001: Definição de Campo: O campo id da tabela grupos_dre é a chave primária do tipo UUID (char 36) que identifica unicamente cada grupo DRE
- GDR-CP-ID-002: Definição de Campo: O campo codigo da tabela grupos_dre é do tipo varchar(191) obrigatório que armazena o código de classificação do grupo na estrutura DRE
- GDR-CP-ID-003: Definição de Campo: O campo config_dre_id da tabela grupos_dre é chave estrangeira do tipo UUID (char 36) obrigatória que referencia a configuração DRE à qual o grupo pertence
- GDR-CP-ID-004: Definição de Campo: O campo tenant_id da tabela grupos_dre é chave estrangeira do tipo bigint unsigned que identifica a unidade proprietária do grupo

### Operacional (CP-OP)

- GDR-CP-OP-001: Definição de Campo: O campo descricao da tabela grupos_dre é do tipo varchar(60) obrigatório que armazena o nome descritivo do grupo DRE
- GDR-CP-OP-002: Definição de Campo: O campo tipo_mostragem da tabela grupos_dre é do tipo enum('soma','subtracao','totalizador') obrigatório que define a operação matemática aplicada aos valores do grupo

### Sistema (CP-SY)

- GDR-CP-SY-001: Definição de Campo: O campo created_at da tabela grupos_dre é do tipo timestamp nullable que registra quando o grupo foi criado
- GDR-CP-SY-002: Definição de Campo: O campo updated_at da tabela grupos_dre é do tipo timestamp nullable que registra a última atualização do grupo
- GDR-CP-SY-003: Definição de Campo: O campo tenant_id da tabela grupos_dre implementa isolamento multi-tenant garantindo que cada unidade tenha sua própria estrutura DRE **[MULTI-TENANCY]**

## Relacionamentos

- GDR-RL-001: Definição de Relacionamento: A tabela grupos_dre se relaciona com a tabela configs_dre através do campo config_dre_id em relacionamento muitos-para-um obrigatório
- GDR-RL-002: Definição de Relacionamento: A tabela grupos_dre se relaciona com a tabela unidades através do campo tenant_id em relacionamento muitos-para-um obrigatório
- GDR-RL-003: Definição de Relacionamento: A tabela grupos_dre é composta pela tabela subgrupos_dre em relacionamento um-para-muitos
- GDR-RL-004: Definição de Relacionamento: A tabela grupos_dre participa da hierarquia DRE: a tabela config_dre contém a tabela grupos_dre que por sua vez contém a tabela subgrupos_dre

## Valores possíveis

- GDR-VP-001: Definição de Valores Possível: O campo tipo_mostragem da tabela grupos_dre pode ter os valores: 'soma' (valores somados), 'subtracao' (valores subtraídos), 'totalizador' (linha de totalização)
- GDR-VP-002: Definição de Valores Possível: O campo descricao da tabela grupos_dre pode ter valores como: 'Receita Operacional Bruta', 'Deduções da Receita', 'Custos', 'Despesas Operacionais', 'Resultado Operacional', 'Resultado Líquido'
- GDR-VP-003: Definição de Valores Possível: O campo codigo da tabela grupos_dre pode ter valores hierárquicos como: '1', '2', '3', '1.1', '1.2', indicando a posição na estrutura DRE
