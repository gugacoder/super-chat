---
entity: config_contatos_boas_vindas
type:
  - entity
  - entidade
domain: comunicacao
table_name: config_contatos_boas_vindas
related_to:
  - unidades
tags:
  - configuracao
  - contatos
  - boas_vindas
  - onboarding
  - comunicacao
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table config_contatos_boas_vindas

## Descrição Semântica

- CBV-DS-001: Definição de Tabela: A tabela config_contatos_boas_vindas tem os campos id, tenant_id, numeroSupervisor, nomeSupervisor, numeroComercial, nomeComercial, created_at, updated_at
- CBV-DS-002: Definição de Tabela: A tabela config_contatos_boas_vindas é responsável por armazenar configurações de contatos para envio de mensagens de boas-vindas a novos usuários ou clientes
- CBV-DS-003: Definição de Tabela: A tabela config_contatos_boas_vindas possui chave primária UUID representada pelo campo id
- CBV-DS-004: Definição de Tabela: A tabela config_contatos_boas_vindas armazena informações de contato de supervisores e equipe comercial para processos de onboarding
- CBV-DS-005: Definição de Tabela: A tabela config_contatos_boas_vindas possui controles de auditoria via campos created_at e updated_at
- CBV-DS-006: Definição de Tabela: A tabela config_contatos_boas_vindas garante unicidade através do campo id (chave primária)
- CBV-DS-007: Definição de Tabela: A tabela config_contatos_boas_vindas suporta multi-tenancy através do campo tenant_id permitindo configurações específicas por unidade **[MULTI-TENANCY]**
- CBV-DS-008: Definição de Tabela: A tabela config_contatos_boas_vindas mantém pares de nome e número de telefone para duas categorias de contato: supervisor e comercial
- CBV-DS-009: Definição de Tabela: A tabela config_contatos_boas_vindas permite personalização de contatos de acolhimento por unidade organizacional
- CBV-DS-011: Definição de Tabela: A tabela config_contatos_boas_vindas permite configuração específica de contatos de boas-vindas por unidade através de multi-tenancy
- CBV-DS-012: Definição de Tabela: A tabela config_contatos_boas_vindas mantém dois tipos de contatos: supervisor (operacional) e comercial (vendas)
- CBV-DS-013: Definição de Tabela: A tabela config_contatos_boas_vindas é utilizada em processos automatizados de envio de mensagens de boas-vindas para novos clientes ou funcionários
- CBV-DS-014: Definição de Tabela: A tabela config_contatos_boas_vindas permite que cada unidade tenha seus próprios contatos de referência para onboarding
- CBV-DS-015: Definição de Tabela: A tabela config_contatos_boas_vindas armazena pares nome-número facilitando personalização de mensagens de boas-vindas
- CBV-DS-016: Definição de Tabela: A tabela config_contatos_boas_vindas possui campos opcionais permitindo flexibilidade na configuração (pode ter só supervisor, só comercial, ou ambos)
- CBV-DS-017: Definição de Tabela: A tabela config_contatos_boas_vindas é utilizada em fluxos de comunicação automatizada via WhatsApp para acolhimento de novos usuários
- CBV-DS-018: Definição de Tabela: A tabela config_contatos_boas_vindas deve ter idealmente um registro por unidade ativa no sistema

## Sinônimos

- CBV-SN-001: Definição de Sinônimos: A tabela config_contatos_boas_vindas é sinônimo de: configuração de contato de boas-vindas, configurações de contatos de boas-vindas, configuração de boas-vindas, contatos de onboarding, configuração de recepção, contatos de acolhimento
- CBV-SN-002: Definição de Sinônimos: O campo numeroSupervisor da tabela config_contatos_boas_vindas é sinônimo de: telefone do supervisor, contato supervisão, WhatsApp supervisor
- CBV-SN-003: Definição de Sinônimos: O campo nomeSupervisor da tabela config_contatos_boas_vindas é sinônimo de: nome da supervisão, responsável supervisor, identificação supervisor
- CBV-SN-004: Definição de Sinônimos: O campo numeroComercial da tabela config_contatos_boas_vindas é sinônimo de: telefone comercial, contato vendas, WhatsApp comercial
- CBV-SN-005: Definição de Sinônimos: O campo nomeComercial da tabela config_contatos_boas_vindas é sinônimo de: nome comercial, responsável vendas, identificação comercial

## Campos

### Identificação
- CBV-CP-ID-001: Definição de Campo: O campo id da tabela config_contatos_boas_vindas é a chave primária do tipo char(36) UUID que identifica unicamente cada configuração de contatos
- CBV-CP-ID-002: Definição de Campo: O campo tenant_id da tabela config_contatos_boas_vindas é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)

### Contato
- CBV-CP-CT-001: Definição de Campo: O campo numeroSupervisor da tabela config_contatos_boas_vindas é varchar(191) opcional que armazena o número de telefone/WhatsApp do supervisor responsável por boas-vindas
- CBV-CP-CT-002: Definição de Campo: O campo nomeSupervisor da tabela config_contatos_boas_vindas é varchar(191) opcional que armazena o nome do supervisor responsável por boas-vindas
- CBV-CP-CT-003: Definição de Campo: O campo numeroComercial da tabela config_contatos_boas_vindas é varchar(191) opcional que armazena o número de telefone/WhatsApp do contato comercial para boas-vindas
- CBV-CP-CT-004: Definição de Campo: O campo nomeComercial da tabela config_contatos_boas_vindas é varchar(191) opcional que armazena o nome do contato comercial responsável por boas-vindas

### Sistema
- CBV-CP-SY-001: Definição de Campo: O campo tenant_id da tabela config_contatos_boas_vindas é a referência à unidade para isolamento multi-tenant
- CBV-CP-SY-002: Definição de Campo: O campo created_at da tabela config_contatos_boas_vindas é timestamp opcional que registra a data e hora de criação do registro
- CBV-CP-SY-003: Definição de Campo: O campo updated_at da tabela config_contatos_boas_vindas é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CBV-RL-001: Definição de Relacionamento: A tabela config_contatos_boas_vindas se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- CBV-RL-002: Definição de Relacionamento: A tabela config_contatos_boas_vindas possui constraint config_contatos_boas_vindas_tenant_id_foreign garantindo integridade referencial com unidades
- CBV-RL-003: Definição de Relacionamento: A tabela config_contatos_boas_vindas possui índice config_contatos_boas_vindas_tenant_id_foreign para otimizar consultas por unidade

## Valores possíveis

- CBV-VP-001: Definição de Valores Possível: O campo numeroSupervisor da tabela config_contatos_boas_vindas deve conter número de telefone válido no formato brasileiro com DDD
- CBV-VP-002: Definição de Valores Possível: O campo numeroComercial da tabela config_contatos_boas_vindas deve conter número de telefone válido no formato brasileiro com DDD
- CBV-VP-003: Definição de Valores Possível: O campo nomeSupervisor da tabela config_contatos_boas_vindas pode conter até 191 caracteres para nomes completos ou identificações de supervisores
- CBV-VP-004: Definição de Valores Possível: O campo nomeComercial da tabela config_contatos_boas_vindas pode conter até 191 caracteres para nomes completos ou identificações de equipe comercial
