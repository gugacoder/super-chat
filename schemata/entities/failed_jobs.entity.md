---
entity: failed_jobs
type:
  - entity
  - entidade
table_name: failed_jobs
related_to:
  - jobs
domain: auditoria
tags:
  - sistema
  - queue
  - error_handling
  - monitoramento
  - logging
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table failed_jobs

## Descrição Semântica

- FJB-DS-001: A tabela failed_jobs é responsável por armazenar registros de jobs/tarefas assíncronas que falharam durante processamento
- FJB-DS-002: A tabela failed_jobs possui chave primária auto-incremental bigint unsigned representada pelo campo id
- FJB-DS-003: A tabela failed_jobs armazena informações completas sobre falhas incluindo payload do job, exceção gerada, fila de origem e timestamp da falha
- FJB-DS-004: A tabela failed_jobs possui campo failed_at com padrão CURRENT_TIMESTAMP para registro automático do momento da falha
- FJB-DS-005: A tabela failed_jobs garante unicidade através do campo uuid evitando duplicação de registros de falhas
- FJB-DS-006: A tabela failed_jobs é uma tabela de sistema padrão do Laravel para gerenciamento de filas de processamento assíncrono **[AUDIT]**
- FJB-DS-007: A tabela failed_jobs não possui campo tenant_id sendo compartilhada globalmente para monitoramento de falhas do sistema
- FJB-DS-008: A tabela failed_jobs permite análise e retry de jobs que falharam durante processamento

## Sinônimos

- FJB-SN-001: A tabela failed_jobs é sinônimo de: job falho, jobs falhos, tarefas falhas, jobs com erro, fila de falhas, registro de erros de processamento
- FJB-SN-002: O campo uuid da tabela failed_jobs é sinônimo de: identificador único universal, chave de rastreamento, job identifier
- FJB-SN-003: O campo connection da tabela failed_jobs é sinônimo de: conexão de fila, driver de queue, backend de processamento
- FJB-SN-004: O campo queue da tabela failed_jobs é sinônimo de: nome da fila, canal de processamento, categoria de job
- FJB-SN-005: O campo payload da tabela failed_jobs é sinônimo de: dados do job, carga útil, parâmetros da tarefa
- FJB-SN-006: O campo exception da tabela failed_jobs é sinônimo de: erro, exceção, stack trace, mensagem de falha

## Campos

### Identificação

- FJB-CP-ID-001: O campo id da tabela failed_jobs é a chave primária bigint unsigned auto-incremental que identifica unicamente cada registro de falha
- FJB-CP-ID-002: O campo uuid da tabela failed_jobs é varchar(191) obrigatório e único que armazena o identificador universal único do job que falhou

### Operacional

- FJB-CP-OP-001: O campo connection da tabela failed_jobs é text obrigatório que armazena o nome da conexão de fila utilizada (database, redis, sync, etc)
- FJB-CP-OP-002: O campo queue da tabela failed_jobs é text obrigatório que armazena o nome da fila onde o job estava sendo processado
- FJB-CP-OP-003: O campo payload da tabela failed_jobs é longtext obrigatório que armazena o payload serializado completo do job incluindo classe, método e parâmetros
- FJB-CP-OP-004: O campo exception da tabela failed_jobs é longtext obrigatório que armazena a exceção completa incluindo mensagem de erro e stack trace
- FJB-CP-OP-005: O campo failed_at da tabela failed_jobs é timestamp obrigatório com padrão CURRENT_TIMESTAMP que registra exatamente quando o job falhou

## Relacionamentos

- FJB-RL-001: A tabela failed_jobs possui índice failed_jobs_uuid_unique garantindo unicidade do identificador UUID
- FJB-RL-002: A tabela failed_jobs relaciona-se conceitualmente com jobs (tabela de jobs pendentes) armazenando jobs que falharam após tentativas de processamento
- FJB-RL-003: A tabela failed_jobs não possui chaves estrangeiras formais sendo uma tabela de log independente

## Valores possíveis

- FJB-VP-001: O campo connection da tabela failed_jobs pode ter valores como: "database", "redis", "sync", "sqs", "beanstalkd"
- FJB-VP-002: O campo queue da tabela failed_jobs pode ter valores como: "default", "emails", "notifications", "reports", "high-priority", "low-priority"
- FJB-VP-003: O campo payload da tabela failed_jobs contém JSON serializado com estrutura: {"displayName", "job", "maxTries", "timeout", "data"}
- FJB-VP-004: O campo exception da tabela failed_jobs contém texto completo da exceção PHP incluindo classe, mensagem, arquivo, linha e stack trace

## Regras de Negócio

- FJB-RN-001: A tabela failed_jobs é parte do sistema de filas do Laravel para processamento assíncrono de tarefas
- FJB-RN-002: A tabela failed_jobs armazena jobs que falharam após esgotarem todas as tentativas de retry configuradas
- FJB-RN-003: A tabela failed_jobs permite análise posterior de falhas para debugging e correção de problemas
- FJB-RN-004: A tabela failed_jobs suporta re-processamento manual de jobs através do comando "queue:retry"
- FJB-RN-005: A tabela failed_jobs deve ser monitorada regularmente para identificar problemas recorrentes no sistema
- FJB-RN-006: A tabela failed_jobs pode crescer indefinidamente devendo ter política de limpeza/arquivamento de registros antigos
- FJB-RN-007: A tabela failed_jobs armazena payload completo permitindo recriação exata do job para retry
- FJB-RN-008: A tabela failed_jobs é fundamental para observabilidade e manutenção da saúde do sistema de processamento assíncrono
