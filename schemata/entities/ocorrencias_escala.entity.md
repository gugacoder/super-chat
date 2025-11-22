---
entity: ocorrencias_escala
type:
  - entity
  - entidade
table_name: ocorrencias_escala
related_to:
  - calendario_escalas
  - assistidos
  - guardioes_assistidos
  - funcionarios
domain: operacional
tags:
  - ocorrencias
  - escalas
  - substituicoes
  - extras
  - cobranca
  - cuidadores
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table ocorrencias_escala

## Descrição Semântica

- OES-DS-001: Definição de Tabela: A tabela ocorrencias_escala tem os campos id, escala_id, assistido_id, guardiao_id, substituto_id, ocorrencia, observacao, descontar_falta, extra, valor, cobranca, valor_cobranca, is_perda, motivo_perda, data, hora, lembrete, whatsapp, is_editable, created_at, updated_at
- OES-DS-002: Definição de Tabela: A tabela ocorrencias_escala é responsável por armazenar os eventos e alterações que ocorrem nas escalas de trabalho dos cuidadores
- OES-DS-003: Definição de Tabela: A tabela ocorrencias_escala possui chave primária UUID representada pelo campo id
- OES-DS-004: Definição de Tabela: A tabela ocorrencias_escala armazena dados sobre substituições, faltas, extras, cobranças e outras ocorrências relacionadas ao agendamento de cuidadores
- OES-DS-005: Definição de Tabela: A tabela ocorrencias_escala possui controles de auditoria via campos created_at e updated_at
- OES-DS-006: Definição de Tabela: A tabela ocorrencias_escala mantém informações operacionais sobre valores de cobrança, lembretes, perdas e editabilidade
- OES-DS-007: Definição de Tabela: A tabela ocorrencias_escala registra tanto aspectos financeiros quanto operacionais das ocorrências de escala
- OES-DS-008: Definição de Tabela: A tabela ocorrencias_escala gerencia o relacionamento complexo entre escalas, assistidos, guardiões e funcionários substitutos
- OES-DS-009: Definição de Tabela: A tabela ocorrencias_escala exige que cada registro esteja associado a uma escala válida através do campo escala_id
- OES-DS-010: Definição de Tabela: A tabela ocorrencias_escala exige que cada registro esteja associado a um assistido válido através do campo assistido_id
- OES-DS-011: Definição de Campo: O campo guardiao_id da tabela ocorrencias_escala é opcional, permitindo ocorrências sem guardião específico associado
- OES-DS-012: Definição de Campo: O campo substituto_id da tabela ocorrencias_escala é preenchido apenas quando há substituição de cuidador na escala
- OES-DS-013: Definição de Campo: Quando extra="Sim" na tabela ocorrencias_escala, o campo valor normalmente contém o valor adicional a ser pago ao cuidador
- OES-DS-014: Definição de Campo: Quando cobranca="Sim" na tabela ocorrencias_escala, o campo valor_cobranca contém o valor adicional a ser cobrado do cliente
- OES-DS-015: Definição de Campo: Quando is_perda=1 na tabela ocorrencias_escala, o campo motivo_perda deve ser preenchido explicando a razão da perda de receita
- OES-DS-016: Definição de Campo: O campo is_editable=0 da tabela ocorrencias_escala indica que a ocorrência foi processada ou faturada e não pode mais ser alterada
- OES-DS-017: Definição de Tabela: A tabela ocorrencias_escala permite rastreamento completo de todos os eventos que afetam escalas, incluindo aspectos financeiros
- OES-DS-018: Definição de Campo: O campo observacao da tabela ocorrencias_escala fornece contexto adicional como "extra fixo" para justificar a ocorrência
- OES-DS-019: Definição de Campo: Os campos data e hora da tabela ocorrencias_escala permitem agendar ocorrências futuras ou registrar horários específicos de eventos
- OES-DS-020: Definição de Campo: O campo whatsapp da tabela ocorrencias_escala permite envio de notificações automáticas sobre a ocorrência
- OES-DS-021: Definição de Tabela: A estrutura da tabela ocorrencias_escala suporta múltiplas ocorrências por escala, permitindo registro de diversos eventos em um único agendamento

## Sinônimos

