---
entity: alunos
type:
  - entity
  - entidade
table_name: alunos
related_to:
  - unidades
  - turma
  - turma_aluno
domain: treinamento
tags:
  - treinamento
  - matricula
  - estudantes
  - cursos
  - financeiro
  - formacao_profissional
  - cuidadores
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table alunos

## Descrição Semântica

- ALN-DS-001: Definição de Campo: A tabela alunos possui os campos: id, tenant_id, matricula, nome, cpf, rg, sexo, data_nascimento, telefone, cep, logradouro, numero, cidade, bairro, estado, complemento, valor, forma_pagamento, numero_conta, agencia, tipo_chave_pix, chave_pix, parcelas, data_matricula, aulas, origem_aluno, aluno_indicou, quem_indicou, contrato, contrato_assinado, lead_do_mes, ativo, created_at, updated_at
- ALN-DS-002: Definição de Tabela: A tabela alunos é responsável por armazenar dados de estudantes matriculados em cursos de formação profissional de cuidadores
- ALN-DS-003: Definição de Tabela: A tabela alunos possui chave primária UUID representada pelo campo id e chave única auto-incremental representada pelo campo matricula
- ALN-DS-004: Definição de Tabela: A tabela alunos armazena dados pessoais (nome, RG, CPF, sexo, data de nascimento), dados de contato (telefone), endereço completo, informações financeiras (valor, forma de pagamento, dados bancários), dados acadêmicos (data de matrícula, aulas, origem) e informações de contratos
- ALN-DS-005: Definição de Tabela: A tabela alunos possui controles de auditoria via campos created_at e updated_at
- ALN-DS-006: Definição de Tabela: A tabela alunos garante unicidade através dos campos cpf, matricula e chave_pix
- ALN-DS-007: Definição de Tabela: A tabela alunos suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- ALN-DS-008: Definição de Tabela: A tabela alunos mantém informações operacionais como status ativo/inativo, contrato assinado, lead do mês
- ALN-DS-009: Definição de Tabela: A tabela alunos é parte central do Módulo de Treinamentos para gestão de formação profissional de cuidadores

## Sinônimos

- ALN-SN-001: Definição de Sinônimos: A tabela alunos é sinônimo de: aluno, estudantes, matriculados, cursistas, formandos, trainees, aprendizes
- ALN-SN-002: Definição de Sinônimos: O campo nome da tabela alunos é sinônimo de: nome completo, identificação, razão social do aluno
- ALN-SN-003: Definição de Sinônimos: O campo cpf da tabela alunos é sinônimo de: documento, cadastro pessoa física, identificação fiscal
- ALN-SN-004: Definição de Sinônimos: O campo rg da tabela alunos é sinônimo de: identidade, documento de identidade, registro geral
- ALN-SN-005: Definição de Sinônimos: O campo matricula da tabela alunos é sinônimo de: número de matrícula, código do aluno, registro acadêmico
- ALN-SN-006: Definição de Sinônimos: O campo data_matricula da tabela alunos é sinônimo de: data de ingresso, data de entrada, início do curso
- ALN-SN-007: Definição de Sinônimos: O campo ativo da tabela alunos é sinônimo de: status, situação do aluno, matricula ativa
- ALN-SN-008: Definição de Sinônimos: O campo origem_aluno da tabela alunos é sinônimo de: canal de aquisição, fonte de lead, origem da matrícula
- ALN-SN-009: Definição de Sinônimos: O campo aulas da tabela alunos é sinônimo de: turno, período, horário de aulas
- ALN-SN-010: Definição de Sinônimos: O campo aluno_indicou da tabela alunos é sinônimo de: referência, indicação, quem trouxe o aluno
- ALN-SN-011: Definição de Sinônimos: O campo contrato da tabela alunos é sinônimo de: termo de matrícula, acordo de formação, documento contratual
- ALN-SN-012: Definição de Sinônimos: O campo lead_do_mes da tabela alunos é sinônimo de: destaque do mês, melhor conversão, lead destacado

## Campos

### Identificação
- ALN-CP-ID-001: O campo id da tabela alunos é a chave primária do tipo char(36) UUID que identifica unicamente cada estudante
- ALN-CP-ID-002: O campo matricula da tabela alunos é bigint unsigned auto-incremental único que representa o número de matrícula do estudante
- ALN-CP-ID-003: O campo cpf da tabela alunos é varchar(15) obrigatório e único que armazena o CPF do estudante
- ALN-CP-ID-004: O campo rg da tabela alunos é varchar(20) obrigatório que armazena o documento de identidade do estudante
- ALN-CP-ID-005: O campo tenant_id da tabela alunos é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)

