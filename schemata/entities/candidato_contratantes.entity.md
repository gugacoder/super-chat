---
entity: candidato_contratantes
type:
  - entity
  - entidade
table_name: candidato_contratantes
related_to:
  - unidades
  - candidato_assistidos
domain: cadastro
tags:
  - candidato
  - contratante
  - cliente
  - familia
  - multi_tenancy
  - rotina_domestica
  - ambiente_trabalho
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table candidato_contratantes

## Descrição Semântica

- CCT-DS-001: Definição de Tabela: A tabela candidato_contratantes tem os campos id, cpf, cnpj, rg, nome, sexo, data_nascimento, num_celular, email, cep, cidade, estado, bairro, logradouro, num_residencia, complemento, protecao_assistencia, ambientes_nao_permitidos, restricao_entrada_pessoas, possui_pet, tem_quintal, particularidade_refeicoes, habilidade_culinaria, frequencia_lavagem_roupa_cama, frequencia_lavagem_roupa_pessoa, frequencia_passar_roupa, frequencia_limpeza_garagem, produto_limpeza_vidros, frequencia_limpeza_vidros, rotina_segunda, rotina_terca, rotina_quarta, rotina_quinta, rotina_sexta, ativo, tenant_id, created_at, updated_at
- CCT-DS-002: Definição de Tabela: A tabela candidato_contratantes possui chave primária UUID representada pelo campo id
- CCT-DS-003: Definição de Tabela: A tabela candidato_contratantes armazena dados sobre identificação pessoal, endereço, contato, rotinas domésticas e particularidades do ambiente de trabalho
- CCT-DS-004: Definição de Tabela: A tabela candidato_contratantes possui controles de auditoria via campos created_at e updated_at
- CCT-DS-005: Definição de Tabela: A tabela candidato_contratantes garante unicidade através do campo id (chave primária)
- CCT-DS-006: Definição de Tabela: A tabela candidato_contratantes suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CCT-DS-007: Definição de Tabela: A tabela candidato_contratantes permite cadastro tanto de pessoas físicas (CPF) quanto jurídicas (CNPJ)
- CCT-DS-008: Definição de Tabela: A tabela candidato_contratantes captura informações detalhadas sobre rotinas domésticas e ambiente de trabalho para adequar o perfil do cuidador
- CCT-DS-009: Definição de Tabela: A tabela candidato_contratantes mantém informações operacionais como status ativo do registro
- CCT-DS-010: Definição de Tabela: A tabela candidato_contratantes exige pelo menos um documento fiscal (CPF para pessoa física ou CNPJ para pessoa jurídica)
- CCT-DS-011: Definição de Tabela: Registros da tabela candidato_contratantes devem ter contato obrigatório (num_celular e email) para comunicação
- CCT-DS-012: Definição de Tabela: A tabela candidato_contratantes implementa multi-tenancy obrigatório através do campo tenant_id
- CCT-DS-013: Definição de Tabela: A tabela candidato_contratantes permite a definição de rotinas específicas apenas para dias úteis (segunda a sexta-feira)
- CCT-DS-014: Definição de Tabela: A tabela candidato_contratantes captura informações detalhadas sobre o ambiente de trabalho e rotinas domésticas para adequar o perfil do cuidador ao assistido
- CCT-DS-015: Definição de Tabela: Registros da tabela candidato_contratantes podem ter múltiplos candidato_assistidos associados, representando famílias ou instituições com vários assistidos
- CCT-DS-016: Definição de Tabela: A tabela candidato_contratantes armazena expectativas e particularidades que devem ser consideradas na alocação de cuidadores
- CCT-DS-017: Definição de Tabela: A tabela candidato_contratantes mantém informações sobre restrições de acesso e regras específicas da residência para garantir conformidade e segurança

## Sinônimos

- CCT-SN-001: Definição de Sinônimos: A tabela candidato_contratantes é sinônimo de: candidato contratante, candidatos contratantes, clientes em candidatura, familiares responsáveis, contratantes de cuidadores, responsáveis por assistidos
- CCT-SN-002: Definição de Sinônimos: O campo nome da tabela candidato_contratantes é sinônimo de: nome completo, razão social, identificação nominal
- CCT-SN-003: Definição de Sinônimos: O campo cpf da tabela candidato_contratantes é sinônimo de: documento pessoa física, cadastro de pessoa física, identificação fiscal PF
- CCT-SN-004: Definição de Sinônimos: O campo cnpj da tabela candidato_contratantes é sinônimo de: documento pessoa jurídica, cadastro nacional de pessoa jurídica, identificação fiscal PJ
- CCT-SN-005: Definição de Sinônimos: O campo protecao_assistencia da tabela candidato_contratantes é sinônimo de: protocolo de proteção, regras de segurança, medidas de proteção ao assistido
- CCT-SN-006: Definição de Sinônimos: O campo ambientes_nao_permitidos da tabela candidato_contratantes é sinônimo de: áreas restritas, locais proibidos, cômodos de acesso negado
- CCT-SN-007: Definição de Sinônimos: Os campos rotina_segunda até rotina_sexta da tabela candidato_contratantes são sinônimos de: agenda semanal, programação doméstica, atividades da semana

