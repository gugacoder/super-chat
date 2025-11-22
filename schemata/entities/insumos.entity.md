---
entity: insumos
type:
  - entity
  - entidade
domain: operacional
table_name: insumos
related_to:
  - lista_produtos
tags:
  - insumo
  - produto
  - material
  - categoria
  - estoque
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table insumos

## Descrição Semântica

- INS-DS-001: Definição de Tabela: A tabela insumos é responsável por armazenar o catálogo de insumos e materiais utilizados nos cuidados de assistidos
- INS-DS-003: Definição de Tabela: A tabela insumos possui chave primária UUID representada pelo campo id
- INS-DS-004: Definição de Tabela: A tabela insumos armazena dados sobre nome, categoria e descrição de cada tipo de insumo
- INS-DS-005: Definição de Tabela: A tabela insumos possui controles de auditoria via campos created_at e updated_at
- INS-DS-006: Definição de Tabela: A tabela insumos garante unicidade através do campo id (chave primária)
- INS-DS-007: Definição de Tabela: A tabela insumos funciona como um catálogo ou dicionário de materiais disponíveis
- INS-DS-008: Definição de Tabela: A tabela insumos permite categorização de insumos para organização e gestão de estoque
- INS-DS-009: Definição de Tabela: A tabela insumos é uma tabela de configuração que define tipos de materiais utilizados no sistema
- INS-DS-010: Definição de Tabela: A tabela insumos padroniza nomenclatura de materiais consumíveis utilizados nos cuidados

- INS-DS-011: Definição de Tabela: A tabela insumos exige nome e categoria obrigatórios para cada tipo de insumo
- INS-DS-012: Definição de Tabela: A tabela insumos requer nomes descritivos e únicos para facilitar identificação
- INS-DS-013: Definição de Tabela: A tabela insumos funciona como tabela de configuração do sistema para catalogação de materiais
- INS-DS-014: Definição de Tabela: A tabela insumos permite organização hierárquica através do campo categoria
- INS-DS-015: Definição de Tabela: A tabela insumos facilita gestão de estoque e controle de consumíveis utilizados nos cuidados
- INS-DS-015: Definição de Tabela: A tabela insumos permite padronização dos materiais disponíveis no sistema
- INS-DS-016: Definição de Tabela: A tabela insumos pode ser utilizada para rastreabilidade de uso de materiais por assistido ou unidade
- INS-DS-017: Definição de Tabela: A tabela insumos é fundamental para controle de custos operacionais relacionados a materiais consumíveis

## Sinônimos

- INS-SN-001: Definição de Sinônimos: A tabela insumos é sinônimo de: insumo, materiais de cuidado, produtos de saúde, itens de consumo, suprimentos
- INS-SN-002: Definição de Sinônimos: O campo nome da tabela insumos é sinônimo de: identificação do insumo, denominação do material, nome do produto
- INS-SN-003: Definição de Sinônimos: O campo categoria da tabela insumos é sinônimo de: classificação, tipo de insumo, grupo de material
- INS-SN-004: Definição de Sinônimos: O campo descricao da tabela insumos é sinônimo de: detalhamento, especificação, informações adicionais

## Campos

### Identificação
- INS-CP-ID-001: O campo id da tabela insumos é a chave primária do tipo char(36) UUID que identifica unicamente cada tipo de insumo

### Informação
- INS-CP-IN-001: O campo nome da tabela insumos é varchar(60) obrigatório que armazena o nome ou identificação do insumo
- INS-CP-IN-002: O campo categoria da tabela insumos é tinyint obrigatório que classifica o insumo em uma categoria específica
- INS-CP-IN-003: O campo descricao da tabela insumos é varchar(250) opcional que armazena informações detalhadas sobre o insumo

### Sistema
- INS-CP-SY-001: O campo created_at da tabela insumos é timestamp opcional que registra a data e hora de criação do registro
- INS-CP-SY-002: O campo updated_at da tabela insumos é timestamp opcional que registra a data e hora da última atualização

## Relacionamentos

- INS-RL-001: Definição de Relacionamento: A tabela insumos pode ser referenciada por a tabela lista_produtos para gestão de produtos e estoque
- INS-RL-002: Definição de Relacionamento: A tabela insumos pode ser utilizada em módulos de controle de materiais e consumíveis
- INS-RL-003: Definição de Relacionamento: A tabela insumos funciona como tabela de referência para outros módulos do sistema

## Valores possíveis

- INS-VP-001: Definição de Valores Possível: O campo categoria da tabela insumos usa valores numéricos tinyint para representar diferentes categorias de insumos
- INS-VP-002: Definição de Valores Possível: O campo categoria da tabela insumos pode representar categorias como: medicamentos, fraldas, materiais de higiene, alimentação, equipamentos
- INS-VP-003: Definição de Valores Possível: O campo nome da tabela insumos pode conter valores como: Fralda Geriátrica, Luva Descartável, Álcool Gel, Gaze Estéril, Seringa, Máscara Cirúrgica
- INS-VP-004: Definição de Valores Possível: O campo nome da tabela insumos aceita até 60 caracteres para identificação do material


