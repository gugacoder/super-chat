---
entity: jobs
type:
  - entity
  - entidade
domain: sistema
table_name: jobs
related_to:
  - failed_jobs
tags:
  - job
  - fila
  - queue
  - processamento
  - assincrono
  - laravel
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table jobs

## Descrição Semântica

- JOB-DS-001: Definição de Tabela: A tabela jobs é responsável por armazenar tarefas assíncronas pendentes de processamento no sistema de filas
- JOB-DS-003: Definição de Tabela: A tabela jobs possui chave primária auto-incremental representada pelo campo id
- JOB-DS-004: Definição de Tabela: A tabela jobs armazena dados sobre filas, payloads, tentativas de execução e timestamps de disponibilidade
- JOB-DS-005: Definição de Tabela: A tabela jobs possui índice no campo queue para otimizar busca de tarefas por fila
- JOB-DS-006: Definição de Tabela: A tabela jobs garante unicidade através do campo id (chave primária auto-incremental)
- JOB-DS-007: Definição de Tabela: A tabela jobs é uma tabela de infraestrutura do Laravel para gerenciamento de filas de processamento
- JOB-DS-008: Definição de Tabela: A tabela jobs permite execução assíncrona de tarefas com controle de tentativas e agendamento
- JOB-DS-009: Definição de Tabela: A tabela jobs utiliza timestamps Unix (int unsigned) para campos temporais
- JOB-DS-010: Definição de Tabela: A tabela jobs armazena apenas jobs pendentes ou em processamento sendo removida após conclusão

- JOB-DS-011: Definição de Tabela: A tabela jobs armazena apenas jobs pendentes ou em processamento sendo jobs concluídos removidos automaticamente
- JOB-DS-012: Definição de Tabela: A tabela jobs move registros com attempts maior ou igual ao limite máximo para failed_jobs
- JOB-DS-013: Definição de Tabela: A tabela jobs utiliza índice em queue para otimizar busca de próximos jobs a processar
- JOB-DS-014: Definição de Tabela: A tabela jobs permite agendamento através do campo available_at para execução futura de jobs
- JOB-DS-015: Definição de Tabela: A tabela jobs implementa controle de concorrência através do campo reserved_at evitando processamento duplicado
- JOB-DS-016: Definição de Tabela: A tabela jobs é processada por workers do Laravel que consomem jobs da fila conforme disponibilidade
- JOB-DS-016: Definição de Tabela: A tabela jobs permite priorização através de diferentes nomes de filas processadas em ordem específica
- JOB-DS-017: Definição de Tabela: A tabela jobs não implementa soft delete com registros removidos após processamento bem-sucedido
- JOB-DS-018: Definição de Tabela: A tabela jobs é parte da infraestrutura do Laravel Queue seguindo convenções do framework

## Sinônimos

- JOB-SN-001: Definição de Sinônimos: A tabela jobs é sinônimo de: job, fila de tarefas, queue de processamento, jobs pendentes, tarefas assíncronas
- JOB-SN-002: Definição de Sinônimos: O campo queue da tabela jobs é sinônimo de: nome da fila, canal de processamento, tipo de job
- JOB-SN-003: Definição de Sinônimos: O campo payload da tabela jobs é sinônimo de: dados do job, conteúdo da tarefa, informações de processamento
- JOB-SN-004: Definição de Sinônimos: O campo attempts da tabela jobs é sinônimo de: tentativas de execução, retry count, contador de tentativas
- JOB-SN-005: Definição de Sinônimos: O campo reserved_at da tabela jobs é sinônimo de: momento de reserva, timestamp de alocação, quando foi alocado
- JOB-SN-006: Definição de Sinônimos: O campo available_at da tabela jobs é sinônimo de: momento de disponibilidade, timestamp de execução, quando pode executar

## Campos

### Identificação
- JOB-CP-ID-001: O campo id da tabela jobs é a chave primária do tipo bigint unsigned auto-incremental que identifica unicamente cada job

### Fila
- JOB-CP-QU-001: O campo queue da tabela jobs é varchar(191) obrigatório com índice que identifica a fila à qual o job pertence
- JOB-CP-QU-002: O campo payload da tabela jobs é longtext obrigatório que armazena o conteúdo serializado do job em formato JSON

### Controle
- JOB-CP-CT-001: O campo attempts da tabela jobs é tinyint unsigned obrigatório com valor padrão 0 que registra o número de tentativas de execução
- JOB-CP-CT-002: O campo reserved_at da tabela jobs é int unsigned opcional que registra o timestamp Unix quando o job foi reservado para processamento
- JOB-CP-CT-003: O campo available_at da tabela jobs é int unsigned obrigatório que registra o timestamp Unix quando o job estará disponível para execução
- JOB-CP-CT-004: O campo created_at da tabela jobs é int unsigned obrigatório que registra o timestamp Unix de criação do job

## Relacionamentos

- JOB-RL-001: Definição de Relacionamento: A tabela jobs se relaciona logicamente com failed_jobs quando um job falha após múltiplas tentativas
- JOB-RL-002: Definição de Relacionamento: A tabela jobs não possui chaves estrangeiras explícitas sendo uma tabela de infraestrutura independente
- JOB-RL-003: Definição de Relacionamento: A tabela jobs é gerenciada automaticamente pelo sistema de filas do Laravel

## Valores possíveis

- JOB-VP-001: Definição de Valores Possível: O campo queue da tabela jobs pode conter valores como: default, emails, notifications, reports, high-priority
- JOB-VP-002: Definição de Valores Possível: O campo attempts da tabela jobs inicia em 0 e é incrementado a cada tentativa de execução
- JOB-VP-003: Definição de Valores Possível: O campo payload da tabela jobs contém JSON serializado com estrutura Laravel definindo o job a executar
- JOB-VP-004: Definição de Valores Possível: A tabela jobs utiliza timestamps Unix (segundos desde epoch) nos campos reserved_at, available_at e created_at
- JOB-VP-005: Definição de Valores Possível: O campo reserved_at da tabela jobs é NULL quando o job está disponível e possui valor quando está sendo processado


