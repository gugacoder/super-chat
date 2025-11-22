---
entity: sinal_vitals
type:
  - entity
  - entidade
table_name: sinal_vitals
related_to:
  - assistidos
  - users
  - unidades
domain: documentacao_cuidados
tags:
  - saude
  - sinais_vitais
  - monitoramento_paciente
  - dados_clinicos
  - cuidados
  - multi_tenancy
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table sinal_vitals

## Descrição Semântica

- SVT-DS-001: A tabela sinal_vitals é responsável por armazenar registros de sinais vitais de pacientes assistidos incluindo pressão arterial, frequência cardíaca, temperatura e outros indicadores
- SVT-DS-002: A tabela sinal_vitals possui chave primária UUID representada pelo campo id
- SVT-DS-003: A tabela sinal_vitals armazena dados clínicos essenciais para monitoramento de saúde: pressão arterial (sistólica/diastólica), frequência cardíaca, temperatura corporal, frequência respiratória, saturação de oxigênio e glicemia capilar
- SVT-DS-004: A tabela sinal_vitals possui controles de auditoria via campos created_at e updated_at
- SVT-DS-005: A tabela sinal_vitals suporta multi-tenancy através do campo tenant_id permitindo isolamento por unidade
- SVT-DS-007: A tabela sinal_vitals rastreia o guardião responsável pela aferição através do campo guardiao_id
- SVT-DS-008: A tabela sinal_vitals implementa contador de falhas e controle de envio para integração com sistemas externos

## Sinônimos

- SVT-SN-001: A tabela sinal_vitals é sinônimo de: sinal vital, sinais vitais, parâmetros vitais, monitoramento clínico, dados vitais
- SVT-SN-002: O campo max_pressao é sinônimo de: pressão sistólica, pressão máxima, PA sistólica
- SVT-SN-003: O campo min_pressao é sinônimo de: pressão diastólica, pressão mínima, PA diastólica
- SVT-SN-004: O campo frequencia_cardiaca é sinônimo de: FC, batimentos cardíacos, pulso, BPM
- SVT-SN-005: O campo temperatura_corporal é sinônimo de: temperatura, febre, Tax
- SVT-SN-006: O campo saturacao é sinônimo de: saturação de oxigênio, SpO2, oximetria
- SVT-SN-007: O campo glicemia_capilar é sinônimo de: glicose, dextro, HGT, glicemia

## Campos

### Identificação
- SVT-CP-ID-001: O campo id da tabela sinal_vitals é a chave primária do tipo char(36) UUID que identifica unicamente cada registro de sinais vitais
- SVT-CP-ID-002: O campo assistido_id da tabela sinal_vitals é chave estrangeira char(36) UUID obrigatória que referencia o paciente em assistidos(id)
- SVT-CP-ID-003: O campo guardiao_id da tabela sinal_vitals é chave estrangeira char(36) UUID opcional que referencia o cuidador responsável em users(id)
- SVT-CP-ID-004: O campo tenant_id da tabela sinal_vitals é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)

### Outros
- SVT-CP-OT-001: O campo max_pressao da tabela sinal_vitals é int opcional que armazena a pressão arterial sistólica (máxima) em mmHg
- SVT-CP-OT-002: O campo min_pressao da tabela sinal_vitals é int opcional que armazena a pressão arterial diastólica (mínima) em mmHg
- SVT-CP-OT-003: O campo frequencia_cardiaca da tabela sinal_vitals é int opcional que armazena a frequência cardíaca em batimentos por minuto (bpm)
- SVT-CP-OT-004: O campo temperatura_corporal da tabela sinal_vitals é decimal(18,1) opcional que armazena a temperatura corporal em graus Celsius
- SVT-CP-OT-005: O campo frequencia_respiratoria da tabela sinal_vitals é decimal(18,2) opcional que armazena a frequência respiratória em respirações por minuto
- SVT-CP-OT-006: O campo saturacao da tabela sinal_vitals é int opcional que armazena a saturação de oxigênio em percentual (SpO2)
- SVT-CP-OT-007: O campo glicemia_capilar da tabela sinal_vitals é varchar(15) opcional que armazena o valor da glicemia capilar em mg/dL
- SVT-CP-OT-008: O campo horario da tabela sinal_vitals é varchar(60) opcional que registra o horário da aferição dos sinais vitais
- SVT-CP-OT-009: O campo enviado da tabela sinal_vitals é char(36) obrigatório com padrão '0' que controla status de envio para sistemas externos
- SVT-CP-OT-010: O campo failure_counter da tabela sinal_vitals é int obrigatório com padrão 0 que conta tentativas falhadas de processamento/envio

