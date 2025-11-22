---
entity: contacts
type:
  - entity
  - entidade
domain: comunicacao
table_name: contacts
related_to:
  - unidades
  - whatsapp_contacts
  - whatsapp_conversations
  - whatsapp_messages
tags:
  - contatos
  - whatsapp
  - comunicacao
  - telefonia
  - mensageria
  - integracao
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table contacts

## Descrição Semântica

- CNT-DS-001: Definição de Tabela: A tabela contacts tem os campos id, tenant_id, wa_id, phone_number, name, created_at, updated_at
- CNT-DS-002: Definição de Tabela: A tabela contacts é responsável por armazenar informações de contatos do WhatsApp para integração com sistema de mensageria
- CNT-DS-003: Definição de Tabela: A tabela contacts possui chave primária UUID representada pelo campo id
- CNT-DS-004: Definição de Tabela: A tabela contacts armazena dados sobre identificadores WhatsApp, números de telefone e nomes de contatos
- CNT-DS-005: Definição de Tabela: A tabela contacts possui controles de auditoria via campos created_at e updated_at
- CNT-DS-006: Definição de Tabela: A tabela contacts garante unicidade através do campo wa_id, evitando duplicação de contatos WhatsApp
- CNT-DS-007: Definição de Tabela: A tabela contacts suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CNT-DS-008: Definição de Tabela: A tabela contacts possui índice no campo phone_number para otimizar buscas por número de telefone
- CNT-DS-009: Definição de Tabela: A tabela contacts mantém informações operacionais para integração com API do WhatsApp Business
- CNT-DS-010: Definição de Tabela: A tabela contacts garante que cada wa_id seja único no sistema através da constraint unique, evitando duplicação de contatos WhatsApp
- CNT-DS-011: Definição de Tabela: A tabela contacts serve como registro central de contatos WhatsApp para integração com API do WhatsApp Business
- CNT-DS-012: Definição de Tabela: A tabela contacts atualmente não possui registros no sistema, indicando que pode estar em fase de implementação ou migração
- CNT-DS-013: Definição de Tabela: A tabela contacts possui estrutura mais simples que whatsapp_contacts, não incluindo campo de categoria, sugerindo uso para diferentes finalidades ou fases de integração
- CNT-DS-014: Definição de Tabela: A tabela contacts define que o wa_id é o identificador autoritativo fornecido pela plataforma WhatsApp e deve ser preservado exatamente como recebido da API **[PII]**
- CNT-DS-015: Definição de Campo: O campo phone_number da tabela contacts é varchar(191) obrigatório e indexado que armazena o número de telefone completo do contato incluindo código do país
- CNT-DS-016: Definição de Campo: O campo name da tabela contacts é varchar(191) opcional que armazena o nome ou identificação do contato

## Sinônimos

- CNT-SN-001: Definição de Sinônimos: A tabela contacts é sinônimo de: contato, contatos, contatos WhatsApp, agenda de contatos, registro de comunicação, catálogo de destinatários
- CNT-SN-002: Definição de Sinônimos: O campo wa_id da tabela contacts é sinônimo de: WhatsApp ID, identificador WhatsApp, WAID, ID do contato WhatsApp
- CNT-SN-003: Definição de Sinônimos: O campo phone_number da tabela contacts é sinônimo de: número de telefone, telefone celular, número de contato, linha telefônica
- CNT-SN-004: Definição de Sinônimos: O campo name da tabela contacts é sinônimo de: nome do contato, identificação, denominação, título do contato

## Campos

### Identificação

- CNT-CP-ID-001: Definição de Campo: O campo id da tabela contacts é a chave primária do tipo char(36) UUID que identifica unicamente cada contato
- CNT-CP-ID-002: Definição de Campo: O campo wa_id da tabela contacts é varchar(191) obrigatório e único que representa o identificador único do contato na plataforma WhatsApp
- CNT-CP-ID-003: Definição de Campo: O campo tenant_id da tabela contacts é chave estrangeira bigint unsigned obrigatória que identifica a unidade à qual o contato pertence

### Operacional

- CNT-CP-OP-001: Definição de Campo: O campo phone_number da tabela contacts é varchar(191) obrigatório e indexado que armazena o número de telefone completo do contato incluindo código do país
- CNT-CP-OP-002: Definição de Campo: O campo name da tabela contacts é varchar(191) opcional que armazena o nome ou identificação do contato

### Sistema

- CNT-CP-SY-001: Definição de Campo: O campo tenant_id da tabela contacts é a referência à unidade para isolamento multi-tenant **[MULTI-TENANCY]**
- CNT-CP-SY-002: Definição de Campo: O campo created_at da tabela contacts é timestamp opcional que registra a data e hora de criação do registro
- CNT-CP-SY-003: Definição de Campo: O campo updated_at da tabela contacts é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CNT-RL-001: Definição de Relacionamento: A tabela contacts se relaciona com unidades através do campo tenant_id estabelecendo uma relação N:1 onde múltiplos contatos podem pertencer a uma unidade
- CNT-RL-002: Definição de Relacionamento: A tabela contacts possui índice contacts_tenant_id_foreign para otimizar consultas por unidade
- CNT-RL-003: Definição de Relacionamento: A tabela contacts possui constraint contacts_tenant_id_foreign que garante a integridade referencial com a tabela unidades
- CNT-RL-004: Definição de Relacionamento: A tabela contacts possui unique key contacts_wa_id_unique que garante um único registro por WhatsApp ID no sistema
- CNT-RL-005: Definição de Relacionamento: A tabela contacts possui índice contacts_phone_number_index para otimizar consultas por número de telefone
- CNT-RL-006: Definição de Relacionamento: A tabela contacts se relaciona conceitualmente com whatsapp_contacts que possui estrutura similar mas com campo adicional de categoria
- CNT-RL-007: Definição de Relacionamento: A tabela contacts serve como base para integração com whatsapp_conversations e whatsapp_messages que utilizam wa_id para identificação

## Valores possíveis

- CNT-VP-001: Definição de Valores Possível: O campo wa_id da tabela contacts deve conter identificadores únicos fornecidos pela API do WhatsApp Business, geralmente no formato numérico
- CNT-VP-002: Definição de Valores Possível: O campo phone_number da tabela contacts deve conter números de telefone no formato internacional, incluindo código do país (ex: +5511999999999)
- CNT-VP-003: Definição de Valores Possível: O campo name da tabela contacts pode conter nomes de pessoas, empresas ou apelidos, ou ser NULL quando o nome não está disponível
