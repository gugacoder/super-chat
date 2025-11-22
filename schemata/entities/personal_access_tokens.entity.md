---
entity: personal_access_tokens
type:
  - entity
  - entidade
table_name: personal_access_tokens
related_to:
  - users
domain: autenticacao
tags:
  - autenticacao
  - tokens
  - api
  - seguranca
  - acesso_pessoal
  - laravel_sanctum
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table personal_access_tokens

## Descrição Semântica

- PAT-DS-001: Definição de Tabela: A tabela personal_access_tokens tem os campos id, tokenable_type, tokenable_id, name, token, abilities, last_used_at, expires_at, created_at, updated_at
- PAT-DS-002: Definição de Tabela: A tabela personal_access_tokens é responsável por armazenar tokens de acesso pessoal para autenticação de API
- PAT-DS-003: Definição de Tabela: A tabela personal_access_tokens possui chave primária auto-incrementada representada pelo campo id
- PAT-DS-004: Definição de Tabela: A tabela personal_access_tokens armazena dados sobre tokens, suas capacidades, uso e expiração
- PAT-DS-005: Definição de Tabela: A tabela personal_access_tokens possui controles de auditoria via campos created_at e updated_at
- PAT-DS-006: Definição de Campo: O campo token da tabela personal_access_tokens garante unicidade através de constraint unique
- PAT-DS-007: Definição de Tabela: A tabela personal_access_tokens utiliza padrão polimórfico através de tokenable_type e tokenable_id
- PAT-DS-008: Definição de Tabela: A tabela personal_access_tokens segue o padrão Laravel Sanctum para autenticação de API
- PAT-DS-009: Definição de Tabela: A tabela personal_access_tokens atualmente não possui registros no sistema
- PAT-DS-010: Definição de Tabela: A tabela personal_access_tokens permite que usuários e outras entidades gerem tokens para acesso programático à API
- PAT-DS-011: Definição de Campo: Cada token da tabela personal_access_tokens possui hash único de 64 caracteres que é enviado em requisições de API para autenticação
- PAT-DS-012: Definição de Campo: O campo name da tabela personal_access_tokens permite que usuários identifiquem facilmente a finalidade de cada token
- PAT-DS-013: Definição de Campo: O campo abilities da tabela personal_access_tokens define escopos de permissão, limitando o que pode ser feito com aquele token específico
- PAT-DS-014: Definição de Campo: Tokens da tabela personal_access_tokens podem ter validade limitada através do campo expires_at, sendo automaticamente invalidados após expiração
- PAT-DS-015: Definição de Campo: O campo last_used_at da tabela personal_access_tokens permite auditoria e identificação de tokens inativos que podem ser removidos
- PAT-DS-016: Definição de Tabela: A estrutura polimórfica da tabela personal_access_tokens permite que qualquer tipo de entidade tenha tokens de acesso pessoal, não apenas usuários
- PAT-DS-017: Definição de Campo: Tokens expirados da tabela personal_access_tokens devem ser rejeitados automaticamente durante autenticação baseado no campo expires_at
- PAT-DS-018: Definição de Tabela: Usuários podem ter múltiplos tokens simultaneamente na tabela personal_access_tokens, cada um com nome e capacidades diferentes
- PAT-DS-019: Definição de Tabela: Tokens da tabela personal_access_tokens devem ser revogáveis, permitindo remoção do registro quando não são mais necessários
- PAT-DS-020: Definição de Campo: O hash no campo token da tabela personal_access_tokens é comparado durante autenticação de API para validar o acesso
- PAT-DS-021: Definição de Tabela: O padrão Laravel Sanctum implementado na tabela personal_access_tokens permite autenticação stateless para SPAs e aplicações móveis

## Sinônimos

- PAT-SN-001: Definição de Sinônimos: A tabela personal_access_tokens é sinônimo de: token de acesso pessoal, tokens de acesso pessoal, tokens de API, chaves de acesso pessoal, API keys, authentication tokens
- PAT-SN-002: Definição de Sinônimos: O campo tokenable_type da tabela personal_access_tokens é sinônimo de: tipo de entidade, classe do proprietário, modelo associado
- PAT-SN-003: Definição de Sinônimos: O campo tokenable_id da tabela personal_access_tokens é sinônimo de: ID do proprietário, identificador da entidade, foreign key polimórfica
- PAT-SN-004: Definição de Sinônimos: O campo name da tabela personal_access_tokens é sinônimo de: nome do token, descrição, identificador legível
- PAT-SN-005: Definição de Sinônimos: O campo token da tabela personal_access_tokens é sinônimo de: chave de acesso, hash de autenticação, secret key
- PAT-SN-006: Definição de Sinônimos: O campo abilities da tabela personal_access_tokens é sinônimo de: capacidades, permissões, escopos, scopes
- PAT-SN-007: Definição de Sinônimos: O campo last_used_at da tabela personal_access_tokens é sinônimo de: último uso, última atividade, last activity
- PAT-SN-008: Definição de Sinônimos: O campo expires_at da tabela personal_access_tokens é sinônimo de: data de expiração, validade, vencimento