### Sistema
- SVT-CP-SY-001: O campo tenant_id da tabela sinal_vitals é a referência à unidade para isolamento multi-tenant
- SVT-CP-SY-002: O campo created_at da tabela sinal_vitals é timestamp opcional que registra a data e hora de criação do registro
- SVT-CP-SY-003: O campo updated_at da tabela sinal_vitals é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- SVT-RL-001: A tabela sinal_vitals se relaciona com assistidos através do campo assistido_id identificando o paciente monitorado
- SVT-RL-002: A tabela sinal_vitals se relaciona com users através do campo guardiao_id identificando o cuidador que aferiu os sinais
- SVT-RL-003: A tabela sinal_vitals se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- SVT-RL-004: A tabela sinal_vitals possui constraint sinal_vitals_assistido_id_foreign com ON DELETE CASCADE garantindo exclusão em cascata
- SVT-RL-005: A tabela sinal_vitals possui constraint sinal_vitals_guardiao_id_foreign garantindo integridade referencial com users
- SVT-RL-006: A tabela sinal_vitals possui constraint sinal_vitals_tenant_id_foreign garantindo integridade referencial com unidades
- SVT-RL-007: A tabela sinal_vitals possui múltiplos índices para otimização de consultas por assistido, guardião e unidade

## Valores possíveis

- SVT-VP-001: O campo max_pressao (pressão sistólica) normalmente varia entre 90 e 180 mmHg
- SVT-VP-002: O campo min_pressao (pressão diastólica) normalmente varia entre 60 e 120 mmHg
- SVT-VP-003: O campo frequencia_cardiaca normalmente varia entre 50 e 120 bpm (adultos em repouso)
- SVT-VP-004: O campo temperatura_corporal normalmente varia entre 35.0 e 40.0 graus Celsius
- SVT-VP-005: O campo frequencia_respiratoria normalmente varia entre 12 e 20 respirações por minuto (adultos)
- SVT-VP-006: O campo saturacao normalmente varia entre 85 e 100 percentual (valores abaixo de 90% indicam hipoxemia)
- SVT-VP-007: O campo glicemia_capilar pode ter valores como: "70", "100", "150", "200" (mg/dL)
- SVT-VP-008: O campo horario pode conter valores como: "08:00", "Manhã", "Tarde", "Noite", "14:30"
- SVT-VP-009: O campo enviado pode ter valores como: '0' (não enviado), '1' (enviado), UUID (identificador de envio)

## Regras de Negócio

- SVT-RN-001: A tabela sinal_vitals permite monitoramento sistemático de sinais vitais essenciais para cuidados geriátricos e clínicos
- SVT-RN-002: A tabela sinal_vitals registra pressão arterial completa através de max_pressao (sistólica) e min_pressao (diastólica)
- SVT-RN-003: A tabela sinal_vitals com 32200 registros indica monitoramento frequente e contínuo dos assistidos
- SVT-RN-004: A tabela sinal_vitals permite identificação de alterações críticas em sinais vitais para intervenção médica
- SVT-RN-005: A tabela sinal_vitals rastreia responsabilidade identificando qual guardião realizou cada aferição
- SVT-RN-006: A tabela sinal_vitals implementa mecanismo de integração com sistemas externos através do campo enviado
- SVT-RN-007: A tabela sinal_vitals utiliza failure_counter para controle de tentativas de processamento/sincronização
- SVT-RN-008: A tabela sinal_vitals será excluída em cascata se o assistido for removido do sistema
- SVT-RN-009: A tabela sinal_vitals permite rastreamento temporal através de created_at para análise de tendências e evolução
- SVT-RN-010: A tabela sinal_vitals suporta multi-tenancy permitindo que diferentes unidades mantenham registros isolados
- SVT-RN-011: A tabela sinal_vitals pode ter campos opcionais NULL permitindo aferição parcial de sinais vitais conforme disponibilidade
- SVT-RN-012: A tabela sinal_vitals armazena glicemia como varchar permitindo flexibilidade em formato e anotações adicionais
