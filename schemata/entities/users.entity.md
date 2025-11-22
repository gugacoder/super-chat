---
entity: users
type:
  - entity
  - entidade
table_name: users
related_to:
  - unidades
  - funcionarios
  - phone_numbers
  - unidades_users
  - permissoes
domain: autenticacao
tags:
  - usuarios
  - autenticacao
  - login
  - acesso
  - perfil
  - seguranca
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table users

## Descrição Semântica

- USR-DS-001: Definição de Tabela: A tabela users tem os campos id, tenant_id, funcionario_id, phone_number_id, name, email, password, perfil, cpf_usuario, rg_usuario, sexo, dt_nascimento, foto_perfil, tel_contato, is_whatsapp, cep, nome_rua, numero_residencia, cidade, bairro, estado, complemento, ativo, confirmation_token, email_verified_at, remember_token, created_at, updated_at
- USR-DS-002: Definição de Tabela: A tabela users é responsável por armazenar contas de usuários do sistema com credenciais de autenticação
- USR-DS-003: Definição de Campo: O campo id da tabela users é a chave primária UUID que identifica unicamente cada usuário
- USR-DS-004: Definição de Tabela: A tabela users armazena dados de autenticação, perfil, dados pessoais, endereço e vínculos organizacionais
- USR-DS-005: Definição de Tabela: A tabela users possui controles de auditoria via os campos created_at e updated_at
- USR-DS-006: Definição de Tabela: A tabela users garante unicidade através dos campos email e cpf_usuario
- USR-DS-007: Definição de Campo: O campo funcionario_id da tabela users pode estar vinculada a tabela funcionarios
- USR-DS-008: Definição de Tabela: A tabela users mantém informações de autenticação como senha hash, tokens e verificação de email
- USR-DS-010: Definição de Campo: O campo perfil da tabela users implementa sistema de perfis
- USR-DS-011: Definição de Campo: O campo phone_number_id da tabela users pode estar associado a números WhatsApp corporativos

## Sinônimos

- USR-SN-001: Definição de Sinônimos: A tabela users é sinônimo de: usuário, usuários, contas de acesso, logins, credenciais, contas do sistema
- USR-SN-002: Definição de Sinônimos: O campo name da tabela users é sinônimo de: nome do usuário, nome completo, identificação
- USR-SN-003: Definição de Sinônimos: O campo email da tabela users é sinônimo de: email de login, conta de email, username
- USR-SN-004: Definição de Sinônimos: O campo password da tabela users é sinônimo de: senha, credencial, senha hash
- USR-SN-005: Definição de Sinônimos: O campo perfil da tabela users é sinônimo de: papel, role, nível de acesso, tipo de usuário
- USR-SN-006: Definição de Sinônimos: O campo cpf_usuario da tabela users é sinônimo de: CPF, documento, identificação fiscal
- USR-SN-007: Definição de Sinônimos: O campo ativo da tabela users é sinônimo de: status, habilitado, conta ativa

## Campos

### Identificação (CP-ID)

- USR-CP-ID-001: Definição de Campo: O campo id da tabela users é a chave primária do tipo UUID (char 36) que identifica unicamente cada usuário
- USR-CP-ID-002: Definição de Campo: O campo email da tabela users é do tipo varchar(60) obrigatório único que armazena o email de login
- USR-CP-ID-003: Definição de Campo: O campo cpf_usuario da tabela users é do tipo varchar(14) nullable único que armazena o CPF do usuário
- USR-CP-ID-004: Definição de Campo: O campo rg_usuario da tabela users é do tipo varchar(20) nullable que armazena o RG do usuário
- USR-CP-ID-005: Definição de Campo: O campo tenant_id da tabela users é chave estrangeira do tipo bigint unsigned nullable que identifica a unidade padrão do usuário
- USR-CP-ID-006: Definição de Campo: O campo funcionario_id da tabela users é chave estrangeira do tipo UUID (char 36) nullable que vincula o usuário a um funcionário
- USR-CP-ID-007: Definição de Campo: O campo phone_number_id da tabela users é chave estrangeira do tipo UUID (char 36) nullable que vincula a número WhatsApp corporativo

### Dados Pessoais (CP-PS)

- USR-CP-PS-001: Definição de Campo: O campo name da tabela users é do tipo varchar(60) obrigatório que armazena o nome completo do usuário
- USR-CP-PS-002: Definição de Campo: O campo sexo da tabela users é do tipo varchar(1) nullable que identifica o gênero do usuário
- USR-CP-PS-003: Definição de Campo: O campo dt_nascimento da tabela users é do tipo date nullable que registra a data de nascimento
- USR-CP-PS-004: Definição de Campo: O campo foto_perfil da tabela users é do tipo varchar(191) nullable que armazena o caminho ou URL da foto de perfil

### Contato (CP-CT)

- USR-CP-CT-001: Definição de Campo: O campo tel_contato da tabela users é do tipo varchar(15) nullable que armazena o telefone de contato
- USR-CP-CT-002: Definição de Campo: O campo is_whatsapp da tabela users é do tipo tinyint(1) nullable que indica se tel_contato é WhatsApp

### Endereço (CP-EN)

