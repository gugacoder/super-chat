---
entity: diagnosticos
type:
  - entity
  - entidade
table_name: diagnosticos
related_to:
  - assistidos
  - unidades
domain: documentacao_cuidados
tags:
  - diagnostico
  - assistido
  - saude
  - evolucao
  - clinico
  - multi_tenancy
  - PHI
  - LGPD
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table diagnosticos

## Descrição Semântica

- DIA-DS-001: A tabela diagnosticos é responsável por armazenar informações clínicas e de saúde evolutivas dos assistidos
- DIA-DS-002: A tabela diagnosticos possui chave primária UUID representada pelo campo id
- DIA-DS-003: A tabela diagnosticos armazena dados sobre diagnósticos médicos, medidas antropométricas, alergias, autonomia e rotinas de cuidado
- DIA-DS-004: A tabela diagnosticos possui controles de auditoria via campos created_at e updated_at
- DIA-DS-005: A tabela diagnosticos suporta multi-tenancy através do campo tenant_id
- DIA-DS-006: A tabela diagnosticos mantém histórico evolutivo de condições de saúde através do campo tipo_evolucao
- DIA-DS-007: A tabela diagnosticos implementa exclusão em cascata quando o assistido é removido
- DIA-DS-008: A tabela diagnosticos armazena snapshots de informações de saúde que evoluem ao longo do tempo

## Sinônimos

- DIA-SN-001: A tabela diagnosticos é sinônimo de: diagnóstico, diagnósticos médicos, evoluções clínicas, histórico de saúde, registros médicos
- DIA-SN-002: O campo nome é sinônimo de: descrição do diagnóstico, condição clínica, CID, patologia
- DIA-SN-003: O campo peso é sinônimo de: massa corporal, peso corporal, quilogramas
- DIA-SN-004: O campo altura é sinônimo de: estatura, medida de altura, metros
- DIA-SN-005: O campo tipo_sanguineo é sinônimo de: grupo sanguíneo, tipagem sanguínea, fator RH
- DIA-SN-006: O campo usa_frauda é sinônimo de: usa fralda, necessita fralda, incontinência
- DIA-SN-007: O campo deambula é sinônimo de: caminha, movimenta-se, tem mobilidade
- DIA-SN-008: O campo lucidez é sinônimo de: consciência, orientação, estado mental, clareza mental
- DIA-SN-009: O campo tipo_evolucao é sinônimo de: tipo de registro, modalidade de evolução, classificação de evolução

## Campos

### Identificação (CP-ID)

- DIA-CP-ID-001: O campo id da tabela diagnosticos é do tipo char(36) UUID, chave primária, obrigatório, que identifica unicamente cada registro de diagnóstico
- DIA-CP-ID-002: O campo assistido_id da tabela diagnosticos é do tipo char(36) UUID, obrigatório, que referencia o assistido ao qual o diagnóstico pertence

### Diagnóstico e Clínico (CP-CL)

- DIA-CP-CL-001: O campo nome da tabela diagnosticos é do tipo varchar(8000), obrigatório, que armazena a descrição detalhada do diagnóstico médico ou condição clínica
- DIA-CP-CL-002: O campo peso da tabela diagnosticos é do tipo varchar(60), obrigatório, que armazena o peso do assistido no momento do registro
- DIA-CP-CL-003: O campo altura da tabela diagnosticos é do tipo varchar(60), obrigatório, que armazena a altura do assistido no momento do registro
- DIA-CP-CL-004: O campo tipo_sanguineo da tabela diagnosticos é do tipo tinyint, obrigatório, que indica o tipo sanguíneo do assistido
- DIA-CP-CL-005: O campo plano_saude da tabela diagnosticos é do tipo varchar(60), obrigatório, que armazena o nome do plano de saúde vigente
- DIA-CP-CL-006: O campo tem_alergia da tabela diagnosticos é do tipo tinyint, obrigatório, que indica se o assistido possui alergias
- DIA-CP-CL-007: O campo qual_alergia da tabela diagnosticos é do tipo varchar(60), opcional, que lista as alergias quando tem_alergia é verdadeiro
- DIA-CP-CL-008: O campo lucidez da tabela diagnosticos é do tipo enum('lucido','nao_lucido','episodios_confusao'), opcional, que indica o estado de consciência do assistido
- DIA-CP-CL-009: O campo dispositivos_medicos da tabela diagnosticos é do tipo varchar(255), opcional, que lista dispositivos médicos utilizados pelo assistido
- DIA-CP-CL-010: O campo terapias da tabela diagnosticos é do tipo varchar(255), opcional, que lista terapias em andamento

### Diabetes e Alimentação (CP-DI)

- DIA-CP-DI-001: O campo diabetico da tabela diagnosticos é do tipo tinyint, opcional, que indica se o assistido é diabético
- DIA-CP-DI-002: O campo insulina da tabela diagnosticos é do tipo tinyint, opcional, que indica se faz uso de insulina
- DIA-CP-DI-003: O campo glicemia_capilar da tabela diagnosticos é do tipo tinyint, opcional, que indica se realiza medição de glicemia capilar
- DIA-CP-DI-004: O campo glicemia_capilar_horarios da tabela diagnosticos é do tipo varchar(191), opcional, que armazena os horários de medição da glicemia
- DIA-CP-DI-005: O campo tipo_dieta da tabela diagnosticos é do tipo varchar(191), opcional, que indica o tipo de dieta alimentar
- DIA-CP-DI-006: O campo alimentacao da tabela diagnosticos é do tipo tinyint, obrigatório, que indica o nível de independência na alimentação
- DIA-CP-DI-007: O campo ajuda_alimentacao da tabela diagnosticos é do tipo tinyint, opcional, que indica se necessita ajuda para se alimentar
- DIA-CP-DI-008: O campo guardiao_prepara_refeicao da tabela diagnosticos é do tipo tinyint, opcional, que indica se o guardião prepara as refeições
- DIA-CP-DI-009: O campo guardiao_leva_refeicao da tabela diagnosticos é do tipo tinyint, opcional, que indica se o guardião leva as refeições

