---
entity: curriculo_candidato
type:
  - entity
  - entidade
table_name: curriculo_candidato
related_to:
  - unidades
domain: recrutamento
tags:
  - candidatos
  - curriculos
  - recrutamento
  - contratacao
  - habilidades
  - qualificacoes
  - processos_seletivos
  - recursos_humanos
  - multi_tenancy
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table curriculo_candidato

## Descrição Semântica

- CRC-DS-001: Definição de Tabela: A tabela curriculo_candidato tem os campos id, cpf, rg, tenant_id, nome, nome_mae, nome_pai, data_nascimento, estado_civil, tem_filhos, quantos_filhos, idade_filhos, telefone, cep, endereco, numero, cidade, bairro, estado, complemento, formacao, tem_curso, tem_curso_cia, tem_curso_enfermagem, tem_curso_saude, ler_escrever, aptidao_prontuario, esta_trabalhando, onde_trabalhando, horario_trabalhando, disponibilidade_horario, disponibilidade_inicio, tem_experiencia_cuidando, vinculo_clt, convocado, data, hora, aprovado, tipo_reprovado, motivo_reprovado, nao_compareceu_entrevista_counter, convocado_teste_pratico, data_teste, hora_teste, ordem_fila_teste, status_presenca_teste, pontuacao_teste_pratico, foto_candidato, sonda_alimentacao, traquestomia, acamado, banho_leito, aferir_pressao, aplicar_insulina, glicemia_capilar, alzheimer, created_at e updated_at
- CRC-DS-002: Definição de Tabela: A tabela curriculo_candidato é responsável por armazenar currículos e dados de candidatos a vagas de cuidador e profissionais de saúde
- CRC-DS-003: Definição de Tabela: A tabela curriculo_candidato possui chave primária UUID representada pelo campo id
- CRC-DS-004: Definição de Tabela: A tabela curriculo_candidato armazena dados completos sobre identificação pessoal, formação, experiência, habilidades técnicas, disponibilidade, processo seletivo (entrevista e teste prático) e documentação do candidato
- CRC-DS-005: Definição de Tabela: A tabela curriculo_candidato possui controles de auditoria via campos created_at e updated_at
- CRC-DS-006: Definição de Tabela: A tabela curriculo_candidato garante unicidade através do campo rg
- CRC-DS-007: Definição de Tabela: A tabela curriculo_candidato suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CRC-DS-008: Definição de Tabela: A tabela curriculo_candidato mantém controle completo do processo seletivo incluindo convocações, aprovações, reprovações e testes práticos
- CRC-DS-009: Definição de Tabela: A tabela curriculo_candidato avalia habilidades técnicas específicas para cuidados de saúde como sonda de alimentação, traqueostomia, banho no leito, glicemia capilar e cuidados com Alzheimer
- CRC-DS-010: Definição de Tabela: A tabela curriculo_candidato centraliza todo o processo de recrutamento e seleção de cuidadores e profissionais de saúde
- CRC-DS-011: Definição de Tabela: A tabela curriculo_candidato avalia competências técnicas específicas necessárias para cuidados de saúde especializados
- CRC-DS-012: Definição de Tabela: A tabela curriculo_candidato controla o fluxo de entrevistas incluindo agendamento, comparecimento e resultado
- CRC-DS-013: Definição de Tabela: A tabela curriculo_candidato rastreia faltas em entrevistas através do campo nao_compareceu_entrevista_counter
- CRC-DS-014: Definição de Tabela: A tabela curriculo_candidato gerencia processo de teste prático com agendamento, ordem de fila e pontuação
- CRC-DS-015: Definição de Tabela: A tabela curriculo_candidato exige RG único para cada candidato quando informado
- CRC-DS-016: Definição de Tabela: A tabela curriculo_candidato armazena informações familiares incluindo filhos e pais para contexto pessoal
- CRC-DS-017: Definição de Tabela: A tabela curriculo_candidato permite foto do candidato para identificação visual
- CRC-DS-018: Definição de Tabela: A tabela curriculo_candidato possui isolamento por unidade através de tenant_id
- CRC-DS-019: Definição de Tabela: A tabela curriculo_candidato diferencia cursos específicos: enfermagem, saúde geral e curso da própria empresa
- CRC-DS-020: Definição de Tabela: A tabela curriculo_candidato verifica alfabetização e aptidão para documentação através dos campos ler_escrever e aptidao_prontuario

## Sinônimos