- USR-CP-EN-001: Definição de Campo: O campo cep da tabela users é do tipo varchar(10) nullable que armazena o código postal
- USR-CP-EN-002: Definição de Campo: O campo nome_rua da tabela users é do tipo varchar(100) nullable que armazena o logradouro
- USR-CP-EN-003: Definição de Campo: O campo numero_residencia da tabela users é do tipo int nullable que armazena o número da residência
- USR-CP-EN-004: Definição de Campo: O campo cidade da tabela users é do tipo varchar(30) nullable que armazena o município
- USR-CP-EN-005: Definição de Campo: O campo bairro da tabela users é do tipo varchar(30) nullable que armazena o bairro
- USR-CP-EN-006: Definição de Campo: O campo estado da tabela users é do tipo varchar(2) nullable que armazena a sigla da UF
- USR-CP-EN-007: Definição de Campo: O campo complemento da tabela users é do tipo varchar(45) nullable que armazena informações adicionais do endereço

### Operacional (CP-OP)

- USR-CP-OP-001: Definição de Campo: O campo password da tabela users é do tipo varchar(191) obrigatório que armazena a senha em formato hash
- USR-CP-OP-002: Definição de Campo: O campo perfil da tabela users é do tipo tinyint obrigatório que define o perfil/papel do usuário no sistema
- USR-CP-OP-003: Definição de Campo: O campo ativo da tabela users é do tipo tinyint(1) obrigatório com valor padrão 1 que indica se a conta está ativa
- USR-CP-OP-004: Definição de Campo: O campo confirmation_token da tabela users é do tipo varchar(191) nullable que armazena token para confirmação de email
- USR-CP-OP-005: Definição de Campo: O campo email_verified_at da tabela users é do tipo timestamp nullable que registra quando o email foi verificado
- USR-CP-OP-006: Definição de Campo: O campo remember_token da tabela users é do tipo varchar(100) nullable que armazena token para funcionalidade "lembrar-me"

### Sistema (CP-SY)

- USR-CP-SY-001: Definição de Campo: O campo created_at da tabela users é do tipo timestamp nullable que registra quando o usuário foi criado
- USR-CP-SY-002: Definição de Campo: O campo updated_at da tabela users é do tipo timestamp nullable que registra a última atualização do usuário

## Relacionamentos

- USR-RL-001: Definição de Relacionamento: A tabela users se relaciona com a tabela unidades através do campo tenant_id em relacionamento muitos-para-um opcional
- USR-RL-002: Definição de Relacionamento: A tabela users se relaciona com a tabela funcionarios através do campo funcionario_id em relacionamento um-para-um opcional com ON DELETE CASCADE
- USR-RL-003: Definição de Relacionamento: A tabela users se relaciona com a tabela phone_numbers através do campo phone_number_id em relacionamento muitos-para-um opcional
- USR-RL-004: Definição de Relacionamento: A tabela users se relaciona com múltiplas unidades através da tabela unidades_users (relacionamento muitos-para-muitos)
- USR-RL-005: Definição de Relacionamento: A tabela users é referenciada pela tabela permissoes para controle granular de permissões
- USR-RL-006: Definição de Relacionamento: A tabela users sofre exclusão em cascata quando a tabela funcionarios vinculada é excluída (ON DELETE CASCADE)

## Valores possíveis

- USR-VP-001: Definição de Valores Possível: O campo perfil da tabela users pode ter valores como: 1 (Administrador), 2 (Gestor), 3 (Supervisor), 4 (Operacional), 5 (Visualizador)
- USR-VP-002: Definição de Valores Possível: O campo sexo da tabela users pode ter os valores: 'M' (masculino), 'F' (feminino), 'O' (outro), NULL (não informado)
- USR-VP-003: Definição de Valores Possível: O campo ativo da tabela users pode ter os valores: 0 (inativo), 1 (ativo - padrão)
- USR-VP-004: Definição de Valores Possível: O campo is_whatsapp da tabela users pode ter os valores: 0 (não é WhatsApp), 1 (é WhatsApp), NULL (não informado)
- USR-VP-005: Definição de Valores Possível: O campo email_verified_at da tabela users pode ser NULL (não verificado) ou timestamp (verificado)
- USR-VP-006: Definição de Valores Possível: O campo estado da tabela users aceita siglas de UF brasileiras
- USR-VP-007: Definição de Valores Possível: O campo password da tabela users contém hash bcrypt ou similar (nunca senha em texto plano)

## Regras de Negócio

- USR-RN-001: Definição de Tabela: A tabela users exige email e cpf_usuario únicos em todo o sistema
- USR-RN-002: Definição de Campo: O campo ativo da tabela users com valor 0 representa contas desativadas impedindo login
- USR-RN-003: Definição de Campo: O campo email_verified_at da tabela users com valor NULL indica email não verificado podendo ter restrições de acesso
- USR-RN-004: Definição de Campo: O campo funcionario_id da tabela users com valor preenchido vincula conta de acesso a registro de funcionário
- USR-RN-005: Definição de Campo: O campo perfil da tabela users define permissões base do usuário no sistema
- USR-RN-006: Definição de Campo: O campo tenant_id da tabela users define unidade padrão mas usuário pode acessar outras via tabela unidades_users
- USR-RN-007: Definição de Campo: O campo phone_number_id da tabela users permite vincular usuário a número WhatsApp para comunicação
- USR-RN-008: Definição de Campo: O campo password da tabela users deve ter senha hash validada com algoritmo seguro (bcrypt, argon2)
- USR-RN-009: Definição de Tabela: A tabela users com 453 registros indica base ativa de usuários do sistema
- USR-RN-010: Definição de Tabela: A tabela users alimenta sistema de autenticação, controle de acesso, auditoria e personalização de interface
- USR-RN-011: Definição de Tabela: A tabela users é essencial para segurança, rastreabilidade e gestão de acessos ao sistema
- USR-RN-012: Definição de Tabela: A tabela users deve implementar políticas de senha forte, bloqueio por tentativas e expiração de tokens
