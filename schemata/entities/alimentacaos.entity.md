---
entity: alimentacaos
type:
  - entity
  - entidade
table_name: alimentacaos
related_to:
  - assistidos
  - users
  - unidades
domain: documentacao_cuidados
tags:
  - alimentacao
  - nutricao
  - cuidados_diarios
  - monitoramento
  - saude
  - phi
  - lgpd
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table alimentacaos

## Descrição Semântica

- ALM-DS-001: Definição de Tabela: A tabela alimentacaos tem os campos id, assistido_id, guardiao_id, tenant_id, aceitou_cafe, oque_comeu_cafe, teve_engasgo_cafe, observacao_cafe, almocou, oque_comeu_almoco, teve_engasgo_almoco, observacao_almoco, lanche, oque_comeu_lanche, teve_engasgo_lanche, observacao_lanche, jantou, oque_comeu_janta, teve_engasgo_janta, observacao_janta, aceitou_cafe_noturno, oque_comeu_cafe_noturno, teve_engasgo_cafe_noturno, observacao_cafe_noturno, enviado, failure_counter, created_at, updated_at
- ALM-DS-002: Definição de Tabela: A tabela alimentacaos é responsável por registrar dados de alimentação e ingestão de alimentos de pacientes assistidos em instituições de cuidado
- ALM-DS-003: Definição de Tabela: A tabela alimentacaos possui chave primária UUID representada pelo campo id
- ALM-DS-004: Definição de Tabela: A tabela alimentacaos armazena dados sobre cinco refeições diárias (café da manhã, almoço, lanche, jantar, café noturno) incluindo aceitação, descrição dos alimentos, incidentes de engasgo e observações do cuidador
- ALM-DS-005: Definição de Tabela: A tabela alimentacaos possui controles de auditoria via campos created_at e updated_at
- ALM-DS-006: Definição de Tabela: A tabela alimentacaos não possui campos de unicidade além da chave primária
- ALM-DS-007: Definição de Tabela: A tabela alimentacaos suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- ALM-DS-008: Definição de Tabela: A tabela alimentacaos mantém informações operacionais como status de envio (enviado) e contador de falhas (failure_counter)
- ALM-DS-009: Definição de Tabela: A tabela alimentacaos armazena informações protegidas de saúde (PHI) sujeitas a regulamentações de proteção de dados em saúde
- ALM-DS-010: Definição de Tabela: A tabela alimentacaos é parte crítica do sistema de documentação de cuidados diários para monitoramento nutricional e de segurança alimentar
- ALM-DS-011: Definição de Tabela: A tabela alimentacaos registra até cinco refeições diárias para cada assistido (café, almoço, lanche, jantar, café noturno)
- ALM-DS-012: Definição de Tabela: A tabela alimentacaos permite rastreamento de incidentes de segurança alimentar através dos campos teve_engasgo_*
- ALM-DS-013: Definição de Tabela: A tabela alimentacaos suporta documentação detalhada através de campos de observação em formato texto livre
- ALM-DS-014: Definição de Tabela: A tabela alimentacaos possui sistema de controle de envio/sincronização através dos campos enviado e failure_counter
- ALM-DS-015: Definição de Tabela: A tabela alimentacaos registra o cuidador responsável pela documentação através do campo guardiao_id
- ALM-DS-016: Definição de Tabela: A tabela alimentacaos é parte essencial do sistema de monitoramento nutricional e cumprimento de requisitos regulatórios em instituições de cuidado
- ALM-DS-017: Definição de Tabela: A tabela alimentacaos armazena dados sensíveis de saúde (PHI) que devem ser tratados conforme regulamentações de proteção de dados
- ALM-DS-018: Definição de Tabela: Registros da tabela alimentacaos são automaticamente excluídos quando o assistido correspondente é removido do sistema (CASCADE DELETE)

## Sinônimos

