---
entity: config_vencimento_extras
type:
  - entity
  - entidade
domain: financeiro
table_name: config_vencimento_extras
related_to: []
tags:
  - configuracao
  - vencimento
  - extras
  - cobranca
  - faturamento
  - valores_adicionais
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table config_vencimento_extras

## Descrição Semântica

- CVE-DS-001: Definição de Tabela: A tabela config_vencimento_extras tem os campos id, periodo_inicial, periodo_final, dia_vencimento, created_at, updated_at, deleted_at
- CVE-DS-002: Definição de Tabela: A tabela config_vencimento_extras é responsável por armazenar as configurações de vencimento para cobranças de valores extras
- CVE-DS-003: Definição de Tabela: A tabela config_vencimento_extras possui chave primária UUID representada pelo campo id
- CVE-DS-004: Definição de Tabela: A tabela config_vencimento_extras armazena dados sobre períodos de cobrança e datas de vencimento para valores extras
- CVE-DS-005: Definição de Tabela: A tabela config_vencimento_extras possui controles de auditoria via campos created_at e updated_at
- CVE-DS-006: Definição de Tabela: A tabela config_vencimento_extras garante unicidade através do campo id como chave primária
- CVE-DS-007: Definição de Tabela: A tabela config_vencimento_extras suporta soft delete através do campo deleted_at **[SOFT-DELETE]**
- CVE-DS-008: Definição de Tabela: A tabela config_vencimento_extras define regras de vencimento baseadas em períodos do mês
- CVE-DS-009: Definição de Tabela: A tabela config_vencimento_extras mantém informações operacionais para calcular vencimentos de cobranças extras baseadas em intervalos de dias
- CVE-DS-010: Definição de Tabela: A tabela config_vencimento_extras permite configurar múltiplos períodos de vencimento para diferentes intervalos do mês
- CVE-DS-011: Definição de Tabela: A tabela config_vencimento_extras é essencial para automação de faturamento de serviços adicionais ou extras não previstos no contrato base
- CVE-DS-012: Definição de Tabela: A tabela config_vencimento_extras permite flexibilidade na definição de ciclos de faturamento para valores variáveis ou extraordinários
- CVE-DS-013: Definição de Campo: O campo periodo_inicial da tabela config_vencimento_extras é int obrigatório que armazena o dia do mês que marca o início do período de apuração de valores extras
- CVE-DS-014: Definição de Campo: O campo periodo_final da tabela config_vencimento_extras é int obrigatório que armazena o dia do mês que marca o fim do período de apuração de valores extras
- CVE-DS-015: Definição de Campo: O campo dia_vencimento da tabela config_vencimento_extras é int obrigatório que armazena o dia do mês em que os valores extras apurados no período devem vencer

## Sinônimos

- CVE-SN-001: Definição de Sinônimos: A tabela config_vencimento_extras é sinônimo de: configuração de vencimento de extras, configurações de vencimento de extras, regras de vencimento de adicionais, parâmetros de cobrança extra
- CVE-SN-002: Definição de Sinônimos: O campo periodo_inicial da tabela config_vencimento_extras é sinônimo de: início do período, dia inicial, data de início de apuração
- CVE-SN-003: Definição de Sinônimos: O campo periodo_final da tabela config_vencimento_extras é sinônimo de: fim do período, dia final, data de término de apuração
- CVE-SN-004: Definição de Sinônimos: O campo dia_vencimento da tabela config_vencimento_extras é sinônimo de: data de vencimento, dia de pagamento, data limite

## Campos

### Identificação

- CVE-CP-ID-001: Definição de Campo: O campo id da tabela config_vencimento_extras é a chave primária do tipo char(36) UUID que identifica unicamente cada configuração de vencimento

### Operacional

- CVE-CP-OP-001: Definição de Campo: O campo periodo_inicial da tabela config_vencimento_extras é int obrigatório que armazena o dia do mês que marca o início do período de apuração de valores extras
- CVE-CP-OP-002: Definição de Campo: O campo periodo_final da tabela config_vencimento_extras é int obrigatório que armazena o dia do mês que marca o fim do período de apuração de valores extras
- CVE-CP-OP-003: Definição de Campo: O campo dia_vencimento da tabela config_vencimento_extras é int obrigatório que armazena o dia do mês em que os valores extras apurados no período devem vencer

### Sistema

- CVE-CP-SY-001: Definição de Campo: O campo created_at da tabela config_vencimento_extras é timestamp opcional que registra a data e hora de criação do registro
- CVE-CP-SY-002: Definição de Campo: O campo updated_at da tabela config_vencimento_extras é timestamp opcional que registra a data e hora da última atualização do registro
- CVE-CP-SY-003: Definição de Campo: O campo deleted_at da tabela config_vencimento_extras é timestamp opcional que registra a data e hora de exclusão lógica do registro, implementando soft delete **[SOFT-DELETE]**

## Relacionamentos

- CVE-RL-001: Definição de Relacionamento: A tabela config_vencimento_extras não possui relacionamentos explícitos com outras tabelas através de chaves estrangeiras
- CVE-RL-002: Definição de Relacionamento: A tabela config_vencimento_extras possui índice config_vencimento_extras_deleted_at_index para otimizar consultas de registros ativos/excluídos

## Valores possíveis

- CVE-VP-001: Definição de Valores Possível: O campo periodo_inicial da tabela config_vencimento_extras pode ter valores entre 1 e 31, representando dias do mês
- CVE-VP-002: Definição de Valores Possível: O campo periodo_final da tabela config_vencimento_extras pode ter valores entre 1 e 31, representando dias do mês
- CVE-VP-003: Definição de Valores Possível: O campo dia_vencimento da tabela config_vencimento_extras pode ter valores entre 1 e 31, representando dias do mês
- CVE-VP-004: Definição de Valores Possível: O campo deleted_at da tabela config_vencimento_extras pode ter valor NULL quando o registro está ativo ou um timestamp quando foi excluído logicamente