- OES-SN-001: Definição de Sinônimos: A tabela ocorrencias_escala é sinônimo de: ocorrência de escala, ocorrências de escala, eventos de escala, alterações de agendamento, registro de ocorrências operacionais, mudanças de plantão
- OES-SN-002: Definição de Sinônimos: O campo escala_id da tabela ocorrencias_escala é sinônimo de: identificador da escala, agendamento, plantão
- OES-SN-003: Definição de Sinônimos: O campo assistido_id da tabela ocorrencias_escala é sinônimo de: paciente, cliente, pessoa assistida
- OES-SN-004: Definição de Sinônimos: O campo guardiao_id da tabela ocorrencias_escala é sinônimo de: responsável, familiar, guardião do assistido
- OES-SN-005: Definição de Sinônimos: O campo ocorrencia da tabela ocorrencias_escala é sinônimo de: tipo de evento, código da ocorrência, categoria
- OES-SN-006: Definição de Sinônimos: O campo substituto_id da tabela ocorrencias_escala é sinônimo de: cuidador substituto, funcionário de cobertura, replacement
- OES-SN-007: Definição de Sinônimos: O campo descontar_falta da tabela ocorrencias_escala é sinônimo de: desconto por ausência, penalidade, abatimento
- OES-SN-008: Definição de Sinônimos: O campo extra da tabela ocorrencias_escala é sinônimo de: hora extra, adicional, serviço extra
- OES-SN-009: Definição de Sinônimos: O campo is_perda da tabela ocorrencias_escala é sinônimo de: perda de receita, cancelamento, prejuízo
- OES-SN-010: Definição de Sinônimos: O campo is_editable da tabela ocorrencias_escala é sinônimo de: editável, modificável, permite alteração

## Campos

### Identificação

- OES-CP-ID-001: Definição de Campo: O campo id da tabela ocorrencias_escala é do tipo char(36) e representa a chave primária UUID que identifica unicamente cada ocorrência de escala
- OES-CP-ID-002: Definição de Campo: O campo escala_id da tabela ocorrencias_escala é do tipo char(36), obrigatório, e representa a chave estrangeira que identifica a escala relacionada
- OES-CP-ID-003: Definição de Campo: O campo assistido_id da tabela ocorrencias_escala é do tipo char(36), obrigatório, e representa a chave estrangeira que identifica o assistido relacionado
- OES-CP-ID-004: Definição de Campo: O campo guardiao_id da tabela ocorrencias_escala é do tipo char(36), opcional, e representa a chave estrangeira que identifica o guardião relacionado
- OES-CP-ID-005: Definição de Campo: O campo substituto_id da tabela ocorrencias_escala é do tipo char(36), opcional, e representa a chave estrangeira que identifica o funcionário substituto

### Dados da Ocorrência

- OES-CP-OP-001: Definição de Campo: O campo ocorrencia da tabela ocorrencias_escala é do tipo tinyint, obrigatório, e armazena o código numérico que identifica o tipo de ocorrência
- OES-CP-OT-001: Definição de Campo: O campo observacao da tabela ocorrencias_escala é do tipo text, opcional, e armazena descrições e notas sobre a ocorrência

### Controle Financeiro

- OES-CP-FN-001: Definição de Campo: O campo descontar_falta da tabela ocorrencias_escala é do tipo varchar(3), opcional, e indica se deve haver desconto por falta (provavelmente "Sim" ou "Não")
- OES-CP-FN-002: Definição de Campo: O campo extra da tabela ocorrencias_escala é do tipo varchar(3), opcional, e indica se a ocorrência gera hora extra ou adicional (valores: "Sim" ou "Não")
- OES-CP-FN-003: Definição de Campo: O campo valor da tabela ocorrencias_escala é do tipo double(18,2), opcional, e armazena o valor monetário associado à ocorrência
- OES-CP-FN-004: Definição de Campo: O campo cobranca da tabela ocorrencias_escala é do tipo varchar(3), opcional, e indica se deve haver cobrança adicional
- OES-CP-FN-005: Definição de Campo: O campo valor_cobranca da tabela ocorrencias_escala é do tipo double(18,2), opcional, e armazena o valor da cobrança adicional

### Controle de Perda

- OES-CP-OP-002: Definição de Campo: O campo is_perda da tabela ocorrencias_escala é do tipo tinyint(1), obrigatório, com valor padrão 0, e indica se a ocorrência representa perda de receita (0=não, 1=sim)
- OES-CP-OP-003: Definição de Campo: O campo motivo_perda da tabela ocorrencias_escala é do tipo varchar(191), opcional, e armazena o motivo da perda de receita quando is_perda=1

### Agendamento e Notificação

