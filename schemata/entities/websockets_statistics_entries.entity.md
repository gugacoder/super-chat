---
entity: websockets_statistics_entries
type:
  - entity
  - entidade
domain: infraestrutura
table_name: websockets_statistics_entries
related_to: []
tags:
  - websockets
  - estatisticas
  - monitoramento
  - metricas
  - tempo_real
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table websockets_statistics_entries

## Descrição Semântica

- WSE-DS-001: Definição de Tabela: A tabela websockets_statistics_entries tem os campos id, app_id, peak_connections_count, websocket_messages_count, api_messages_count, created_at, updated_at
- WSE-DS-002: Definição de Tabela: A tabela websockets_statistics_entries é responsável por armazenar estatísticas de uso de conexões WebSocket
- WSE-DS-003: Definição de Campo: O campo id da tabela websockets_statistics_entries é a chave primária auto-incrementável
- WSE-DS-004: Definição de Tabela: A tabela websockets_statistics_entries armazena dados sobre aplicação, pico de conexões simultâneas, quantidade de mensagens WebSocket e mensagens via API
- WSE-DS-005: Definição de Tabela: A tabela websockets_statistics_entries possui controles de auditoria via campos created_at e updated_at
- WSE-DS-006: Definição de Tabela: A tabela websockets_statistics_entries garante unicidade através do campo id (chave primária auto-incrementável)
- WSE-DS-007: Definição de Tabela: A tabela websockets_statistics_entries não possui suporte a multi-tenancy
- WSE-DS-008: Definição de Tabela: A tabela websockets_statistics_entries é utilizada por bibliotecas de WebSocket (como Laravel WebSockets) para monitoramento
- WSE-DS-009: Definição de Tabela: A tabela websockets_statistics_entries permite rastreamento de métricas de performance de conexões em tempo real

## Sinônimos

- WSE-SN-001: Definição de Sinônimos: A tabela websockets_statistics_entries é sinônimo de: entrada de estatísticas de websockets, entradas de estatísticas de websockets, estatísticas de WebSocket, métricas de conexão real-time, monitoramento de canais
- WSE-SN-002: Definição de Sinônimos: O campo app_id da tabela websockets_statistics_entries é sinônimo de: identificador da aplicação, ID do app WebSocket
- WSE-SN-003: Definição de Sinônimos: O campo peak_connections_count da tabela websockets_statistics_entries é sinônimo de: pico de conexões, máximo de conexões simultâneas, conexões no pico
- WSE-SN-004: Definição de Sinônimos: O campo websocket_messages_count da tabela websockets_statistics_entries é sinônimo de: total de mensagens WebSocket, quantidade de mensagens real-time
- WSE-SN-005: Definição de Sinônimos: O campo api_messages_count da tabela websockets_statistics_entries é sinônimo de: mensagens via API, broadcast via API

## Campos

### Identificação
- WSE-CP-ID-001: Definição de Campo: O campo id da tabela websockets_statistics_entries é a chave primária do tipo int unsigned auto_increment que identifica unicamente cada entrada estatística
- WSE-CP-ID-002: Definição de Campo: O campo app_id da tabela websockets_statistics_entries é varchar(191) obrigatório que identifica a aplicação WebSocket

### Outros
- WSE-CP-OT-001: Definição de Campo: O campo peak_connections_count da tabela websockets_statistics_entries é int obrigatório que registra o pico de conexões simultâneas
- WSE-CP-OT-002: Definição de Campo: O campo websocket_messages_count da tabela websockets_statistics_entries é int obrigatório que conta mensagens enviadas via WebSocket
- WSE-CP-OT-003: Definição de Campo: O campo api_messages_count da tabela websockets_statistics_entries é int obrigatório que conta mensagens enviadas via API

### Sistema
- WSE-CP-SY-001: Definição de Campo: O campo created_at da tabela websockets_statistics_entries é timestamp opcional que registra quando a estatística foi criada
- WSE-CP-SY-002: Definição de Campo: O campo updated_at da tabela websockets_statistics_entries é timestamp opcional que registra a última atualização da estatística

## Relacionamentos

- WSE-RL-001: Definição de Relacionamento: A tabela websockets_statistics_entries não possui relacionamentos com outras tabelas do sistema sendo uma tabela de infraestrutura independente

## Valores possíveis

- WSE-VP-001: Definição de Valores Possível: O campo app_id da tabela websockets_statistics_entries aceita até 191 caracteres com identificadores como: main-app, dashboard, notifications
- WSE-VP-002: Definição de Valores Possível: O campo peak_connections_count da tabela websockets_statistics_entries aceita valores inteiros não negativos indicando quantidade máxima de conexões simultâneas
- WSE-VP-003: Definição de Valores Possível: O campo websocket_messages_count da tabela websockets_statistics_entries aceita valores inteiros não negativos contando mensagens em tempo real
- WSE-VP-004: Definição de Valores Possível: O campo api_messages_count da tabela websockets_statistics_entries aceita valores inteiros não negativos contando mensagens via broadcast API
