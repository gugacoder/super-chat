---
entity: funcionarios
type:
  - entity
  - entidade
table_name: funcionarios
related_to:
  - funcoes
  - unidades
  - funcionarios_unidades
  - documentos_funcionario
  - processo_admissional
domain: recursos_humanos
tags:
  - funcionarios
  - colaboradores
  - recursos_humanos
  - gestao_pessoal
  - folha_pagamento
  - admissao
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table funcionarios

## Descrição Semântica

- FNC-DS-001: A tabela funcionarios é responsável por armazenar informações completas dos colaboradores da organização
- FNC-DS-002: A tabela funcionarios possui chave primária UUID representada pelo campo id
- FNC-DS-003: A tabela funcionarios armazena dados pessoais, contato, endereço, qualificação profissional, dados financeiros, admissão e controle operacional dos funcionários
- FNC-DS-004: A tabela funcionarios possui controles de auditoria via campos created_at e updated_at
- FNC-DS-005: A tabela funcionarios garante unicidade através dos campos email, cpf, matricula e chave_pix
- FNC-DS-006: A tabela funcionarios suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- FNC-DS-007: A tabela funcionarios mantém informações operacionais como status ativo, escala de trabalho, controle de localização e assinatura de contrato
- FNC-DS-008: A tabela funcionarios possui matrícula sequencial auto-incrementada garantindo identificação numérica única
- FNC-DS-010: A tabela funcionarios centraliza dados essenciais para gestão de RH, folha de pagamento, escalas e controle de acesso

## Sinônimos

- FNC-SN-001: A tabela funcionarios é sinônimo de: funcionário, colaboradores, empregados, trabalhadores, equipe, pessoal, staff
- FNC-SN-002: O campo matricula é sinônimo de: registro funcional, número de identificação, código do funcionário
- FNC-SN-003: O campo cpf é sinônimo de: cadastro pessoa física, documento, identificação fiscal
- FNC-SN-004: O campo funcao_id é sinônimo de: cargo, posição, função profissional, papel
- FNC-SN-005: O campo salario é sinônimo de: remuneração, vencimento, pagamento, salário base
- FNC-SN-006: O campo data_admissao é sinônimo de: data de contratação, início de trabalho, data de entrada
- FNC-SN-007: O campo ativo é sinônimo de: status, situação, ativo no quadro, vigente
- FNC-SN-008: O campo escala é sinônimo de: turno, jornada, regime de trabalho
- FNC-SN-009: O campo premio é sinônimo de: bonificação, gratificação, adicional, prêmio
- FNC-SN-010: O campo formacao é sinônimo de: escolaridade, grau de instrução, nível educacional

## Campos

### Identificação (CP-ID)

- FNC-CP-ID-001: O campo id da tabela funcionarios é a chave primária do tipo UUID (char 36) que identifica unicamente cada funcionário
- FNC-CP-ID-002: O campo matricula da tabela funcionarios é do tipo bigint unsigned auto-increment obrigatório único que gera número sequencial de matrícula
- FNC-CP-ID-003: O campo cpf da tabela funcionarios é do tipo varchar(15) obrigatório único que armazena o CPF do funcionário
- FNC-CP-ID-004: O campo rg da tabela funcionarios é do tipo varchar(20) obrigatório que armazena o RG ou documento de identidade
- FNC-CP-ID-005: O campo email da tabela funcionarios é do tipo varchar(60) obrigatório único que armazena o endereço de email corporativo ou pessoal
- FNC-CP-ID-006: O campo funcao_id da tabela funcionarios é chave estrangeira do tipo UUID (char 36) nullable que referencia a função/cargo do funcionário
- FNC-CP-ID-007: O campo tenant_id da tabela funcionarios é chave estrangeira do tipo bigint unsigned que identifica a unidade principal do funcionário

### Dados Pessoais (CP-PS)

- FNC-CP-PS-001: O campo nome da tabela funcionarios é do tipo varchar(60) obrigatório que armazena o nome completo do funcionário
- FNC-CP-PS-002: O campo data_nascimento da tabela funcionarios é do tipo date obrigatório que registra a data de nascimento
- FNC-CP-PS-003: O campo idade da tabela funcionarios é do tipo int nullable que armazena a idade calculada do funcionário
- FNC-CP-PS-004: O campo sexo da tabela funcionarios é do tipo char(1) nullable que identifica o gênero do funcionário
- FNC-CP-PS-005: O campo estado_civil da tabela funcionarios é do tipo tinyint nullable que identifica o estado civil
- FNC-CP-PS-006: O campo foto_funcionario da tabela funcionarios é do tipo varchar(191) nullable que armazena o caminho ou URL da foto do funcionário

### Contato (CP-CT)

