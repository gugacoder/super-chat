---
entity: assistidos
type:
  - entity
  - entidade
table_name: assistidos
related_to:
  - contratantes
  - unidades
  - guardioes_assistidos
  - contatos_emergenciais_assistidos
  - diagnosticos
  - prescricao_medicos
  - prescricao_enfermagems
  - prescricao_dietas
  - documento_assistidos
  - evolucao_guardiao_assistidos
  - evolucao_supervisor_assistidos
  - reclamacoes_assistidos
  - assistido_comunicacao
domain: cuidados_saude
tags:
  - pacientes
  - idosos
  - cuidados
  - assistencia
  - saude
  - phi
  - lgpd
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table assistidos

## Descrição Semântica

- AST-DS-001: Definição de Campo: A tabela assistidos possui os campos: id, matricula, cpf, rg, nome, apelido, sexo, data_nascimento, estado_civil, profissao, profissao_anterior, reside, religiao, foto_assistido, numero_celular, telefone_residencial, email, origem_telefone, cep, logradouro, numero_endereco, complemento, bairro, cidade, estado, como_chegar, latitude, longitude, hospital_referencia, numero_carteira_plano_saude, relatorio, alimentar_independente, caminhar_independente, banho_independente, roupa_independente, estimular, tem_filhos, tem_netos, nasceu_cresceu, pessoas_importantes, musicas_favoritas, alimentos_preferidos, conversa_ou_silencio, atividades_felicidade, humor, tristeza_depressao, motivo_irritado, deixa_mais_feliz, assistir_tv, ouvir_musica, gosta_passear, local_gosta_passear, receber_visitas, interesse_eventos, gosta_fazer_no_lazer, habilidades, gosta_animais, gosta_terapia_manual, gosta_plantas, gosta_musicas, gosta_ler, gosta_jogos, gosta_desenhar, gosta_brincar_com_criancas, gosta_alimentar_fora, gosta_festas, conhece_neto, tem_bicho_estimacao, gosta_cuidar_jardim, gosta_artesanato, gosta_caminhar, gosta_ver_foto, gosta_esporte, ativo, contratante_id, tenant_id, created_at, updated_at
- AST-DS-002: Definição de Tabela: A tabela assistidos é a entidade central do sistema de gestão de cuidados a pessoas idosas ou com necessidades especiais
- AST-DS-003: Definição de Tabela: A tabela assistidos possui chave primária UUID representada pelo campo id e chave alternativa auto-incrementada representada pelo campo matricula
- AST-DS-004: Definição de Tabela: A tabela assistidos armazena dados organizados em quatro dimensões de cuidado: CUIDADO (saúde e tratamento), AUTONOMIA (capacidades funcionais), HISTÓRIA (biografia e preferências), e PLENITUDE (bem-estar emocional)
- AST-DS-005: Definição de Tabela: A tabela assistidos possui controles de auditoria via campos created_at e updated_at
- AST-DS-006: Definição de Tabela: A tabela assistidos garante unicidade através dos campos cpf e matricula
- AST-DS-007: Definição de Tabela: A tabela assistidos suporta multi-tenancy através do campo tenant_id que referencia unidades **[MULTI-TENANCY]**
- AST-DS-008: Definição de Tabela: A tabela assistidos mantém informações operacionais através do campo ativo que controla o status do registro
- AST-DS-009: Definição de Tabela: A tabela assistidos é a entidade principal que conecta contratantes (familiares/responsáveis) com guardiões (cuidadores) através de relacionamentos indiretos
- AST-DS-010: Definição de Tabela: A tabela assistidos armazena dados médicos extensos incluindo diagnósticos, prescrições, rotinas de cuidado e evolução clínica
- AST-DS-011: Definição de Tabela: A tabela assistidos possui 84 campos divididos entre dados pessoais, endereço, saúde, autonomia funcional, história de vida e bem-estar emocional

## Sinônimos

