---
entity: candidato_assistidos
type:
  - entity
  - entidade
table_name: candidato_assistidos
related_to:
  - candidato_contratantes
  - unidades
  - candidato_assistido_contatos_emergenciais
domain: cadastro
tags:
  - candidato
  - assistido
  - paciente
  - saude
  - cuidado
  - multi_tenancy
  - intake
  - perfil_holístico
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table candidato_assistidos

## Descrição Semântica

- CAS-DS-001: Definição de Tabela: A tabela candidato_assistidos tem os campos id, candidato_contratante_id, cpf, rg, nome, apelido, sexo, data_nascimento, estado_civil, profissao, profissao_anterior, religiao, reside, num_celular, email, origem_telefone, cep, cidade, estado, bairro, logradouro, num_residencia, complemento, diagnostico, peso, altura, tipo_sanguineo, plano_saude, numero_carteira_plano_saude, hospital_referencia, tem_alergia, alergias, internado, hospital, apartamento, motivo_internacao, necessita_procedimento, procedimento, necessidades_atuais, lucidez, dispositivos_medicos, terapias, diabetico, insulina, glicemia_capilar, glicemia_capilar_horarios, tipo_dieta, alimentacao, ajuda_alimentacao, guardiao_prepara_refeicao, guardiao_leva_refeicao, alimentos_preferidos, usa_fralda, deambula, banho, alimentar_independente, caminhar_independente, banho_independente, roupa_independente, gosta_fazer_no_lazer, habilidades, gosta_animais, gosta_terapia_manual, gosta_plantas, gosta_musicas, gosta_ler, pode_incentivar_sair_casa, musicas_favoritas, assistir_tv, ouvir_musica, gosta_passear, local_gosta_passear, receber_visitas, interesse_eventos, conversa_ou_silencio, atividades_felicidade, deixa_mais_feliz, que_mais_irrita, alteracao_comportamento, quando_alteracao_comportamento, como_lidar_alteracao_comportamento, humor, tristeza_depressao, motivo_irritado, tem_filhos, tem_netos, nasceu_cresceu, pessoas_importantes, rotina, estimular, ativo, tipo_formulario, informacoes_adicionais, tenant_id, created_at, updated_at
- CAS-DS-002: Definição de Tabela: A tabela candidato_assistidos possui chave primária UUID representada pelo campo id
- CAS-DS-003: Definição de Tabela: A tabela candidato_assistidos armazena dados sobre identificação pessoal, endereço, contato, saúde, preferências, rotina, comportamento e necessidades especiais
- CAS-DS-004: Definição de Tabela: A tabela candidato_assistidos possui controles de auditoria via campos created_at e updated_at
- CAS-DS-005: Definição de Tabela: A tabela candidato_assistidos garante unicidade através do campo cpf com constraint unique
- CAS-DS-006: Definição de Tabela: A tabela candidato_assistidos suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CAS-DS-007: Definição de Tabela: A tabela candidato_assistidos mantém informações operacionais como status ativo e tipo de formulário
- CAS-DS-008: Definição de Tabela: A tabela candidato_assistidos é uma das mais complexas do sistema contendo mais de 100 campos organizados em diversas categorias funcionais
- CAS-DS-009: Definição de Tabela: A tabela candidato_assistidos integra dados clínicos comportamentais pessoais e de preferências para criar um perfil holístico do assistido
- CAS-DS-010: Definição de Tabela: A tabela candidato_assistidos exige CPF único quando informado, garantindo que não haja duplicidade de candidatos
- CAS-DS-011: Definição de Tabela: Registros da tabela candidato_assistidos devem estar obrigatoriamente vinculados a um candidato_contratante
- CAS-DS-012: Definição de Tabela: A tabela candidato_assistidos implementa multi-tenancy obrigatório através do campo tenant_id
- CAS-DS-013: Definição de Tabela: A tabela candidato_assistidos requer informações mínimas obrigatórias de identificação (nome, RG, data_nascimento, sexo) e endereço completo
- CAS-DS-014: Definição de Tabela: A tabela candidato_assistidos captura informações holísticas divididas em: dados pessoais, saúde, autonomia, preferências, comportamento e contexto familiar
- CAS-DS-015: Definição de Tabela: A tabela candidato_assistidos permite informações opcionais extensas para criar perfis personalizados de cuidado
- CAS-DS-016: Definição de Tabela: Registros da tabela candidato_assistidos com tem_alergia = 1 devem ter o campo alergias preenchido
- CAS-DS-017: Definição de Tabela: Registros da tabela candidato_assistidos com internado = 1 devem ter os campos hospital, apartamento e motivo_internacao preenchidos
- CAS-DS-018: Definição de Tabela: Registros da tabela candidato_assistidos com diabetico = 1 podem ter informações complementares sobre insulina e glicemia
- CAS-DS-019: Definição de Tabela: A tabela candidato_assistidos permite rastreamento completo de atividades de vida diária (AVDs) através de múltiplos indicadores de autonomia

