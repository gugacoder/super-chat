---
entity: mensagens_enviadas_propostas
type:
  - entity
  - entidade
table_name: mensagens_enviadas_propostas
related_to:
  - propostas
  - unidades
  - templates_mensagens_propostas
domain: comercial
tags:
  - comercial
  - propostas
  - mensagens
  - comunicacao
  - templates
  - auditoria
  - multi_tenancy
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table mensagens_enviadas_propostas

## Descrição Semântica

- MEP-DS-001: Definição de Tabela: A tabela mensagens_enviadas_propostas tem os campos id, proposta_id, tenant_id, template_key, enviado_em, created_at, updated_at
- MEP-DS-002: Definição de Tabela: A tabela mensagens_enviadas_propostas é responsável por registrar histórico de mensagens automáticas enviadas relacionadas a propostas
- MEP-DS-003: Definição de Tabela: A tabela mensagens_enviadas_propostas possui chave primária UUID representada pelo campo id
- MEP-DS-004: Definição de Tabela: A tabela mensagens_enviadas_propostas armazena dados sobre proposta, template utilizado, data de envio e unidade
- MEP-DS-005: Definição de Tabela: A tabela mensagens_enviadas_propostas possui controles de auditoria via campos created_at e updated_at
- MEP-DS-006: Definição de Tabela: A tabela mensagens_enviadas_propostas garante unicidade através da combinação de proposta_id e template_key
- MEP-DS-007: Definição de Tabela: A tabela mensagens_enviadas_propostas suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- MEP-DS-008: Definição de Tabela: A tabela mensagens_enviadas_propostas mantém informações para evitar envios duplicados de mensagens
- MEP-DS-009: Definição de Tabela: A tabela mensagens_enviadas_propostas permite rastrear quando cada tipo de mensagem foi enviado para cada proposta
- MEP-DS-010: Definição de Tabela: A tabela mensagens_enviadas_propostas implementa auditoria completa de comunicações automáticas do sistema comercial
- MEP-DS-011: Definição de Tabela: A tabela mensagens_enviadas_propostas previne envios duplicados através da constraint UNIQUE em (proposta_id, template_key)
- MEP-DS-012: Definição de Tabela: A tabela mensagens_enviadas_propostas possui DELETE CASCADE no relacionamento com propostas, removendo registros quando a proposta é excluída
- MEP-DS-013: Definição de Tabela: A tabela mensagens_enviadas_propostas é fundamental para auditoria de comunicações relacionadas a propostas

## Sinônimos

- MEP-SN-001: Definição de Sinônimos: A tabela mensagens_enviadas_propostas é sinônimo de: mensagem enviada de proposta, mensagens enviadas de propostas, histórico de envios, log de mensagens, registro de comunicações, auditoria de mensagens
- MEP-SN-002: Definição de Sinônimos: O campo proposta_id da tabela mensagens_enviadas_propostas é sinônimo de: identificador da proposta, referência à proposta, ID da proposta
- MEP-SN-003: Definição de Sinônimos: O campo template_key da tabela mensagens_enviadas_propostas é sinônimo de: chave do template, identificador do modelo, código do template
- MEP-SN-004: Definição de Sinônimos: O campo enviado_em da tabela mensagens_enviadas_propostas é sinônimo de: data de envio, timestamp de envio, momento do envio

## Campos

### Identificação
- MEP-CP-ID-001: Definição de Campo: O campo id da tabela mensagens_enviadas_propostas é a chave primária UUID do tipo char(36)
- MEP-CP-ID-002: Definição de Campo: O campo proposta_id da tabela mensagens_enviadas_propostas é uma chave estrangeira UUID obrigatória do tipo char(36) que referencia a tabela propostas
- MEP-CP-ID-003: Definição de Campo: O campo tenant_id da tabela mensagens_enviadas_propostas é uma chave estrangeira do tipo bigint unsigned que referencia a tabela unidades **[MULTI-TENANCY]**

### Operacional
- MEP-CP-OP-001: Definição de Campo: O campo template_key da tabela mensagens_enviadas_propostas é um campo varchar(191) obrigatório que identifica o template de mensagem utilizado
- MEP-CP-OP-002: Definição de Campo: O campo enviado_em da tabela mensagens_enviadas_propostas é um timestamp obrigatório que registra quando a mensagem foi enviada

### Sistema
- MEP-CP-SY-001: Definição de Campo: O campo created_at da tabela mensagens_enviadas_propostas é um timestamp que registra a data e hora de criação do registro
- MEP-CP-SY-002: Definição de Campo: O campo updated_at da tabela mensagens_enviadas_propostas é um timestamp que registra a data e hora da última atualização

## Relacionamentos

- MEP-RL-001: Definição de Relacionamento: A tabela mensagens_enviadas_propostas se relaciona com propostas através do campo proposta_id com DELETE CASCADE
- MEP-RL-002: Definição de Relacionamento: A tabela mensagens_enviadas_propostas se relaciona com unidades através do campo tenant_id
- MEP-RL-003: Definição de Relacionamento: A tabela mensagens_enviadas_propostas referencia templates_mensagens_propostas através do campo template_key
- MEP-RL-004: Definição de Relacionamento: A tabela mensagens_enviadas_propostas possui índice composto em (proposta_id, template_key) para otimizar consultas

## Valores possíveis

- MEP-VP-001: Definição de Valores Possível: O campo template_key da tabela mensagens_enviadas_propostas pode conter valores como: "proposta_criada", "proposta_aprovada", "proposta_rejeitada", "lembrete_pendencia", "solicitacao_documentos", etc.
