---
entity: whatsapp_conversations
type:
  - entity
  - entidade
domain: comunicacao
table_name: whatsapp_conversations
related_to:
  - unidades
  - whatsapp_contacts
  - whatsapp_messages
tags:
  - whatsapp
  - conversas
  - mensageria
  - comunicacao
  - notificacoes
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table whatsapp_conversations

## Descrição Semântica

- WCV-DS-001: Definição de Tabela: A tabela whatsapp_conversations tem os campos id, tenant_id, wa_id, is_read, unread_messages, last_message_at, created_at, updated_at
- WCV-DS-002: Definição de Tabela: A tabela whatsapp_conversations é responsável por armazenar o estado de conversas do WhatsApp
- WCV-DS-003: Definição de Campo: O campo id da tabela whatsapp_conversations é a chave primária UUID
- WCV-DS-004: Definição de Tabela: A tabela whatsapp_conversations armazena dados sobre identificador WhatsApp, status de leitura, mensagens não lidas e timestamp da última mensagem
- WCV-DS-005: Definição de Tabela: A tabela whatsapp_conversations possui controles de auditoria via campos created_at e updated_at
- WCV-DS-006: Definição de Tabela: A tabela whatsapp_conversations garante unicidade através do campo id (chave primária)
- WCV-DS-007: Definição de Tabela: A tabela whatsapp_conversations suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- WCV-DS-008: Definição de Tabela: A tabela whatsapp_conversations rastreia status de leitura e contador de mensagens não lidas para notificações
- WCV-DS-009: Definição de Tabela: A tabela whatsapp_conversations armazena timestamp da última mensagem para ordenação e priorização

## Sinônimos

- WCV-SN-001: Definição de Sinônimos: A tabela whatsapp_conversations é sinônimo de: conversa whatsapp, conversas WhatsApp, threads de mensagens, chats ativos, diálogos
- WCV-SN-002: Definição de Sinônimos: O campo wa_id da tabela whatsapp_conversations é sinônimo de: WhatsApp ID, identificador do contato, ID da conversa
- WCV-SN-003: Definição de Sinônimos: O campo is_read da tabela whatsapp_conversations é sinônimo de: lido, status de leitura, marcado como lido
- WCV-SN-004: Definição de Sinônimos: O campo unread_messages da tabela whatsapp_conversations é sinônimo de: mensagens não lidas, contador de pendências, notificações pendentes
- WCV-SN-005: Definição de Sinônimos: O campo last_message_at da tabela whatsapp_conversations é sinônimo de: última mensagem, timestamp da última interação, data da última atividade

## Campos

### Identificação
- WCV-CP-ID-001: Definição de Campo: O campo id da tabela whatsapp_conversations é a chave primária do tipo char(36) UUID que identifica unicamente cada conversa
- WCV-CP-ID-002: Definição de Campo: O campo wa_id da tabela whatsapp_conversations é varchar(20) obrigatório que armazena o identificador único do contato no WhatsApp
- WCV-CP-ID-003: Definição de Campo: O campo tenant_id da tabela whatsapp_conversations é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)

### Operacional
- WCV-CP-OP-001: Definição de Campo: O campo is_read da tabela whatsapp_conversations é tinyint(1) obrigatório com valor padrão 1 que indica se a conversa foi marcada como lida
- WCV-CP-OP-002: Definição de Campo: O campo unread_messages da tabela whatsapp_conversations é int obrigatório com valor padrão 0 que conta mensagens não lidas na conversa
- WCV-CP-OP-003: Definição de Campo: O campo last_message_at da tabela whatsapp_conversations é timestamp opcional que registra quando a última mensagem foi recebida/enviada

### Sistema
- WCV-CP-SY-001: Definição de Campo: O campo tenant_id da tabela whatsapp_conversations é a referência à unidade para isolamento multi-tenant
- WCV-CP-SY-002: Definição de Campo: O campo created_at da tabela whatsapp_conversations é timestamp opcional que registra quando a conversa foi iniciada
- WCV-CP-SY-003: Definição de Campo: O campo updated_at da tabela whatsapp_conversations é timestamp opcional que registra a última atualização da conversa

## Relacionamentos

- WCV-RL-001: Definição de Relacionamento: A tabela whatsapp_conversations se relaciona com a tabela unidades através do campo tenant_id para isolamento multi-tenant
- WCV-RL-002: Definição de Relacionamento: A tabela whatsapp_conversations se relaciona implicitamente com a tabela whatsapp_contacts através do campo wa_id
- WCV-RL-003: Definição de Relacionamento: A tabela whatsapp_conversations é referenciada implicitamente por a tabela whatsapp_messages para agrupar mensagens por conversa
- WCV-RL-004: Definição de Relacionamento: A tabela whatsapp_conversations possui índice whatsapp_conversations_tenant_id_foreign para otimizar consultas por unidade

## Valores possíveis

- WCV-VP-001: Definição de Valores Possível: O campo wa_id da tabela whatsapp_conversations aceita até 20 caracteres sendo o identificador único do WhatsApp geralmente no formato: 5511987654321
- WCV-VP-002: Definição de Valores Possível: O campo is_read da tabela whatsapp_conversations pode ter os valores: 1 (conversa marcada como lida), 0 (conversa não lida com mensagens pendentes)
- WCV-VP-003: Definição de Valores Possível: O campo unread_messages da tabela whatsapp_conversations aceita valores inteiros não negativos indicando quantidade de mensagens não lidas (0 significa todas lidas)
- WCV-VP-004: Definição de Valores Possível: O campo last_message_at da tabela whatsapp_conversations armazena timestamp da última atividade na conversa para ordenação cronológica
