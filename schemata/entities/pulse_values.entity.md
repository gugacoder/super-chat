---
entity: pulse_values
type:
  - entity
  - entidade
table_name: pulse_values
related_to:
  - pulse_entries
  - pulse_aggregates
domain: monitoramento
tags:
  - pulse
  - laravel
  - monitoramento
  - metricas
  - valores
  - performance
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table pulse_values

## Descrição Semântica

- PUV-DS-001: A tabela pulse_values é responsável por armazenar valores textuais associados a métricas de monitoramento do Laravel Pulse
- PUV-DS-002: A tabela pulse_values possui chave primária auto-incremental representada pelo campo id
- PUV-DS-003: A tabela pulse_values armazena dados sobre timestamp, tipo de métrica, chave identificadora e valor textual
- PUV-DS-004: A tabela pulse_values possui índices para otimização de consultas por tempo e tipo
- PUV-DS-005: A tabela pulse_values garante unicidade através do campo id e constraint unique (type, key_hash)
- PUV-DS-006: A tabela pulse_values utiliza coluna gerada virtualmente (key_hash) para otimização de índices
- PUV-DS-007: A tabela pulse_values implementa constraint unique para garantir apenas um valor por tipo e chave
- PUV-DS-008: A tabela pulse_values armazena valores textuais complementares às métricas numéricas de pulse_entries
- PUV-DS-009: A tabela pulse_values é uma tabela de infraestrutura do Laravel Pulse para armazenar dados não numéricos

## Sinônimos

- PUV-SN-001: A tabela pulse_values é sinônimo de: valor de pulse, valores de pulse, valores do Pulse, dados textuais de monitoramento, valores não numéricos de métricas
- PUV-SN-002: O campo timestamp é sinônimo de: momento da atualização, data e hora, time Unix, época
- PUV-SN-003: O campo type é sinônimo de: tipo de dado, categoria de valor, tipo de métrica
- PUV-SN-004: O campo key é sinônimo de: chave identificadora, identificador único, nome da métrica
- PUV-SN-005: O campo value é sinônimo de: valor textual, dado armazenado, conteúdo da métrica

## Campos

### Identificação (CP-ID)

- PUV-CP-ID-001: O campo id da tabela pulse_values é do tipo bigint unsigned, chave primária auto-incremental, obrigatório, que identifica unicamente cada valor armazenado

### Temporal (CP-TM)

- PUV-CP-TM-001: O campo timestamp da tabela pulse_values é do tipo int unsigned, obrigatório com índice, que registra o timestamp Unix da última atualização do valor

### Métrica (CP-MT)

- PUV-CP-MT-001: O campo type da tabela pulse_values é do tipo varchar(191), obrigatório com índice e constraint unique, que identifica o tipo de valor sendo armazenado
- PUV-CP-MT-002: O campo key da tabela pulse_values é do tipo mediumtext, obrigatório, que armazena a chave identificadora única do valor
- PUV-CP-MT-003: O campo key_hash da tabela pulse_values é do tipo binary(16), gerado virtualmente como MD5 de key, que otimiza índices e constraint unique

### Valor (CP-VL)

- PUV-CP-VL-001: O campo value da tabela pulse_values é do tipo mediumtext, obrigatório, que armazena o valor textual associado à métrica

## Relacionamentos

- PUV-RL-001: A tabela pulse_values complementa pulse_entries armazenando valores textuais enquanto pulse_entries armazena valores numéricos
- PUV-RL-002: A tabela pulse_values se relaciona logicamente com pulse_aggregates para contexto de métricas
- PUV-RL-003: A tabela pulse_values não possui chaves estrangeiras explícitas, sendo uma tabela de infraestrutura independente
- PUV-RL-004: A tabela pulse_values é gerenciada automaticamente pelo sistema Laravel Pulse

## Valores possíveis

- PUV-VP-001: O campo type da tabela pulse_values pode conter valores como: 'slow_query', 'exception', 'cache', 'user', 'config', etc
- PUV-VP-002: O campo timestamp da tabela pulse_values contém timestamps Unix (segundos desde epoch)
- PUV-VP-003: O campo key da tabela pulse_values pode conter identificadores variados dependendo do tipo
- PUV-VP-004: O campo key_hash da tabela pulse_values é calculado automaticamente como MD5(key) em formato binário
- PUV-VP-005: O campo value da tabela pulse_values pode conter JSON, texto, queries SQL, stack traces, configurações, etc

## Regras de Negócio

- PUV-RN-001: A tabela pulse_values implementa constraint unique (type, key_hash) garantindo apenas um valor por tipo e chave
- PUV-RN-002: Registros da tabela pulse_values são criados ou atualizados automaticamente pelo Laravel Pulse
- PUV-RN-003: A tabela pulse_values utiliza coluna gerada key_hash para otimizar índices e constraint unique sem armazenar hash redundante
- PUV-RN-004: A tabela pulse_values armazena valores textuais que não cabem em campos numéricos de pulse_entries
- PUV-RN-005: A tabela pulse_values permite consultas eficientes por tipo através do índice dedicado
- PUV-RN-006: A tabela pulse_values é parte da infraestrutura do Laravel Pulse e segue convenções do pacote
- PUV-RN-007: A tabela pulse_values pode ter registros periodicamente removidos (pruning) para gerenciar tamanho
- PUV-RN-008: A tabela pulse_values é essencial para armazenar informações detalhadas como queries lentas, stack traces de exceções, etc
- PUV-RN-009: A tabela pulse_values permite debugging e análise detalhada de problemas de performance
- PUV-RN-010: A tabela pulse_values complementa o sistema de monitoramento armazenando contexto textual das métricas