- FNC-CP-CT-001: O campo num_celular da tabela funcionarios é do tipo varchar(20) nullable que armazena o número de telefone celular

### Endereço (CP-EN)

- FNC-CP-EN-001: O campo cep da tabela funcionarios é do tipo varchar(10) obrigatório que armazena o código postal
- FNC-CP-EN-002: O campo logradouro da tabela funcionarios é do tipo varchar(100) obrigatório que armazena o nome da rua
- FNC-CP-EN-003: O campo num_residencia da tabela funcionarios é do tipo int nullable que armazena o número da residência
- FNC-CP-EN-004: O campo cidade da tabela funcionarios é do tipo varchar(35) obrigatório que armazena o município
- FNC-CP-EN-005: O campo bairro da tabela funcionarios é do tipo varchar(30) nullable que armazena o bairro
- FNC-CP-EN-006: O campo estado da tabela funcionarios é do tipo char(2) obrigatório que armazena a sigla da UF
- FNC-CP-EN-007: O campo complemento da tabela funcionarios é do tipo varchar(45) nullable que armazena informações adicionais do endereço

### Acadêmico (CP-AC)

- FNC-CP-AC-001: O campo formacao da tabela funcionarios é do tipo tinyint obrigatório que identifica o nível de escolaridade
- FNC-CP-AC-002: O campo outros_cursos da tabela funcionarios é do tipo varchar(60) nullable que lista cursos complementares ou especializações
- FNC-CP-AC-003: O campo competencia_tecnica da tabela funcionarios é do tipo varchar(60) nullable que descreve habilidades técnicas específicas
- FNC-CP-AC-004: O campo tem_curso_cia da tabela funcionarios é do tipo varchar(3) nullable que indica se completou curso interno da organização

### Financeiro (CP-FN)

- FNC-CP-FN-001: O campo salario da tabela funcionarios é do tipo double(12,2) obrigatório que armazena o salário base em reais
- FNC-CP-FN-002: O campo premio da tabela funcionarios é do tipo double(18,2) nullable que armazena valores de bonificação ou prêmios
- FNC-CP-FN-003: O campo forma_pagamento da tabela funcionarios é do tipo tinyint nullable que identifica o método de pagamento do salário
- FNC-CP-FN-004: O campo numero_conta da tabela funcionarios é do tipo varchar(20) nullable que armazena o número da conta bancária
- FNC-CP-FN-005: O campo agencia da tabela funcionarios é do tipo varchar(6) nullable que armazena o número da agência bancária
- FNC-CP-FN-006: O campo dia_pagamento da tabela funcionarios é do tipo char(2) nullable que define o dia do mês para pagamento
- FNC-CP-FN-007: O campo tipo_chave_pix da tabela funcionarios é do tipo tinyint nullable que identifica o tipo de chave PIX
- FNC-CP-FN-008: O campo chave_pix da tabela funcionarios é do tipo varchar(60) nullable único que armazena a chave PIX para pagamentos

### Operacional (CP-OP)

- FNC-CP-OP-001: O campo data_admissao da tabela funcionarios é do tipo date obrigatório que registra a data de contratação
- FNC-CP-OP-002: O campo indicacao da tabela funcionarios é do tipo varchar(50) nullable que registra quem indicou o funcionário
- FNC-CP-OP-003: O campo ativo da tabela funcionarios é do tipo int obrigatório com valor padrão 1 que indica se o funcionário está ativo
- FNC-CP-OP-004: O campo escala da tabela funcionarios é do tipo varchar(60) obrigatório com valor padrão 'não definida' que define a escala de trabalho
- FNC-CP-OP-005: O campo contrato da tabela funcionarios é do tipo text nullable que armazena termos ou referência ao contrato de trabalho
- FNC-CP-OP-006: O campo contrato_assinado da tabela funcionarios é do tipo tinyint obrigatório com valor padrão 0 que indica se o contrato foi assinado
- FNC-CP-OP-007: O campo checarLocalizacao da tabela funcionarios é do tipo int nullable com valor padrão 1 que controla se deve validar localização do funcionário em ponto eletrônico

### Sistema (CP-SY)

- FNC-CP-SY-001: O campo created_at da tabela funcionarios é do tipo timestamp nullable que registra quando o funcionário foi cadastrado
- FNC-CP-SY-002: O campo updated_at da tabela funcionarios é do tipo timestamp nullable que registra a última atualização do cadastro
- FNC-CP-SY-003: O campo tenant_id da tabela funcionarios implementa isolamento multi-tenant garantindo que cada unidade tenha seus próprios funcionários **[MULTI-TENANCY]**

## Relacionamentos

