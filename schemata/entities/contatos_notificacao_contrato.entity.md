---
entity: contatos_notificacao_contrato
type:
  - entity
  - entidade
table_name: contatos_notificacao_contrato
related_to:
  - unidades
domain: gestao_contratos
tags:
  - contratos
  - notificacoes
  - contatos
  - comunicacao
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table contatos_notificacao_contrato

## Descrição Semântica

- CNC-DS-001: A tabela contatos_notificacao_contrato é responsável por armazenar contatos que devem ser notificados sobre eventos relacionados a contratos
- CNC-DS-002: A tabela contatos_notificacao_contrato possui chave primária UUID representada pelo campo id
- CNC-DS-003: A tabela contatos_notificacao_contrato armazena dados sobre nome, telefone e status de ativação dos contatos para notificações contratuais
- CNC-DS-004: A tabela contatos_notificacao_contrato possui controles de auditoria via campos created_at, updated_at e deleted_at
- CNC-DS-005: A tabela contatos_notificacao_contrato garante unicidade através do campo id (chave primária)
- CNC-DS-006: A tabela contatos_notificacao_contrato suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CNC-DS-007: A tabela contatos_notificacao_contrato mantém informações operacionais através do campo ativo que indica se o contato está habilitado para receber notificações
- CNC-DS-008: A tabela contatos_notificacao_contrato possui suporte a soft delete através do campo deleted_at

## Sinônimos

- CNC-SN-001: A tabela contatos_notificacao_contrato é sinônimo de: contato notificação contrato, lista de notificação contratual, contatos para avisos de contrato, destinatários de notificações contratuais
- CNC-SN-002: O campo nome da tabela contatos_notificacao_contrato é sinônimo de: nome do contato, destinatário, responsável pela notificação
- CNC-SN-003: O campo telefone da tabela contatos_notificacao_contrato é sinônimo de: celular, número de contato, telefone de notificação
- CNC-SN-004: O campo ativo da tabela contatos_notificacao_contrato é sinônimo de: habilitado, ativado, em uso, status de notificação

## Campos

### Identificação
- CNC-CP-ID-001: O campo id da tabela contatos_notificacao_contrato é a chave primária do tipo char(36) UUID que identifica unicamente cada contato de notificação
- CNC-CP-ID-002: O campo tenant_id da tabela contatos_notificacao_contrato é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)

### Dados Pessoais (CP-PS)
- CNC-CP-PS-001: O campo nome da tabela contatos_notificacao_contrato é varchar(60) obrigatório que armazena o nome completo do contato a ser notificado

### Contato (CP-CT)
- CNC-CP-CT-001: O campo telefone da tabela contatos_notificacao_contrato é varchar(11) obrigatório que armazena o número de telefone no formato apenas dígitos (DDD + número)

### Operacional (CP-OP)
- CNC-CP-OP-001: O campo ativo da tabela contatos_notificacao_contrato é tinyint(1) obrigatório com valor padrão 1 que indica se o contato está habilitado para receber notificações

### Sistema (CP-SY)
- CNC-CP-SY-001: O campo tenant_id da tabela contatos_notificacao_contrato é a referência à unidade para isolamento multi-tenant
- CNC-CP-SY-002: O campo created_at da tabela contatos_notificacao_contrato é timestamp opcional que registra a data e hora de criação do registro
- CNC-CP-SY-003: O campo updated_at da tabela contatos_notificacao_contrato é timestamp opcional que registra a data e hora da última atualização do registro
- CNC-CP-SY-004: O campo deleted_at da tabela contatos_notificacao_contrato é timestamp opcional que registra a data e hora de exclusão lógica do registro (soft delete)

## Relacionamentos

- CNC-RL-001: A tabela contatos_notificacao_contrato se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- CNC-RL-002: A tabela contatos_notificacao_contrato possui índice contatos_notificacao_contrato_tenant_id_foreign para otimizar consultas por unidade

## Valores possíveis

- CNC-VP-001: O campo ativo da tabela contatos_notificacao_contrato pode ter os valores: 1 (ativo, habilitado para notificações), 0 (inativo, não recebe notificações)
- CNC-VP-002: O campo telefone da tabela contatos_notificacao_contrato aceita apenas dígitos numéricos com até 11 caracteres no formato: DDDNNNNNNNNN (ex: "11987654321")
- CNC-VP-003: O campo nome da tabela contatos_notificacao_contrato aceita até 60 caracteres para identificação do contato
- CNC-VP-004: O campo deleted_at da tabela contatos_notificacao_contrato pode ter valores: NULL (registro ativo), timestamp (registro excluído logicamente)

## Regras de Negócio

- CNC-RN-001: A tabela contatos_notificacao_contrato permite definir contatos externos que devem ser notificados sobre eventos relacionados a contratos
- CNC-RN-002: A tabela contatos_notificacao_contrato suporta soft delete permitindo manter histórico de contatos removidos através do campo deleted_at
- CNC-RN-003: A tabela contatos_notificacao_contrato permite desabilitar temporariamente notificações através do campo ativo sem excluir o registro
- CNC-RN-004: A tabela contatos_notificacao_contrato armazena apenas telefones (11 dígitos) sem formatação adicional como parênteses ou hífens
- CNC-RN-005: A tabela contatos_notificacao_contrato possui isolamento por unidade através de tenant_id permitindo diferentes contatos por unidade