## Sinônimos

- CAS-SN-001: Definição de Sinônimos: A tabela candidato_assistidos é sinônimo de: candidato assistido, candidatos assistidos, candidatos a cuidados, pacientes em candidatura, pessoas a serem assistidas, potenciais assistidos
- CAS-SN-002: Definição de Sinônimos: O campo nome da tabela candidato_assistidos é sinônimo de: nome completo, identificação nominal, denominação
- CAS-SN-003: Definição de Sinônimos: O campo apelido da tabela candidato_assistidos é sinônimo de: como gosta de ser chamado, nome social, alcunha
- CAS-SN-004: Definição de Sinônimos: O campo cpf da tabela candidato_assistidos é sinônimo de: documento, cadastro pessoa física, identificação fiscal
- CAS-SN-005: Definição de Sinônimos: O campo rg da tabela candidato_assistidos é sinônimo de: documento de identidade, carteira de identidade, registro geral
- CAS-SN-006: Definição de Sinônimos: O campo diagnostico da tabela candidato_assistidos é sinônimo de: diagnóstico médico, condição clínica, patologia, CID
- CAS-SN-007: Definição de Sinônimos: O campo rotina da tabela candidato_assistidos é sinônimo de: rotina diária, agenda cotidiana, atividades do dia a dia
- CAS-SN-008: Definição de Sinônimos: O campo deambula da tabela candidato_assistidos é sinônimo de: caminha, movimenta-se, tem mobilidade
- CAS-SN-009: Definição de Sinônimos: O campo lucidez da tabela candidato_assistidos é sinônimo de: consciência, orientação, estado mental, clareza mental

## Campos

### Identificação (CP-ID)

- CAS-CP-ID-001: Definição de Campo: O campo id da tabela candidato_assistidos é do tipo char(36) UUID, chave primária, obrigatório, que identifica unicamente cada candidato a assistido
- CAS-CP-ID-002: Definição de Campo: O campo cpf da tabela candidato_assistidos é do tipo varchar(191), opcional mas com constraint unique, que armazena o número do Cadastro de Pessoa Física
- CAS-CP-ID-003: Definição de Campo: O campo rg da tabela candidato_assistidos é do tipo varchar(191), obrigatório, que armazena o número do Registro Geral
- CAS-CP-ID-004: Definição de Campo: O campo candidato_contratante_id da tabela candidato_assistidos é do tipo char(36) UUID, obrigatório, que referencia o contratante responsável pelo candidato
- CAS-CP-ID-005: Definição de Campo: O campo numero_carteira_plano_saude da tabela candidato_assistidos é do tipo varchar(191), opcional, que armazena o número da carteira do plano de saúde

### Dados Pessoais (CP-PS)

