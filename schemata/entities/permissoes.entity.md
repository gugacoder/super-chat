---
entity: permissoes
type:
  - entity
  - entidade
table_name: permissoes
related_to:
  - unidades
  - users
domain: autorizacao
tags:
  - permissoes
  - controle_acesso
  - autorizacao
  - roles
  - seguranca
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table permissoes

## Descrição Semântica

- PER-DS-001: Definição de Tabela: A tabela permissoes tem os campos id, tenant_id, descricao, permissoes, created_at, updated_at
- PER-DS-002: Definição de Tabela: A tabela permissoes é responsável por armazenar perfis de permissão e controle de acesso ao sistema
- PER-DS-003: Definição de Tabela: A tabela permissoes possui chave primária auto-incrementada representada pelo campo id
- PER-DS-004: Definição de Tabela: A tabela permissoes armazena dados sobre grupos de permissões, descrições e suas configurações específicas
- PER-DS-005: Definição de Tabela: A tabela permissoes possui controles de auditoria via campos created_at e updated_at
- PER-DS-006: Definição de Tabela: A tabela permissoes suporta multi-tenancy opcional através do campo tenant_id
- PER-DS-007: Definição de Tabela: A tabela permissoes mantém informações sobre perfis de acesso que podem ser atribuídos a usuários
- PER-DS-008: Definição de Campo: O campo permissoes da tabela permissoes utiliza campo text para armazenar estrutura complexa de permissões
- PER-DS-009: Definição de Tabela: A tabela permissoes atualmente não possui registros no sistema
- PER-DS-010: Definição de Tabela: A tabela permissoes permite criar perfis de acesso reutilizáveis que definem o que usuários podem fazer no sistema
- PER-DS-011: Definição de Campo: Quando tenant_id é NULL na tabela permissoes, o perfil é global e pode ser usado por todas as unidades
- PER-DS-012: Definição de Campo: Quando tenant_id é preenchido na tabela permissoes, o perfil é específico para aquela unidade e suas configurações
- PER-DS-013: Definição de Campo: O campo descricao da tabela permissoes deve ser único ou suficientemente descritivo para identificar claramente o propósito do perfil
- PER-DS-014: Definição de Campo: O campo permissoes da tabela permissoes armazena a configuração detalhada de acesso, definindo quais recursos e operações são permitidos
- PER-DS-015: Definição de Tabela: Perfis de permissão da tabela permissoes podem ser atribuídos a usuários para controlar seu nível de acesso ao sistema
- PER-DS-016: Definição de Tabela: A estrutura da tabela permissoes permite hierarquia de permissões, desde acesso total (admin) até visualização apenas (viewer)
- PER-DS-017: Definição de Tabela: Alterações em perfis de permissão da tabela permissoes afetam automaticamente todos os usuários que possuem aquele perfil atribuído
- PER-DS-018: Definição de Campo: A separação por tenant_id na tabela permissoes permite que diferentes unidades tenham perfis de permissão personalizados para suas necessidades específicas
- PER-DS-019: Definição de Campo: O uso de campo text para permissoes na tabela permissoes fornece flexibilidade para estruturas complexas e evolutivas de controle de acesso

## Sinônimos

- PER-SN-001: Definição de Sinônimos: A tabela permissoes é sinônimo de: permissão, perfis de acesso, roles, grupos de permissão, níveis de autorização
- PER-SN-002: Definição de Sinônimos: O campo descricao da tabela permissoes é sinônimo de: nome do perfil, título do role, identificação do grupo
- PER-SN-003: Definição de Sinônimos: O campo permissoes da tabela permissoes é sinônimo de: configuração de acesso, privilégios, direitos, capabilities

## Campos

### Identificação

- PER-CP-ID-001: Definição de Campo: O campo id da tabela permissoes é do tipo int, obrigatório, auto-increment, e representa a chave primária sequencial que identifica unicamente cada perfil de permissão
- PER-CP-ID-002: Definição de Campo: O campo tenant_id da tabela permissoes é do tipo bigint unsigned, opcional, e representa a chave estrangeira que identifica a unidade à qual o perfil pertence

### Dados do Perfil

- PER-CP-OT-001: Definição de Campo: O campo descricao da tabela permissoes é do tipo varchar(60), obrigatório, e armazena o nome ou descrição do perfil de permissão
- PER-CP-OT-002: Definição de Campo: O campo permissoes da tabela permissoes é do tipo text, obrigatório, e armazena a estrutura de permissões do perfil, provavelmente em formato JSON ou serializado

### Sistema

- PER-CP-SY-001: Definição de Campo: O campo created_at da tabela permissoes é do tipo timestamp e registra a data e hora de criação do registro
- PER-CP-SY-002: Definição de Campo: O campo updated_at da tabela permissoes é do tipo timestamp e registra a data e hora da última atualização do registro

## Relacionamentos

- PER-RL-001: Definição de Relacionamento: A tabela permissoes se relaciona opcionalmente com unidades através do campo tenant_id, estabelecendo uma relação N:1 onde múltiplos perfis podem pertencer a uma unidade
- PER-RL-002: Definição de Relacionamento: A tabela permissoes possui constraint permissoes_tenant_id_foreign que garante a integridade referencial com a tabela unidades
- PER-RL-003: Definição de Relacionamento: A tabela permissoes se relaciona conceitualmente com users que podem ter perfis de permissão atribuídos

## Valores possíveis

- PER-VP-001: Definição de Valores Possível: O campo tenant_id da tabela permissoes pode ser NULL para perfis globais do sistema ou conter ID de unidade específica para perfis localizados
- PER-VP-002: Definição de Valores Possível: O campo descricao da tabela permissoes pode conter valores como: "Administrador", "Gerente", "Operador", "Visualizador", etc.
- PER-VP-003: Definição de Valores Possível: O campo permissoes da tabela permissoes provavelmente contém estrutura JSON ou serializada com lista de permissões como: {"criar": true, "editar": true, "excluir": false, "visualizar": true}
- PER-VP-004: Definição de Valores Possível: O campo permissoes da tabela permissoes pode organizar permissões por módulos ou recursos do sistema