## Campos

### Identificação

- PAT-CP-ID-001: Definição de Campo: O campo id da tabela personal_access_tokens é do tipo bigint unsigned, obrigatório, auto-increment, e representa a chave primária sequencial que identifica unicamente cada token
- PAT-CP-ID-002: Definição de Campo: O campo tokenable_type da tabela personal_access_tokens é do tipo varchar(191), obrigatório e indexado, e armazena o nome da classe do modelo proprietário do token (ex: "App\\Models\\User")
- PAT-CP-ID-003: Definição de Campo: O campo tokenable_id da tabela personal_access_tokens é do tipo bigint unsigned, obrigatório e indexado, e armazena o ID da instância do modelo proprietário do token

### Dados do Token

- PAT-CP-OT-001: Definição de Campo: O campo name da tabela personal_access_tokens é do tipo varchar(191), obrigatório, e armazena um nome descritivo para identificar o propósito ou origem do token
- PAT-CP-OP-001: Definição de Campo: O campo token da tabela personal_access_tokens é do tipo varchar(64), obrigatório e único, e armazena o hash do token para autenticação

### Controle de Acesso

- PAT-CP-OP-002: Definição de Campo: O campo abilities da tabela personal_access_tokens é do tipo text, opcional, e armazena as capacidades ou permissões específicas do token em formato JSON

### Controle Temporal

- PAT-CP-OT-002: Definição de Campo: O campo last_used_at da tabela personal_access_tokens é do tipo timestamp, opcional, e registra a data e hora do último uso do token
- PAT-CP-OT-003: Definição de Campo: O campo expires_at da tabela personal_access_tokens é do tipo timestamp, opcional, e registra a data e hora de expiração do token

### Sistema

- PAT-CP-SY-001: Definição de Campo: O campo created_at da tabela personal_access_tokens é do tipo timestamp e registra a data e hora de criação do token
- PAT-CP-SY-002: Definição de Campo: O campo updated_at da tabela personal_access_tokens é do tipo timestamp e registra a data e hora da última atualização do registro

## Relacionamentos

- PAT-RL-001: Definição de Relacionamento: A tabela personal_access_tokens se relaciona polimorficamente com qualquer modelo através de tokenable_type e tokenable_id, tipicamente com users
- PAT-RL-002: Definição de Relacionamento: A tabela personal_access_tokens possui unique key personal_access_tokens_token_unique que garante que cada token é único no sistema
- PAT-RL-003: Definição de Relacionamento: A tabela personal_access_tokens possui índice composto personal_access_tokens_tokenable_type_tokenable_id_index para otimizar buscas por proprietário

## Valores possíveis

- PAT-VP-001: Definição de Valores Possível: O campo tokenable_type da tabela personal_access_tokens normalmente contém valores como: "App\\Models\\User", "App\\Models\\Admin", etc.
- PAT-VP-002: Definição de Valores Possível: O campo tokenable_id da tabela personal_access_tokens contém o ID da entidade proprietária do token
- PAT-VP-003: Definição de Valores Possível: O campo name da tabela personal_access_tokens pode conter valores descritivos como: "Mobile App Token", "API Integration", "Development Token", "Production Key"
- PAT-VP-004: Definição de Valores Possível: O campo token da tabela personal_access_tokens contém hash único de 64 caracteres gerado pelo sistema
- PAT-VP-005: Definição de Valores Possível: O campo abilities da tabela personal_access_tokens pode conter JSON como: ["create-posts", "delete-comments"] ou ["*"] para acesso total
- PAT-VP-006: Definição de Valores Possível: O campo last_used_at da tabela personal_access_tokens é atualizado automaticamente cada vez que o token é usado para autenticação
- PAT-VP-007: Definição de Valores Possível: O campo expires_at da tabela personal_access_tokens pode ser NULL (sem expiração) ou conter timestamp futuro para tokens com validade limitada