### Autonomia e AVDs (CP-AV)

- DIA-CP-AV-001: O campo usa_frauda da tabela diagnosticos é do tipo tinyint, obrigatório, que indica se o assistido faz uso de fraldas
- DIA-CP-AV-002: O campo deambula da tabela diagnosticos é do tipo tinyint, obrigatório, que indica se o assistido consegue caminhar
- DIA-CP-AV-003: O campo local_banho da tabela diagnosticos é do tipo tinyint, obrigatório, que indica o local ou tipo de banho realizado

### Rotina (CP-RT)

- DIA-CP-RT-001: O campo rotina da tabela diagnosticos é do tipo text, opcional, que descreve a rotina diária do assistido no momento do registro

### Evolução (CP-EV)

- DIA-CP-EV-001: O campo tipo_evolucao da tabela diagnosticos é do tipo varchar(30), obrigatório com valor padrão 'normal', que classifica o tipo de evolução clínica registrada

### Sistema (CP-SY)

- DIA-CP-SY-001: O campo tenant_id da tabela diagnosticos é do tipo bigint unsigned, obrigatório, que referencia a unidade (tenant) responsável
- DIA-CP-SY-002: O campo created_at da tabela diagnosticos é do tipo timestamp, opcional, que registra a data e hora de criação do registro
- DIA-CP-SY-003: O campo updated_at da tabela diagnosticos é do tipo timestamp, opcional, que registra a data e hora da última atualização

## Relacionamentos

- DIA-RL-001: A tabela diagnosticos se relaciona com assistidos através do campo assistido_id
- DIA-RL-002: A tabela diagnosticos se relaciona com unidades através do campo tenant_id
- DIA-RL-003: A tabela diagnosticos possui relacionamento N:1 com assistidos, onde um assistido pode ter múltiplos diagnósticos ao longo do tempo
- DIA-RL-004: A tabela diagnosticos possui relacionamento N:1 com unidades, onde uma unidade pode ter múltiplos registros de diagnósticos
- DIA-RL-005: A tabela diagnosticos possui constraint de chave estrangeira diagnosticos_assistido_id_foreign com exclusão em cascata
- DIA-RL-006: A tabela diagnosticos possui constraint de chave estrangeira diagnosticos_tenant_id_foreign
- DIA-RL-007: A tabela diagnosticos implementa ON DELETE CASCADE quando o assistido é removido

## Valores possíveis

- DIA-VP-001: O campo tem_alergia da tabela diagnosticos pode ter os valores: 0 (não possui alergias) ou 1 (possui alergias)
- DIA-VP-002: O campo lucidez da tabela diagnosticos pode ter os valores: 'lucido' (lúcido), 'nao_lucido' (não lúcido), 'episodios_confusao' (episódios de confusão)
- DIA-VP-003: O campo tipo_evolucao da tabela diagnosticos tem valor padrão 'normal' mas pode armazenar outros tipos de evolução
- DIA-VP-004: O campo tipo_sanguineo da tabela diagnosticos usa valores numéricos tinyint para representar tipos sanguíneos (A+, A-, B+, B-, AB+, AB-, O+, O-)
- DIA-VP-005: Os campos booleanos (tinyint) da tabela diagnosticos podem ter os valores: 0 (falso/não) ou 1 (verdadeiro/sim)
- DIA-VP-006: O campo usa_frauda da tabela diagnosticos indica uso de fraldas: 0 (não usa) ou 1 (usa)
- DIA-VP-007: O campo deambula da tabela diagnosticos indica capacidade de caminhar: 0 (não deambula) ou 1 (deambula)

## Regras de Negócio

- DIA-RN-001: A tabela diagnosticos exige vinculação obrigatória a um assistido válido
- DIA-RN-002: Registros da tabela diagnosticos são automaticamente excluídos quando o assistido associado é removido do sistema
- DIA-RN-003: A tabela diagnosticos implementa multi-tenancy obrigatório através do campo tenant_id
- DIA-RN-004: Registros da tabela diagnosticos com tem_alergia = 1 devem ter o campo qual_alergia preenchido
- DIA-RN-005: Registros da tabela diagnosticos com diabetico = 1 podem ter informações complementares sobre insulina e glicemia
- DIA-RN-006: A tabela diagnosticos permite múltiplos registros por assistido, criando histórico evolutivo de saúde
- DIA-RN-007: A tabela diagnosticos armazena snapshots temporais da condição de saúde do assistido
- DIA-RN-008: A tabela diagnosticos captura informações essenciais para planejamento de cuidados através de indicadores de autonomia
- DIA-RN-009: A tabela diagnosticos mantém informações de diagnóstico com até 8000 caracteres para descrições detalhadas
- DIA-RN-010: A tabela diagnosticos é fundamental para rastreamento da evolução clínica e ajustes no plano de cuidados