- CRC-SN-001: Definição de Sinônimos: A tabela curriculo_candidato é sinônimo de: currículo de candidato, currículos de candidatos, banco de talentos, cadastro de candidatos, ficha de inscrição
- CRC-SN-002: Definição de Sinônimos: O campo nome da tabela curriculo_candidato é sinônimo de: nome completo, candidato, postulante
- CRC-SN-003: Definição de Sinônimos: O campo tem_experiencia_cuidando da tabela curriculo_candidato é sinônimo de: experiência prévia, já trabalhou como cuidador, histórico profissional
- CRC-SN-004: Definição de Sinônimos: O campo formacao da tabela curriculo_candidato é sinônimo de: escolaridade, educação, qualificação acadêmica
- CRC-SN-005: Definição de Sinônimos: O campo disponibilidade_horario da tabela curriculo_candidato é sinônimo de: horários disponíveis, turnos aceitos, flexibilidade de horário
- CRC-SN-006: Definição de Sinônimos: O campo convocado da tabela curriculo_candidato é sinônimo de: chamado para entrevista, agendado, selecionado para próxima fase
- CRC-SN-007: Definição de Sinônimos: O campo aprovado da tabela curriculo_candidato é sinônimo de: passou no processo, aceito, qualificado
- CRC-SN-008: Definição de Sinônimos: Os campos de habilidades técnicas (sonda_alimentacao, traquestomia) da tabela curriculo_candidato são sinônimos de: competências técnicas, capacitações, aptidões clínicas

## Campos

### Identificação
- CRC-CP-ID-001: Definição de Campo: O campo id da tabela curriculo_candidato é a chave primária do tipo char(36) UUID que identifica unicamente cada currículo de candidato
- CRC-CP-ID-002: Definição de Campo: O campo cpf da tabela curriculo_candidato é varchar(191) obrigatório que armazena o CPF do candidato
- CRC-CP-ID-003: Definição de Campo: O campo rg da tabela curriculo_candidato é varchar(20) opcional e único que armazena o número do RG do candidato
- CRC-CP-ID-004: Definição de Campo: O campo tenant_id da tabela curriculo_candidato é smallint obrigatório que referencia a unidade

### Dados Pessoais
- CRC-CP-PS-001: Definição de Campo: O campo nome da tabela curriculo_candidato é varchar(60) obrigatório que armazena o nome completo do candidato
- CRC-CP-PS-002: Definição de Campo: O campo nome_mae da tabela curriculo_candidato é varchar(60) opcional que armazena o nome completo da mãe do candidato
- CRC-CP-PS-003: Definição de Campo: O campo nome_pai da tabela curriculo_candidato é varchar(60) opcional que armazena o nome completo do pai do candidato
- CRC-CP-PS-004: Definição de Campo: O campo data_nascimento da tabela curriculo_candidato é date obrigatório que registra a data de nascimento do candidato
- CRC-CP-PS-005: Definição de Campo: O campo estado_civil da tabela curriculo_candidato é varchar(60) obrigatório que indica o estado civil do candidato
- CRC-CP-PS-006: Definição de Campo: O campo tem_filhos da tabela curriculo_candidato é varchar(3) obrigatório que indica se o candidato tem filhos
- CRC-CP-PS-007: Definição de Campo: O campo quantos_filhos da tabela curriculo_candidato é int opcional que registra a quantidade de filhos do candidato
- CRC-CP-PS-008: Definição de Campo: O campo idade_filhos da tabela curriculo_candidato é varchar(60) opcional que descreve as idades dos filhos do candidato

### Contato
- CRC-CP-CT-001: Definição de Campo: O campo telefone da tabela curriculo_candidato é varchar(15) obrigatório que armazena o número de telefone do candidato

### Endereço
- CRC-CP-EN-001: Definição de Campo: O campo cep da tabela curriculo_candidato é varchar(10) obrigatório que armazena o código de endereçamento postal
- CRC-CP-EN-002: Definição de Campo: O campo endereco da tabela curriculo_candidato é varchar(100) obrigatório que armazena o logradouro completo
- CRC-CP-EN-003: Definição de Campo: O campo numero da tabela curriculo_candidato é int opcional que armazena o número do imóvel
- CRC-CP-EN-004: Definição de Campo: O campo cidade da tabela curriculo_candidato é varchar(35) obrigatório que armazena o nome da cidade
- CRC-CP-EN-005: Definição de Campo: O campo bairro da tabela curriculo_candidato é varchar(80) obrigatório que armazena o nome do bairro
- CRC-CP-EN-006: Definição de Campo: O campo estado da tabela curriculo_candidato é char(2) obrigatório que armazena a sigla da unidade federativa
- CRC-CP-EN-007: Definição de Campo: O campo complemento da tabela curriculo_candidato é varchar(120) opcional que armazena informações adicionais do endereço

