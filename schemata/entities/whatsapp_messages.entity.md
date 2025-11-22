---
entity: whatsapp_messages
type:
  - entity
  - entidade
domain: comunicacao
table_name: whatsapp_messages
related_to:
  - whatsapp_contacts
  - whatsapp_conversations
  - unidades
tags:
  - whatsapp
  - mensagem
  - chat
  - comunicacao
  - multi_tenancy
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table whatsapp_messages

## Descrição Semântica

- WMS-DS-001: Definição de Tabela: A tabela whatsapp_messages tem os campos id, message_id, tenant_id, wa_id, conversation_id, sender_contact_id, receiver_contact_id, user_name, phone_number, message_text, message_type, direction, status, reply_to_message_id, filename, is_template, template_name, template_header, template_body, template_footer, error_code, error_message, sent_at, received_at, created_at, updated_at
- WMS-DS-002: Definição de Tabela: A tabela whatsapp_messages é responsável por armazenar todas as mensagens trocadas através do WhatsApp Business API
- WMS-DS-003: Definição de Campo: O campo id da tabela whatsapp_messages é a chave primária UUID
- WMS-DS-004: Definição de Tabela: A tabela whatsapp_messages armazena dados sobre conteúdo, tipo, direção, status, templates e metadados de mensagens
- WMS-DS-005: Definição de Tabela: A tabela whatsapp_messages possui controles de auditoria via campos created_at e updated_at
- WMS-DS-006: Definição de Tabela: A tabela whatsapp_messages garante unicidade através do campo id (chave primária) e message_id (constraint unique)
- WMS-DS-007: Definição de Tabela: A tabela whatsapp_messages suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- WMS-DS-008: Definição de Tabela: A tabela whatsapp_messages implementa auto-referência para respostas através de reply_to_message_id
- WMS-DS-009: Definição de Tabela: A tabela whatsapp_messages suporta múltiplos tipos de mídia e mensagens interativas
- WMS-DS-010: Definição de Tabela: A tabela whatsapp_messages possui índices otimizados para consultas por wa_id e conversation_id

## Sinônimos

- WMS-SN-001: Definição de Sinônimos: A tabela whatsapp_messages é sinônimo de: mensagem whatsapp, mensagens WhatsApp, histórico de chat, conversações WhatsApp
- WMS-SN-002: Definição de Sinônimos: O campo message_id da tabela whatsapp_messages é sinônimo de: ID da mensagem, identificador do WhatsApp, wamid
- WMS-SN-003: Definição de Sinônimos: O campo wa_id da tabela whatsapp_messages é sinônimo de: WhatsApp ID, identificador do usuário, número WhatsApp
- WMS-SN-004: Definição de Sinônimos: O campo direction da tabela whatsapp_messages é sinônimo de: direção da mensagem, sent/received, entrada/saída
- WMS-SN-005: Definição de Sinônimos: O campo status da tabela whatsapp_messages é sinônimo de: estado da mensagem, status de entrega, confirmação
- WMS-SN-006: Definição de Sinônimos: O campo is_template da tabela whatsapp_messages é sinônimo de: mensagem de template, mensagem pré-aprovada, HSM

## Campos

### Identificação
- WMS-CP-ID-001: Definição de Campo: O campo id da tabela whatsapp_messages é a chave primária do tipo char(36) UUID que identifica unicamente cada mensagem internamente
- WMS-CP-ID-002: Definição de Campo: O campo message_id da tabela whatsapp_messages é varchar(191) opcional com constraint unique que armazena o ID único fornecido pelo WhatsApp
- WMS-CP-ID-003: Definição de Campo: O campo wa_id da tabela whatsapp_messages é varchar(20) obrigatório com índice que identifica o número WhatsApp do remetente ou destinatário
- WMS-CP-ID-004: Definição de Campo: O campo conversation_id da tabela whatsapp_messages é varchar(191) opcional com índice que agrupa mensagens da mesma conversação
- WMS-CP-ID-005: Definição de Campo: O campo sender_contact_id da tabela whatsapp_messages é char(36) UUID opcional que referencia o contato remetente
- WMS-CP-ID-006: Definição de Campo: O campo receiver_contact_id da tabela whatsapp_messages é char(36) UUID opcional que referencia o contato destinatário

### Dados Pessoais
- WMS-CP-PS-001: Definição de Campo: O campo user_name da tabela whatsapp_messages é varchar(191) opcional que armazena o nome do usuário no momento da mensagem

### Contato
- WMS-CP-CT-001: Definição de Campo: O campo phone_number da tabela whatsapp_messages é varchar(20) obrigatório que armazena o número de telefone completo

