---
entity: messages
type:
  - entity
  - entidade
table_name: messages
related_to:
  - phone_numbers
domain: comunicacao
tags:
  - comunicacao
  - mensagens
  - whatsapp
  - chat
  - telefone
  - arquivos
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table messages

## Descrição Semântica

- MES-DS-001: Definição de Tabela: A tabela messages tem os campos id, sender_id, receiver_id, message_id, message, file_path, file_name, template, status, created_at, updated_at
- MES-DS-002: Definição de Tabela: A tabela messages é responsável por armazenar mensagens trocadas entre números de telefone no sistema
- MES-DS-003: Definição de Tabela: A tabela messages possui chave primária UUID representada pelo campo id
- MES-DS-004: Definição de Tabela: A tabela messages armazena dados sobre conteúdo da mensagem, remetente, destinatário, anexos e status de entrega
- MES-DS-005: Definição de Tabela: A tabela messages possui controles de auditoria via campos created_at e updated_at
- MES-DS-006: Definição de Tabela: A tabela messages garante unicidade através do campo id (chave primária)
- MES-DS-007: Definição de Tabela: A tabela messages mantém informações sobre mensagens de texto, arquivos anexados e templates utilizados
- MES-DS-008: Definição de Tabela: A tabela messages permite rastrear comunicações entre sistema e usuários através de telefone (WhatsApp ou SMS)
- MES-DS-009: Definição de Tabela: A tabela messages suporta envio de arquivos através dos campos file_path e file_name
- MES-DS-010: Definição de Tabela: A tabela messages não possui campo tenant_id sendo gerenciada através do relacionamento com phone_numbers
- MES-DS-011: Definição de Tabela: A tabela messages permite armazenar histórico completo de comunicações via telefone (WhatsApp/SMS)
- MES-DS-012: Definição de Tabela: A tabela messages não possui controles de soft delete
- MES-DS-013: Definição de Tabela: A tabela messages permite mensagens que contenham apenas arquivos através do campo message opcional
- MES-DS-014: Definição de Tabela: A tabela messages permite rastreamento de mensagens em provedores externos através do campo message_id (como WhatsApp Business API)
- MES-DS-015: Definição de Tabela: A tabela messages permite monitorar a entrega e leitura de mensagens através do campo status
- MES-DS-016: Definição de Tabela: A tabela messages suporta tanto mensagens manuais quanto automáticas através do campo template
- MES-DS-017: Definição de Tabela: A tabela messages pode operar de forma centralizada ou o multi-tenancy é gerenciado através dos phone_numbers devido à ausência de tenant_id

## Sinônimos

- MES-SN-001: Definição de Sinônimos: A tabela messages é sinônimo de: mensagem, mensagens, comunicações, conversas, histórico de mensagens
- MES-SN-002: Definição de Sinônimos: O campo message da tabela messages é sinônimo de: conteúdo, texto da mensagem, corpo da mensagem
- MES-SN-003: Definição de Sinônimos: O campo sender_id da tabela messages é sinônimo de: remetente, origem, quem enviou
- MES-SN-004: Definição de Sinônimos: O campo receiver_id da tabela messages é sinônimo de: destinatário, receptor, quem recebeu
- MES-SN-005: Definição de Sinônimos: O campo status da tabela messages é sinônimo de: estado da mensagem, situação de entrega, status de envio
- MES-SN-006: Definição de Sinônimos: O campo message_id da tabela messages é sinônimo de: identificador externo, ID da mensagem no provedor, referência externa

## Campos

### Identificação (CP-ID)

- MES-CP-ID-001: Definição de Campo: O campo id da tabela messages é a chave primária UUID do tipo char(36)
- MES-CP-ID-002: Definição de Campo: O campo sender_id da tabela messages é uma chave estrangeira UUID obrigatória do tipo char(36) que referencia a tabela phone_numbers
- MES-CP-ID-003: Definição de Campo: O campo receiver_id da tabela messages é uma chave estrangeira UUID obrigatória do tipo char(36) que referencia a tabela phone_numbers
- MES-CP-ID-004: Definição de Campo: O campo message_id da tabela messages é um campo varchar(191) opcional que armazena o identificador da mensagem no provedor externo

### Operacional (CP-OP)

- MES-CP-OP-001: Definição de Campo: O campo message da tabela messages é um campo varchar(191) opcional que armazena o conteúdo textual da mensagem
- MES-CP-OP-002: Definição de Campo: O campo file_path da tabela messages é um campo varchar(191) opcional que armazena o caminho do arquivo anexado
- MES-CP-OP-003: Definição de Campo: O campo file_name da tabela messages é um campo varchar(191) opcional que armazena o nome original do arquivo anexado
- MES-CP-OP-004: Definição de Campo: O campo template da tabela messages é um campo varchar(191) opcional que identifica o template utilizado para mensagens automáticas
- MES-CP-OP-005: Definição de Campo: O campo status da tabela messages é um campo varchar(191) opcional que indica o estado da mensagem

### Sistema (CP-SY)

- MES-CP-SY-001: Definição de Campo: O campo created_at da tabela messages é um timestamp que registra a data e hora de criação da mensagem
- MES-CP-SY-002: Definição de Campo: O campo updated_at da tabela messages é um timestamp que registra a data e hora da última atualização do registro

## Relacionamentos

- MES-RL-001: Definição de Relacionamento: A tabela messages se relaciona com phone_numbers através do campo sender_id
- MES-RL-002: Definição de Relacionamento: A tabela messages se relaciona com phone_numbers através do campo receiver_id
- MES-RL-003: Definição de Relacionamento: A tabela messages permite rastrear comunicações bidirecionais entre números de telefone cadastrados

## Valores possíveis

- MES-VP-001: Definição de Valores Possível: O campo status da tabela messages pode ter valores como: "pending" (pendente), "sent" (enviada), "delivered" (entregue), "read" (lida), "failed" (falhou)
- MES-VP-002: Definição de Valores Possível: O campo template da tabela messages pode referenciar templates como: "boas_vindas", "lembrete_escala", "confirmacao_agendamento", etc.
