---
entity: error_logs
type:
  - entity
  - entidade
table_name: error_logs
related_to:
  - funcionarios
  - unidades
domain: auditoria
tags:
  - sistema
  - logs
  - erros
  - auditoria
  - monitoramento
  - multi_tenancy
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table error_logs

## Descrição Semântica

- ERR-DS-001: A tabela error_logs é responsável por armazenar registros de erros ocorridos no sistema
- ERR-DS-002: A tabela error_logs possui chave primária UUID representada pelo campo id
- ERR-DS-003: A tabela error_logs armazena dados sobre mensagens de erro, módulo de origem, funcionário relacionado e unidade
- ERR-DS-004: A tabela error_logs possui controles de auditoria via campos created_at e updated_at
- ERR-DS-005: A tabela error_logs garante unicidade através do campo id
- ERR-DS-006: A tabela error_logs suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- ERR-DS-007: A tabela error_logs mantém informações operacionais para troubleshooting e monitoramento do sistema
- ERR-DS-008: A tabela error_logs permite rastrear erros por módulo, usuário e unidade para análise de problemas
- ERR-DS-009: A tabela error_logs facilita a identificação de padrões de falha e áreas críticas do sistema **[AUDIT]**

## Sinônimos

- ERR-SN-001: A tabela error_logs é sinônimo de: log de erro, logs de erro, registro de erros, log de falhas, histórico de exceções, auditoria de erros
- ERR-SN-002: O campo message da tabela error_logs é sinônimo de: mensagem de erro, descrição do erro, stack trace, detalhes da falha
- ERR-SN-003: O campo funcionario_id da tabela error_logs é sinônimo de: usuário relacionado, identificador do funcionário, ID do usuário que gerou o erro
- ERR-SN-004: O campo module da tabela error_logs é sinônimo de: módulo do sistema, componente, funcionalidade, área do sistema

## Campos

### Identificação

- ERR-CP-ID-001: O campo id da tabela error_logs é a chave primária char(36) UUID que identifica unicamente cada registro de erro
- ERR-CP-ID-002: O campo funcionario_id da tabela error_logs é chave estrangeira char(36) UUID opcional que referencia o funcionário em funcionarios(id)
- ERR-CP-ID-003: O campo tenant_id da tabela error_logs é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id) **[MULTI-TENANCY]**

### Operacional

- ERR-CP-OP-001: O campo message da tabela error_logs é text obrigatório que armazena a mensagem completa do erro ocorrido
- ERR-CP-OP-002: O campo module da tabela error_logs é varchar(191) obrigatório que identifica o módulo ou componente do sistema onde o erro ocorreu

### Sistema

- ERR-CP-SY-001: O campo created_at da tabela error_logs é timestamp opcional que registra a data e hora em que o erro ocorreu
- ERR-CP-SY-002: O campo updated_at da tabela error_logs é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- ERR-RL-001: A tabela error_logs se relaciona com funcionarios através do campo funcionario_id identificando o usuário que estava utilizando o sistema quando o erro ocorreu
- ERR-RL-002: A tabela error_logs se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- ERR-RL-003: A tabela error_logs permite rastrear qual funcionário estava utilizando o sistema quando o erro ocorreu facilitando o suporte técnico

## Valores possíveis

- ERR-VP-001: O campo module da tabela error_logs pode conter valores como: "Auth", "Dashboard", "Propostas", "Contratos", "Escalas", "Financeiro", "RH", "API", etc.
- ERR-VP-002: O campo message da tabela error_logs pode conter stack traces completos, mensagens de exceção, detalhes de validação ou qualquer texto descritivo do erro

## Regras de Negócio

- ERR-RN-001: A tabela error_logs permite monitorar e diagnosticar problemas no sistema de forma centralizada
- ERR-RN-002: A tabela error_logs exige que cada registro referencie uma unidade válida através do tenant_id
- ERR-RN-003: A tabela error_logs permite campo funcionario_id opcional para registrar erros que não estão associados a um usuário específico
- ERR-RN-004: A tabela error_logs facilita a análise de problemas recorrentes ao agrupar erros por módulo
- ERR-RN-005: A tabela error_logs suporta multi-tenancy permitindo isolar logs de erros por unidade
- ERR-RN-006: A tabela error_logs captura timestamps created_at para análise temporal de ocorrência de erros e identificação de padrões
- ERR-RN-007: A tabela error_logs é fundamental para gerar relatórios de qualidade e estabilidade do sistema
