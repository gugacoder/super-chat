---
entity: whatsapp_contacts
type:
  - entity
  - entidade
domain: comunicacao
table_name: whatsapp_contacts
related_to:
  - unidades
  - whatsapp_conversations
tags:
  - whatsapp
  - contatos
  - mensageria
  - comunicacao
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table whatsapp_contacts

## Descrição Semântica

- WCT-DS-001: Definição de Tabela: A tabela whatsapp_contacts tem os campos id, tenant_id, wa_id, name, category, phone_number, created_at, updated_at
- WCT-DS-002: Definição de Tabela: A tabela whatsapp_contacts é responsável por armazenar contatos do WhatsApp sincronizados com o sistema
- WCT-DS-003: Definição de Campo: O campo id da tabela whatsapp_contacts é a chave primária UUID
- WCT-DS-004: Definição de Tabela: A tabela whatsapp_contacts armazena dados sobre nome do contato, categoria, número de telefone e identificador WhatsApp (wa_id)
- WCT-DS-005: Definição de Tabela: A tabela whatsapp_contacts possui controles de auditoria via campos created_at e updated_at
- WCT-DS-006: Definição de Tabela: A tabela whatsapp_contacts garante unicidade através do campo id (chave primária)
- WCT-DS-007: Definição de Tabela: A tabela whatsapp_contacts suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- WCT-DS-008: Definição de Tabela: A tabela whatsapp_contacts categoriza contatos para organização e segmentação
- WCT-DS-009: Definição de Tabela: A tabela whatsapp_contacts armazena wa_id que é o identificador único do WhatsApp para cada contato

## Sinônimos

- WCT-SN-001: Definição de Sinônimos: A tabela whatsapp_contacts é sinônimo de: contato whatsapp, contatos WhatsApp, agenda WhatsApp, lista de contatos, destinatários
- WCT-SN-002: Definição de Sinônimos: O campo name da tabela whatsapp_contacts é sinônimo de: nome do contato, destinatário, pessoa
- WCT-SN-003: Definição de Sinônimos: O campo category da tabela whatsapp_contacts é sinônimo de: categoria, tipo de contato, classificação, grupo
- WCT-SN-004: Definição de Sinônimos: O campo phone_number da tabela whatsapp_contacts é sinônimo de: telefone, número, celular
- WCT-SN-005: Definição de Sinônimos: O campo wa_id da tabela whatsapp_contacts é sinônimo de: WhatsApp ID, identificador WhatsApp, ID do contato WhatsApp

## Campos

### Identificação
- WCT-CP-ID-001: Definição de Campo: O campo id da tabela whatsapp_contacts é a chave primária do tipo char(36) UUID que identifica unicamente cada contato
- WCT-CP-ID-002: Definição de Campo: O campo wa_id da tabela whatsapp_contacts é varchar(191) obrigatório que armazena o identificador único do contato no WhatsApp
- WCT-CP-ID-003: Definição de Campo: O campo tenant_id da tabela whatsapp_contacts é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)

### Dados Pessoais
- WCT-CP-PS-001: Definição de Campo: O campo name da tabela whatsapp_contacts é varchar(191) obrigatório que armazena o nome do contato

### Contato
- WCT-CP-CT-001: Definição de Campo: O campo phone_number da tabela whatsapp_contacts é varchar(191) obrigatório que armazena o número de telefone do contato

### Outros
- WCT-CP-OT-001: Definição de Campo: O campo category da tabela whatsapp_contacts é varchar(191) obrigatório que categoriza o tipo ou grupo do contato

### Sistema
- WCT-CP-SY-001: Definição de Campo: O campo tenant_id da tabela whatsapp_contacts é a referência à unidade para isolamento multi-tenant
- WCT-CP-SY-002: Definição de Campo: O campo created_at da tabela whatsapp_contacts é timestamp opcional que registra quando o contato foi sincronizado
- WCT-CP-SY-003: Definição de Campo: O campo updated_at da tabela whatsapp_contacts é timestamp opcional que registra a última atualização do contato

## Relacionamentos

- WCT-RL-001: Definição de Relacionamento: A tabela whatsapp_contacts se relaciona com a tabela unidades através do campo tenant_id para isolamento multi-tenant
- WCT-RL-002: Definição de Relacionamento: A tabela whatsapp_contacts é referenciada implicitamente por a tabela whatsapp_conversations através do campo wa_id
- WCT-RL-003: Definição de Relacionamento: A tabela whatsapp_contacts possui índice whatsapp_contacts_tenant_id_foreign para otimizar consultas por unidade

## Valores possíveis

- WCT-VP-001: Definição de Valores Possível: O campo name da tabela whatsapp_contacts aceita até 191 caracteres com nomes como: João Silva, Maria Santos, Dr. Pedro
- WCT-VP-002: Definição de Valores Possível: O campo category da tabela whatsapp_contacts pode ter valores como: cliente, funcionario, fornecedor, familia, emergencia ou outras categorias
- WCT-VP-003: Definição de Valores Possível: O campo phone_number da tabela whatsapp_contacts aceita até 191 caracteres com formatos como: +5511987654321, 11987654321
- WCT-VP-004: Definição de Valores Possível: O campo wa_id da tabela whatsapp_contacts aceita até 191 caracteres sendo o identificador único do WhatsApp geralmente no formato: 5511987654321
