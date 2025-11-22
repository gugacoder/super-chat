---
entity: phone_numbers
type:
  - entity
  - entidade
table_name: phone_numbers
related_to:
  - unidades
  - whatsapp_messages
  - whatsapp_conversations
domain: comunicacao
tags:
  - whatsapp
  - telefones
  - waba
  - whatsapp_business_api
  - comunicacao
  - numeros_corporativos
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table phone_numbers

## Descrição Semântica

- PHN-DS-001: Definição de Tabela: A tabela phone_numbers tem os campos id, phone_number, name, number_code, waba_id, tenant_id, created_at, updated_at
- PHN-DS-002: Definição de Tabela: A tabela phone_numbers é responsável por armazenar números de telefone corporativos integrados ao WhatsApp Business API (WABA)
- PHN-DS-003: Definição de Tabela: A tabela phone_numbers possui chave primária UUID representada pelo campo id
- PHN-DS-004: Definição de Tabela: A tabela phone_numbers armazena dados sobre número de telefone, nome identificador, código do número e ID da conta WABA
- PHN-DS-005: Definição de Tabela: A tabela phone_numbers possui controles de auditoria via campos created_at e updated_at
- PHN-DS-006: Definição de Tabela: A tabela phone_numbers garante vinculação com unidades através de chave estrangeira tenant_id
- PHN-DS-007: Definição de Tabela: A tabela phone_numbers suporta multi-tenancy através do campo tenant_id
- PHN-DS-008: Definição de Tabela: A tabela phone_numbers mantém informações essenciais para integração com WhatsApp Business API através do waba_id
- PHN-DS-009: Definição de Tabela: A tabela phone_numbers possui apenas 2 registros ativos indicando poucos números corporativos ativos
- PHN-DS-010: Definição de Tabela: A tabela phone_numbers é fundamental para envio e recebimento de mensagens WhatsApp corporativas
- PHN-DS-011: Definição de Campo: O campo phone_number da tabela phone_numbers exige que seja único em todo o sistema para evitar duplicação de números
- PHN-DS-012: Definição de Campo: O campo waba_id da tabela phone_numbers exige que seja válido e corresponda a uma conta WhatsApp Business API ativa
- PHN-DS-013: Definição de Campo: O campo phone_number da tabela phone_numbers deve incluir código de país no formato internacional (iniciando com +)
- PHN-DS-014: Definição de Tabela: A tabela phone_numbers permite que cada unidade (tenant_id) tenha múltiplos números WhatsApp corporativos
- PHN-DS-015: Definição de Tabela: A tabela phone_numbers com apenas 2 registros sugere operação inicial ou centralizada com poucos números ativos
- PHN-DS-016: Definição de Tabela: A tabela phone_numbers não deve permitir exclusão se houver mensagens ou conversações ativas vinculadas (validação em nível de aplicação)
- PHN-DS-017: Definição de Tabela: A tabela phone_numbers é essencial para integração com WhatsApp Business API, envio de notificações, atendimento via WhatsApp e comunicação automatizada
- PHN-DS-018: Definição de Tabela: A tabela phone_numbers requer configuração prévia na plataforma WhatsApp Business antes do cadastro no sistema

## Sinônimos

- PHN-SN-001: Definição de Sinônimos: A tabela phone_numbers é sinônimo de: número de telefone, números de telefone, números WhatsApp, telefones corporativos, números WABA, linhas WhatsApp Business, números integrados
- PHN-SN-002: Definição de Sinônimos: O campo phone_number da tabela phone_numbers é sinônimo de: número de telefone, linha telefônica, número WhatsApp, telefone corporativo
- PHN-SN-003: Definição de Sinônimos: O campo name da tabela phone_numbers é sinônimo de: nome do número, identificador, apelido, rótulo
- PHN-SN-004: Definição de Sinônimos: O campo number_code da tabela phone_numbers é sinônimo de: código do número, identificador numérico, código de referência
- PHN-SN-005: Definição de Sinônimos: O campo waba_id da tabela phone_numbers é sinônimo de: WhatsApp Business Account ID, ID da conta WABA, identificador da conta WhatsApp Business

## Campos

### Identificação (CP-ID)

- PHN-CP-ID-001: Definição de Campo: O campo id da tabela phone_numbers é a chave primária do tipo UUID (char 36) que identifica unicamente cada número de telefone
- PHN-CP-ID-002: Definição de Campo: O campo phone_number da tabela phone_numbers é do tipo varchar(191) obrigatório que armazena o número de telefone completo com código de país
- PHN-CP-ID-003: Definição de Campo: O campo number_code da tabela phone_numbers é do tipo varchar(191) obrigatório que armazena um código identificador do número
- PHN-CP-ID-004: Definição de Campo: O campo waba_id da tabela phone_numbers é do tipo varchar(191) obrigatório que armazena o ID da conta WhatsApp Business API
- PHN-CP-ID-005: Definição de Campo: O campo tenant_id da tabela phone_numbers é chave estrangeira do tipo bigint unsigned que identifica a unidade proprietária do número

### Operacional (CP-OP)

- PHN-CP-OP-001: Definição de Campo: O campo name da tabela phone_numbers é do tipo varchar(191) obrigatório que armazena um nome descritivo ou identificador amigável para o número

### Sistema (CP-SY)

- PHN-CP-SY-001: Definição de Campo: O campo created_at da tabela phone_numbers é do tipo timestamp nullable que registra quando o número foi cadastrado
- PHN-CP-SY-002: Definição de Campo: O campo updated_at da tabela phone_numbers é do tipo timestamp nullable que registra a última atualização do número
- PHN-CP-SY-003: Definição de Campo: O campo tenant_id da tabela phone_numbers implementa isolamento multi-tenant garantindo que cada unidade tenha seus próprios números

## Relacionamentos

- PHN-RL-001: Definição de Relacionamento: A tabela phone_numbers se relaciona com unidades através do campo tenant_id em relacionamento muitos-para-um obrigatório
- PHN-RL-002: Definição de Relacionamento: A tabela phone_numbers é referenciada por whatsapp_messages para identificar de qual número foram enviadas/recebidas mensagens
- PHN-RL-003: Definição de Relacionamento: A tabela phone_numbers é referenciada por whatsapp_conversations para identificar o número corporativo em conversações
- PHN-RL-004: Definição de Relacionamento: A tabela phone_numbers integra com WhatsApp Business API através do waba_id

## Valores possíveis

- PHN-VP-001: Definição de Valores Possível: O campo phone_number da tabela phone_numbers contém números no formato internacional com código de país (ex: '+5511999887766', '+5521988776655')
- PHN-VP-002: Definição de Valores Possível: O campo name da tabela phone_numbers pode ter valores como: 'Atendimento Principal', 'Suporte', 'Vendas', 'SAC', 'Notificações'
- PHN-VP-003: Definição de Valores Possível: O campo number_code da tabela phone_numbers pode conter códigos alfanuméricos únicos para identificação interna
- PHN-VP-004: Definição de Valores Possível: O campo waba_id da tabela phone_numbers contém o identificador único da conta WhatsApp Business fornecido pelo Facebook/Meta