- ALM-SN-001: Definição de Sinônimos: A tabela alimentacaos é sinônimo de: alimentação, alimentações, registros de refeições, histórico de alimentação, diário alimentar, controle de ingestão, monitoramento nutricional
- ALM-SN-002: Definição de Sinônimos: O campo aceitou_cafe da tabela alimentacaos é sinônimo de: tomou café da manhã, fez café, consumiu café
- ALM-SN-003: Definição de Sinônimos: O campo almocou da tabela alimentacaos é sinônimo de: fez almoço, aceitou almoço, consumiu almoço
- ALM-SN-004: Definição de Sinônimos: O campo lanche da tabela alimentacaos é sinônimo de: fez lanche, consumiu lanche da tarde
- ALM-SN-005: Definição de Sinônimos: O campo jantou da tabela alimentacaos é sinônimo de: fez jantar, aceitou jantar, consumiu jantar
- ALM-SN-006: Definição de Sinônimos: O campo aceitou_cafe_noturno da tabela alimentacaos é sinônimo de: fez ceia, consumiu café noturno, lanche noturno
- ALM-SN-007: Definição de Sinônimos: Os campos teve_engasgo_* da tabela alimentacaos são sinônimos de: engasgou, apresentou disfagia, teve dificuldade para engolir, incidente de deglutição
- ALM-SN-008: Definição de Sinônimos: Os campos oque_comeu_* da tabela alimentacaos são sinônimos de: alimentos consumidos, descrição da refeição, cardápio consumido
- ALM-SN-009: Definição de Sinônimos: Os campos observacao_* da tabela alimentacaos são sinônimos de: notas do cuidador, observações clínicas, anotações de enfermagem
- ALM-SN-010: Definição de Sinônimos: O campo assistido_id da tabela alimentacaos é sinônimo de: paciente, pessoa assistida, residente, cuidado
- ALM-SN-011: Definição de Sinônimos: O campo guardiao_id da tabela alimentacaos é sinônimo de: cuidador, responsável pelo registro, profissional de enfermagem, técnico de enfermagem

## Campos

### Identificação
- ALM-CP-ID-001: Definição de Campo: O campo id da tabela alimentacaos é a chave primária do tipo char(36) UUID que identifica unicamente cada registro de alimentação
- ALM-CP-ID-002: Definição de Campo: O campo assistido_id da tabela alimentacaos é chave estrangeira char(36) UUID obrigatória que referencia o paciente assistido em assistidos(id)
- ALM-CP-ID-003: Definição de Campo: O campo guardiao_id da tabela alimentacaos é chave estrangeira char(36) UUID opcional que referencia o cuidador responsável pelo registro em users(id)
- ALM-CP-ID-004: Definição de Campo: O campo tenant_id da tabela alimentacaos é chave estrangeira bigint unsigned obrigatória que referencia a unidade de atendimento em unidades(id)

### Café da Manhã
- ALM-CP-OT-001: Definição de Campo: O campo aceitou_cafe da tabela alimentacaos é tinyint opcional que indica se o assistido aceitou/consumiu o café da manhã
- ALM-CP-OT-002: Definição de Campo: O campo oque_comeu_cafe da tabela alimentacaos é varchar(100) opcional que descreve os alimentos consumidos no café da manhã
- ALM-CP-OT-003: Definição de Campo: O campo teve_engasgo_cafe da tabela alimentacaos é tinyint opcional que indica se houve incidente de engasgo durante o café da manhã
- ALM-CP-OT-004: Definição de Campo: O campo observacao_cafe da tabela alimentacaos é text opcional que registra observações do cuidador sobre o café da manhã

### Almoço
- ALM-CP-OT-005: Definição de Campo: O campo almocou da tabela alimentacaos é tinyint opcional que indica se o assistido aceitou/consumiu o almoço
- ALM-CP-OT-006: Definição de Campo: O campo oque_comeu_almoco da tabela alimentacaos é varchar(100) opcional que descreve os alimentos consumidos no almoço
- ALM-CP-OT-007: Definição de Campo: O campo teve_engasgo_almoco da tabela alimentacaos é tinyint opcional que indica se houve incidente de engasgo durante o almoço
- ALM-CP-OT-008: Definição de Campo: O campo observacao_almoco da tabela alimentacaos é text opcional que registra observações do cuidador sobre o almoço

### Lanche
- ALM-CP-OT-009: Definição de Campo: O campo lanche da tabela alimentacaos é tinyint opcional que indica se o assistido aceitou/consumiu o lanche da tarde
- ALM-CP-OT-010: Definição de Campo: O campo oque_comeu_lanche da tabela alimentacaos é varchar(100) opcional que descreve os alimentos consumidos no lanche
- ALM-CP-OT-011: Definição de Campo: O campo teve_engasgo_lanche da tabela alimentacaos é tinyint opcional que indica se houve incidente de engasgo durante o lanche
- ALM-CP-OT-012: Definição de Campo: O campo observacao_lanche da tabela alimentacaos é text opcional que registra observações do cuidador sobre o lanche