- AST-SN-001: Definição de Sinônimos: A tabela assistidos é sinônimo de: assistido, pacientes, idosos, pessoas assistidas, beneficiários, residentes, clientes de cuidado
- AST-SN-002: Definição de Sinônimos: O campo nome da tabela assistidos é sinônimo de: nome completo, nome legal, identificação nominal
- AST-SN-003: Definição de Sinônimos: O campo apelido da tabela assistidos é sinônimo de: como gosta de ser chamado, nome social, nome preferido
- AST-SN-004: Definição de Sinônimos: O campo cpf da tabela assistidos é sinônimo de: documento, cadastro pessoa física, identificação fiscal, registro nacional
- AST-SN-005: Definição de Sinônimos: O campo matricula da tabela assistidos é sinônimo de: número de registro, código do paciente, ID de cadastro
- AST-SN-006: Definição de Sinônimos: O campo contratante_id da tabela assistidos é sinônimo de: responsável legal, familiar contratante, pagador
- AST-SN-007: Definição de Sinônimos: O campo tenant_id da tabela assistidos é sinônimo de: unidade, filial, centro de atendimento, base operacional
- AST-SN-008: Definição de Sinônimos: O campo hospital_referencia da tabela assistidos é sinônimo de: hospital preferido, unidade de saúde de referência, hospital conveniado
- AST-SN-009: Definição de Sinônimos: O campo relatorio da tabela assistidos é sinônimo de: laudo médico, documento de avaliação, relatório clínico
- AST-SN-010: Definição de Sinônimos: O campo como_chegar da tabela assistidos é sinônimo de: instruções de acesso, orientações de localização, guia de deslocamento

## Campos

### CP-ID: Identificação

- AST-CP-ID-001: O campo id da tabela assistidos é a chave primária do tipo UUID (char 36) que identifica unicamente cada pessoa assistida no sistema
- AST-CP-ID-002: O campo matricula da tabela assistidos é um identificador sequencial único auto-incrementado do tipo bigint unsigned que serve como chave alternativa legível
- AST-CP-ID-003: O campo cpf da tabela assistidos é um campo obrigatório único varchar(60) que armazena o cadastro de pessoa física do assistido
- AST-CP-ID-004: O campo rg da tabela assistidos é um campo obrigatório varchar(20) que armazena o documento de identidade do assistido

### CP-PS: Dados Pessoais

- AST-CP-PS-001: O campo nome da tabela assistidos é um campo obrigatório varchar(60) que armazena o nome completo do assistido
- AST-CP-PS-002: O campo apelido da tabela assistidos é um campo opcional varchar(60) que armazena o nome preferido ou como o assistido gosta de ser chamado
- AST-CP-PS-003: O campo sexo da tabela assistidos é um campo obrigatório char(1) que identifica o gênero do assistido
- AST-CP-PS-004: O campo data_nascimento da tabela assistidos é um campo obrigatório datetime que registra a data de nascimento completa do assistido
- AST-CP-PS-005: O campo estado_civil da tabela assistidos é um campo obrigatório tinyint que indica o estado civil do assistido através de código numérico
- AST-CP-PS-006: O campo profissao da tabela assistidos é um campo obrigatório varchar(70) que armazena a profissão atual do assistido
- AST-CP-PS-007: O campo profissao_anterior da tabela assistidos é um campo opcional text que documenta a história profissional do assistido antes da aposentadoria
- AST-CP-PS-008: O campo reside da tabela assistidos é um campo obrigatório tinyint que indica o tipo de residência onde o assistido mora
- AST-CP-PS-009: O campo religiao da tabela assistidos é um campo obrigatório tinyint que registra a crença religiosa do assistido através de código numérico
- AST-CP-PS-010: O campo foto_assistido da tabela assistidos é um campo opcional varchar(191) que armazena o caminho ou nome do arquivo da foto do assistido

### CP-CT: Contato