### Mensagem
- WMS-CP-MS-001: Definição de Campo: O campo message_text da tabela whatsapp_messages é text opcional que armazena o conteúdo textual da mensagem
- WMS-CP-MS-002: Definição de Campo: O campo message_type da tabela whatsapp_messages é enum opcional que define o tipo de conteúdo da mensagem
- WMS-CP-MS-003: Definição de Campo: O campo direction da tabela whatsapp_messages é enum(sent,received) obrigatório que indica se a mensagem foi enviada ou recebida
- WMS-CP-MS-004: Definição de Campo: O campo status da tabela whatsapp_messages é enum opcional que indica o estado de entrega da mensagem
- WMS-CP-MS-005: Definição de Campo: O campo reply_to_message_id da tabela whatsapp_messages é varchar(191) opcional que referencia a mensagem sendo respondida
- WMS-CP-MS-006: Definição de Campo: O campo filename da tabela whatsapp_messages é varchar(191) opcional que armazena o nome do arquivo de mídia anexado

### Template
- WMS-CP-TP-001: Definição de Campo: O campo is_template da tabela whatsapp_messages é tinyint(1) obrigatório com valor padrão 0 que indica se é uma mensagem de template
- WMS-CP-TP-002: Definição de Campo: O campo template_name da tabela whatsapp_messages é varchar(191) opcional que armazena o nome do template utilizado
- WMS-CP-TP-003: Definição de Campo: O campo template_header da tabela whatsapp_messages é varchar(191) opcional que armazena o cabeçalho do template
- WMS-CP-TP-004: Definição de Campo: O campo template_body da tabela whatsapp_messages é text opcional que armazena o corpo do template
- WMS-CP-TP-005: Definição de Campo: O campo template_footer da tabela whatsapp_messages é varchar(191) opcional que armazena o rodapé do template

### Erro
- WMS-CP-ER-001: Definição de Campo: O campo error_code da tabela whatsapp_messages é varchar(10) opcional que armazena o código de erro quando a mensagem falha
- WMS-CP-ER-002: Definição de Campo: O campo error_message da tabela whatsapp_messages é text opcional que armazena a descrição do erro

### Temporal
- WMS-CP-TM-001: Definição de Campo: O campo sent_at da tabela whatsapp_messages é timestamp opcional que registra o momento de envio da mensagem
- WMS-CP-TM-002: Definição de Campo: O campo received_at da tabela whatsapp_messages é timestamp opcional que registra o momento de recebimento da mensagem

### Sistema
- WMS-CP-SY-001: Definição de Campo: O campo tenant_id da tabela whatsapp_messages é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)
- WMS-CP-SY-002: Definição de Campo: O campo created_at da tabela whatsapp_messages é timestamp opcional que registra a data e hora de criação do registro
- WMS-CP-SY-003: Definição de Campo: O campo updated_at da tabela whatsapp_messages é timestamp opcional que registra a data e hora da última atualização

## Relacionamentos

- WMS-RL-001: Definição de Relacionamento: A tabela whatsapp_messages se relaciona com a tabela whatsapp_contacts através do campo sender_contact_id identificando o remetente
- WMS-RL-002: Definição de Relacionamento: A tabela whatsapp_messages se relaciona com a tabela whatsapp_contacts através do campo receiver_contact_id identificando o destinatário
- WMS-RL-003: Definição de Relacionamento: A tabela whatsapp_messages se relaciona com a tabela unidades através do campo tenant_id para isolamento multi-tenant
- WMS-RL-004: Definição de Relacionamento: A tabela whatsapp_messages se auto-relaciona através do campo reply_to_message_id para threading de conversas
- WMS-RL-005: Definição de Relacionamento: A tabela whatsapp_messages possui relacionamento N:1 com a tabela whatsapp_contacts para remetentes
- WMS-RL-006: Definição de Relacionamento: A tabela whatsapp_messages possui relacionamento N:1 com a tabela whatsapp_contacts para destinatários
- WMS-RL-007: Definição de Relacionamento: A tabela whatsapp_messages implementa exclusão em cascata quando contatos são removidos
- WMS-RL-008: Definição de Relacionamento: A tabela whatsapp_messages implementa SET NULL quando mensagem original de resposta é removida

## Valores possíveis

- WMS-VP-001: Definição de Valores Possível: O campo message_type da tabela whatsapp_messages pode ter os valores: text, image, video, audio, document, location, contacts, sticker, interactive, button
- WMS-VP-002: Definição de Valores Possível: O campo direction da tabela whatsapp_messages pode ter os valores: sent (enviada) ou received (recebida)
- WMS-VP-003: Definição de Valores Possível: O campo status da tabela whatsapp_messages pode ter os valores: pending, sent, delivered, read, failed
- WMS-VP-004: Definição de Valores Possível: O campo is_template da tabela whatsapp_messages pode ter os valores: 0 (mensagem normal) ou 1 (mensagem de template)
- WMS-VP-005: Definição de Valores Possível: O campo wa_id da tabela whatsapp_messages tipicamente contém números no formato internacional sem o símbolo +