- OES-CP-OT-002: Definição de Campo: O campo data da tabela ocorrencias_escala é do tipo date, opcional, e armazena a data específica da ocorrência
- OES-CP-OT-003: Definição de Campo: O campo hora da tabela ocorrencias_escala é do tipo varchar(5), opcional, e armazena a hora da ocorrência no formato HH:MM
- OES-CP-OT-004: Definição de Campo: O campo lembrete da tabela ocorrencias_escala é do tipo varchar(3), opcional, e indica se deve enviar lembrete
- OES-CP-CT-001: Definição de Campo: O campo whatsapp da tabela ocorrencias_escala é do tipo varchar(20), opcional, e armazena número de telefone para notificação via WhatsApp

### Controle de Edição

- OES-CP-OP-004: Definição de Campo: O campo is_editable da tabela ocorrencias_escala é do tipo tinyint(1), obrigatório, com valor padrão 1, e indica se a ocorrência pode ser editada (0=não editável, 1=editável)

### Sistema

- OES-CP-SY-001: Definição de Campo: O campo created_at da tabela ocorrencias_escala é do tipo timestamp e registra a data e hora de criação do registro
- OES-CP-SY-002: Definição de Campo: O campo updated_at da tabela ocorrencias_escala é do tipo timestamp e registra a data e hora da última atualização do registro

## Relacionamentos

- OES-RL-001: Definição de Relacionamento: A tabela ocorrencias_escala se relaciona com calendario_escalas através do campo escala_id, estabelecendo uma relação N:1 onde múltiplas ocorrências podem pertencer a uma escala
- OES-RL-002: Definição de Relacionamento: A tabela ocorrencias_escala se relaciona com assistidos através do campo assistido_id, estabelecendo uma relação N:1 onde múltiplas ocorrências podem pertencer a um assistido
- OES-RL-003: Definição de Relacionamento: A tabela ocorrencias_escala se relaciona com guardioes_assistidos através do campo guardiao_id, estabelecendo uma relação N:1 opcional
- OES-RL-004: Definição de Relacionamento: A tabela ocorrencias_escala se relaciona com funcionarios através do campo substituto_id, estabelecendo uma relação N:1 opcional para registrar substituições
- OES-RL-005: Definição de Relacionamento: A tabela ocorrencias_escala possui constraint ocorrencias_escala_escala_id_foreign que garante a integridade referencial com calendario_escalas
- OES-RL-006: Definição de Relacionamento: A tabela ocorrencias_escala possui constraint ocorrencias_escala_assistido_id_foreign que garante a integridade referencial com assistidos
- OES-RL-007: Definição de Relacionamento: A tabela ocorrencias_escala possui constraint ocorrencias_escala_guardiao_id_foreign que garante a integridade referencial com guardioes_assistidos
- OES-RL-008: Definição de Relacionamento: A tabela ocorrencias_escala possui constraint ocorrencias_escala_substituto_id_foreign que garante a integridade referencial com funcionarios

## Valores possíveis

- OES-VP-001: Definição de Valores Possível: O campo ocorrencia da tabela ocorrencias_escala pode ter valores numéricos como 5, entre outros, cada um representando um tipo específico de evento de escala
- OES-VP-002: Definição de Valores Possível: O campo descontar_falta da tabela ocorrencias_escala pode ter valores: "Sim", "Não" ou NULL
- OES-VP-003: Definição de Valores Possível: O campo extra da tabela ocorrencias_escala pode ter valores: "Sim", "Não" ou NULL
- OES-VP-004: Definição de Valores Possível: O campo cobranca da tabela ocorrencias_escala pode ter valores: "Sim", "Não" ou NULL
- OES-VP-005: Definição de Valores Possível: O campo lembrete da tabela ocorrencias_escala pode ter valores: "Sim", "Não" ou NULL
- OES-VP-006: Definição de Valores Possível: O campo is_perda da tabela ocorrencias_escala pode ter valores: 0 (não é perda) ou 1 (é perda de receita)
- OES-VP-007: Definição de Valores Possível: O campo is_editable da tabela ocorrencias_escala pode ter valores: 0 (não editável, bloqueado) ou 1 (editável, padrão)
- OES-VP-008: Definição de Valores Possível: O campo hora da tabela ocorrencias_escala segue formato HH:MM para horários
- OES-VP-009: Definição de Valores Possível: O campo valor e valor_cobranca da tabela ocorrencias_escala podem armazenar valores monetários com precisão de 2 casas decimais