- AST-CP-CT-001: O campo numero_celular da tabela assistidos é um campo opcional varchar(60) que armazena o número de telefone celular do assistido
- AST-CP-CT-002: O campo telefone_residencial da tabela assistidos é um campo opcional varchar(60) que armazena o número de telefone fixo do assistido
- AST-CP-CT-003: O campo email da tabela assistidos é um campo opcional varchar(60) que armazena o endereço de email do assistido ou responsável
- AST-CP-CT-004: O campo origem_telefone da tabela assistidos é um campo obrigatório varchar(10) com valor padrão '55' que indica o código de país dos telefones (Brasil=55, EUA, etc)

### CP-EN: Endereço

- AST-CP-EN-001: O campo cep da tabela assistidos é um campo obrigatório varchar(10) que armazena o código de endereçamento postal
- AST-CP-EN-002: O campo logradouro da tabela assistidos é um campo obrigatório varchar(100) que armazena o nome da rua, avenida ou praça
- AST-CP-EN-003: O campo numero_endereco da tabela assistidos é um campo obrigatório smallint que armazena o número da residência
- AST-CP-EN-004: O campo complemento da tabela assistidos é um campo opcional varchar(45) que armazena informações adicionais como apartamento, bloco, sala
- AST-CP-EN-005: O campo bairro da tabela assistidos é um campo obrigatório varchar(40) que armazena o nome do bairro ou distrito
- AST-CP-EN-006: O campo cidade da tabela assistidos é um campo obrigatório varchar(35) que armazena o nome do município de residência
- AST-CP-EN-007: O campo estado da tabela assistidos é um campo obrigatório char(2) que armazena a sigla da unidade federativa (UF)
- AST-CP-EN-008: O campo como_chegar da tabela assistidos é um campo opcional text que armazena instruções detalhadas para localização e acesso ao endereço
- AST-CP-EN-009: O campo latitude da tabela assistidos é um campo opcional double(25,20) que armazena a coordenada geográfica de latitude para geolocalização precisa
- AST-CP-EN-010: O campo longitude da tabela assistidos é um campo opcional double(25,20) que armazena a coordenada geográfica de longitude para geolocalização precisa

### CP-SD: Saúde e Diagnóstico

- AST-CP-SD-001: O campo hospital_referencia da tabela assistidos é um campo opcional varchar(191) que armazena o nome do hospital ou unidade de saúde preferencial
- AST-CP-SD-002: O campo numero_carteira_plano_saude da tabela assistidos é um campo opcional varchar(191) que armazena o número de identificação do convênio médico
- AST-CP-SD-003: O campo relatorio da tabela assistidos é um campo opcional varchar(255) que armazena o nome do arquivo PDF contendo relatórios médicos ou laudos

### CP-AU: Autonomia Funcional

- AST-CP-AU-001: O campo alimentar_independente da tabela assistidos é um campo opcional tinyint que indica se o assistido consegue se alimentar sozinho
- AST-CP-AU-002: O campo caminhar_independente da tabela assistidos é um campo opcional tinyint que indica se o assistido caminha sem auxílio
- AST-CP-AU-003: O campo banho_independente da tabela assistidos é um campo opcional tinyint que indica se o assistido toma banho sem ajuda
- AST-CP-AU-004: O campo roupa_independente da tabela assistidos é um campo opcional tinyint que indica se o assistido é capaz de vestir roupa sozinho
- AST-CP-AU-005: O campo estimular da tabela assistidos é um campo opcional varchar(255) que armazena lista de atividades para estimulação cognitiva e funcional

### CP-HV: História de Vida