## Campos

### Identificação (CP-ID)

- CCT-CP-ID-001: Definição de Campo: O campo id da tabela candidato_contratantes é do tipo char(36) UUID, chave primária, obrigatório, que identifica unicamente cada contratante
- CCT-CP-ID-002: Definição de Campo: O campo cpf da tabela candidato_contratantes é do tipo varchar(191), opcional, que armazena o número do Cadastro de Pessoa Física para contratantes pessoas físicas
- CCT-CP-ID-003: Definição de Campo: O campo cnpj da tabela candidato_contratantes é do tipo varchar(191), opcional, que armazena o número do Cadastro Nacional de Pessoa Jurídica para contratantes pessoas jurídicas
- CCT-CP-ID-004: Definição de Campo: O campo rg da tabela candidato_contratantes é do tipo varchar(191), obrigatório, que armazena o número do Registro Geral

### Dados Pessoais (CP-PS)

- CCT-CP-PS-001: Definição de Campo: O campo nome da tabela candidato_contratantes é do tipo varchar(191), obrigatório, que armazena o nome completo ou razão social do contratante
- CCT-CP-PS-002: Definição de Campo: O campo sexo da tabela candidato_contratantes é do tipo enum('Masculino','Feminino'), obrigatório, que indica o gênero do contratante
- CCT-CP-PS-003: Definição de Campo: O campo data_nascimento da tabela candidato_contratantes é do tipo date, obrigatório, que registra a data de nascimento do contratante

### Contato (CP-CT)

- CCT-CP-CT-001: Definição de Campo: O campo num_celular da tabela candidato_contratantes é do tipo varchar(191), obrigatório, que armazena o número de telefone celular principal
- CCT-CP-CT-002: Definição de Campo: O campo email da tabela candidato_contratantes é do tipo varchar(191), obrigatório, que armazena o endereço de e-mail do contratante

### Endereço (CP-EN)

- CCT-CP-EN-001: Definição de Campo: O campo cep da tabela candidato_contratantes é do tipo varchar(191), obrigatório, que armazena o Código de Endereçamento Postal
- CCT-CP-EN-002: Definição de Campo: O campo cidade da tabela candidato_contratantes é do tipo varchar(191), obrigatório, que armazena o nome da cidade
- CCT-CP-EN-003: Definição de Campo: O campo estado da tabela candidato_contratantes é do tipo varchar(191), obrigatório, que armazena a sigla ou nome do estado
- CCT-CP-EN-004: Definição de Campo: O campo bairro da tabela candidato_contratantes é do tipo varchar(191), obrigatório, que armazena o nome do bairro
- CCT-CP-EN-005: Definição de Campo: O campo logradouro da tabela candidato_contratantes é do tipo varchar(191), obrigatório, que armazena o nome da rua ou avenida
- CCT-CP-EN-006: Definição de Campo: O campo num_residencia da tabela candidato_contratantes é do tipo varchar(191), obrigatório, que armazena o número da residência ou estabelecimento
- CCT-CP-EN-007: Definição de Campo: O campo complemento da tabela candidato_contratantes é do tipo varchar(191), opcional, que armazena informações complementares do endereço

### Ambiente e Restrições (CP-AM)

- CCT-CP-AM-001: Definição de Campo: O campo protecao_assistencia da tabela candidato_contratantes é do tipo varchar(191), opcional, que descreve protocolos de proteção e segurança ao assistido
- CCT-CP-AM-002: Definição de Campo: O campo ambientes_nao_permitidos da tabela candidato_contratantes é do tipo varchar(191), opcional, que lista áreas ou cômodos restritos ao cuidador
- CCT-CP-AM-003: Definição de Campo: O campo restricao_entrada_pessoas da tabela candidato_contratantes é do tipo varchar(191), opcional, que define regras sobre entrada de pessoas na residência
- CCT-CP-AM-004: Definição de Campo: O campo possui_pet da tabela candidato_contratantes é do tipo varchar(191), opcional, que indica se há animais de estimação na residência
- CCT-CP-AM-005: Definição de Campo: O campo tem_quintal da tabela candidato_contratantes é do tipo varchar(191), opcional, que indica se a residência possui quintal

