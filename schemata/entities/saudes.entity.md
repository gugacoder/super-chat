---
entity: saudes
type:
  - entity
  - entidade
table_name: saudes
related_to:
  - assistidos
  - users
  - unidades
domain: documentacao_cuidados
tags:
  - saude
  - cuidado_paciente
  - monitoramento_diario
  - cuidados
  - registros_saude
  - multi_tenancy
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table saudes

## Descrição Semântica

- SAU-DS-001: A tabela saudes é responsável por armazenar registros diários de saúde e bem-estar de pacientes assistidos por cuidadores
- SAU-DS-002: A tabela saudes possui chave primária UUID representada pelo campo id
- SAU-DS-003: A tabela saudes armazena dados sobre eliminações fisiológicas, dores, medicamentos, alterações de pele e observações gerais de saúde
- SAU-DS-004: A tabela saudes possui controles de auditoria via campos created_at e updated_at
- SAU-DS-005: A tabela saudes garante unicidade através do campo id (chave primária)
- SAU-DS-006: A tabela saudes suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- SAU-DS-007: A tabela saudes rastreia o guardião responsável pelo registro através do campo guardiao_id
- SAU-DS-008: A tabela saudes implementa contador de falhas e controle de envio para integração com sistemas externos

## Sinônimos

- SAU-SN-001: A tabela saudes é sinônimo de: saúde, saúdes, registros de saúde diária, monitoramento de pacientes, avaliação de bem-estar, fichas de acompanhamento
- SAU-SN-002: O campo diurese_presente da tabela saudes é sinônimo de: micção registrada, eliminação urinária, urinou
- SAU-SN-003: O campo evacuacao_presente da tabela saudes é sinônimo de: evacuação registrada, eliminação intestinal, evacuou
- SAU-SN-004: O campo alguma_dor da tabela saudes é sinônimo de: queixa de dor, dor relatada, apresenta dor
- SAU-SN-005: O campo alteracao_pele da tabela saudes é sinônimo de: lesão de pele, problema dermatológico, ferida, escara
- SAU-SN-006: O campo guardiao_id da tabela saudes é sinônimo de: cuidador responsável, profissional que registrou

## Campos

### Identificação
- SAU-CP-ID-001: O campo id da tabela saudes é a chave primária do tipo char(36) UUID que identifica unicamente cada registro de saúde
- SAU-CP-ID-002: O campo assistido_id da tabela saudes é chave estrangeira char(36) UUID obrigatória que referencia o paciente em assistidos(id)
- SAU-CP-ID-003: O campo guardiao_id da tabela saudes é chave estrangeira char(36) UUID opcional que referencia o cuidador responsável em users(id)
- SAU-CP-ID-004: O campo tenant_id da tabela saudes é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)

### Outros
- SAU-CP-OT-001: O campo diurese_presente da tabela saudes é tinyint opcional que indica se houve diurese (micção) no período
- SAU-CP-OT-002: O campo evacuacao_presente da tabela saudes é tinyint opcional que indica se houve evacuação no período
- SAU-CP-OT-003: O campo dois_dias_sem_evacuar da tabela saudes é tinyint opcional que sinaliza constipação (2+ dias sem evacuar)
- SAU-CP-OT-004: O campo alguma_dor da tabela saudes é tinyint opcional que indica se o assistido relatou dor
- SAU-CP-OT-005: O campo regiao_dor da tabela saudes é varchar(60) opcional que especifica a região corporal onde há dor
- SAU-CP-OT-006: O campo qual_conduta da tabela saudes é varchar(60) opcional que descreve a conduta tomada em relação à dor
- SAU-CP-OT-007: O campo aceitou_medicamento da tabela saudes é tinyint opcional que indica se o assistido aceitou tomar medicamento
- SAU-CP-OT-008: O campo qual_medicamento da tabela saudes é tinyint opcional que identifica qual medicamento foi administrado
- SAU-CP-OT-009: O campo motivo da tabela saudes é varchar(60) opcional que registra o motivo de recusa de medicamento
- SAU-CP-OT-010: O campo alteracao_pele da tabela saudes é tinyint opcional que indica se há alterações/lesões na pele
- SAU-CP-OT-011: O campo regiao_alteracao_pele da tabela saudes é varchar(60) opcional que especifica a região corporal com alteração de pele
- SAU-CP-OT-012: O campo qual_alteracao_pele da tabela saudes é varchar(60) opcional que descreve o tipo de alteração de pele
- SAU-CP-OT-013: O campo conduta_regiao_afetada da tabela saudes é text opcional que descreve condutas tomadas para região afetada
- SAU-CP-OT-014: O campo tomou_todos_medicamentos da tabela saudes é tinyint opcional que indica se todos os medicamentos prescritos foram tomados
- SAU-CP-OT-015: O campo observacao da tabela saudes é text opcional que armazena observações gerais sobre o estado de saúde
- SAU-CP-OT-016: O campo enviado da tabela saudes é char(36) obrigatório com padrão '0' que controla status de envio para sistemas externos
- SAU-CP-OT-017: O campo failure_counter da tabela saudes é int obrigatório com padrão 0 que conta tentativas falhadas de processamento/envio

