---
entity: whatsapp_webhooks
type:
  - entity
  - entidade
domain: integracao
table_name: whatsapp_webhooks
related_to:
  - whatsapp_messages
  - whatsapp_contacts
tags:
  - whatsapp
  - webhook
  - integracao
  - api
  - log
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table whatsapp_webhooks

## Descrição Semântica

- WWH-DS-001: Definição de Tabela: A tabela whatsapp_webhooks tem os campos id, method, status, response, wa_id, wamid, type, tipo, text, nick_name, profile_name, display_phone, phone_number, created_at, updated_at
- WWH-DS-002: Definição de Tabela: A tabela whatsapp_webhooks é responsável por armazenar logs de chamadas webhook recebidas da API do WhatsApp Business
- WWH-DS-003: Definição de Campo: O campo id da tabela whatsapp_webhooks é a chave primária UUID
- WWH-DS-004: Definição de Tabela: A tabela whatsapp_webhooks armazena dados sobre método HTTP, status, resposta e payload dos webhooks
- WWH-DS-005: Definição de Tabela: A tabela whatsapp_webhooks possui controles de auditoria via campos created_at e updated_at
- WWH-DS-006: Definição de Tabela: A tabela whatsapp_webhooks garante unicidade através do campo id (chave primária)
- WWH-DS-007: Definição de Tabela: A tabela whatsapp_webhooks funciona como log de auditoria para depuração e rastreamento de integrações
- WWH-DS-008: Definição de Tabela: A tabela whatsapp_webhooks armazena informações de perfil e identificadores do WhatsApp
- WWH-DS-009: Definição de Tabela: A tabela whatsapp_webhooks permite análise de eventos recebidos da API do WhatsApp
- WWH-DS-010: Definição de Tabela: A tabela whatsapp_webhooks complementa whatsapp_messages armazenando eventos e metadados da API

## Sinônimos

- WWH-SN-001: Definição de Sinônimos: A tabela whatsapp_webhooks é sinônimo de: webhook whatsapp, webhooks whatsapp, logs de webhook WhatsApp, callbacks do WhatsApp, eventos da API WhatsApp
- WWH-SN-002: Definição de Sinônimos: O campo method da tabela whatsapp_webhooks é sinônimo de: método HTTP, verbo HTTP, tipo de requisição
- WWH-SN-003: Definição de Sinônimos: O campo wamid da tabela whatsapp_webhooks é sinônimo de: WhatsApp Message ID, ID da mensagem, identificador de mensagem
- WWH-SN-004: Definição de Sinônimos: O campo wa_id da tabela whatsapp_webhooks é sinônimo de: WhatsApp ID, identificador do usuário, número WhatsApp
- WWH-SN-005: Definição de Sinônimos: O campo profile_name da tabela whatsapp_webhooks é sinônimo de: nome do perfil, nome do contato, display name

## Campos

### Identificação
- WWH-CP-ID-001: Definição de Campo: O campo id da tabela whatsapp_webhooks é a chave primária do tipo char(36) UUID que identifica unicamente cada registro de webhook
- WWH-CP-ID-002: Definição de Campo: O campo wa_id da tabela whatsapp_webhooks é varchar(191) opcional que armazena o WhatsApp ID do usuário relacionado
- WWH-CP-ID-003: Definição de Campo: O campo wamid da tabela whatsapp_webhooks é varchar(191) opcional que armazena o ID único da mensagem fornecido pelo WhatsApp

### HTTP
- WWH-CP-HT-001: Definição de Campo: O campo method da tabela whatsapp_webhooks é varchar(191) opcional que armazena o método HTTP da requisição (GET, POST, etc)
- WWH-CP-HT-002: Definição de Campo: O campo status da tabela whatsapp_webhooks é varchar(191) opcional que armazena o código de status da resposta HTTP
- WWH-CP-HT-003: Definição de Campo: O campo response da tabela whatsapp_webhooks é text opcional que armazena o corpo completo da resposta ou payload do webhook

### Webhook
- WWH-CP-WH-001: Definição de Campo: O campo type da tabela whatsapp_webhooks é varchar(191) opcional que indica o tipo de evento do webhook
- WWH-CP-WH-002: Definição de Campo: O campo tipo da tabela whatsapp_webhooks é varchar(191) opcional que armazena tipo adicional ou categoria do evento
- WWH-CP-WH-003: Definição de Campo: O campo text da tabela whatsapp_webhooks é text opcional que armazena o conteúdo textual da mensagem recebida

### Perfil
- WWH-CP-PF-001: Definição de Campo: O campo nick_name da tabela whatsapp_webhooks é varchar(191) opcional que armazena o apelido ou nome de usuário
- WWH-CP-PF-002: Definição de Campo: O campo profile_name da tabela whatsapp_webhooks é varchar(191) opcional que armazena o nome do perfil do WhatsApp
- WWH-CP-PF-003: Definição de Campo: O campo display_phone da tabela whatsapp_webhooks é varchar(191) opcional que armazena o número de telefone formatado para exibição
- WWH-CP-PF-004: Definição de Campo: O campo phone_number da tabela whatsapp_webhooks é varchar(191) opcional que armazena o número de telefone completo

### Sistema
- WWH-CP-SY-001: Definição de Campo: O campo created_at da tabela whatsapp_webhooks é timestamp opcional que registra a data e hora de criação do registro
- WWH-CP-SY-002: Definição de Campo: O campo updated_at da tabela whatsapp_webhooks é timestamp opcional que registra a data e hora da última atualização

## Relacionamentos

- WWH-RL-001: Definição de Relacionamento: A tabela whatsapp_webhooks se relaciona logicamente com a tabela whatsapp_messages através do campo wamid
- WWH-RL-002: Definição de Relacionamento: A tabela whatsapp_webhooks se relaciona logicamente com a tabela whatsapp_contacts através do campo wa_id
- WWH-RL-003: Definição de Relacionamento: A tabela whatsapp_webhooks não possui chaves estrangeiras explícitas sendo uma tabela de log independente

## Valores possíveis

- WWH-VP-001: Definição de Valores Possível: O campo method da tabela whatsapp_webhooks pode conter valores como: GET, POST, PUT, DELETE
- WWH-VP-002: Definição de Valores Possível: O campo status da tabela whatsapp_webhooks pode conter códigos HTTP como: 200, 201, 400, 401, 500
- WWH-VP-003: Definição de Valores Possível: O campo type da tabela whatsapp_webhooks pode conter valores como: message, status, notification, account_update
- WWH-VP-004: Definição de Valores Possível: O campo response da tabela whatsapp_webhooks tipicamente contém JSON com payload completo do webhook
- WWH-VP-005: Definição de Valores Possível: A tabela whatsapp_webhooks possui todos os campos opcionais exceto id permitindo flexibilidade no registro de diferentes tipos de webhooks
