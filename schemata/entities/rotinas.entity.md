---
entity: rotinas
type:
  - entity
  - entidade
table_name: rotinas
related_to:
  - assistidos
  - users
  - unidades
domain: documentacao_cuidados
tags:
  - assistencia
  - rotina
  - diario
  - assistido
  - sono
  - atividades
  - multi_tenancy
  - monitoramento
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table rotinas

## Descrição Semântica

- ROT-DS-001: A tabela rotinas é responsável por armazenar registros diários de rotina e atividades dos assistidos
- ROT-DS-002: A tabela rotinas possui chave primária UUID representada pelo campo id
- ROT-DS-003: A tabela rotinas armazena dados sobre sono, visitas, saídas, humor, terapias, intercorrências e estado geral do assistido
- ROT-DS-004: A tabela rotinas possui controles de auditoria via campos created_at e updated_at
- ROT-DS-005: A tabela rotinas garante unicidade através do campo id (chave primária)
- ROT-DS-006: A tabela rotinas suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- ROT-DS-007: A tabela rotinas mantém informações detalhadas sobre padrões de sono e eventos noturnos
- ROT-DS-008: A tabela rotinas permite rastrear intercorrências e o estado emocional/físico do assistido ao longo do tempo
- ROT-DS-009: A tabela rotinas implementa controle de envio e contador de falhas para integração com sistemas externos

## Sinônimos

- ROT-SN-001: A tabela rotinas é sinônimo de: rotina, rotinas, diário de cuidados, registro de atividades diárias, relatório diário, acompanhamento diário
- ROT-SN-002: O campo dormiu_as da tabela rotinas é sinônimo de: horário que dormiu, início do sono, quando foi dormir
- ROT-SN-003: O campo acordou_as da tabela rotinas é sinônimo de: horário que acordou, término do sono, quando levantou
- ROT-SN-004: O campo recebeu_visita da tabela rotinas é sinônimo de: teve visita, visitantes, recebeu alguém
- ROT-SN-005: O campo saiu_casa da tabela rotinas é sinônimo de: saiu de casa, teve passeio, saiu para fora
- ROT-SN-006: O campo humor da tabela rotinas é sinônimo de: estado emocional, disposição, ânimo
- ROT-SN-007: O campo intercorrencia da tabela rotinas é sinônimo de: evento inesperado, incidente, ocorrência
- ROT-SN-008: O campo enviado da tabela rotinas é sinônimo de: relatório enviado, status de envio, notificação enviada

## Campos

### Identificação (CP-ID)

- ROT-CP-ID-001: O campo id da tabela rotinas é a chave primária UUID do tipo char(36)
- ROT-CP-ID-002: O campo assistido_id da tabela rotinas é uma chave estrangeira UUID obrigatória do tipo char(36) que referencia a tabela assistidos
- ROT-CP-ID-003: O campo guardiao_id da tabela rotinas é uma chave estrangeira UUID opcional do tipo char(36) que referencia a tabela users
- ROT-CP-ID-004: O campo tenant_id da tabela rotinas é uma chave estrangeira do tipo bigint unsigned que referencia a tabela unidades **[MULTI-TENANCY]**

### Operacional (CP-OP)

