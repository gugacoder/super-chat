---
entity: configuracoes_mensagens_propostas
type:
  - entity
  - entidade
domain: comercial
table_name: configuracoes_mensagens_propostas
related_to:
  - propostas
  - templates_mensagens_propostas
  - mensagens_enviadas_propostas
tags:
  - configuracao
  - mensagens
  - propostas
  - automacao
  - follow_up
  - comunicacao
  - comercial
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table configuracoes_mensagens_propostas

## Descrição Semântica

- CMP-DS-001: Definição de Tabela: A tabela configuracoes_mensagens_propostas tem os campos id, proposta_id, after_2h_ativo, after_2d_ativo, after_7d_ativo, created_at, updated_at
- CMP-DS-002: Definição de Tabela: A tabela configuracoes_mensagens_propostas é responsável por armazenar as configurações de envio automático de mensagens de follow-up para propostas comerciais
- CMP-DS-003: Definição de Tabela: A tabela configuracoes_mensagens_propostas possui chave primária UUID representada pelo campo id
- CMP-DS-004: Definição de Tabela: A tabela configuracoes_mensagens_propostas armazena dados sobre quais mensagens automáticas estão ativas para cada proposta em intervalos específicos de tempo
- CMP-DS-005: Definição de Tabela: A tabela configuracoes_mensagens_propostas possui controles de auditoria via campos created_at e updated_at
- CMP-DS-006: Definição de Tabela: A tabela configuracoes_mensagens_propostas garante unicidade através do campo proposta_id, permitindo apenas uma configuração por proposta
- CMP-DS-007: Definição de Tabela: A tabela configuracoes_mensagens_propostas suporta cascata de exclusão, sendo automaticamente removida quando a proposta relacionada é excluída
- CMP-DS-008: Definição de Tabela: A tabela configuracoes_mensagens_propostas mantém informações operacionais sobre três momentos de follow-up: 2 horas, 2 dias e 7 dias após a criação/atualização da proposta
- CMP-DS-009: Definição de Tabela: A tabela configuracoes_mensagens_propostas permite ativação/desativação individual de cada tipo de mensagem através de flags booleanas
- CMP-DS-010: Definição de Tabela: A tabela configuracoes_mensagens_propostas implementa cascata de exclusão, sendo automaticamente removida quando a proposta é excluída
- CMP-DS-011: Definição de Tabela: A tabela configuracoes_mensagens_propostas define por padrão que todas as mensagens automáticas são ativadas ao criar uma nova configuração (valores padrão = 1)
- CMP-DS-012: Definição de Tabela: A tabela configuracoes_mensagens_propostas permite desativar seletivamente cada tipo de mensagem sem afetar as demais
- CMP-DS-013: Definição de Tabela: A tabela configuracoes_mensagens_propostas opera em três intervalos progressivos: 2 horas (follow-up imediato), 2 dias (lembrete intermediário) e 7 dias (reengajamento)
- CMP-DS-014: Definição de Tabela: A tabela configuracoes_mensagens_propostas pode ter sua configuração alterada a qualquer momento para habilitar ou desabilitar mensagens específicas de acordo com a estratégia comercial
- CMP-DS-015: Definição de Tabela: A tabela configuracoes_mensagens_propostas trabalha em conjunto com templates_mensagens_propostas que define o conteúdo e com mensagens_enviadas_propostas que registra os envios efetivos
- CMP-DS-016: Definição de Campo: O campo after_2h_ativo da tabela configuracoes_mensagens_propostas é tinyint(1) obrigatório com valor padrão 1 que indica se a mensagem automática após 2 horas está ativa (1) ou inativa (0)
- CMP-DS-017: Definição de Campo: O campo after_2d_ativo da tabela configuracoes_mensagens_propostas é tinyint(1) obrigatório com valor padrão 1 que indica se a mensagem automática após 2 dias está ativa (1) ou inativa (0)
- CMP-DS-018: Definição de Campo: O campo after_7d_ativo da tabela configuracoes_mensagens_propostas é tinyint(1) obrigatório com valor padrão 1 que indica se a mensagem automática após 7 dias está ativa (1) ou inativa (0)

## Sinônimos