- AST-CP-HV-001: O campo tem_filhos da tabela assistidos é um campo opcional tinyint que indica se o assistido tem filhos
- AST-CP-HV-002: O campo tem_netos da tabela assistidos é um campo opcional tinyint que indica se o assistido tem netos
- AST-CP-HV-003: O campo nasceu_cresceu da tabela assistidos é um campo opcional varchar(191) que armazena informações sobre onde o assistido nasceu e cresceu
- AST-CP-HV-004: O campo pessoas_importantes da tabela assistidos é um campo opcional varchar(191) que registra quem são as pessoas mais importantes na vida do assistido
- AST-CP-HV-005: O campo musicas_favoritas da tabela assistidos é um campo opcional varchar(191) que documenta as músicas e artistas preferidos do assistido
- AST-CP-HV-006: O campo alimentos_preferidos da tabela assistidos é um campo opcional varchar(191) que registra comidas e alimentos que o assistido mais gosta
- AST-CP-HV-007: O campo conversa_ou_silencio da tabela assistidos é um campo opcional varchar(191) que indica se o assistido gosta de conversar ou prefere momentos de silêncio
- AST-CP-HV-008: O campo atividades_felicidade da tabela assistidos é um campo opcional varchar(191) que documenta quais atividades trazem mais felicidade para o assistido

### CP-PL: Plenitude e Bem-Estar

- AST-CP-PL-001: O campo humor da tabela assistidos é um campo opcional tinyint que avalia como é o humor do assistido na maior parte do tempo
- AST-CP-PL-002: O campo tristeza_depressao da tabela assistidos é um campo opcional tinyint que indica se o assistido apresenta sinais de tristeza ou depressão
- AST-CP-PL-003: O campo motivo_irritado da tabela assistidos é um campo opcional varchar(191) que documenta o que deixa o assistido irritado ou incomodado
- AST-CP-PL-004: O campo deixa_mais_feliz da tabela assistidos é um campo opcional varchar(191) que registra o que traz maior felicidade ao assistido
- AST-CP-PL-005: O campo assistir_tv da tabela assistidos é um campo opcional tinyint que indica se o assistido gosta de assistir televisão
- AST-CP-PL-006: O campo ouvir_musica da tabela assistidos é um campo opcional tinyint que indica se o assistido gosta de ouvir música
- AST-CP-PL-007: O campo gosta_passear da tabela assistidos é um campo opcional tinyint que indica se o assistido gosta de passear
- AST-CP-PL-008: O campo local_gosta_passear da tabela assistidos é um campo opcional varchar(191) que documenta aonde o assistido gosta de passear
- AST-CP-PL-009: O campo receber_visitas da tabela assistidos é um campo opcional tinyint que indica se o assistido gosta de receber visitas
- AST-CP-PL-010: O campo interesse_eventos da tabela assistidos é um campo opcional tinyint que indica se o assistido tem interesse em participar de eventos sociais

### CP-PR: Preferências e Lazer

- AST-CP-PR-001: O campo gosta_fazer_no_lazer da tabela assistidos é um campo opcional text que documenta atividades que o assistido gosta de fazer nas horas de lazer
- AST-CP-PR-002: O campo habilidades da tabela assistidos é um campo opcional text que registra habilidades especiais ou talentos do assistido
- AST-CP-PR-003: O campo gosta_animais da tabela assistidos é um campo opcional tinyint que indica se o assistido gosta de animais
- AST-CP-PR-004: O campo gosta_terapia_manual da tabela assistidos é um campo opcional tinyint que indica se o assistido gosta de terapia manual ou massagens
- AST-CP-PR-005: O campo gosta_plantas da tabela assistidos é um campo opcional tinyint que indica se o assistido gosta de plantas ou jardinagem
- AST-CP-PR-006: O campo gosta_musicas da tabela assistidos é um campo opcional tinyint que indica se o assistido gosta de música de forma geral
- AST-CP-PR-007: O campo gosta_ler da tabela assistidos é um campo opcional tinyint que indica se o assistido gosta de ler
- AST-CP-PR-008: O campo pode_incentivar_sair_casa da tabela assistidos é um campo opcional tinyint que indica se é recomendável incentivar o assistido a sair de casa

### CP-CO: Comportamento

