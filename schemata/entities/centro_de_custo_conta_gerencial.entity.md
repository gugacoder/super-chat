---
entity: centro_de_custo_conta_gerencial
type:
  - entity
  - entidade
table_name: centro_de_custo_conta_gerencial
related_to:
  - centros_de_custos
  - contas_gerenciais
domain: financeiro
tags:
  - centro_custo
  - conta_gerencial
  - rateio
  - contabilidade
  - associacao
  - distribuicao_custos
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table centro_de_custo_conta_gerencial

## Descrição Semântica

- CCC-DS-001: Definição de Tabela: A tabela centro_de_custo_conta_gerencial tem os campos id, centro_de_custo_id, conta_gerencial_id, rateio, created_at, updated_at
- CCC-DS-002: Definição de Tabela: A tabela centro_de_custo_conta_gerencial possui chave primária UUID representada pelo campo id
- CCC-DS-003: Definição de Tabela: A tabela centro_de_custo_conta_gerencial armazena dados sobre a vinculação de centros de custos a contas gerenciais e o percentual de rateio aplicável
- CCC-DS-004: Definição de Tabela: A tabela centro_de_custo_conta_gerencial possui controles de auditoria via campos created_at e updated_at
- CCC-DS-005: Definição de Tabela: A tabela centro_de_custo_conta_gerencial garante unicidade através do campo id (chave primária)
- CCC-DS-006: Definição de Tabela: A tabela centro_de_custo_conta_gerencial não possui campo tenant_id direto herdando multi-tenancy através dos relacionamentos
- CCC-DS-007: Definição de Tabela: A tabela centro_de_custo_conta_gerencial implementa relacionamento N:N entre centros_de_custos e contas_gerenciais
- CCC-DS-008: Definição de Tabela: A tabela centro_de_custo_conta_gerencial permite distribuição proporcional de custos através do campo rateio
- CCC-DS-009: Definição de Tabela: A tabela centro_de_custo_conta_gerencial é essencial para a contabilização e distribuição de despesas por centros de custos
- CCC-DS-010: Definição de Tabela: A tabela centro_de_custo_conta_gerencial exige que toda associação tenha um percentual de rateio definido
- CCC-DS-011: Definição de Tabela: A tabela centro_de_custo_conta_gerencial permite que uma mesma conta gerencial seja distribuída em múltiplos centros de custos
- CCC-DS-012: Definição de Tabela: A tabela centro_de_custo_conta_gerencial permite que um centro de custo tenha múltiplas contas gerenciais associadas
- CCC-DS-013: Definição de Tabela: A tabela centro_de_custo_conta_gerencial é utilizada para cálculos de distribuição de custos e geração de relatórios contábeis
- CCC-DS-014: Definição de Tabela: A tabela centro_de_custo_conta_gerencial deve garantir que a soma dos rateios para uma mesma conta gerencial seja consistente com as regras de negócio da organização
- CCC-DS-015: Definição de Tabela: A tabela centro_de_custo_conta_gerencial é fundamental para rastreabilidade de custos por centro de custo

## Sinônimos

- CCC-SN-001: Definição de Sinônimos: A tabela centro_de_custo_conta_gerencial é sinônimo de: centro de custo conta gerencial, centros de custo contas gerenciais, associação centro custo conta, vínculo rateio custos, distribuição contábil, alocação de despesas
- CCC-SN-002: Definição de Sinônimos: O campo centro_de_custo_id da tabela centro_de_custo_conta_gerencial é sinônimo de: ID do centro de custo, referência do centro de custo, identificador CC
- CCC-SN-003: Definição de Sinônimos: O campo conta_gerencial_id da tabela centro_de_custo_conta_gerencial é sinônimo de: ID da conta gerencial, referência da conta, identificador contábil
- CCC-SN-004: Definição de Sinônimos: O campo rateio da tabela centro_de_custo_conta_gerencial é sinônimo de: percentual de distribuição, proporção de alocação, divisão de custos, percentual de rateio

## Campos

### Identificação
- CCC-CP-ID-001: Definição de Campo: O campo id da tabela centro_de_custo_conta_gerencial é do tipo char(36) UUID, chave primária, obrigatório, que identifica unicamente cada associação entre centro de custo e conta gerencial
- CCC-CP-ID-002: Definição de Campo: O campo centro_de_custo_id da tabela centro_de_custo_conta_gerencial é do tipo char(36) UUID, obrigatório, que referencia o centro de custo ao qual a conta gerencial está vinculada
- CCC-CP-ID-003: Definição de Campo: O campo conta_gerencial_id da tabela centro_de_custo_conta_gerencial é do tipo char(36) UUID, obrigatório, que referencia a conta gerencial vinculada ao centro de custo

### Operacional
- CCC-CP-OP-001: Definição de Campo: O campo rateio da tabela centro_de_custo_conta_gerencial é do tipo int, obrigatório, que armazena o percentual de rateio da conta gerencial no centro de custo

### Sistema
- CCC-CP-SY-001: Definição de Campo: O campo created_at da tabela centro_de_custo_conta_gerencial é do tipo timestamp, opcional, que registra a data e hora de criação do registro
- CCC-CP-SY-002: Definição de Campo: O campo updated_at da tabela centro_de_custo_conta_gerencial é do tipo timestamp, opcional, que registra a data e hora da última atualização

## Relacionamentos

- CCC-RL-001: Definição de Relacionamento: A tabela centro_de_custo_conta_gerencial se relaciona com a tabela centros_de_custos através do campo centro_de_custo_id identificando o centro de custo
- CCC-RL-002: Definição de Relacionamento: A tabela centro_de_custo_conta_gerencial se relaciona com a tabela contas_gerenciais através do campo conta_gerencial_id identificando a conta gerencial
- CCC-RL-003: Definição de Relacio

## Valores possíveis

- CCC-VP-001: Definição de Valores Possível: O campo rateio da tabela centro_de_custo_conta_gerencial pode ter valores entre 0 e 100 representando percentuais de distribuição
- CCC-VP-002: Definição de Valores Possível: O campo rateio da tabela centro_de_custo_conta_gerencial armazena valores inteiros sem casas decimais
- CCC-VP-003: Definição de Valores Possível: O campo rateio da tabela centro_de_custo_conta_gerencial pode somar 100 quando todas as associações de uma conta gerencial são consideradas em conjunto