### Acadêmico
- CRC-CP-AC-001: Definição de Campo: O campo formacao da tabela curriculo_candidato é text opcional que descreve a formação acadêmica e escolaridade do candidato
- CRC-CP-AC-002: Definição de Campo: O campo tem_curso da tabela curriculo_candidato é varchar(3) obrigatório que indica se o candidato possui curso de cuidador
- CRC-CP-AC-003: Definição de Campo: O campo tem_curso_cia da tabela curriculo_candidato é varchar(3) obrigatório que indica se o candidato fez curso pela própria empresa
- CRC-CP-AC-004: Definição de Campo: O campo tem_curso_enfermagem da tabela curriculo_candidato é enum obrigatório que indica se o candidato tem curso de enfermagem (sim, não, estudando)
- CRC-CP-AC-005: Definição de Campo: O campo tem_curso_saude da tabela curriculo_candidato é enum obrigatório que indica se o candidato tem curso na área de saúde (sim, não, estudando)
- CRC-CP-AC-006: Definição de Campo: O campo ler_escrever da tabela curriculo_candidato é varchar(3) obrigatório que indica se o candidato sabe ler e escrever
- CRC-CP-AC-007: Definição de Campo: O campo aptidao_prontuario da tabela curriculo_candidato é varchar(3) obrigatório que indica se o candidato tem aptidão para preencher prontuários

### Operacional
- CRC-CP-OP-001: Definição de Campo: O campo esta_trabalhando da tabela curriculo_candidato é varchar(3) obrigatório que indica se o candidato está trabalhando atualmente
- CRC-CP-OP-002: Definição de Campo: O campo onde_trabalhando da tabela curriculo_candidato é varchar(100) opcional que descreve onde o candidato trabalha atualmente
- CRC-CP-OP-003: Definição de Campo: O campo horario_trabalhando da tabela curriculo_candidato é varchar(60) opcional que descreve o horário de trabalho atual do candidato
- CRC-CP-OP-004: Definição de Campo: O campo disponibilidade_horario da tabela curriculo_candidato é varchar(60) obrigatório que indica os horários disponíveis do candidato
- CRC-CP-OP-005: Definição de Campo: O campo disponibilidade_inicio da tabela curriculo_candidato é varchar(3) obrigatório que indica quando o candidato pode iniciar
- CRC-CP-OP-006: Definição de Campo: O campo tem_experiencia_cuidando da tabela curriculo_candidato é varchar(3) obrigatório que indica se o candidato tem experiência como cuidador
- CRC-CP-OP-007: Definição de Campo: O campo vinculo_clt da tabela curriculo_candidato é varchar(3) obrigatório que indica se o candidato aceita vínculo CLT
- CRC-CP-OP-008: Definição de Campo: O campo convocado da tabela curriculo_candidato é tinyint obrigatório com valor padrão 0 que indica se o candidato foi convocado para entrevista
- CRC-CP-OP-009: Definição de Campo: O campo data da tabela curriculo_candidato é date opcional que registra a data da entrevista agendada
- CRC-CP-OP-010: Definição de Campo: O campo hora da tabela curriculo_candidato é time opcional que registra o horário da entrevista agendada
- CRC-CP-OP-011: Definição de Campo: O campo aprovado da tabela curriculo_candidato é tinyint opcional que indica se o candidato foi aprovado na entrevista
- CRC-CP-OP-012: Definição de Campo: O campo tipo_reprovado da tabela curriculo_candidato é int opcional que categoriza o tipo de reprovação
- CRC-CP-OP-013: Definição de Campo: O campo motivo_reprovado da tabela curriculo_candidato é text opcional que descreve o motivo da reprovação
- CRC-CP-OP-014: Definição de Campo: O campo nao_compareceu_entrevista_counter da tabela curriculo_candidato é int obrigatório com valor padrão 0 que conta quantas vezes o candidato faltou à entrevista
- CRC-CP-OP-015: Definição de Campo: O campo convocado_teste_pratico da tabela curriculo_candidato é tinyint obrigatório com valor padrão 0 que indica se foi convocado para teste prático
- CRC-CP-OP-016: Definição de Campo: O campo data_teste da tabela curriculo_candidato é date opcional que registra a data do teste prático agendado
- CRC-CP-OP-017: Definição de Campo: O campo hora_teste da tabela curriculo_candidato é time opcional que registra o horário do teste prático
- CRC-CP-OP-018: Definição de Campo: O campo ordem_fila_teste da tabela curriculo_candidato é int opcional que define a ordem do candidato na fila de testes práticos
- CRC-CP-OP-019: Definição de Campo: O campo status_presenca_teste da tabela curriculo_candidato é varchar(20) opcional que registra o status de presença no teste prático
- CRC-CP-OP-020: Definição de Campo: O campo pontuacao_teste_pratico da tabela curriculo_candidato é decimal(5,2) opcional que armazena a pontuação obtida no teste prático