- ROT-CP-OP-001: O campo dormiu_as da tabela rotinas é um campo varchar(60) opcional que registra o horário em que o assistido foi dormir
- ROT-CP-OP-002: O campo acordou_as da tabela rotinas é um campo varchar(60) opcional que registra o horário em que o assistido acordou
- ROT-CP-OP-003: O campo recebeu_visita da tabela rotinas é um campo tinyint opcional que indica se houve visitas
- ROT-CP-OP-004: O campo qual_visita da tabela rotinas é um campo varchar(60) opcional que identifica quem visitou
- ROT-CP-OP-005: O campo saiu_casa da tabela rotinas é um campo tinyint opcional que indica se o assistido saiu de casa
- ROT-CP-OP-006: O campo onde da tabela rotinas é um campo varchar(60) opcional que registra para onde o assistido foi
- ROT-CP-OP-007: O campo humor da tabela rotinas é um campo tinyint opcional que classifica o estado emocional
- ROT-CP-OP-008: O campo fez_terapia da tabela rotinas é um campo tinyint opcional que indica se houve terapia
- ROT-CP-OP-009: O campo intercorrencia da tabela rotinas é um campo tinyint opcional que indica se houve intercorrências
- ROT-CP-OP-010: O campo qual_intercorrencia da tabela rotinas é um campo text opcional que descreve a intercorrência
- ROT-CP-OP-011: O campo enviado da tabela rotinas é um campo char(36) com padrão '0' que indica se o relatório foi enviado
- ROT-CP-OP-012: O campo saiu_noite_as da tabela rotinas é um campo varchar(5) opcional que registra o horário de saída durante a noite
- ROT-CP-OP-013: O campo acordou_noite da tabela rotinas é um campo tinyint opcional que indica se acordou durante a noite
- ROT-CP-OP-014: O campo porque_acordou da tabela rotinas é um campo varchar(100) opcional que descreve o motivo de acordar durante a noite
- ROT-CP-OP-015: O campo qualidade_sono da tabela rotinas é um campo tinyint opcional que classifica a qualidade do sono
- ROT-CP-OP-016: O campo estado_assistido da tabela rotinas é um campo tinyint opcional que classifica o estado geral do assistido
- ROT-CP-OP-017: O campo failure_counter da tabela rotinas é um campo int com padrão 0 que conta falhas de envio

### Sistema (CP-SY)

- ROT-CP-SY-001: O campo created_at da tabela rotinas é um timestamp que registra a data e hora de criação do registro
- ROT-CP-SY-002: O campo updated_at da tabela rotinas é um timestamp que registra a data e hora da última atualização

## Relacionamentos

- ROT-RL-001: A tabela rotinas se relaciona com assistidos através do campo assistido_id com DELETE CASCADE
- ROT-RL-002: A tabela rotinas se relaciona com users através do campo guardiao_id
- ROT-RL-003: A tabela rotinas se relaciona com unidades através do campo tenant_id
- ROT-RL-004: A tabela rotinas permite múltiplos registros diários para o mesmo assistido ao longo do tempo

## Valores possíveis

- ROT-VP-001: Campos booleanos (recebeu_visita, saiu_casa, fez_terapia, intercorrencia, acordou_noite) podem ter: NULL, 0 (não), 1 (sim)
- ROT-VP-002: O campo humor pode ter valores como: 1 (ótimo), 2 (bom), 3 (regular), 4 (ruim), 5 (péssimo)
- ROT-VP-003: O campo qualidade_sono pode ter valores como: 1 (excelente), 2 (boa), 3 (regular), 4 (ruim), 5 (péssima)
- ROT-VP-004: O campo estado_assistido pode ter valores representando estados como: 1 (estável), 2 (melhorando), 3 (piorando), 4 (crítico)
- ROT-VP-005: O campo enviado pode ter valores: '0' (não enviado - padrão), '1' ou UUID indicando envio

## Regras de Negócio

- ROT-RN-001: A tabela rotinas permite registrar diariamente as atividades, eventos e estado do assistido
- ROT-RN-002: Registros da tabela rotinas devem sempre referenciar um assistido válido
- ROT-RN-003: A tabela rotinas possui DELETE CASCADE no relacionamento com assistidos, removendo rotinas quando o assistido é excluído
- ROT-RN-004: A tabela rotinas suporta multi-tenancy permitindo isolar registros por unidade
- ROT-RN-005: O campo failure_counter permite rastrear tentativas falhadas de envio de relatórios
- ROT-RN-006: A tabela rotinas captura informações detalhadas sobre padrões de sono incluindo acordadas noturnas
- ROT-RN-007: O campo guardiao_id permite identificar qual guardião recebeu ou tem acesso ao relatório
- ROT-RN-008: Múltiplas rotinas podem ser registradas para o mesmo assistido, criando histórico temporal
- ROT-RN-009: A tabela rotinas é fundamental para acompanhamento da evolução do assistido e comunicação com familiares
- ROT-RN-010: O registro detalhado de rotina permite identificar padrões, mudanças de comportamento e necessidades do assistido