- CAS-CP-PS-001: Definição de Campo: O campo nome da tabela candidato_assistidos é do tipo varchar(191), obrigatório, que armazena o nome completo do candidato a assistido
- CAS-CP-PS-002: Definição de Campo: O campo apelido da tabela candidato_assistidos é do tipo varchar(60), opcional, que armazena como a pessoa gosta de ser chamada
- CAS-CP-PS-003: Definição de Campo: O campo sexo da tabela candidato_assistidos é do tipo enum('Masculino','Feminino'), obrigatório, que indica o gênero do candidato
- CAS-CP-PS-004: Definição de Campo: O campo data_nascimento da tabela candidato_assistidos é do tipo date, obrigatório, que registra a data de nascimento do candidato
- CAS-CP-PS-005: Definição de Campo: O campo estado_civil da tabela candidato_assistidos é do tipo tinyint, obrigatório, que indica o estado civil do candidato
- CAS-CP-PS-006: Definição de Campo: O campo profissao da tabela candidato_assistidos é do tipo varchar(191), obrigatório, que armazena a profissão atual do candidato
- CAS-CP-PS-007: Definição de Campo: O campo profissao_anterior da tabela candidato_assistidos é do tipo text, opcional, que armazena profissões exercidas anteriormente
- CAS-CP-PS-008: Definição de Campo: O campo religiao da tabela candidato_assistidos é do tipo tinyint, obrigatório, que indica a religião do candidato
- CAS-CP-PS-009: Definição de Campo: O campo reside da tabela candidato_assistidos é do tipo tinyint, obrigatório, que indica o tipo de moradia ou com quem reside

### Contato (CP-CT)

- CAS-CP-CT-001: Definição de Campo: O campo num_celular da tabela candidato_assistidos é do tipo varchar(191), opcional, que armazena o número de telefone celular
- CAS-CP-CT-002: Definição de Campo: O campo email da tabela candidato_assistidos é do tipo varchar(191), opcional, que armazena o endereço de e-mail
- CAS-CP-CT-003: Definição de Campo: O campo origem_telefone da tabela candidato_assistidos é do tipo varchar(191), obrigatório, que armazena o código de discagem direta internacional (DDI)

### Endereço (CP-EN)

- CAS-CP-EN-001: Definição de Campo: O campo cep da tabela candidato_assistidos é do tipo varchar(191), obrigatório, que armazena o Código de Endereçamento Postal
- CAS-CP-EN-002: Definição de Campo: O campo cidade da tabela candidato_assistidos é do tipo varchar(191), obrigatório, que armazena o nome da cidade
- CAS-CP-EN-003: Definição de Campo: O campo estado da tabela candidato_assistidos é do tipo varchar(191), obrigatório, que armazena a sigla ou nome do estado
- CAS-CP-EN-004: Definição de Campo: O campo bairro da tabela candidato_assistidos é do tipo varchar(191), obrigatório, que armazena o nome do bairro
- CAS-CP-EN-005: Definição de Campo: O campo logradouro da tabela candidato_assistidos é do tipo varchar(191), obrigatório, que armazena o nome da rua ou avenida
- CAS-CP-EN-006: Definição de Campo: O campo num_residencia da tabela candidato_assistidos é do tipo varchar(191), obrigatório, que armazena o número da residência
- CAS-CP-EN-007: Definição de Campo: O campo complemento da tabela candidato_assistidos é do tipo varchar(191), opcional, que armazena informações complementares do endereço

### Saúde e Clínico (CP-SA)

