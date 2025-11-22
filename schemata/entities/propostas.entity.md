---
entity: propostas
type:
  - entity
  - entidade
table_name: propostas
related_to:
  - unidades
  - users
  - proposta_servicos
  - proposta_acoes
  - historico_propostas
domain: comercial
tags:
  - proposta
  - orcamento
  - comercial
  - cliente
  - multi_tenancy
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table propostas

## Descrição Semântica

- PRO-DS-001: A tabela propostas é responsável por armazenar propostas comerciais de prestação de serviços de cuidadores
- PRO-DS-002: A tabela propostas possui chave primária UUID representada pelo campo id
- PRO-DS-003: A tabela propostas armazena dados sobre cliente, contato WhatsApp, valor, aprovação e status de atendimento
- PRO-DS-004: A tabela propostas possui controles de auditoria via campos created_at e updated_at
- PRO-DS-005: A tabela propostas garante unicidade através do campo id
- PRO-DS-006: A tabela propostas suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- PRO-DS-007: A tabela propostas mantém vínculo com usuário responsável e unidade organizacional
- PRO-DS-008: A tabela propostas permite controle de fluxo de aprovação e retomada de propostas
- PRO-DS-009: A tabela propostas implementa exclusão em cascata quando o usuário responsável é removido

## Sinônimos

- PRO-SN-001: A tabela propostas é sinônimo de: proposta, orçamentos comerciais, propostas de serviço, cotações, ofertas comerciais
- PRO-SN-002: O campo nome da tabela propostas é sinônimo de: nome do cliente, interessado, prospecto, lead
- PRO-SN-003: O campo whatsapp da tabela propostas é sinônimo de: telefone WhatsApp, contato, número de celular
- PRO-SN-004: O campo aprovado da tabela propostas é sinônimo de: status de aprovação, aceito, confirmado
- PRO-SN-005: O campo valor da tabela propostas é sinônimo de: preço, montante, custo do serviço, valor da proposta
- PRO-SN-006: O campo atendimento da tabela propostas é sinônimo de: status de atendimento, fase, etapa
- PRO-SN-007: O campo retomada da tabela propostas é sinônimo de: retomar contato, follow-up, necessita retorno

## Campos

### Identificação

- PRO-CP-ID-001: O campo id da tabela propostas é a chave primária char(36) UUID que identifica unicamente cada proposta
- PRO-CP-ID-002: O campo user_id da tabela propostas é chave estrangeira char(36) UUID opcional que referencia o usuário responsável em users(id)
- PRO-CP-ID-003: O campo tenant_id da tabela propostas é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id) **[MULTI-TENANCY]**

### Dados Pessoais

- PRO-CP-PS-001: O campo nome da tabela propostas é varchar(60) obrigatório que armazena o nome do cliente ou interessado

### Contato

- PRO-CP-CT-001: O campo whatsapp da tabela propostas é varchar(11) obrigatório que armazena o número de WhatsApp do cliente

### Financeiro

- PRO-CP-FN-001: O campo valor da tabela propostas é decimal(18,2) opcional que armazena o valor monetário da proposta

### Operacional

- PRO-CP-OP-001: O campo aprovado da tabela propostas é varchar(1) opcional que indica o status de aprovação da proposta
- PRO-CP-OP-002: O campo atendimento da tabela propostas é varchar(3) obrigatório com padrão '1' que indica o status de atendimento
- PRO-CP-OP-003: O campo retomada da tabela propostas é tinyint(1) obrigatório com padrão 0 que indica se necessita retomada de contato
- PRO-CP-OP-004: O campo motivo da tabela propostas é int opcional que armazena o código do motivo de rejeição ou status
- PRO-CP-OP-005: O campo observacao da tabela propostas é text opcional que armazena observações sobre a proposta

### Sistema

- PRO-CP-SY-001: O campo created_at da tabela propostas é timestamp opcional que registra a data e hora de criação
- PRO-CP-SY-002: O campo updated_at da tabela propostas é timestamp opcional que registra a última atualização

## Relacionamentos

- PRO-RL-001: A tabela propostas se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- PRO-RL-002: A tabela propostas se relaciona com users através do campo user_id com ON DELETE CASCADE identificando o responsável
- PRO-RL-003: A tabela propostas é referenciada por proposta_servicos para detalhamento de serviços
- PRO-RL-004: A tabela propostas é referenciada por proposta_acoes para registro de ações comerciais
- PRO-RL-005: A tabela propostas é referenciada por historico_propostas para rastreamento de mudanças
- PRO-RL-006: A tabela propostas possui índice propostas_tenant_id_foreign para otimizar consultas por unidade
- PRO-RL-007: A tabela propostas possui índice propostas_user_id_foreign para otimizar consultas por usuário

## Valores possíveis

- PRO-VP-001: O campo aprovado da tabela propostas pode ter os valores: 'S' (sim/aprovado), 'N' (não/rejeitado), NULL (pendente análise)
- PRO-VP-002: O campo atendimento da tabela propostas tem padrão '1' e pode representar diferentes fases do atendimento comercial
- PRO-VP-003: O campo retomada da tabela propostas pode ter os valores: 0 (não necessita retomada), 1 (necessita retomada)
- PRO-VP-004: O campo whatsapp da tabela propostas armazena 11 dígitos (DDD + número brasileiro)
- PRO-VP-005: O campo valor da tabela propostas pode ter até 18 dígitos com 2 casas decimais

## Regras de Negócio

- PRO-RN-001: A tabela propostas exige vinculação obrigatória a uma unidade através do campo tenant_id
- PRO-RN-002: A tabela propostas exige nome e WhatsApp obrigatórios para contato
- PRO-RN-003: A tabela propostas implementa multi-tenancy obrigatório através do campo tenant_id
- PRO-RN-004: A tabela propostas permite rastreamento de responsabilidade através do campo user_id
- PRO-RN-005: A tabela propostas é automaticamente excluída quando o usuário responsável é removido (ON DELETE CASCADE)
- PRO-RN-006: A tabela propostas permite controle de fluxo através dos campos aprovado, atendimento e retomada
- PRO-RN-007: A tabela propostas cria novos registros com atendimento padrão '1' e retomada padrão 0
- PRO-RN-008: A tabela propostas facilita gestão comercial e acompanhamento de oportunidades de negócio
- PRO-RN-009: A tabela propostas é essencial para pipeline de vendas e conversão de leads em clientes