### Dados Pessoais
- ALN-CP-PS-001: O campo nome da tabela alunos é varchar(60) obrigatório que armazena o nome completo do estudante
- ALN-CP-PS-002: O campo sexo da tabela alunos é char(1) obrigatório que identifica o gênero do estudante
- ALN-CP-PS-003: O campo data_nascimento da tabela alunos é date obrigatório que registra a data de nascimento do estudante

### Contato
- ALN-CP-CT-001: O campo telefone da tabela alunos é varchar(20) obrigatório que armazena o número de telefone do estudante

### Endereço
- ALN-CP-EN-001: O campo cep da tabela alunos é varchar(10) obrigatório que armazena o código postal do endereço
- ALN-CP-EN-002: O campo logradouro da tabela alunos é varchar(100) obrigatório que identifica a rua/avenida do endereço
- ALN-CP-EN-003: O campo numero da tabela alunos é varchar(191) obrigatório que registra o número do imóvel
- ALN-CP-EN-004: O campo cidade da tabela alunos é varchar(60) obrigatório que registra o município de residência
- ALN-CP-EN-005: O campo bairro da tabela alunos é varchar(60) opcional que identifica o bairro do endereço
- ALN-CP-EN-006: O campo estado da tabela alunos é char(2) obrigatório que armazena a sigla da unidade federativa
- ALN-CP-EN-007: O campo complemento da tabela alunos é varchar(45) opcional que registra informações adicionais do endereço

### Financeiro
- ALN-CP-FN-001: O campo valor da tabela alunos é double(18,2) obrigatório que armazena o valor do curso ou mensalidade
- ALN-CP-FN-002: O campo forma_pagamento da tabela alunos é varchar(60) obrigatório que identifica a modalidade de pagamento escolhida
- ALN-CP-FN-003: O campo numero_conta da tabela alunos é varchar(20) opcional que armazena o número da conta bancária
- ALN-CP-FN-004: O campo agencia da tabela alunos é varchar(6) opcional que registra o código da agência bancária
- ALN-CP-FN-005: O campo tipo_chave_pix da tabela alunos é tinyint opcional que identifica o tipo de chave PIX (CPF, telefone, email, aleatória)
- ALN-CP-FN-006: O campo chave_pix da tabela alunos é varchar(60) único opcional que contém a chave PIX do estudante
- ALN-CP-FN-007: O campo parcelas da tabela alunos é varchar(3) opcional que registra o número de parcelas do pagamento

### Acadêmico
- ALN-CP-AC-001: O campo data_matricula da tabela alunos é date obrigatório com padrão '2023-11-10' que registra a data de matrícula do estudante
- ALN-CP-AC-002: O campo aulas da tabela alunos é varchar(30) opcional que identifica o período ou turno das aulas
- ALN-CP-AC-003: O campo contrato da tabela alunos é text opcional que armazena o documento de contrato de matrícula
- ALN-CP-AC-004: O campo contrato_assinado da tabela alunos é tinyint obrigatório com padrão 0 que indica se o contrato foi assinado

### Operacional
- ALN-CP-OP-001: O campo ativo da tabela alunos é tinyint obrigatório com padrão 1 que indica se o estudante está ativo no sistema

### Indicação/Origem
- ALN-CP-IN-001: O campo origem_aluno da tabela alunos é varchar(30) opcional que identifica o canal de origem do estudante (Instagram, Facebook, etc)
- ALN-CP-IN-002: O campo aluno_indicou da tabela alunos é char(36) opcional que referencia o UUID do aluno que fez a indicação
- ALN-CP-IN-003: O campo quem_indicou da tabela alunos é varchar(60) opcional que registra o nome de quem indicou o estudante
- ALN-CP-IN-004: O campo lead_do_mes da tabela alunos é tinyint(1) obrigatório com padrão 0 que marca o estudante como lead destacado do mês