- CAS-CP-SA-001: Definição de Campo: O campo diagnostico da tabela candidato_assistidos é do tipo text, obrigatório, que armazena o diagnóstico médico do candidato
- CAS-CP-SA-002: Definição de Campo: O campo peso da tabela candidato_assistidos é do tipo double(8,2), obrigatório, que armazena o peso em quilogramas
- CAS-CP-SA-003: Definição de Campo: O campo altura da tabela candidato_assistidos é do tipo double(8,2), obrigatório, que armazena a altura em metros
- CAS-CP-SA-004: Definição de Campo: O campo tipo_sanguineo da tabela candidato_assistidos é do tipo tinyint, obrigatório, que indica o tipo sanguíneo
- CAS-CP-SA-005: Definição de Campo: O campo plano_saude da tabela candidato_assistidos é do tipo varchar(60), obrigatório, que armazena o nome do plano de saúde
- CAS-CP-SA-006: Definição de Campo: O campo hospital_referencia da tabela candidato_assistidos é do tipo varchar(191), opcional, que armazena o hospital de referência
- CAS-CP-SA-007: Definição de Campo: O campo tem_alergia da tabela candidato_assistidos é do tipo tinyint, obrigatório, que indica se o candidato possui alergias
- CAS-CP-SA-008: Definição de Campo: O campo alergias da tabela candidato_assistidos é do tipo varchar(60), opcional, que lista as alergias quando tem_alergia é verdadeiro
- CAS-CP-SA-009: Definição de Campo: O campo internado da tabela candidato_assistidos é do tipo int, opcional, que indica se o candidato está internado
- CAS-CP-SA-010: Definição de Campo: O campo hospital da tabela candidato_assistidos é do tipo varchar(191), opcional, que armazena o nome do hospital onde está internado
- CAS-CP-SA-011: Definição de Campo: O campo apartamento da tabela candidato_assistidos é do tipo varchar(191), opcional, que armazena o número do apartamento hospitalar
- CAS-CP-SA-012: Definição de Campo: O campo motivo_internacao da tabela candidato_assistidos é do tipo varchar(191), opcional, que descreve o motivo da internação
- CAS-CP-SA-013: Definição de Campo: O campo necessita_procedimento da tabela candidato_assistidos é do tipo int, opcional, que indica se necessita de procedimentos médicos
- CAS-CP-SA-014: Definição de Campo: O campo procedimento da tabela candidato_assistidos é do tipo varchar(191), opcional, que descreve os procedimentos necessários
- CAS-CP-SA-015: Definição de Campo: O campo necessidades_atuais da tabela candidato_assistidos é do tipo varchar(191), opcional, que lista necessidades atuais de cuidado
- CAS-CP-SA-016: Definição de Campo: O campo lucidez da tabela candidato_assistidos é do tipo enum('lucido','nao_lucido','episodios_confusao'), opcional, que indica o estado de consciência
- CAS-CP-SA-017: Definição de Campo: O campo dispositivos_medicos da tabela candidato_assistidos é do tipo varchar(255), opcional, que lista dispositivos médicos utilizados
- CAS-CP-SA-018: Definição de Campo: O campo terapias da tabela candidato_assistidos é do tipo varchar(255), opcional, que lista terapias em andamento

### Diabetes e Alimentação (CP-DI)

- CAS-CP-DI-001: Definição de Campo: O campo diabetico da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se o candidato é diabético
- CAS-CP-DI-002: Definição de Campo: O campo insulina da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se faz uso de insulina
- CAS-CP-DI-003: Definição de Campo: O campo glicemia_capilar da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se realiza medição de glicemia capilar
- CAS-CP-DI-004: Definição de Campo: O campo glicemia_capilar_horarios da tabela candidato_assistidos é do tipo varchar(191), opcional, que armazena os horários de medição da glicemia
- CAS-CP-DI-005: Definição de Campo: O campo tipo_dieta da tabela candidato_assistidos é do tipo varchar(191), opcional, que indica o tipo de dieta alimentar
- CAS-CP-DI-006: Definição de Campo: O campo alimentacao da tabela candidato_assistidos é do tipo tinyint, obrigatório, que indica o nível de independência na alimentação
- CAS-CP-DI-007: Definição de Campo: O campo ajuda_alimentacao da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se necessita ajuda para se alimentar
- CAS-CP-DI-008: Definição de Campo: O campo guardiao_prepara_refeicao da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se o guardião prepara as refeições
- CAS-CP-DI-009: Definição de Campo: O campo guardiao_leva_refeicao da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se o guardião leva as refeições
- CAS-CP-DI-010: Definição de Campo: O campo alimentos_preferidos da tabela candidato_assistidos é do tipo varchar(191), opcional, que lista os alimentos preferidos

### Autonomia e AVDs (CP-AV)

- CAS-CP-AV-001: Definição de Campo: O campo usa_fralda da tabela candidato_assistidos é do tipo tinyint, obrigatório, que indica se faz uso de fraldas
- CAS-CP-AV-002: Definição de Campo: O campo deambula da tabela candidato_assistidos é do tipo tinyint, obrigatório, que indica se consegue caminhar
- CAS-CP-AV-003: Definição de Campo: O campo banho da tabela candidato_assistidos é do tipo tinyint, obrigatório, que indica o nível de independência no banho
- CAS-CP-AV-004: Definição de Campo: O campo alimentar_independente da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se consegue se alimentar sozinho
- CAS-CP-AV-005: Definição de Campo: O campo caminhar_independente da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se consegue caminhar sem ajuda
- CAS-CP-AV-006: Definição de Campo: O campo banho_independente da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se consegue tomar banho sozinho
- CAS-CP-AV-007: Definição de Campo: O campo roupa_independente da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se consegue vestir roupas sozinho