- FNC-RL-001: Definição de Relacionamento: A tabela funcionarios se relaciona com a tabela funcoes através do campo funcao_id em relacionamento muitos-para-um opcional
- FNC-RL-002: Definição de Relacionamento: A tabela funcionarios se relaciona com a tabela unidades através do campo tenant_id em relacionamento muitos-para-um obrigatório
- FNC-RL-003: Definição de Relacionamento: A tabela funcionarios pode estar associada a múltiplas unidades através da tabela funcionarios_unidades (relacionamento muitos-para-muitos)
- FNC-RL-004: Definição de Relacionamento: A tabela funcionarios é referenciada por a tabela documentos_funcionario para armazenar documentos digitalizados
- FNC-RL-005: Definição de Relacionamento: A tabela funcionarios é referenciada por a tabela processo_admissional para controle do fluxo de admissão

## Valores possíveis

- FNC-VP-001: O campo sexo da tabela funcionarios pode ter os valores: 'M' (masculino), 'F' (feminino), 'O' (outro), NULL (não informado)
- FNC-VP-002: O campo estado_civil da tabela funcionarios pode ter valores como: 1 (Solteiro), 2 (Casado), 3 (Divorciado), 4 (Viúvo), 5 (União Estável), NULL (não informado)
- FNC-VP-003: O campo formacao da tabela funcionarios pode ter valores como: 1 (Fundamental Incompleto), 2 (Fundamental Completo), 3 (Médio Incompleto), 4 (Médio Completo), 5 (Superior Incompleto), 6 (Superior Completo), 7 (Pós-graduação), 8 (Mestrado), 9 (Doutorado)
- FNC-VP-004: O campo forma_pagamento da tabela funcionarios pode ter valores como: 1 (Depósito bancário), 2 (PIX), 3 (Dinheiro), 4 (Cheque)
- FNC-VP-005: O campo tipo_chave_pix da tabela funcionarios pode ter valores como: 1 (CPF), 2 (Email), 3 (Telefone), 4 (Chave Aleatória)
- FNC-VP-006: O campo ativo da tabela funcionarios pode ter os valores: 0 (inativo/desligado), 1 (ativo - padrão)
- FNC-VP-007: O campo contrato_assinado da tabela funcionarios pode ter os valores: 0 (não assinado - padrão), 1 (assinado)
- FNC-VP-008: O campo checarLocalizacao da tabela funcionarios pode ter os valores: 0 (não checar), 1 (checar - padrão)
- FNC-VP-009: O campo tem_curso_cia da tabela funcionarios pode ter valores como: 'sim', 'não', NULL
- FNC-VP-010: O campo estado da tabela funcionarios aceita siglas de UF brasileiras: AC, AL, AM, AP, BA, CE, DF, ES, GO, MA, MG, MS, MT, PA, PB, PE, PI, PR, RJ, RN, RO, RR, RS, SC, SE, SP, TO
- FNC-VP-011: O campo escala da tabela funcionarios pode ter valores como: '12x36', '6x1', '5x2', 'Comercial', 'não definida' (padrão)

## Regras de Negócio

- FNC-RN-001: A tabela funcionarios exige CPF, email e chave_pix únicos em todo o sistema
- FNC-RN-002: A tabela funcionarios gera automaticamente a matricula sequencial para cada novo funcionário
- FNC-RN-003: A tabela funcionarios calcula automaticamente a idade com base na data_nascimento (campo redundante para performance)
- FNC-RN-004: Registros da tabela funcionarios com ativo=0 representam funcionários desligados mas mantidos no histórico
- FNC-RN-005: A tabela funcionarios exige que data_admissao seja posterior a data_nascimento (validação em nível de aplicação)
- FNC-RN-006: A tabela funcionarios com chave_pix preenchida deve ter tipo_chave_pix também preenchido
- FNC-RN-007: A tabela funcionarios com forma_pagamento=2 (PIX) deve ter chave_pix obrigatoriamente preenchida
- FNC-RN-008: A tabela funcionarios com forma_pagamento=1 (Depósito) deve ter numero_conta e agencia preenchidos
- FNC-RN-009: A tabela funcionarios com contrato_assinado=1 deve ter o campo contrato preenchido
- FNC-RN-010: A tabela funcionarios com checarLocalizacao=1 terá validação de geolocalização no registro de ponto
- FNC-RN-011: A tabela funcionarios com escala='não definida' indica que ainda não foi alocado em escala de trabalho
- FNC-RN-012: A tabela funcionarios pode ter premio variável adicionado ao salario base para cálculo de folha de pagamento
- FNC-RN-013: A tabela funcionarios é essencial para gestão de RH, folha de pagamento, controle de acesso, escalas e conformidade trabalhista
- FNC-RN-014: A tabela funcionarios centraliza dados que alimentam múltiplos módulos: admissão, documentos, escalas, ponto, pagamentos