- CMP-SN-001: Definição de Sinônimos: A tabela configuracoes_mensagens_propostas é sinônimo de: configuração de mensagem de proposta, configurações de mensagens de propostas, configurações de follow-up, settings de mensagens automáticas, parâmetros de comunicação de propostas
- CMP-SN-002: Definição de Sinônimos: O campo proposta_id da tabela configuracoes_mensagens_propostas é sinônimo de: identificador da proposta, referência comercial, ID do orçamento
- CMP-SN-003: Definição de Sinônimos: O campo after_2h_ativo da tabela configuracoes_mensagens_propostas é sinônimo de: mensagem 2 horas ativa, follow-up imediato habilitado, comunicação curto prazo
- CMP-SN-004: Definição de Sinônimos: O campo after_2d_ativo da tabela configuracoes_mensagens_propostas é sinônimo de: mensagem 2 dias ativa, follow-up médio prazo habilitado, lembrete intermediário
- CMP-SN-005: Definição de Sinônimos: O campo after_7d_ativo da tabela configuracoes_mensagens_propostas é sinônimo de: mensagem 7 dias ativa, follow-up longo prazo habilitado, reengajamento

## Campos

### Identificação

- CMP-CP-ID-001: Definição de Campo: O campo id da tabela configuracoes_mensagens_propostas é a chave primária do tipo char(36) UUID que identifica unicamente cada configuração de mensagens
- CMP-CP-ID-002: Definição de Campo: O campo proposta_id da tabela configuracoes_mensagens_propostas é chave estrangeira char(36) UUID obrigatória e única que identifica a proposta à qual as configurações pertencem

### Operacional

- CMP-CP-OP-001: Definição de Campo: O campo after_2h_ativo da tabela configuracoes_mensagens_propostas é tinyint(1) obrigatório com valor padrão 1 que indica se a mensagem automática após 2 horas está ativa (1) ou inativa (0)
- CMP-CP-OP-002: Definição de Campo: O campo after_2d_ativo da tabela configuracoes_mensagens_propostas é tinyint(1) obrigatório com valor padrão 1 que indica se a mensagem automática após 2 dias está ativa (1) ou inativa (0)
- CMP-CP-OP-003: Definição de Campo: O campo after_7d_ativo da tabela configuracoes_mensagens_propostas é tinyint(1) obrigatório com valor padrão 1 que indica se a mensagem automática após 7 dias está ativa (1) ou inativa (0)

### Sistema

- CMP-CP-SY-001: Definição de Campo: O campo created_at da tabela configuracoes_mensagens_propostas é timestamp opcional que registra a data e hora de criação do registro
- CMP-CP-SY-002: Definição de Campo: O campo updated_at da tabela configuracoes_mensagens_propostas é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CMP-RL-001: Definição de Relacionamento: A tabela configuracoes_mensagens_propostas se relaciona com propostas através do campo proposta_id estabelecendo uma relação 1:1 onde cada proposta tem exatamente uma configuração de mensagens
- CMP-RL-002: Definição de Relacionamento: A tabela configuracoes_mensagens_propostas possui índice configuracoes_mensagens_propostas_proposta_id_foreign para otimizar consultas por proposta
- CMP-RL-003: Definição de Relacionamento: A tabela configuracoes_mensagens_propostas possui constraint configuracoes_mensagens_propostas_proposta_id_foreign com ON DELETE CASCADE garantindo que a configuração seja removida automaticamente quando a proposta for excluída
- CMP-RL-004: Definição de Relacionamento: A tabela configuracoes_mensagens_propostas possui unique key configuracoes_mensagens_propostas_proposta_id_unique que garante uma única configuração por proposta
- CMP-RL-005: Definição de Relacionamento: A tabela configuracoes_mensagens_propostas se relaciona indiretamente com templates_mensagens_propostas que contém o conteúdo das mensagens a serem enviadas
- CMP-RL-006: Definição de Relacionamento: A tabela configuracoes_mensagens_propostas se relaciona indiretamente com mensagens_enviadas_propostas que registra os envios realizados

## Valores possíveis

- CMP-VP-001: Definição de Valores Possível: O campo after_2h_ativo da tabela configuracoes_mensagens_propostas pode ter os valores: 0 (mensagem inativa, não será enviada após 2 horas) ou 1 (mensagem ativa, será enviada após 2 horas)
- CMP-VP-002: Definição de Valores Possível: O campo after_2d_ativo da tabela configuracoes_mensagens_propostas pode ter os valores: 0 (mensagem inativa, não será enviada após 2 dias) ou 1 (mensagem ativa, será enviada após 2 dias)
- CMP-VP-003: Definição de Valores Possível: O campo after_7d_ativo da tabela configuracoes_mensagens_propostas pode ter os valores: 0 (mensagem inativa, não será enviada após 7 dias) ou 1 (mensagem ativa, será enviada após 7 dias)
- CMP-VP-004: Definição de Valores Possível: A tabela configuracoes_mensagens_propostas define valor padrão 1 para todos os campos de ativação, indicando que por padrão todas as mensagens automáticas estão habilitadas ao criar uma nova proposta
