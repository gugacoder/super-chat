---
entity: contratos
type:
  - entity
  - entidade
table_name: contratos
related_to:
  - unidades
  - contratantes
  - assistidos
domain: gestao_contratos
tags:
  - contratos
  - acordos
  - servicos
  - financeiro
  - comercial
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table contratos

## Descrição Semântica

- CNT-DS-001: A tabela contratos é responsável por armazenar dados de contratos de prestação de serviços de cuidado entre contratantes e assistidos
- CNT-DS-002: A tabela contratos possui chave primária UUID representada pelo campo id
- CNT-DS-003: A tabela contratos armazena dados sobre informações contratuais incluindo partes envolvidas, valores, datas, tipo de serviço, turno de trabalho, horas, forma de pagamento, observações acordadas e arquivos digitais do contrato
- CNT-DS-004: A tabela contratos possui controles de auditoria via campos created_at e updated_at
- CNT-DS-005: A tabela contratos garante unicidade através do campo id (chave primária)
- CNT-DS-006: A tabela contratos suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CNT-DS-007: A tabela contratos mantém informações operacionais como status de assinatura, número sequencial do contrato, data de renovação e dias utilizados
- CNT-DS-008: A tabela contratos relaciona obrigatoriamente um contratante com um assistido estabelecendo vínculo contratual

## Sinônimos

- CNT-SN-001: A tabela contratos é sinônimo de: contrato, acordos de serviço, contratos de prestação de serviço, termos de contratação, pactos de cuidado
- CNT-SN-002: O campo contratante_id da tabela contratos é sinônimo de: cliente, tomador do serviço, responsável financeiro, pagador
- CNT-SN-003: O campo assistido_id da tabela contratos é sinônimo de: beneficiário do serviço, paciente, pessoa cuidada
- CNT-SN-004: O campo valor da tabela contratos é sinônimo de: preço, custo do serviço, mensalidade, valor mensal
- CNT-SN-005: O campo data_inicio da tabela contratos é sinônimo de: início da vigência, data de início do contrato, começo do serviço
- CNT-SN-006: O campo renovacao da tabela contratos é sinônimo de: data de renovação, vencimento, próxima renovação
- CNT-SN-007: O campo obs_acordadas da tabela contratos é sinônimo de: observações contratuais, condições especiais, cláusulas adicionais, termos acordados
- CNT-SN-008: O campo arquivo_contrato da tabela contratos é sinônimo de: documento digital, PDF do contrato, arquivo assinado
- CNT-SN-009: O campo tipo_servico da tabela contratos é sinônimo de: modalidade de serviço, categoria de atendimento
- CNT-SN-010: O campo turno da tabela contratos é sinônimo de: período de trabalho, horário de atendimento
- CNT-SN-011: O campo horas_trabalho da tabela contratos é sinônimo de: carga horária, jornada de trabalho, horas contratadas
- CNT-SN-012: O campo tipo_pagamento da tabela contratos é sinônimo de: forma de pagamento, modalidade de pagamento, método de cobrança

## Campos

### Identificação (CP-ID)
- CNT-CP-ID-001: O campo id da tabela contratos é a chave primária do tipo char(36) UUID que identifica unicamente cada contrato
- CNT-CP-ID-002: O campo ultimo_numero da tabela contratos é int obrigatório com valor padrão 1 que armazena o número sequencial do contrato
- CNT-CP-ID-003: O campo tenant_id da tabela contratos é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)
- CNT-CP-ID-004: O campo contratante_id da tabela contratos é chave estrangeira char(36) UUID obrigatória que referencia o cliente em contratantes(id)
- CNT-CP-ID-005: O campo assistido_id da tabela contratos é chave estrangeira char(36) UUID obrigatória que referencia o beneficiário em assistidos(id)

### Financeiro (CP-FN)
- CNT-CP-FN-001: O campo valor da tabela contratos é double(12,2) obrigatório que armazena o valor monetário do contrato com até 12 dígitos e 2 decimais
- CNT-CP-FN-002: O campo tipo_pagamento da tabela contratos é tinyint obrigatório que indica a forma de pagamento do contrato

### Operacional (CP-OP)
- CNT-CP-OP-001: O campo tipo_servico da tabela contratos é tinyint obrigatório que define a modalidade de serviço prestado
- CNT-CP-OP-002: O campo turno da tabela contratos é tinyint obrigatório que indica o período de trabalho (manhã, tarde, noite, integral, etc)
- CNT-CP-OP-003: O campo horas_trabalho da tabela contratos é tinyint obrigatório que define a quantidade de horas de trabalho diárias
- CNT-CP-OP-004: O campo contrato_assinado da tabela contratos é tinyint obrigatório com valor padrão 0 que indica se o contrato foi assinado pelas partes
- CNT-CP-OP-005: O campo dias_usados da tabela contratos é int opcional que registra quantidade de dias utilizados do serviço contratado
- CNT-CP-OP-006: O campo tipo da tabela contratos é varchar(191) opcional que classifica ou categoriza adicionalmente o contrato

