---
entity: assistido_comunicacao
type:
  - entity
  - entidade
table_name: assistido_comunicacao
related_to:
  - assistidos
domain: comunicacao
tags:
  - whatsapp
  - notificacoes
  - contato
  - agendamento
  - comunicacao_familiar
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table assistido_comunicacao

## Descrição Semântica

- ASC-DS-001: Definição de Campo: A tabela assistido_comunicacao possui os campos: id, assistido_id, nome, whatsapp, origem_telefone, horario1, horario2, horario3, horario4, created_at, updated_at
- ASC-DS-002: Definição de Tabela: A tabela assistido_comunicacao é responsável por armazenar contatos de WhatsApp e preferências de horário para comunicação com familiares ou responsáveis de assistidos
- ASC-DS-003: Definição de Tabela: A tabela assistido_comunicacao possui chave primária UUID representada pelo campo id
- ASC-DS-004: Definição de Tabela: A tabela assistido_comunicacao armazena dados de contato (nome, WhatsApp, código de país) e até quatro horários preferenciais para envio de atualizações ou notificações
- ASC-DS-005: Definição de Tabela: A tabela assistido_comunicacao possui controles de auditoria via campos created_at e updated_at
- ASC-DS-006: Definição de Tabela: A tabela assistido_comunicacao não possui campos de unicidade além da chave primária permitindo múltiplos contatos por assistido
- ASC-DS-007: Definição de Tabela: A tabela assistido_comunicacao não possui campo tenant_id direto herdando multi-tenancy através do relacionamento com assistidos
- ASC-DS-008: Definição de Tabela: A tabela assistido_comunicacao mantém informações operacionais como horários preferidos para comunicação automatizada

## Sinônimos

- ASC-SN-001: Definição de Sinônimos: A tabela assistido_comunicacao é sinônimo de: comunicação do assistido, comunicações do assistido, contatos de notificação, canais de comunicação, responsáveis para avisos, destinatários de atualizações
- ASC-SN-002: Definição de Sinônimos: O campo nome da tabela assistido_comunicacao é sinônimo de: nome do contato, responsável, familiar, pessoa para notificar
- ASC-SN-003: Definição de Sinônimos: O campo whatsapp da tabela assistido_comunicacao é sinônimo de: número do WhatsApp, telefone, celular, contato
- ASC-SN-004: Definição de Sinônimos: O campo origem_telefone da tabela assistido_comunicacao é sinônimo de: DDI, código do país, prefixo internacional
- ASC-SN-005: Definição de Sinônimos: Os campos horario1-4 da tabela assistido_comunicacao são sinônimos de: horários preferenciais, janelas de comunicação, momentos de envio

## Campos

### Identificação
- ASC-CP-ID-001: O campo id da tabela assistido_comunicacao é a chave primária do tipo char(36) UUID que identifica unicamente cada contato de comunicação
- ASC-CP-ID-002: O campo assistido_id da tabela assistido_comunicacao é chave estrangeira char(36) UUID obrigatória que referencia o paciente assistido em assistidos(id)

### Contato
- ASC-CP-CT-001: O campo nome da tabela assistido_comunicacao é varchar(60) obrigatório que armazena o nome do contato responsável por receber comunicações
- ASC-CP-CT-002: O campo whatsapp da tabela assistido_comunicacao é varchar(20) obrigatório que registra o número de WhatsApp para envio de mensagens
- ASC-CP-CT-003: O campo origem_telefone da tabela assistido_comunicacao é varchar(10) obrigatório com padrão '55' que indica o código internacional do país (DDI)

### Preferências de Comunicação
- ASC-CP-OT-001: O campo horario1 da tabela assistido_comunicacao é time opcional que define o primeiro horário preferencial para envio de atualizações
- ASC-CP-OT-002: O campo horario2 da tabela assistido_comunicacao é time opcional que define o segundo horário preferencial para envio de atualizações
- ASC-CP-OT-003: O campo horario3 da tabela assistido_comunicacao é time opcional que define o terceiro horário preferencial para envio de atualizações
- ASC-CP-OT-004: O campo horario4 da tabela assistido_comunicacao é time opcional que define o quarto horário preferencial para envio de atualizações

### Sistema
- ASC-CP-SY-001: O campo created_at da tabela assistido_comunicacao é timestamp opcional que registra a data e hora de criação do registro
- ASC-CP-SY-002: O campo updated_at da tabela assistido_comunicacao é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- ASC-RL-001: Definição de Relacionamento: A tabela assistido_comunicacao se relaciona com a tabela assistidos através do campo assistido_id com constraint ON DELETE CASCADE
- ASC-RL-002: Definição de Relacionamento: A tabela assistido_comunicacao possui índice assistido_comunicacao_assistido_id_foreign para otimizar consultas por assistido
- ASC-RL-003: Definição de Relacionamento: A tabela assistido_comunicacao permite múltiplos contatos por assistido criando relacionamento um-para-muitos com a tabela assistidos

## Valores possíveis

- ASC-VP-001: Definição de Valores Possíveis: O campo origem_telefone da tabela assistido_comunicacao pode ter valores como: "55" (Brasil), "1" (EUA/Canadá), "351" (Portugal), "54" (Argentina), "56" (Chile)
- ASC-VP-002: Definição de Valores Possíveis: O campo whatsapp da tabela assistido_comunicacao aceita números no formato brasileiro (11 dígitos) ou internacional variando conforme origem_telefone
- ASC-VP-003: Definição de Valores Possíveis: Os campos horario1-4 da tabela assistido_comunicacao aceitam valores time no formato HH:MM:SS como: "08:00:00", "12:00:00", "18:00:00", "21:00:00"
- ASC-VP-004: Definição de Valores Possíveis: O campo nome da tabela assistido_comunicacao aceita nomes completos de até 60 caracteres como: "Maria Silva Santos", "João Pereira"

## Regras de Negócio

- ASC-RN-001: A tabela assistido_comunicacao permite cadastro de múltiplos contatos de WhatsApp para um mesmo assistido
- ASC-RN-002: A tabela assistido_comunicacao exclui automaticamente contatos quando o assistido é removido do sistema (CASCADE DELETE)
- ASC-RN-003: A tabela assistido_comunicacao suporta até quatro horários preferenciais para agendamento de notificações automáticas
- ASC-RN-004: A tabela assistido_comunicacao utiliza código de país padrão "55" (Brasil) podendo ser ajustado para contatos internacionais
- ASC-RN-005: A tabela assistido_comunicacao é utilizada para envio automatizado de relatórios diários sobre alimentação, saúde e cuidados do assistido
- ASC-RN-006: A tabela assistido_comunicacao armazena preferências de comunicação para respeitar horários convenientes aos familiares
- ASC-RN-008: A tabela assistido_comunicacao herda isolamento multi-tenant através do relacionamento com a tabela assistidos
- ASC-RN-009: A tabela assistido_comunicacao permite personalização de horários de envio evitando comunicações em momentos inconvenientes
