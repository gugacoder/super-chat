---
entity: funcoes
type:
  - entity
  - entidade
table_name: funcoes
related_to:
  - funcionarios
  - guardioes_assistidos
domain: recursos_humanos
tags:
  - funcoes
  - cargos
  - posicoes
  - rh
  - guardiao
  - cuidador
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table funcoes

## Descrição Semântica

- FCO-DS-001: Definição de Tabela: A tabela funcoes tem os campos id, nome, eh_guardiao, created_at, updated_at
- FCO-DS-002: Definição de Tabela: A tabela funcoes é responsável por armazenar os cargos e funções profissionais disponíveis na organização
- FCO-DS-003: Definição de Tabela: A tabela funcoes possui chave primária UUID representada pelo campo id
- FCO-DS-004: Definição de Tabela: A tabela funcoes armazena dados sobre nome da função e classificação especial como guardião
- FCO-DS-005: Definição de Tabela: A tabela funcoes possui controles de auditoria via campos created_at e updated_at
- FCO-DS-006: Definição de Tabela: A tabela funcoes não possui campo de unicidade explícita mas o nome deve ser único por boas práticas
- FCO-DS-007: Definição de Tabela: A tabela funcoes não é multi-tenant, sendo compartilhada globalmente por todas as unidades
- FCO-DS-008: Definição de Tabela: A tabela funcoes mantém informação crítica através do campo eh_guardiao que identifica funções de cuidadores diretos de assistidos
- FCO-DS-009: Definição de Tabela: A tabela funcoes possui apenas 7 registros ativos indicando uma estrutura organizacional simplificada
- FCO-DS-010: Definição de Tabela: A tabela funcoes é fundamental para classificação de funcionários e controle de permissões baseadas em função
- FCO-DS-011: Definição de Tabela: A tabela funcoes deve ter nomes de função únicos para evitar duplicação e ambiguidade (validação em nível de aplicação)
- FCO-DS-012: Definição de Tabela: A tabela funcoes com eh_guardiao=1 identifica funções que permitem cadastro como cuidador direto de assistidos
- FCO-DS-013: Definição de Tabela: A tabela funcoes é compartilhada globalmente entre todas as unidades (não é multi-tenant)
- FCO-DS-014: Definição de Tabela: A tabela funcoes não deve ter funções excluídas se houver funcionários ativos vinculados (validação em nível de aplicação)
- FCO-DS-015: Definição de Tabela: A tabela funcoes com eh_guardiao=1 pode ter permissões especiais para acesso a dados de assistidos e registro de evolução
- FCO-DS-016: Definição de Tabela: A tabela funcoes serve como base para controle de permissões e acessos específicos por função
- FCO-DS-017: Definição de Tabela: A tabela funcoes com 7 registros sugere uma estrutura hierárquica simples adequada ao modelo de negócio de cuidados
- FCO-DS-018: Definição de Tabela: A tabela funcoes é essencial para organização do quadro de pessoal, definição de responsabilidades e controle de acesso ao sistema

## Sinônimos

- FCO-SN-001: Definição de Sinônimos: A tabela funcoes é sinônimo de: função, funções, cargos, posições, papéis profissionais, categorias profissionais, funções de trabalho
- FCO-SN-002: Definição de Sinônimos: O campo nome da tabela funcoes é sinônimo de: título do cargo, denominação, descrição da função, cargo profissional
- FCO-SN-003: Definição de Sinônimos: O campo eh_guardiao da tabela funcoes é sinônimo de: é cuidador, é atendente direto, função assistencial, cuidador de assistidos

## Campos

### Identificação (CP-ID)

- FCO-CP-ID-001: Definição de Campo: O campo id da tabela funcoes é a chave primária do tipo UUID (char 36) que identifica unicamente cada função
- FCO-CP-ID-002: Definição de Campo: O campo nome da tabela funcoes é do tipo varchar(50) obrigatório que armazena a denominação da função ou cargo

### Operacional (CP-OP)

- FCO-CP-OP-001: Definição de Campo: O campo eh_guardiao da tabela funcoes é do tipo tinyint(1) nullable com valor padrão 0 que indica se a função é de cuidador direto de assistidos

### Sistema (CP-SY)

- FCO-CP-SY-001: Definição de Campo: O campo created_at da tabela funcoes é do tipo timestamp nullable que registra quando a função foi criada
- FCO-CP-SY-002: Definição de Campo: O campo updated_at da tabela funcoes é do tipo timestamp nullable que registra a última atualização da função

## Relacionamentos

- FCO-RL-001: Definição de Relacionamento: A tabela funcoes é referenciada pela tabela funcionarios através do campo funcao_id em relacionamento um-para-muitos
- FCO-RL-002: Definição de Relacionamento: A tabela funcoes com eh_guardiao=1 é utilizada para identificar funcionários que podem ser registrados na tabela guardioes_assistidos
- FCO-RL-003: Definição de Relacionamento: A tabela funcoes não possui relacionamentos obrigatórios com outras tabelas, sendo uma entidade independente

## Valores possíveis

- FCO-VP-001: Definição de Valores Possível: O campo eh_guardiao da tabela funcoes pode ter os valores: 0 (não é guardião - padrão), 1 (é guardião/cuidador)
- FCO-VP-002: Definição de Valores Possível: O campo nome da tabela funcoes pode ter valores como: 'Cuidador', 'Enfermeiro', 'Supervisor', 'Administrativo', 'Gerente', 'Coordenador', 'Auxiliar'
- FCO-VP-003: Definição de Valores Possível: A tabela funcoes possui apenas 7 registros, sugerindo funções principais como: Cuidador, Enfermeiro, Supervisor, Coordenador, Administrativo, Gerente, Diretor
