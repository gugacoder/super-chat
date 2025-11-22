---
entity: entrevista_candidato
type:
  - entity
  - entidade
table_name: entrevista_candidato
related_to:
  - curriculo_candidato
  - unidades
domain: recursos_humanos
tags:
  - recursos_humanos
  - entrevista
  - candidato
  - selecao
  - recrutamento
  - competencias
  - multi_tenancy
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table entrevista_candidato

## Descrição Semântica

- Definição de Tabela: A tabela entrevista_candidato tem os campos id, curriculo_id, tenant_id, nome, sexo, raca, estatura, porte_fisico, tatuagem, piercing, cor_cabelo, tipo_cabelo, comportamento, postura, problema_saude, foto_candidato, telefone, instagram, facebook, referencia_nome, referencia_celular, cep, endereco, numero, cidade, bairro, estado, complemento, possui_curso, tem_curso_cia, anos_experiencia, aprovado, checarAntecedentes, trabalha_atualmente, horarios, personalidade, observacoes, indicacao, traqueostomia, sonda_alimentacao, alzheimer, acamado, aplicar_insulina, aferir_pressao, troca_fralda, banho_leito, glicemia_capilar, paciente_psiquiatrico, bolsa_colostomia, oxigenio, bomba_infusao, tem_restricao_animais, usa_cigarros, usa_bebidas_alcoolicas, created_at, updated_at
- Definição de Tabela: A tabela entrevista_candidato é responsável por armazenar informações coletadas durante entrevistas de candidatos a cuidador
- Definição de Tabela: A tabela entrevista_candidato possui chave primária UUID representada pelo campo id
- Definição de Tabela: A tabela entrevista_candidato armazena dados pessoais, características físicas, competências técnicas, experiência e avaliação comportamental
- Definição de Tabela: A tabela entrevista_candidato possui controles de auditoria via campos created_at e updated_at
- Definição de Tabela: A tabela entrevista_candidato garante unicidade através do campo id
- Definição de Tabela: A tabela entrevista_candidato suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- Definição de Tabela: A tabela entrevista_candidato mantém informações sobre habilidades técnicas específicas para cuidados de saúde
- Definição de Tabela: A tabela entrevista_candidato registra características físicas e comportamentais relevantes para matching com clientes
- Definição de Tabela: A tabela entrevista_candidato captura informações abrangentes sobre competências técnicas de cuidados de saúde incluindo traqueostomia, sonda alimentação e medicação
- Definição de Tabela: A tabela entrevista_candidato registra informações detalhadas coletadas durante entrevista presencial para avaliação de adequação ao perfil de cuidador
- Definição de Tabela: A tabela entrevista_candidato exige que cada registro referencie um currículo válido através do curriculo_id
- Definição de Tabela: A tabela entrevista_candidato permite avaliar competências técnicas específicas necessárias para diferentes tipos de pacientes
- Definição de Tabela: A tabela entrevista_candidato captura características físicas e comportamentais que facilitam o matching entre cuidadores e clientes
- Definição de Tabela: A tabela entrevista_candidato utiliza o campo checarAntecedentes para controlar o fluxo de verificação de background do candidato
- Definição de Tabela: A tabela entrevista_candidato determina a aprovação do candidato considerando tanto habilidades técnicas quanto aspectos comportamentais
- Definição de Tabela: A tabela entrevista_candidato suporta multi-tenancy permitindo que cada unidade mantenha seus próprios registros de entrevistas
- Definição de Tabela: A tabela entrevista_candidato é fundamental para o processo de seleção e matching de cuidadores com necessidades específicas de clientes

## Sinônimos

- Definição de Sinônimos: A tabela entrevista_candidato é sinônimo de: entrevista de candidato, entrevistas de candidato, avaliação de candidato, ficha de entrevista, formulário de seleção, triagem de candidatos
- Definição de Sinônimos: O campo curriculo_id da tabela entrevista_candidato é sinônimo de: referência ao currículo, identificador do currículo, ID do currículo
- Definição de Sinônimos: O campo aprovado da tabela entrevista_candidato é sinônimo de: resultado da entrevista, status de aprovação, parecer da entrevista
- Definição de Sinônimos: O campo checarAntecedentes da tabela entrevista_candidato é sinônimo de: verificação de background, checagem de antecedentes criminais, investigação de histórico

## Campos

### Identificação

- Definição de Campo: O campo id da tabela entrevista_candidato é a chave primária char(36) UUID que identifica unicamente cada registro de entrevista
- Definição de Campo: O campo curriculo_id da tabela entrevista_candidato é chave estrangeira char(36) UUID obrigatória que referencia o currículo em curriculo_candidato(id)
- Definição de Campo: O campo tenant_id da tabela entrevista_candidato é chave estrangeira int obrigatória que referencia a unidade em unidades(id) **[MULTI-TENANCY]**