- AST-CP-CO-001: O campo que_mais_irrita da tabela assistidos é um campo opcional text que documenta situações, comportamentos ou coisas que mais irritam o assistido
- AST-CP-CO-002: O campo alteracao_comportamento da tabela assistidos é um campo opcional tinyint que indica se o assistido apresenta alterações de comportamento
- AST-CP-CO-003: O campo quando_alteracao_comportamento da tabela assistidos é um campo opcional text que descreve quando ocorrem as alterações de comportamento
- AST-CP-CO-004: O campo como_lidar_alteracao_comportamento da tabela assistidos é um campo opcional text que documenta estratégias para lidar com alterações de comportamento

### CP-OT: Outras Informações

- AST-CP-OT-001: O campo informacoes_adicionais da tabela assistidos é um campo opcional text que armazena qualquer informação adicional relevante sobre o assistido

### CP-RL: Relacionamentos

- AST-CP-RL-001: O campo contratante_id da tabela assistidos é um campo opcional char(36) que referencia o contratante responsável pelo assistido através de chave estrangeira
- AST-CP-RL-002: O campo tenant_id da tabela assistidos é um campo obrigatório bigint unsigned que referencia a unidade operacional através de chave estrangeira implementando multi-tenancy

### CP-OP: Operacional

- AST-CP-OP-001: O campo ativo da tabela assistidos é um campo obrigatório tinyint(1) com valor padrão 1 que indica se o registro está ativo ou inativo no sistema

### CP-SY: Sistema

- AST-CP-SY-001: O campo created_at da tabela assistidos é um campo opcional timestamp que registra a data e hora de criação do registro
- AST-CP-SY-002: O campo updated_at da tabela assistidos é um campo opcional timestamp que registra a data e hora da última atualização do registro

## Relacionamentos

- AST-RL-001: A tabela assistidos se relaciona com contratantes através do campo contratante_id em relacionamento N:1 opcional (um assistido pode ter um contratante, mas não obrigatoriamente)
- AST-RL-002: A tabela assistidos se relaciona com unidades através do campo tenant_id em relacionamento N:1 obrigatório (cada assistido pertence obrigatoriamente a uma unidade)
- AST-RL-003: A tabela assistidos se relaciona com guardioes_assistidos em relacionamento 1:N (um assistido pode ter múltiplos guardiões/cuidadores designados ao longo do tempo)
- AST-RL-004: A tabela assistidos se relaciona com contatos_emergenciais_assistidos em relacionamento 1:N (um assistido pode ter múltiplos contatos de emergência cadastrados)
- AST-RL-005: A tabela assistidos se relaciona com diagnosticos em relacionamento 1:N (um assistido pode ter múltiplos diagnósticos médicos)
- AST-RL-006: A tabela assistidos se relaciona com prescricao_medicos em relacionamento 1:N (um assistido pode ter múltiplas prescrições médicas)
- AST-RL-007: A tabela assistidos se relaciona com prescricao_enfermagems em relacionamento 1:N (um assistido pode ter múltiplas prescrições de enfermagem)
- AST-RL-008: A tabela assistidos se relaciona com prescricao_dietas em relacionamento 1:N (um assistido pode ter múltiplas prescrições de dieta)
- AST-RL-009: A tabela assistidos se relaciona com documento_assistidos em relacionamento 1:N (um assistido pode ter múltiplos documentos anexados)
- AST-RL-010: A tabela assistidos se relaciona com evolucao_guardiao_assistidos em relacionamento 1:N (um assistido possui múltiplas evoluções registradas pelos guardiões)
- AST-RL-011: A tabela assistidos se relaciona com evolucao_supervisor_assistidos em relacionamento 1:N (um assistido possui múltiplas evoluções registradas pelos supervisores)
- AST-RL-012: A tabela assistidos se relaciona com reclamacoes_assistidos em relacionamento 1:N (um assistido pode ter múltiplas reclamações registradas)
- AST-RL-013: A tabela assistidos se relaciona com assistido_comunicacao em relacionamento 1:N (um assistido pode ter múltiplos canais de comunicação preferidos)

## Valores possíveis