### Documentos
- CRC-CP-DC-001: Definição de Campo: O campo foto_candidato da tabela curriculo_candidato é varchar(191) opcional que armazena o caminho da foto do candidato

### Outros
- CRC-CP-OT-001: Definição de Campo: O campo sonda_alimentacao da tabela curriculo_candidato é varchar(60) opcional que indica experiência/conhecimento em sonda de alimentação
- CRC-CP-OT-002: Definição de Campo: O campo traquestomia da tabela curriculo_candidato é varchar(60) opcional que indica experiência/conhecimento em traqueostomia
- CRC-CP-OT-003: Definição de Campo: O campo acamado da tabela curriculo_candidato é varchar(3) opcional que indica experiência com pacientes acamados
- CRC-CP-OT-004: Definição de Campo: O campo banho_leito da tabela curriculo_candidato é varchar(3) opcional que indica capacidade de realizar banho no leito
- CRC-CP-OT-005: Definição de Campo: O campo aferir_pressao da tabela curriculo_candidato é varchar(3) opcional que indica capacidade de aferir pressão arterial
- CRC-CP-OT-006: Definição de Campo: O campo aplicar_insulina da tabela curriculo_candidato é varchar(3) opcional que indica capacidade de aplicar insulina
- CRC-CP-OT-007: Definição de Campo: O campo glicemia_capilar da tabela curriculo_candidato é varchar(3) opcional que indica capacidade de realizar glicemia capilar
- CRC-CP-OT-008: Definição de Campo: O campo alzheimer da tabela curriculo_candidato é varchar(3) opcional que indica experiência com pacientes com Alzheimer

### Sistema
- CRC-CP-SY-001: Definição de Campo: O campo tenant_id da tabela curriculo_candidato é a referência à unidade para isolamento multi-tenant
- CRC-CP-SY-002: Definição de Campo: O campo created_at da tabela curriculo_candidato é timestamp opcional que registra a data e hora de criação do registro
- CRC-CP-SY-003: Definição de Campo: O campo updated_at da tabela curriculo_candidato é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CRC-RL-001: Definição de Relacionamento: A tabela curriculo_candidato possui índice único curriculo_candidato_rg_unique para garantir unicidade de RGs

## Valores possíveis

- CRC-VP-001: Definição de Valores Possível: O campo tem_filhos da tabela curriculo_candidato pode ter os valores: "sim", "nao"
- CRC-VP-002: Definição de Valores Possível: O campo estado_civil da tabela curriculo_candidato pode ter valores como: "solteiro", "casado", "divorciado", "viuvo", "uniao estavel"
- CRC-VP-003: Definição de Valores Possível: O campo tem_curso_enfermagem da tabela curriculo_candidato pode ter os valores: "sim" (possui curso), "nao" (não possui), "estudando" (cursando)
- CRC-VP-004: Definição de Valores Possível: O campo tem_curso_saude da tabela curriculo_candidato pode ter os valores: "sim" (possui curso), "nao" (não possui), "estudando" (cursando)
- CRC-VP-005: Definição de Valores Possível: Campos booleanos varchar(3) da tabela curriculo_candidato podem ter os valores: "sim", "nao"
- CRC-VP-006: Definição de Valores Possível: O campo convocado da tabela curriculo_candidato pode ter os valores: 1 (convocado para entrevista), 0 (não convocado)
- CRC-VP-007: Definição de Valores Possível: O campo aprovado da tabela curriculo_candidato pode ter os valores: 1 (aprovado), 0 (reprovado), NULL (não avaliado)
- CRC-VP-008: Definição de Valores Possível: O campo pontuacao_teste_pratico da tabela curriculo_candidato aceita valores decimais de 0.00 a 999.99
- CRC-VP-009: Definição de Valores Possível: O campo status_presenca_teste da tabela curriculo_candidato pode ter valores como: "presente", "ausente", "aguardando"
- CRC-VP-010: Definição de Valores Possível: O campo estado da tabela curriculo_candidato aceita siglas de UF como: AC, AL, AP, AM, BA, CE, DF, ES, GO, MA, MT, MS, MG, PA, PB, PR, PE, PI, RJ, RN, RS, RO, RR, SC, SP, SE, TO
