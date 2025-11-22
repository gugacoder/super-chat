---
entity: pulse_aggregates
type:
  - entity
  - entidade
table_name: pulse_aggregates
related_to:
  - pulse_entries
  - pulse_values
domain: monitoramento
tags:
  - pulse
  - laravel
  - monitoramento
  - metricas
  - agregacao
  - performance
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table pulse_aggregates

## Descrição Semântica

- PUA-DS-001: A tabela pulse_aggregates é responsável por armazenar dados agregados de métricas de monitoramento do Laravel Pulse
- PUA-DS-002: A tabela pulse_aggregates possui chave primária auto-incremental representada pelo campo id
- PUA-DS-003: A tabela pulse_aggregates armazena dados sobre períodos, tipos de métricas, agregações e valores calculados
- PUA-DS-004: A tabela pulse_aggregates possui controles de auditoria através de múltiplos índices compostos para otimização de consultas temporais
- PUA-DS-005: A tabela pulse_aggregates garante unicidade através do campo id e constraint unique composta
- PUA-DS-006: A tabela pulse_aggregates utiliza coluna gerada virtualmente (key_hash) para otimização de índices
- PUA-DS-007: A tabela pulse_aggregates implementa constraint unique para evitar duplicação de agregações
- PUA-DS-008: A tabela pulse_aggregates suporta diferentes tipos de agregação (avg, sum, count, min, max)
- PUA-DS-009: A tabela pulse_aggregates é uma tabela de infraestrutura do Laravel Pulse para monitoramento de aplicação

## Sinônimos

- PUA-SN-001: A tabela pulse_aggregates é sinônimo de: agregação de pulse, agregações de pulse, agregações do Pulse, métricas agregadas, dados consolidados de monitoramento
- PUA-SN-002: O campo bucket é sinônimo de: janela temporal, intervalo de tempo, período de agregação
- PUA-SN-003: O campo period é sinônimo de: granularidade temporal, resolução de tempo, periodicidade
- PUA-SN-004: O campo type é sinônimo de: tipo de métrica, categoria de monitoramento, tipo de evento
- PUA-SN-005: O campo aggregate é sinônimo de: função de agregação, tipo de cálculo, operação estatística
- PUA-SN-006: O campo value é sinônimo de: valor calculado, resultado da agregação, métrica consolidada

## Campos

### Identificação (CP-ID)

- PUA-CP-ID-001: O campo id da tabela pulse_aggregates é do tipo bigint unsigned, chave primária auto-incremental, obrigatório, que identifica unicamente cada agregação

### Temporal (CP-TM)

- PUA-CP-TM-001: O campo bucket da tabela pulse_aggregates é do tipo int unsigned, obrigatório com índices, que define a janela temporal da agregação
- PUA-CP-TM-002: O campo period da tabela pulse_aggregates é do tipo mediumint unsigned, obrigatório com índices, que define a granularidade ou periodicidade da agregação

### Métrica (CP-MT)

- PUA-CP-MT-001: O campo type da tabela pulse_aggregates é do tipo varchar(191), obrigatório com índice, que identifica o tipo de métrica sendo agregada
- PUA-CP-MT-002: O campo key da tabela pulse_aggregates é do tipo mediumtext, obrigatório, que armazena a chave identificadora da métrica
- PUA-CP-MT-003: O campo key_hash da tabela pulse_aggregates é do tipo binary(16), gerado virtualmente como MD5 de key, que otimiza índices e comparações
- PUA-CP-MT-004: O campo aggregate da tabela pulse_aggregates é do tipo varchar(191), obrigatório, que define a função de agregação aplicada (avg, sum, count, min, max)

### Valor (CP-VL)

- PUA-CP-VL-001: O campo value da tabela pulse_aggregates é do tipo decimal(20,2), obrigatório, que armazena o valor calculado da agregação
- PUA-CP-VL-002: O campo count da tabela pulse_aggregates é do tipo int unsigned, opcional, que armazena a contagem de eventos agregados

## Relacionamentos

- PUA-RL-001: A tabela pulse_aggregates se relaciona logicamente com pulse_entries como origem dos dados a serem agregados
- PUA-RL-002: A tabela pulse_aggregates se relaciona logicamente com pulse_values para armazenamento de valores brutos
- PUA-RL-003: A tabela pulse_aggregates não possui chaves estrangeiras explícitas, sendo uma tabela de infraestrutura independente
- PUA-RL-004: A tabela pulse_aggregates é gerenciada automaticamente pelo sistema Laravel Pulse

## Valores possíveis

- PUA-VP-001: O campo type da tabela pulse_aggregates pode conter valores como: 'slow_query', 'exception', 'cache', 'queue', 'request', 'usage', etc
- PUA-VP-002: O campo aggregate da tabela pulse_aggregates pode ter os valores: 'avg' (média), 'sum' (soma), 'count' (contagem), 'min' (mínimo), 'max' (máximo)
- PUA-VP-003: O campo bucket da tabela pulse_aggregates representa timestamps Unix divididos por intervalo de agregação
- PUA-VP-004: O campo period da tabela pulse_aggregates pode representar períodos como: 60 (1 minuto), 360 (6 minutos), 1440 (1 dia), etc
- PUA-VP-005: O campo key_hash da tabela pulse_aggregates é calculado automaticamente como MD5(key) em formato binário

## Regras de Negócio

- PUA-RN-001: A tabela pulse_aggregates implementa constraint unique composta (bucket, period, type, aggregate, key_hash) para evitar duplicações
- PUA-RN-002: Registros da tabela pulse_aggregates são criados automaticamente pelo Laravel Pulse durante agregação de métricas
- PUA-RN-003: A tabela pulse_aggregates utiliza coluna gerada key_hash para otimizar índices sem armazenar hash redundante
- PUA-RN-004: A tabela pulse_aggregates possui índices compostos otimizados para consultas por período e tipo
- PUA-RN-005: A tabela pulse_aggregates armazena apenas dados agregados, dados brutos estão em pulse_entries
- PUA-RN-006: A tabela pulse_aggregates permite múltiplos tipos de agregação para a mesma métrica no mesmo período
- PUA-RN-007: A tabela pulse_aggregates é parte da infraestrutura do Laravel Pulse e segue convenções do pacote
- PUA-RN-008: A tabela pulse_aggregates usa auto-increment com valor alto (40559432) indicando volume significativo de agregações
- PUA-RN-009: A tabela pulse_aggregates permite monitoramento de performance e comportamento da aplicação ao longo do tempo
- PUA-RN-010: A tabela pulse_aggregates é essencial para dashboards de métricas e análise de tendências do sistema