- AST-VP-001: O campo sexo da tabela assistidos pode ter os valores: 'M' (masculino), 'F' (feminino)
- AST-VP-002: O campo estado_civil da tabela assistidos pode ter valores numéricos como: 1 (casado), 2 (solteiro), 6 (viúvo) e outros códigos conforme enum do sistema
- AST-VP-003: O campo reside da tabela assistidos pode ter valores numéricos como: 1, 2, 3, 4, 8 que representam diferentes tipos de moradia (casa própria, aluguel, com família, instituição, etc)
- AST-VP-004: O campo religiao da tabela assistidos pode ter valores numéricos como: 1 (católica), 4 (evangélica), 5 (espírita) e outros códigos conforme enum do sistema
- AST-VP-005: O campo origem_telefone da tabela assistidos aceita códigos de país como: '55' (Brasil - padrão), código dos EUA, e outros países
- AST-VP-006: O campo estado da tabela assistidos aceita siglas das unidades federativas como: RJ, SP, MG, e outras UFs brasileiras
- AST-VP-007: O campo ativo da tabela assistidos pode ter os valores: 0 (inativo), 1 (ativo - padrão)
- AST-VP-008: Os campos de autonomia funcional (alimentar_independente, caminhar_independente, banho_independente, roupa_independente) podem ter valores como: 1 (totalmente independente), 2 (precisa de ajuda), 3 (totalmente dependente)
- AST-VP-009: Os campos booleanos de preferências (gosta_animais, gosta_terapia_manual, gosta_plantas, gosta_musicas, gosta_ler, assistir_tv, ouvir_musica, gosta_passear, receber_visitas, interesse_eventos) podem ter valores: 1 (sim), 2 (não), 3 (indiferente/às vezes)
- AST-VP-010: Os campos de avaliação emocional (humor, tristeza_depressao, alteracao_comportamento) podem ter valores numéricos representando escalas de avaliação clínica
- AST-VP-011: Os campos booleanos simples (tem_filhos, tem_netos, pode_incentivar_sair_casa) podem ter valores: 1 (sim), 2 (não), null (não informado)

## Regras de Negócio

- AST-RN-001: A tabela assistidos exige CPF único para cada registro através da constraint assistidos_cpf_unique
- AST-RN-002: A tabela assistidos exige matrícula única e auto-incrementada para cada registro através da constraint assistidos_matricula_unique
- AST-RN-003: Registros da tabela assistidos devem obrigatoriamente pertencer a uma unidade (tenant_id) implementando isolamento multi-tenant
- AST-RN-004: Registros da tabela assistidos podem opcionalmente estar associados a um contratante através de contratante_id permitindo null
- AST-RN-005: A tabela assistidos calcula automaticamente a idade do assistido com base no campo data_nascimento na camada de aplicação
- AST-RN-006: A tabela assistidos organiza dados em quatro dimensões de cuidado: CUIDADO (dados médicos), AUTONOMIA (capacidades funcionais), HISTÓRIA (biografia), PLENITUDE (bem-estar emocional)
- AST-RN-007: Registros da tabela assistidos com ativo=0 são considerados inativos e não devem aparecer em listagens padrão
- AST-RN-008: A tabela assistidos armazena referências a arquivos externos nos campos foto_assistido e relatorio que devem corresponder a arquivos físicos no sistema de storage
- AST-RN-009: O campo estimular da tabela assistidos pode conter valores múltiplos separados por vírgula como: 'musica,passeios,cia_experiencia'
- AST-RN-010: A tabela assistidos permite coordenadas GPS (latitude/longitude) com alta precisão (25 dígitos, 20 decimais) para geolocalização exata da residência
- AST-RN-011: Registros da tabela assistidos são exportados em formato PDF para relatórios médicos através do campo relatorio
- AST-RN-012: A tabela assistidos mantém total de 182 registros conforme exportação de 2025-10-22 da base cia_beta
- AST-RN-013: O campo como_chegar da tabela assistidos segue template padrão com seções "Ônibus:" e "Ponto de Referência:" para orientação de deslocamento
- AST-RN-014: A tabela assistidos implementa soft delete através do campo ativo ao invés de exclusão física de registros