### Sistema
- ALN-CP-SY-001: O campo tenant_id da tabela alunos é a referência à unidade de treinamento para isolamento multi-tenant
- ALN-CP-SY-002: O campo created_at da tabela alunos é timestamp opcional que registra a data e hora de criação do registro
- ALN-CP-SY-003: O campo updated_at da tabela alunos é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- ALN-RL-001: Definição de Relacionamento: A tabela alunos se relaciona com a tabela unidades através do campo tenant_id para isolamento multi-tenant
- ALN-RL-002: Definição de Relacionamento: A tabela alunos se relaciona com a tabela turma através da tabela associativa turma_aluno em relacionamento muitos-para-muitos
- ALN-RL-003: Definição de Relacionamento: A tabela alunos possui auto-relacionamento através do campo aluno_indicou para rastrear indicações entre estudantes
- ALN-RL-004: Definição de Relacionamento: A tabela alunos possui índice alunos_tenant_id_foreign para otimizar consultas por unidade
- ALN-RL-005: Definição de Relacionamento: A tabela alunos possui índice alunos_cpf_unique para garantir unicidade do CPF
- ALN-RL-006: Definição de Relacionamento: A tabela alunos possui índice alunos_matricula_unique para garantir unicidade do número de matrícula
- ALN-RL-007: Definição de Relacionamento: A tabela alunos possui índice alunos_chave_pix_unique para garantir unicidade da chave PIX

## Valores possíveis

- ALN-VP-001: Definição de Valores Possíveis: O campo sexo da tabela alunos pode ter os valores: 'M' (masculino), 'F' (feminino)
- ALN-VP-002: Definição de Valores Possíveis: O campo estado da tabela alunos aceita siglas de unidades federativas brasileiras como: SP, RJ, MG, RS, PR, SC, BA, etc
- ALN-VP-003: Definição de Valores Possíveis: O campo ativo da tabela alunos pode ter os valores: 1 (estudante ativo), 0 (estudante inativo)
- ALN-VP-004: Definição de Valores Possíveis: O campo tipo_chave_pix da tabela alunos pode ter os valores: 1 (CPF), 2 (Telefone), 3 (Email), 4 (Chave aleatória)
- ALN-VP-005: Definição de Valores Possíveis: O campo origem_aluno da tabela alunos pode ter valores como: "Instagram", "Facebook", "Indicação", "Google", "Site", "WhatsApp"
- ALN-VP-006: Definição de Valores Possíveis: O campo forma_pagamento da tabela alunos pode ter valores como: "Cartão de Crédito", "Boleto", "PIX", "Transferência Bancária", "Dinheiro"
- ALN-VP-007: Definição de Valores Possíveis: O campo aulas da tabela alunos pode ter valores como: "Manhã", "Tarde", "Noite", "Integral"
- ALN-VP-008: Definição de Valores Possíveis: O campo contrato_assinado da tabela alunos pode ter os valores: 1 (contrato assinado), 0 (contrato não assinado)
- ALN-VP-009: Definição de Valores Possíveis: O campo lead_do_mes da tabela alunos pode ter os valores: 1 (é lead do mês), 0 (não é lead do mês)
- ALN-VP-010: Definição de Valores Possíveis: O campo parcelas da tabela alunos aceita valores numéricos de 1 a 999 representando quantidade de parcelas

## Regras de Negócio

- ALN-RN-001: A tabela alunos exige CPF único para cada registro garantindo que um mesmo CPF não possa ser matriculado mais de uma vez na mesma unidade
- ALN-RN-002: A tabela alunos exige chave PIX única quando informada, evitando duplicação de informações bancárias
- ALN-RN-003: A tabela alunos gera automaticamente número de matrícula sequencial através de auto-increment
- ALN-RN-004: A tabela alunos permite rastreamento de indicações através do sistema de referral (aluno_indicou e quem_indicou)
- ALN-RN-005: A tabela alunos armazena contratos de matrícula e controla status de assinatura através do campo contrato_assinado
- ALN-RN-006: A tabela alunos suporta múltiplas formas de pagamento e opções de parcelamento
- ALN-RN-007: A tabela alunos rastreia origem de aquisição de estudantes para análise de marketing através do campo origem_aluno
- ALN-RN-008: A tabela alunos permite marcação de leads em destaque através do campo lead_do_mes para gestão comercial
- ALN-RN-009: A tabela alunos é parte do Módulo de Treinamentos suportando user stories US044-US048 para gestão de formação de cuidadores
- ALN-RN-010: A tabela alunos mantém endereço completo e dados de contato para comunicação e envio de documentos
- ALN-RN-011: A tabela alunos possui campo ativo para controle de situação acadêmica sem necessidade de exclusão física de registros
- ALN-RN-012: A tabela alunos relaciona-se com turmas através de tabela associativa permitindo que um aluno participe de múltiplas turmas ao longo do tempo