### Preferências e Lazer (CP-PF)

- CAS-CP-PF-001: Definição de Campo: O campo gosta_fazer_no_lazer da tabela candidato_assistidos é do tipo text, opcional, que descreve atividades preferidas de lazer
- CAS-CP-PF-002: Definição de Campo: O campo habilidades da tabela candidato_assistidos é do tipo text, opcional, que lista habilidades e capacidades do candidato
- CAS-CP-PF-003: Definição de Campo: O campo gosta_animais da tabela candidato_assistidos é do tipo tinyint(1), opcional, que indica se gosta de animais
- CAS-CP-PF-004: Definição de Campo: O campo gosta_terapia_manual da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se gosta de terapia manual
- CAS-CP-PF-005: Definição de Campo: O campo gosta_plantas da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se gosta de plantas
- CAS-CP-PF-006: Definição de Campo: O campo gosta_musicas da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se gosta de música
- CAS-CP-PF-007: Definição de Campo: O campo gosta_ler da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se gosta de ler
- CAS-CP-PF-008: Definição de Campo: O campo pode_incentivar_sair_casa da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se pode ser incentivado a sair de casa
- CAS-CP-PF-009: Definição de Campo: O campo musicas_favoritas da tabela candidato_assistidos é do tipo varchar(191), opcional, que lista músicas favoritas
- CAS-CP-PF-010: Definição de Campo: O campo assistir_tv da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se gosta de assistir TV
- CAS-CP-PF-011: Definição de Campo: O campo ouvir_musica da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se gosta de ouvir música
- CAS-CP-PF-012: Definição de Campo: O campo gosta_passear da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se gosta de passear
- CAS-CP-PF-013: Definição de Campo: O campo local_gosta_passear da tabela candidato_assistidos é do tipo varchar(191), opcional, que indica locais preferidos para passeios
- CAS-CP-PF-014: Definição de Campo: O campo receber_visitas da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se gosta de receber visitas
- CAS-CP-PF-015: Definição de Campo: O campo interesse_eventos da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se tem interesse em participar de eventos
- CAS-CP-PF-016: Definição de Campo: O campo conversa_ou_silencio da tabela candidato_assistidos é do tipo varchar(191), opcional, que indica preferência por conversação ou silêncio
- CAS-CP-PF-017: Definição de Campo: O campo atividades_felicidade da tabela candidato_assistidos é do tipo varchar(191), opcional, que lista atividades que trazem felicidade
- CAS-CP-PF-018: Definição de Campo: O campo deixa_mais_feliz da tabela candidato_assistidos é do tipo varchar(191), opcional, que descreve o que deixa o candidato mais feliz

### Comportamento e Humor (CP-CO)

- CAS-CP-CO-001: Definição de Campo: O campo que_mais_irrita da tabela candidato_assistidos é do tipo text, opcional, que descreve o que mais irrita o candidato
- CAS-CP-CO-002: Definição de Campo: O campo alteracao_comportamento da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se apresenta alterações de comportamento
- CAS-CP-CO-003: Definição de Campo: O campo quando_alteracao_comportamento da tabela candidato_assistidos é do tipo text, opcional, que descreve quando ocorrem alterações de comportamento
- CAS-CP-CO-004: Definição de Campo: O campo como_lidar_alteracao_comportamento da tabela candidato_assistidos é do tipo text, opcional, que orienta como lidar com alterações de comportamento
- CAS-CP-CO-005: Definição de Campo: O campo humor da tabela candidato_assistidos é do tipo tinyint, opcional, que indica o padrão de humor do candidato
- CAS-CP-CO-006: Definição de Campo: O campo tristeza_depressao da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se apresenta tristeza ou depressão
- CAS-CP-CO-007: Definição de Campo: O campo motivo_irritado da tabela candidato_assistidos é do tipo varchar(191), opcional, que descreve motivos que deixam o candidato irritado

### História e Contexto (CP-HC)