### Dados Pessoais

- Definição de Campo: O campo nome da tabela entrevista_candidato é varchar(60) obrigatório que armazena o nome completo do candidato
- Definição de Campo: O campo sexo da tabela entrevista_candidato é varchar(191) opcional que identifica o gênero do candidato
- Definição de Campo: O campo raca da tabela entrevista_candidato é varchar(40) obrigatório que registra a autodeclaração de raça/cor do candidato
- Definição de Campo: O campo estatura da tabela entrevista_candidato é varchar(40) obrigatório que descreve a altura do candidato
- Definição de Campo: O campo porte_fisico da tabela entrevista_candidato é varchar(40) obrigatório que descreve o biotipo do candidato
- Definição de Campo: O campo tatuagem da tabela entrevista_candidato é varchar(40) obrigatório que indica se o candidato possui tatuagens visíveis
- Definição de Campo: O campo piercing da tabela entrevista_candidato é varchar(40) obrigatório que indica se o candidato possui piercings
- Definição de Campo: O campo cor_cabelo da tabela entrevista_candidato é varchar(40) obrigatório que descreve a cor do cabelo
- Definição de Campo: O campo tipo_cabelo da tabela entrevista_candidato é varchar(40) obrigatório que descreve o tipo de cabelo
- Definição de Campo: O campo comportamento da tabela entrevista_candidato é varchar(40) obrigatório que avalia o comportamento observado durante a entrevista
- Definição de Campo: O campo postura da tabela entrevista_candidato é varchar(40) obrigatório que avalia a postura profissional do candidato
- Definição de Campo: O campo problema_saude da tabela entrevista_candidato é varchar(40) opcional que registra problemas de saúde declarados
- Definição de Campo: O campo foto_candidato da tabela entrevista_candidato é varchar(191) opcional que armazena o caminho da foto do candidato

### Contato

- Definição de Campo: O campo telefone da tabela entrevista_candidato é varchar(15) obrigatório que armazena o número de telefone do candidato
- Definição de Campo: O campo instagram da tabela entrevista_candidato é varchar(100) opcional que armazena o perfil do Instagram
- Definição de Campo: O campo facebook da tabela entrevista_candidato é varchar(100) opcional que armazena o perfil do Facebook
- Definição de Campo: O campo referencia_nome da tabela entrevista_candidato é varchar(60) opcional que armazena o nome de uma referência profissional
- Definição de Campo: O campo referencia_celular da tabela entrevista_candidato é varchar(15) opcional que armazena o telefone da referência

### Endereço

- Definição de Campo: O campo cep da tabela entrevista_candidato é varchar(10) obrigatório que armazena o CEP
- Definição de Campo: O campo endereco da tabela entrevista_candidato é varchar(100) obrigatório que armazena o logradouro
- Definição de Campo: O campo numero da tabela entrevista_candidato é int opcional que armazena o número do endereço
- Definição de Campo: O campo cidade da tabela entrevista_candidato é varchar(60) obrigatório que armazena a cidade
- Definição de Campo: O campo bairro da tabela entrevista_candidato é varchar(80) obrigatório que armazena o bairro
- Definição de Campo: O campo estado da tabela entrevista_candidato é varchar(2) obrigatório que armazena a UF
- Definição de Campo: O campo complemento da tabela entrevista_candidato é varchar(60) opcional que armazena complemento do endereço

### Acadêmico

- Definição de Campo: O campo possui_curso da tabela entrevista_candidato é varchar(40) obrigatório que indica se o candidato possui curso de cuidador
- Definição de Campo: O campo tem_curso_cia da tabela entrevista_candidato é varchar(3) com padrão "Nao" que indica se o candidato fez curso pela própria empresa
- Definição de Campo: O campo anos_experiencia da tabela entrevista_candidato é tinyint opcional que registra quantos anos de experiência o candidato possui

### Operacional

- Definição de Campo: O campo aprovado da tabela entrevista_candidato é int opcional que indica se o candidato foi aprovado na entrevista
- Definição de Campo: O campo checarAntecedentes da tabela entrevista_candidato é int com padrão 2 que indica o status da checagem de antecedentes
- Definição de Campo: O campo trabalha_atualmente da tabela entrevista_candidato é varchar(40) obrigatório que indica se o candidato está empregado
- Definição de Campo: O campo horarios da tabela entrevista_candidato é varchar(50) opcional que registra a disponibilidade de horários
- Definição de Campo: O campo personalidade da tabela entrevista_candidato é tinyint opcional que classifica o tipo de personalidade do candidato
- Definição de Campo: O campo observacoes da tabela entrevista_candidato é text opcional para anotações adicionais sobre a entrevista