### Documentos (CP-DC)
- CNT-CP-DC-001: O campo arquivo_contrato da tabela contratos é varchar(255) opcional que armazena o caminho ou nome do arquivo digital do contrato assinado
- CNT-CP-DC-002: O campo obs_acordadas da tabela contratos é text opcional que registra observações, condições especiais e cláusulas adicionais acordadas entre as partes

### Outros (CP-OT)
- CNT-CP-OT-001: O campo data_inicio da tabela contratos é datetime obrigatório que registra a data e hora de início da vigência do contrato
- CNT-CP-OT-002: O campo renovacao da tabela contratos é datetime opcional que registra a data prevista para renovação do contrato

### Sistema (CP-SY)
- CNT-CP-SY-001: O campo tenant_id da tabela contratos é a referência à unidade para isolamento multi-tenant
- CNT-CP-SY-002: O campo created_at da tabela contratos é timestamp opcional que registra a data e hora de criação do registro
- CNT-CP-SY-003: O campo updated_at da tabela contratos é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CNT-RL-001: A tabela contratos se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- CNT-RL-002: A tabela contratos se relaciona com contratantes através do campo contratante_id que identifica o cliente responsável pelo contrato
- CNT-RL-003: A tabela contratos se relaciona com assistidos através do campo assistido_id que identifica o beneficiário do serviço
- CNT-RL-004: A tabela contratos possui índice contratos_tenant_id_foreign para otimizar consultas por unidade
- CNT-RL-005: A tabela contratos possui índice contratos_contratante_id_foreign para otimizar consultas por contratante
- CNT-RL-006: A tabela contratos possui índice contratos_assistido_id_foreign para otimizar consultas por assistido
- CNT-RL-007: A tabela contratos possui constraint contratos_assistido_id_foreign com foreign key para assistidos(id)
- CNT-RL-008: A tabela contratos possui constraint contratos_contratante_id_foreign com foreign key para contratantes(id)
- CNT-RL-009: A tabela contratos possui constraint contratos_tenant_id_foreign com foreign key para unidades(id)

## Valores possíveis

- CNT-VP-001: O campo tipo_servico da tabela contratos pode ter valores como: 1 (cuidador), 2 (enfermeiro), 3 (técnico de enfermagem), 4 (fisioterapeuta), ou outras modalidades de serviço
- CNT-VP-002: O campo turno da tabela contratos pode ter valores como: 1 (manhã), 2 (tarde), 3 (noite), 4 (integral 12h), 5 (integral 24h), ou outras configurações de turno
- CNT-VP-003: O campo horas_trabalho da tabela contratos pode ter valores típicos como: 6, 8, 12, 24 representando horas de trabalho diárias
- CNT-VP-004: O campo tipo_pagamento da tabela contratos pode ter valores como: 1 (mensal), 2 (quinzenal), 3 (semanal), 4 (por hora), ou outras formas de pagamento
- CNT-VP-005: O campo contrato_assinado da tabela contratos pode ter os valores: 1 (sim, contrato assinado), 0 (não, contrato pendente de assinatura)
- CNT-VP-006: O campo valor da tabela contratos aceita valores monetários com até 12 dígitos e 2 casas decimais como: 1500.00, 3000.50, 10000.00
- CNT-VP-007: O campo ultimo_numero da tabela contratos inicia em 1 e incrementa sequencialmente para cada novo contrato da unidade
- CNT-VP-008: O campo arquivo_contrato da tabela contratos aceita caminhos de arquivo como: "contratos/2023/contrato_001.pdf", "storage/contracts/documento.pdf"
- CNT-VP-009: O campo tipo da tabela contratos pode ter valores como: "permanente", "temporário", "experimental", ou outras classificações contratuais

## Regras de Negócio

- CNT-RN-001: A tabela contratos estabelece vínculo formal entre um contratante e um assistido para prestação de serviços de cuidado
- CNT-RN-002: A tabela contratos exige definição obrigatória de tipo de serviço, turno, horas de trabalho e forma de pagamento
- CNT-RN-003: A tabela contratos permite armazenar referência ao arquivo digital do contrato assinado através do campo arquivo_contrato
- CNT-RN-004: A tabela contratos permite registrar observações e condições especiais acordadas entre as partes através do campo obs_acordadas
- CNT-RN-005: A tabela contratos controla status de assinatura através do campo contrato_assinado iniciando como 0 (não assinado)
- CNT-RN-006: A tabela contratos permite acompanhamento de dias utilizados do serviço através do campo dias_usados
- CNT-RN-007: A tabela contratos possui numeração sequencial por unidade através do campo ultimo_numero
- CNT-RN-008: A tabela contratos permite definir data de renovação futura através do campo renovacao
- CNT-RN-009: A tabela contratos possui isolamento por unidade através de tenant_id permitindo gestão multi-tenant
- CNT-RN-011: A tabela contratos é central para o módulo de gestão de contratos relacionando clientes e beneficiários aos serviços prestados