### Jantar
- ALM-CP-OT-013: Definição de Campo: O campo jantou da tabela alimentacaos é tinyint opcional que indica se o assistido aceitou/consumiu o jantar
- ALM-CP-OT-014: Definição de Campo: O campo oque_comeu_janta da tabela alimentacaos é varchar(100) opcional que descreve os alimentos consumidos no jantar
- ALM-CP-OT-015: Definição de Campo: O campo teve_engasgo_janta da tabela alimentacaos é tinyint opcional que indica se houve incidente de engasgo durante o jantar
- ALM-CP-OT-016: Definição de Campo: O campo observacao_janta da tabela alimentacaos é text opcional que registra observações do cuidador sobre o jantar

### Café Noturno
- ALM-CP-OT-017: Definição de Campo: O campo aceitou_cafe_noturno da tabela alimentacaos é tinyint opcional que indica se o assistido aceitou/consumiu a ceia/café noturno
- ALM-CP-OT-018: Definição de Campo: O campo oque_comeu_cafe_noturno da tabela alimentacaos é varchar(100) opcional que descreve os alimentos consumidos no café noturno
- ALM-CP-OT-019: Definição de Campo: O campo teve_engasgo_cafe_noturno da tabela alimentacaos é tinyint opcional que indica se houve incidente de engasgo durante o café noturno
- ALM-CP-OT-020: Definição de Campo: O campo observacao_cafe_noturno da tabela alimentacaos é text opcional que registra observações do cuidador sobre o café noturno

### Sistema
- ALM-CP-SY-001: Definição de Campo: O campo tenant_id da tabela alimentacaos é a referência à unidade de atendimento para isolamento multi-tenant
- ALM-CP-SY-002: Definição de Campo: O campo created_at da tabela alimentacaos é timestamp opcional que registra a data e hora de criação do registro
- ALM-CP-SY-003: Definição de Campo: O campo updated_at da tabela alimentacaos é timestamp opcional que registra a data e hora da última atualização do registro
- ALM-CP-SY-004: Definição de Campo: O campo enviado da tabela alimentacaos é char(36) obrigatório com valor padrão '0' que controla o status de envio/sincronização do registro
- ALM-CP-SY-005: Definição de Campo: O campo failure_counter da tabela alimentacaos é int obrigatório com valor padrão 0 que conta falhas de processamento ou sincronização

## Relacionamentos

- ALM-RL-001: Definição de Relacionamento: A tabela alimentacaos se relaciona com a tabela assistidos através do campo assistido_id com constraint ON DELETE CASCADE
- ALM-RL-002: Definição de Relacionamento: A tabela alimentacaos se relaciona com a tabela users através do campo guardiao_id para identificar o cuidador responsável pelo registro
- ALM-RL-003: Definição de Relacionamento: A tabela alimentacaos se relaciona com a tabela unidades através do campo tenant_id para isolamento multi-tenant
- ALM-RL-004: Definição de Relacionamento: A tabela alimentacaos possui índice alimentacaos_tenant_id_foreign para otimizar consultas por unidade
- ALM-RL-005: Definição de Relacionamento: A tabela alimentacaos possui índice alimentacaos_assistido_id_foreign para otimizar consultas por assistido
- ALM-RL-006: Definição de Relacionamento: A tabela alimentacaos possui índice alimentacaos_guardiao_id_foreign para otimizar consultas por cuidador

## Valores possíveis

- ALM-VP-001: Definição de Valores Possível: Os campos aceitou_cafe, almocou, lanche, jantou, aceitou_cafe_noturno da tabela alimentacaos podem ter os valores: 1 (sim, aceitou/consumiu), 2 (não, recusou), NULL (não aplicável ou não informado)
- ALM-VP-002: Definição de Valores Possível: Os campos teve_engasgo_cafe, teve_engasgo_almoco, teve_engasgo_lanche, teve_engasgo_janta, teve_engasgo_cafe_noturno da tabela alimentacaos podem ter os valores: 1 (sim, houve engasgo), 0 (não houve engasgo), NULL (não informado)
- ALM-VP-003: Definição de Valores Possível: Os campos oque_comeu_cafe, oque_comeu_almoco, oque_comeu_lanche, oque_comeu_janta, oque_comeu_cafe_noturno da tabela alimentacaos aceitam descrições de até 100 caracteres como: "Café com pão de forma", "Arroz feijão, frango grelhado, salada", "Suco e bolacha", "Sopa de legumes"
- ALM-VP-004: Definição de Valores Possível: O campo enviado da tabela alimentacaos pode ter valores como: '0' (não enviado), UUID (identificador de envio), ou outros valores de controle de sincronização
- ALM-VP-005: Definição de Valores Possível: O campo failure_counter da tabela alimentacaos aceita valores inteiros não negativos indicando quantidade de tentativas falhadas de processamento
