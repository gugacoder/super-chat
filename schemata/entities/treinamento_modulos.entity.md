---
entity: treinamento_modulos
type:
  - entity
  - entidade
table_name: treinamento_modulos
related_to:
  - unidades
  - alunos
  - turma
domain: treinamento
tags:
  - treinamento
  - modulos
  - educacao
  - capacitacao
  - cursos
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table treinamento_modulos

## Descrição Semântica

- TRM-DS-001: Definição de Tabela: A tabela treinamento_modulos tem os campos id, tenant_id, nome, descricao, created_at, updated_at
- TRM-DS-002: Definição de Tabela: A tabela treinamento_modulos é responsável por armazenar os módulos de treinamento disponíveis no sistema
- TRM-DS-003: Definição de Campo: O campo id da tabela treinamento_modulos é a chave primária UUID que identifica unicamente cada módulo de treinamento
- TRM-DS-004: Definição de Tabela: A tabela treinamento_modulos armazena dados sobre nome e descrição de módulos de capacitação
- TRM-DS-005: Definição de Tabela: A tabela treinamento_modulos possui controles de auditoria via os campos created_at e updated_at
- TRM-DS-006: Definição de Tabela: A tabela treinamento_modulos suporta multi-tenancy opcional através do campo tenant_id
- TRM-DS-007: Definição de Tabela: A tabela treinamento_modulos funciona como catálogo de conteúdos de treinamento disponíveis
- TRM-DS-008: Definição de Tabela: A tabela treinamento_modulos atualmente não possui registros no sistema

## Sinônimos

- TRM-SN-001: Definição de Sinônimos: A tabela treinamento_modulos é sinônimo de: treinamento módulo, módulos de capacitação, conteúdos de treinamento, unidades de aprendizagem, cursos modulares
- TRM-SN-002: Definição de Sinônimos: O campo nome da tabela treinamento_modulos é sinônimo de: título do módulo, nome do curso, identificação do treinamento
- TRM-SN-003: Definição de Sinônimos: O campo descricao da tabela treinamento_modulos é sinônimo de: ementa, conteúdo programático, detalhamento, resumo do módulo

## Campos

### Identificação

- TRM-CP-ID-001: Definição de Campo: O campo id da tabela treinamento_modulos é do tipo char(36) e representa a chave primária UUID que identifica unicamente cada módulo de treinamento
- TRM-CP-ID-002: Definição de Campo: O campo tenant_id da tabela treinamento_modulos é do tipo bigint unsigned, opcional, e representa a chave estrangeira que identifica a unidade à qual o módulo pertence

### Dados do Módulo

- TRM-CP-OT-001: Definição de Campo: O campo nome da tabela treinamento_modulos é do tipo varchar(255), obrigatório, e armazena o título ou nome do módulo de treinamento
- TRM-CP-OT-002: Definição de Campo: O campo descricao da tabela treinamento_modulos é do tipo text, opcional, e armazena a descrição detalhada do conteúdo e objetivos do módulo

### Sistema

- TRM-CP-SY-001: Definição de Campo: O campo created_at da tabela treinamento_modulos é do tipo timestamp e registra a data e hora de criação do registro
- TRM-CP-SY-002: Definição de Campo: O campo updated_at da tabela treinamento_modulos é do tipo timestamp e registra a data e hora da última atualização do registro

## Relacionamentos

- TRM-RL-001: Definição de Relacionamento: A tabela treinamento_modulos se relaciona opcionalmente com a tabela unidades através do campo tenant_id, estabelecendo uma relação N:1 onde múltiplos módulos podem pertencer a uma unidade
- TRM-RL-002: Definição de Relacionamento: A tabela treinamento_modulos possui constraint treinamento_modulos_tenant_id_foreign que garante a integridade referencial com a tabela unidades
- TRM-RL-003: Definição de Relacionamento: A tabela treinamento_modulos se relaciona conceitualmente com a tabela alunos e a tabela turma para gestão de treinamentos

## Valores possíveis

- TRM-VP-001: Definição de Valores Possível: O campo tenant_id da tabela treinamento_modulos pode ser NULL para módulos globais disponíveis para todas as unidades ou conter ID de unidade específica para módulos localizados
- TRM-VP-002: Definição de Valores Possível: O campo nome da tabela treinamento_modulos pode conter títulos como: "Primeiros Socorros", "Cuidados com Idosos", "Administração de Medicamentos", "Higiene e Conforto"
- TRM-VP-003: Definição de Valores Possível: O campo descricao da tabela treinamento_modulos pode conter texto detalhado sobre objetivos, conteúdo programático, carga horária e pré-requisitos do módulo

## Regras de Negócio

- TRM-RN-001: Definição de Tabela: A tabela treinamento_modulos permite criar catálogo de módulos de treinamento reutilizáveis
- TRM-RN-002: Definição de Campo: O campo tenant_id da tabela treinamento_modulos quando NULL indica que o módulo é global e pode ser usado por todas as unidades
- TRM-RN-003: Definição de Campo: O campo tenant_id da tabela treinamento_modulos quando preenchido indica que o módulo é específico para aquela unidade
- TRM-RN-004: Definição de Campo: O campo nome da tabela treinamento_modulos deve ser claro e descritivo para facilitar identificação e seleção do módulo
- TRM-RN-005: Definição de Campo: O campo descricao da tabela treinamento_modulos fornece informações detalhadas sobre o que será abordado no módulo
- TRM-RN-006: Definição de Tabela: A tabela treinamento_modulos permite que módulos sejam organizados em currículos ou programas de treinamento mais amplos
- TRM-RN-007: Definição de Tabela: A tabela treinamento_modulos permite criar biblioteca de conteúdos de treinamento padronizados
- TRM-RN-008: Definição de Tabela: A tabela treinamento_modulos atualmente não possui registros, indicando que pode estar em fase de implementação ou aguardando cadastro de conteúdos
- TRM-RN-009: Definição de Tabela: A tabela treinamento_modulos com módulos globais facilita padronização de treinamentos entre diferentes unidades
- TRM-RN-010: Definição de Tabela: A tabela treinamento_modulos com módulos específicos de unidade permite customização de conteúdo para necessidades locais
- TRM-RN-011: Definição de Tabela: A tabela treinamento_modulos com estrutura modular permite que alunos completem treinamentos de forma progressiva e organizada
