---
entity: templates_mensagens_propostas
type:
  - entity
  - entidade
table_name: templates_mensagens_propostas
related_to:
  - configuracoes_mensagens_propostas
  - mensagens_enviadas_propostas
  - propostas
domain: comercial
tags:
  - templates
  - mensagens
  - propostas
  - comunicacao
  - automacao
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table templates_mensagens_propostas

## Descrição Semântica

- TMP-DS-001: A tabela templates_mensagens_propostas é responsável por armazenar modelos de mensagens utilizados no processo de envio de propostas comerciais
- TMP-DS-002: A tabela templates_mensagens_propostas possui chave primária UUID representada pelo campo id
- TMP-DS-003: A tabela templates_mensagens_propostas armazena chave única identificadora e conteúdo do template de mensagem
- TMP-DS-004: A tabela templates_mensagens_propostas possui controles de auditoria via campos created_at e updated_at
- TMP-DS-006: A tabela templates_mensagens_propostas não possui campo tenant_id sendo compartilhada globalmente para padronização de comunicação
- TMP-DS-007: A tabela templates_mensagens_propostas garante unicidade de chaves através de índice unique em key

## Sinônimos

- TMP-SN-001: A tabela templates_mensagens_propostas é sinônimo de: template de mensagem de proposta, templates de mensagens de propostas, modelos de mensagem, templates de proposta, padrões de comunicação, mensagens pré-configuradas
- TMP-SN-002: O campo key é sinônimo de: identificador do template, chave única, código do modelo
- TMP-SN-003: O campo content é sinônimo de: corpo da mensagem, texto do template, conteúdo do modelo

## Campos

### Identificação
- TMP-CP-ID-001: O campo id da tabela templates_mensagens_propostas é a chave primária do tipo char(36) UUID que identifica unicamente cada template
- TMP-CP-ID-002: O campo key da tabela templates_mensagens_propostas é varchar(191) obrigatório e único que identifica o tipo/propósito do template

### Outros
- TMP-CP-OT-001: O campo content da tabela templates_mensagens_propostas é text obrigatório que armazena o conteúdo completo do template de mensagem

### Sistema
- TMP-CP-SY-001: O campo created_at da tabela templates_mensagens_propostas é timestamp opcional que registra a data e hora de criação do template
- TMP-CP-SY-002: O campo updated_at da tabela templates_mensagens_propostas é timestamp opcional que registra a data e hora da última atualização do template

## Relacionamentos

- TMP-RL-001: A tabela templates_mensagens_propostas possui índice unique templates_mensagens_propostas_key_unique garantindo unicidade da chave
- TMP-RL-002: A tabela templates_mensagens_propostas é referenciada por configuracoes_mensagens_propostas para configuração de envios
- TMP-RL-003: A tabela templates_mensagens_propostas é utilizada por mensagens_enviadas_propostas para registro de mensagens enviadas
- TMP-RL-004: A tabela templates_mensagens_propostas relaciona-se conceitualmente com propostas para comunicação com clientes

## Valores possíveis

- TMP-VP-001: O campo key pode ter valores como: "proposta_inicial", "proposta_aprovada", "proposta_rejeitada", "lembrete_proposta", "follow_up"
- TMP-VP-002: O campo content pode conter textos com variáveis substituíveis como: "{nome_cliente}", "{valor_proposta}", "{servicos}", "{data_validade}"
- TMP-VP-003: O campo content pode incluir formatação de texto, quebras de linha, emojis conforme necessidade do canal de comunicação

## Regras de Negócio

- TMP-RN-001: A tabela templates_mensagens_propostas permite padronização e automação de comunicação com clientes sobre propostas
- TMP-RN-002: A tabela templates_mensagens_propostas garante unicidade de chaves evitando duplicação de templates para mesmo propósito
- TMP-RN-003: A tabela templates_mensagens_propostas com 3 registros indica templates básicos para principais etapas do processo comercial
- TMP-RN-004: A tabela templates_mensagens_propostas não possui multi-tenancy sendo templates globais compartilhados entre unidades
- TMP-RN-005: A tabela templates_mensagens_propostas permite personalização de mensagens através de variáveis substituíveis no content
- TMP-RN-006: A tabela templates_mensagens_propostas facilita manutenção centralizada de mensagens sem necessidade de alterar código
- TMP-RN-007: A tabela templates_mensagens_propostas permite versionamento de templates através de updated_at para controle de alterações
- TMP-RN-008: A tabela templates_mensagens_propostas é utilizada em processos automatizados de envio de mensagens via WhatsApp, email ou SMS
- TMP-RN-009: A tabela templates_mensagens_propostas mantém consistência de comunicação garantindo mensagens profissionais e padronizadas