### Sistema
- SAU-CP-SY-001: O campo tenant_id da tabela saudes é a referência à unidade para isolamento multi-tenant
- SAU-CP-SY-002: O campo created_at da tabela saudes é timestamp opcional que registra a data e hora de criação do registro
- SAU-CP-SY-003: O campo updated_at da tabela saudes é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- SAU-RL-001: A tabela saudes se relaciona com assistidos através do campo assistido_id identificando o paciente monitorado
- SAU-RL-002: A tabela saudes se relaciona com users através do campo guardiao_id identificando o cuidador responsável pelo registro
- SAU-RL-003: A tabela saudes se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- SAU-RL-004: A tabela saudes possui constraint saudes_assistido_id_foreign com ON DELETE CASCADE garantindo exclusão em cascata
- SAU-RL-005: A tabela saudes possui constraint saudes_guardiao_id_foreign garantindo integridade referencial com users
- SAU-RL-006: A tabela saudes possui constraint saudes_tenant_id_foreign garantindo integridade referencial com unidades
- SAU-RL-007: A tabela saudes possui múltiplos índices para otimização de consultas por assistido, guardião e unidade

## Valores possíveis

- SAU-VP-001: O campo diurese_presente pode ter os valores: 1 (sim, houve diurese), 0 (não houve diurese), NULL (não registrado)
- SAU-VP-002: O campo evacuacao_presente pode ter os valores: 1 (sim, houve evacuação), 0 (não houve evacuação), NULL (não registrado)
- SAU-VP-003: O campo dois_dias_sem_evacuar pode ter os valores: 1 (sim, 2+ dias sem evacuar), 0 (não), NULL (não aplicável)
- SAU-VP-004: O campo alguma_dor pode ter os valores: 1 (sim, apresenta dor), 0 (não apresenta dor), NULL (não avaliado)
- SAU-VP-005: O campo regiao_dor pode conter valores como: "cabeça", "abdomen", "costas", "pernas", "braços", "torax"
- SAU-VP-006: O campo aceitou_medicamento pode ter os valores: 1 (aceitou), 0 (recusou), NULL (não aplicável)
- SAU-VP-007: O campo alteracao_pele pode ter os valores: 1 (sim, há alteração), 0 (não há alteração), NULL (não avaliado)
- SAU-VP-008: O campo qual_alteracao_pele pode conter valores como: "escara", "hematoma", "ferida", "ressecamento", "vermelhidão"
- SAU-VP-009: O campo tomou_todos_medicamentos pode ter os valores: 1 (tomou todos), 0 (não tomou todos), NULL (não aplicável)
- SAU-VP-010: O campo enviado pode ter valores como: '0' (não enviado), '1' (enviado), UUID (identificador de envio)

## Regras de Negócio

- SAU-RN-001: A tabela saudes permite registro diário de avaliação de saúde de pacientes assistidos por cuidadores
- SAU-RN-002: A tabela saudes monitora eliminações fisiológicas (diurese e evacuação) essenciais para acompanhamento geriátrico
- SAU-RN-003: A tabela saudes sinaliza constipação através do campo dois_dias_sem_evacuar para intervenção preventiva
- SAU-RN-004: A tabela saudes registra dores, localização e condutas tomadas para documentação e acompanhamento médico
- SAU-RN-005: A tabela saudes rastreia adesão medicamentosa através dos campos aceitou_medicamento e tomou_todos_medicamentos
- SAU-RN-006: A tabela saudes monitora integridade da pele identificando precocemente escaras e lesões
- SAU-RN-007: A tabela saudes com 44752 registros indica monitoramento contínuo e frequente de saúde dos assistidos
- SAU-RN-008: A tabela saudes implementa mecanismo de integração com sistemas externos através do campo enviado
- SAU-RN-009: A tabela saudes utiliza failure_counter para controle de tentativas de processamento/sincronização
- SAU-RN-010: A tabela saudes será excluída em cascata se o assistido for removido do sistema
- SAU-RN-011: A tabela saudes permite rastreamento de responsabilidade identificando qual guardião fez cada registro
- SAU-RN-012: A tabela saudes suporta multi-tenancy permitindo que diferentes unidades mantenham registros isolados