### Indicação

- Definição de Campo: O campo indicacao da tabela entrevista_candidato é varchar(80) obrigatório que registra como o candidato chegou à empresa

### Competências Técnicas

- Definição de Campo: O campo traqueostomia da tabela entrevista_candidato é varchar(191) obrigatório que indica experiência com pacientes com traqueostomia
- Definição de Campo: O campo sonda_alimentacao da tabela entrevista_candidato é varchar(191) obrigatório que indica experiência com sonda de alimentação
- Definição de Campo: O campo alzheimer da tabela entrevista_candidato é varchar(191) obrigatório que indica experiência com pacientes com Alzheimer
- Definição de Campo: O campo acamado da tabela entrevista_candidato é varchar(191) obrigatório que indica experiência com pacientes acamados
- Definição de Campo: O campo aplicar_insulina da tabela entrevista_candidato é varchar(191) obrigatório que indica capacidade de aplicar insulina
- Definição de Campo: O campo aferir_pressao da tabela entrevista_candidato é varchar(191) obrigatório que indica capacidade de aferir pressão arterial
- Definição de Campo: O campo troca_fralda da tabela entrevista_candidato é varchar(191) obrigatório que indica experiência com troca de fraldas
- Definição de Campo: O campo banho_leito da tabela entrevista_candidato é varchar(191) obrigatório que indica capacidade de dar banho no leito
- Definição de Campo: O campo glicemia_capilar da tabela entrevista_candidato é varchar(191) obrigatório que indica capacidade de medir glicemia capilar
- Definição de Campo: O campo paciente_psiquiatrico da tabela entrevista_candidato é tinyint(1) opcional que indica experiência com pacientes psiquiátricos
- Definição de Campo: O campo bolsa_colostomia da tabela entrevista_candidato é tinyint(1) opcional que indica experiência com bolsa de colostomia
- Definição de Campo: O campo oxigenio da tabela entrevista_candidato é tinyint(1) opcional que indica experiência com administração de oxigênio
- Definição de Campo: O campo bomba_infusao da tabela entrevista_candidato é tinyint(1) opcional que indica experiência com bomba de infusão
- Definição de Campo: O campo tem_restricao_animais da tabela entrevista_candidato é tinyint(1) opcional que indica se o candidato tem restrições a trabalhar com animais
- Definição de Campo: O campo usa_cigarros da tabela entrevista_candidato é tinyint(1) opcional que indica se o candidato fuma
- Definição de Campo: O campo usa_bebidas_alcoolicas da tabela entrevista_candidato é tinyint(1) opcional que indica se o candidato consome bebidas alcoólicas

### Sistema

- Definição de Campo: O campo created_at da tabela entrevista_candidato é timestamp opcional que registra a data e hora de criação do registro
- Definição de Campo: O campo updated_at da tabela entrevista_candidato é timestamp opcional que registra a data e hora da última atualização

## Relacionamentos

- Definição de Relacionamento: A tabela entrevista_candidato se relaciona com curriculo_candidato através do campo curriculo_id identificando o currículo do candidato entrevistado
- Definição de Relacionamento: A tabela entrevista_candidato se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- Definição de Relacionamento: A tabela entrevista_candidato complementa as informações do currículo com dados de avaliação presencial coletados durante a entrevista

## Valores possíveis

- Definição de Valores Possível: O campo aprovado da tabela entrevista_candidato pode ter os valores: NULL (não avaliado), 0 (reprovado), 1 (aprovado)
- Definição de Valores Possível: O campo checarAntecedentes da tabela entrevista_candidato pode ter os valores: 0 (não necessário), 1 (aprovado), 2 (pendente - padrão), 3 (reprovado)
- Definição de Valores Possível: O campo tem_curso_cia da tabela entrevista_candidato pode ter os valores: "Sim" ou "Nao" (padrão)
- Definição de Valores Possível: Campos booleanos (paciente_psiquiatrico, bolsa_colostomia, oxigenio, bomba_infusao, tem_restricao_animais, usa_cigarros, usa_bebidas_alcoolicas) da tabela entrevista_candidato podem ter: NULL, 0 (não), 1 (sim)
- Definição de Valores Possível: Campos de competência técnica (traqueostomia, sonda_alimentacao, alzheimer, acamado, aplicar_insulina, aferir_pressao, troca_fralda, banho_leito, glicemia_capilar) da tabela entrevista_candidato podem ter valores como: "Sim", "Não", "Pouca experiência", "Muita experiência"
