---
entity: counter_whatsapp_messages
type:
  - entity
  - entidade
table_name: counter_whatsapp_messages
related_to:
  - unidades
domain: comunicacao
tags:
  - whatsapp
  - mensageria
  - metricas
  - rastreamento
  - analitica
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table counter_whatsapp_messages

## Descrição Semântica

- CWM-DS-001: A tabela counter_whatsapp_messages é responsável por armazenar contadores e métricas de mensagens enviadas via WhatsApp por módulo do sistema
- CWM-DS-002: A tabela counter_whatsapp_messages possui chave primária auto-incrementável representada pelo campo id
- CWM-DS-003: A tabela counter_whatsapp_messages armazena dados sobre quantidade de mensagens enviadas (counter) e identificação do módulo de origem
- CWM-DS-004: A tabela counter_whatsapp_messages possui controles de auditoria via campos created_at e updated_at
- CWM-DS-005: A tabela counter_whatsapp_messages garante unicidade através do campo id (chave primária auto-incrementável)
- CWM-DS-006: A tabela counter_whatsapp_messages suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CWM-DS-007: A tabela counter_whatsapp_messages permite rastreamento de uso de mensagens WhatsApp segmentado por módulo funcional
- CWM-DS-008: A tabela counter_whatsapp_messages possui relacionamento com cascade delete garantindo exclusão automática ao remover unidade

## Sinônimos

- CWM-SN-001: A tabela counter_whatsapp_messages é sinônimo de: counter whatsapp message, contador de mensagens WhatsApp, métricas de envio, estatísticas de mensageria, controle de uso WhatsApp
- CWM-SN-002: O campo counter da tabela counter_whatsapp_messages é sinônimo de: quantidade de mensagens, total de envios, número de mensagens, contador de uso
- CWM-SN-003: O campo module da tabela counter_whatsapp_messages é sinônimo de: módulo de origem, funcionalidade, sistema de origem, fonte das mensagens

## Campos

### Identificação (CP-ID)
- CWM-CP-ID-001: O campo id da tabela counter_whatsapp_messages é a chave primária do tipo bigint unsigned auto_increment que identifica unicamente cada registro de contador
- CWM-CP-ID-002: O campo tenant_id da tabela counter_whatsapp_messages é chave estrangeira bigint unsigned opcional que referencia a unidade em unidades(id)

### Outros (CP-OT)
- CWM-CP-OT-001: O campo counter da tabela counter_whatsapp_messages é int obrigatório com valor padrão 0 que armazena a quantidade total de mensagens WhatsApp enviadas
- CWM-CP-OT-002: O campo module da tabela counter_whatsapp_messages é varchar(191) opcional que identifica o módulo ou funcionalidade de origem das mensagens

### Sistema (CP-SY)
- CWM-CP-SY-001: O campo tenant_id da tabela counter_whatsapp_messages é a referência à unidade para isolamento multi-tenant
- CWM-CP-SY-002: O campo created_at da tabela counter_whatsapp_messages é timestamp opcional que registra a data e hora de criação do registro
- CWM-CP-SY-003: O campo updated_at da tabela counter_whatsapp_messages é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CWM-RL-001: A tabela counter_whatsapp_messages se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- CWM-RL-002: A tabela counter_whatsapp_messages possui índice counter_whatsapp_messages_tenant_id_foreign para otimizar consultas por unidade
- CWM-RL-003: A tabela counter_whatsapp_messages possui constraint counter_whatsapp_messages_tenant_id_foreign com foreign key para unidades(id) e ON DELETE CASCADE

## Valores possíveis

- CWM-VP-001: O campo counter da tabela counter_whatsapp_messages inicia em 0 e incrementa conforme mensagens são enviadas podendo atingir valores elevados
- CWM-VP-002: O campo module da tabela counter_whatsapp_messages pode ter valores como: "propostas", "contratos", "assistidos", "guardiaes", "escalas", "notificacoes", ou outros módulos do sistema
- CWM-VP-003: O campo id da tabela counter_whatsapp_messages é auto-incrementado iniciando em 1 e atualmente em 2109 conforme AUTO_INCREMENT
- CWM-VP-004: O campo tenant_id da tabela counter_whatsapp_messages pode ser NULL ou referenciar qualquer unidade válida

## Regras de Negócio

- CWM-RN-001: A tabela counter_whatsapp_messages permite rastreamento granular de uso de mensagens WhatsApp por módulo do sistema
- CWM-RN-002: A tabela counter_whatsapp_messages incrementa o campo counter cada vez que uma mensagem é enviada pelo módulo específico
- CWM-RN-003: A tabela counter_whatsapp_messages permite análise de uso de mensagens segmentada por funcionalidade através do campo module
- CWM-RN-004: A tabela counter_whatsapp_messages possui cascade delete garantindo exclusão automática de contadores ao remover unidade
- CWM-RN-005: A tabela counter_whatsapp_messages possui isolamento por unidade através de tenant_id permitindo métricas individualizadas
- CWM-RN-007: A tabela counter_whatsapp_messages é fundamental para controle de custos e análise de uso do serviço de mensageria WhatsApp
- CWM-RN-008: A tabela counter_whatsapp_messages permite identificar módulos com maior volume de envios para otimização e planejamento
- CWM-RN-009: A tabela counter_whatsapp_messages registra data de criação e atualização permitindo análise temporal do uso de mensagens