- CAS-CP-HC-001: Definição de Campo: O campo tem_filhos da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se tem filhos
- CAS-CP-HC-002: Definição de Campo: O campo tem_netos da tabela candidato_assistidos é do tipo tinyint, opcional, que indica se tem netos
- CAS-CP-HC-003: Definição de Campo: O campo nasceu_cresceu da tabela candidato_assistidos é do tipo varchar(191), opcional, que descreve onde nasceu e cresceu
- CAS-CP-HC-004: Definição de Campo: O campo pessoas_importantes da tabela candidato_assistidos é do tipo varchar(191), opcional, que lista pessoas importantes na vida do candidato

### Rotina e Estimulação (CP-RT)

- CAS-CP-RT-001: Definição de Campo: O campo rotina da tabela candidato_assistidos é do tipo text, obrigatório, que descreve a rotina diária do candidato
- CAS-CP-RT-002: Definição de Campo: O campo estimular da tabela candidato_assistidos é do tipo varchar(255), opcional, que indica atividades para estimular o candidato

### Operacional (CP-OP)

- CAS-CP-OP-001: Definição de Campo: O campo ativo da tabela candidato_assistidos é do tipo varchar(191), opcional, que indica se o registro está ativo no sistema
- CAS-CP-OP-002: Definição de Campo: O campo tipo_formulario da tabela candidato_assistidos é do tipo varchar(191), opcional, que indica o tipo de formulário utilizado no cadastro

### Informações Adicionais (CP-OT)

- CAS-CP-OT-001: Definição de Campo: O campo informacoes_adicionais da tabela candidato_assistidos é do tipo text, opcional, que armazena quaisquer informações adicionais relevantes

### Sistema (CP-SY)

- CAS-CP-SY-001: Definição de Campo: O campo tenant_id da tabela candidato_assistidos é do tipo bigint unsigned, obrigatório, que referencia a unidade (tenant) responsável
- CAS-CP-SY-002: Definição de Campo: O campo created_at da tabela candidato_assistidos é do tipo timestamp, opcional, que registra a data e hora de criação do registro
- CAS-CP-SY-003: Definição de Campo: O campo updated_at da tabela candidato_assistidos é do tipo timestamp, opcional, que registra a data e hora da última atualização

## Relacionamentos

- CAS-RL-001: Definição de Relacionamento: A tabela candidato_assistidos se relaciona com a tabela candidato_contratantes através do campo candidato_contratante_id
- CAS-RL-002: Definição de Relacionamento: A tabela candidato_assistidos se relaciona com a tabela unidades através do campo tenant_id
- CAS-RL-003: Definição de Relacionamento: A tabela candidato_assistidos possui relacionamento N:1 com candidato_contratantes, onde um contratante pode ter múltiplos assistidos
- CAS-RL-004: Definição de Relacionamento: A tabela candidato_assistidos possui relacionamento N:1 com unidades, onde uma unidade pode ter múltiplos assistidos
- CAS-RL-005: Definição de Relacionamento: A tabela candidato_assistidos é referenciada por candidato_assistido_contatos_emer

## Valores possíveis

- CAS-VP-001: Definição de Valores Possível: O campo sexo da tabela candidato_assistidos pode ter os valores: 'Masculino' ou 'Feminino'
- CAS-VP-002: Definição de Valores Possível: O campo lucidez da tabela candidato_assistidos pode ter os valores: 'lucido' (lúcido), 'nao_lucido' (não lúcido), 'episodios_confusao' (episódios de confusão)
- CAS-VP-003: Definição de Valores Possível: O campo estado_civil da tabela candidato_assistidos usa valores numéricos tinyint para representar diferentes estados civis
- CAS-VP-004: Definição de Valores Possível: O campo religiao da tabela candidato_assistidos usa valores numéricos tinyint para representar diferentes religiões
- CAS-VP-005: Definição de Valores Possível: O campo tipo_sanguineo da tabela candidato_assistidos usa valores numéricos tinyint para representar tipos sanguíneos (A+, A-, B+, B-, AB+, AB-, O+, O-)
- CAS-VP-006: Definição de Valores Possível: Os campos booleanos (tinyint(1)) da tabela candidato_assistidos podem ter os valores: 0 (falso/não) ou 1 (verdadeiro/sim)
- CAS-VP-007: Definição de Valores Possível: O campo reside da tabela candidato_assistidos usa valores numéricos para indicar com quem ou como reside