### Atividades Domésticas - Alimentação (CP-AL)

- CCT-CP-AL-001: Definição de Campo: O campo particularidade_refeicoes da tabela candidato_contratantes é do tipo varchar(191), opcional, que descreve particularidades nas refeições (horários, dietas especiais, etc)
- CCT-CP-AL-002: Definição de Campo: O campo habilidade_culinaria da tabela candidato_contratantes é do tipo varchar(191), opcional, que indica o nível de habilidade culinária esperado do cuidador

### Atividades Domésticas - Limpeza (CP-LP)

- CCT-CP-LP-001: Definição de Campo: O campo frequencia_lavagem_roupa_cama da tabela candidato_contratantes é do tipo varchar(191), opcional, que define a periodicidade de lavagem de roupas de cama
- CCT-CP-LP-002: Definição de Campo: O campo frequencia_lavagem_roupa_pessoa da tabela candidato_contratantes é do tipo varchar(191), opcional, que define a periodicidade de lavagem de roupas pessoais
- CCT-CP-LP-003: Definição de Campo: O campo frequencia_passar_roupa da tabela candidato_contratantes é do tipo varchar(191), opcional, que define a periodicidade de passar roupas
- CCT-CP-LP-004: Definição de Campo: O campo frequencia_limpeza_garagem da tabela candidato_contratantes é do tipo varchar(191), opcional, que define a periodicidade de limpeza da garagem
- CCT-CP-LP-005: Definição de Campo: O campo produto_limpeza_vidros da tabela candidato_contratantes é do tipo varchar(191), opcional, que especifica produtos a serem usados na limpeza de vidros
- CCT-CP-LP-006: Definição de Campo: O campo frequencia_limpeza_vidros da tabela candidato_contratantes é do tipo varchar(191), opcional, que define a periodicidade de limpeza de vidros

### Rotina Semanal (CP-RT)

- CCT-CP-RT-001: Definição de Campo: O campo rotina_segunda da tabela candidato_contratantes é do tipo varchar(191), opcional, que descreve a rotina esperada para segundas-feiras
- CCT-CP-RT-002: Definição de Campo: O campo rotina_terca da tabela candidato_contratantes é do tipo varchar(191), opcional, que descreve a rotina esperada para terças-feiras
- CCT-CP-RT-003: Definição de Campo: O campo rotina_quarta da tabela candidato_contratantes é do tipo varchar(191), opcional, que descreve a rotina esperada para quartas-feiras
- CCT-CP-RT-004: Definição de Campo: O campo rotina_quinta da tabela candidato_contratantes é do tipo varchar(191), opcional, que descreve a rotina esperada para quintas-feiras
- CCT-CP-RT-005: Definição de Campo: O campo rotina_sexta da tabela candidato_contratantes é do tipo varchar(191), opcional, que descreve a rotina esperada para sextas-feiras

### Operacional (CP-OP)

- CCT-CP-OP-001: Definição de Campo: O campo ativo da tabela candidato_contratantes é do tipo varchar(191), opcional, que indica se o registro está ativo no sistema

### Sistema (CP-SY)

- CCT-CP-SY-001: Definição de Campo: O campo tenant_id da tabela candidato_contratantes é do tipo bigint unsigned, obrigatório, que referencia a unidade (tenant) responsável
- CCT-CP-SY-002: Definição de Campo: O campo created_at da tabela candidato_contratantes é do tipo timestamp, opcional, que registra a data e hora de criação do registro
- CCT-CP-SY-003: Definição de Campo: O campo updated_at da tabela candidato_contratantes é do tipo timestamp, opcional, que registra a data e hora da última atualização

## Relacionamentos

- CCT-RL-001: Definição de Relacionamento: A tabela candidato_contratantes se relaciona com a tabela unidades através do campo tenant_id
- CCT-RL-002: Definição de Relacionamento: A tabela candidato_contra

## Valores possíveis

- CCT-VP-001: Definição de Valores Possível: O campo sexo da tabela candidato_contratantes pode ter os valores: 'Masculino' ou 'Feminino'
- CCT-VP-002: Definição de Valores Possível: O campo cpf ou cnpj da tabela candidato_contratantes devem ter pelo menos um preenchido, identificando pessoa física ou jurídica respectivamente
- CCT-VP-003: Definição de Valores Possível: Os campos de frequência (lavagem, limpeza) da tabela candidato_contratantes podem ter valores como: 'diariamente', 'semanalmente', 'quinzenalmente', 'mensalmente'
- CCT-VP-004: Definição de Valores Possível: O campo possui_pet da tabela candidato_contratantes pode ter valores descritivos como 'sim - cachorro', 'sim - gato', 'não', etc
