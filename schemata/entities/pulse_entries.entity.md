---
entity: pulse_entries
type:
  - entity
  - entidade
table_name: pulse_entries
related_to:
  - pulse_aggregates
  - pulse_values
domain: monitoramento
tags:
  - pulse
  - laravel
  - monitoramento
  - metricas
  - eventos
  - performance
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table pulse_entries

## Descrição Semântica

- PUE-DS-001: A tabela pulse_entries é responsável por armazenar entradas individuais de eventos de monitoramento do Laravel Pulse
- PUE-DS-002: A tabela pulse_entries possui chave primária auto-incremental representada pelo campo id
- PUE-DS-003: A tabela pulse_entries armazena dados sobre timestamp, tipo de evento, chave identificadora e valor associado
- PUE-DS-004: A tabela pulse_entries possui múltiplos índices para otimização de consultas por tempo, tipo e hash de chave
- PUE-DS-005: A tabela pulse_entries garante unicidade através do campo id (chave primária)
- PUE-DS-006: A tabela pulse_entries utiliza coluna gerada virtualmente (key_hash) para otimização de índices
- PUE-DS-007: A tabela pulse_entries armazena dados brutos que serão posteriormente agregados em pulse_aggregates
- PUE-DS-008: A tabela pulse_entries utiliza timestamps Unix para eficiência de armazenamento e consulta
- PUE-DS-009: A tabela pulse_entries é uma tabela de infraestrutura do Laravel Pulse para captura de eventos brutos

## Sinônimos

- PUE-SN-001: A tabela pulse_entries é sinônimo de: entrada de pulse, entradas de pulse, entradas do Pulse, eventos de monitoramento, registros de métricas, eventos brutos
- PUE-SN-002: O campo timestamp é sinônimo de: momento do evento, data e hora, time Unix, época
- PUE-SN-003: O campo type é sinônimo de: tipo de evento, categoria de métrica, tipo de monitoramento
- PUE-SN-004: O campo key é sinônimo de: chave identificadora, identificador do evento, nome da métrica
- PUE-SN-005: O campo value é sinônimo de: valor medido, métrica capturada, dado do evento

## Campos

### Identificação (CP-ID)

- PUE-CP-ID-001: O campo id da tabela pulse_entries é do tipo bigint unsigned, chave primária auto-incremental, obrigatório, que identifica unicamente cada entrada de evento

### Temporal (CP-TM)

- PUE-CP-TM-001: O campo timestamp da tabela pulse_entries é do tipo int unsigned, obrigatório com índice, que registra o timestamp Unix do momento do evento

### Evento (CP-EV)

- PUE-CP-EV-001: O campo type da tabela pulse_entries é do tipo varchar(191), obrigatório com índice, que identifica o tipo de evento sendo registrado
- PUE-CP-EV-002: O campo key da tabela pulse_entries é do tipo mediumtext, obrigatório, que armazena a chave identificadora única do evento
- PUE-CP-EV-003: O campo key_hash da tabela pulse_entries é do tipo binary(16), gerado virtualmente como MD5 de key, que otimiza índices e comparações

### Valor (CP-VL)

- PUE-CP-VL-001: O campo value da tabela pulse_entries é do tipo bigint, opcional, que armazena o valor numérico associado ao evento

## Relacionamentos

- PUE-RL-001: A tabela pulse_entries fornece dados brutos que são agregados em pulse_aggregates
- PUE-RL-002: A tabela pulse_entries se relaciona logicamente com pulse_values para armazenamento de valores adicionais
- PUE-RL-003: A tabela pulse_entries não possui chaves estrangeiras explícitas, sendo uma tabela de infraestrutura independente
- PUE-RL-004: A tabela pulse_entries é gerenciada automaticamente pelo sistema Laravel Pulse

## Valores possíveis

- PUE-VP-001: O campo type da tabela pulse_entries pode conter valores como: 'slow_query', 'exception', 'cache', 'queue', 'request', 'user_request', 'user_job', 'system', etc
- PUE-VP-002: O campo timestamp da tabela pulse_entries contém timestamps Unix (segundos desde epoch)
- PUE-VP-003: O campo key da tabela pulse_entries pode conter identificadores variados dependendo do tipo de evento
- PUE-VP-004: O campo key_hash da tabela pulse_entries é calculado automaticamente como MD5(key) em formato binário
- PUE-VP-005: O campo value da tabela pulse_entries pode conter valores como: tempo de execução (ms), tamanho de payload, contadores, IDs, etc

## Regras de Negócio

- PUE-RN-001: A tabela pulse_entries armazena eventos brutos em alta frequência para posterior agregação
- PUE-RN-002: Registros da tabela pulse_entries são criados automaticamente pelo Laravel Pulse durante captura de eventos
- PUE-RN-003: A tabela pulse_entries utiliza coluna gerada key_hash para otimizar índices sem armazenar hash redundante
- PUE-RN-004: A tabela pulse_entries possui índice composto otimizado (timestamp, type, key_hash, value) para consultas complexas
- PUE-RN-005: A tabela pulse_entries permite consultas eficientes por período temporal através do índice em timestamp
- PUE-RN-006: A tabela pulse_entries é parte da infraestrutura do Laravel Pulse e segue convenções do pacote
- PUE-RN-007: A tabela pulse_entries usa auto-increment com valor alto (47673526) indicando volume significativo de eventos
- PUE-RN-008: A tabela pulse_entries pode ter registros periodicamente removidos (pruning) para gerenciar tamanho da tabela
- PUE-RN-009: A tabela pulse_entries permite rastreamento detalhado de performance e comportamento da aplicação
- PUE-RN-010: A tabela pulse_entries é essencial para análise granular de eventos antes da agregação em métricas consolidadas
