---
entity: turma
type:
  - entity
  - entidade
table_name: turma
related_to:
  - unidades
  - turma_aluno
  - alunos
domain: educacao
tags:
  - turmas
  - treinamento
  - capacitacao
  - educacao
  - formacao
  - cursos
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table turma

## Descrição Semântica

- TUR-DS-001: Definição de Tabela: A tabela turma tem os campos id, tenant_id, data_inicial, data_final, aulas, created_at, updated_at
- TUR-DS-002: Definição de Tabela: A tabela turma é responsável por armazenar informações sobre turmas de treinamento e capacitação
- TUR-DS-003: Definição de Campo: O campo id da tabela turma é a chave primária UUID que identifica unicamente cada turma
- TUR-DS-004: Definição de Tabela: A tabela turma armazena dados sobre período de realização e lista de aulas da turma
- TUR-DS-005: Definição de Tabela: A tabela turma possui controles de auditoria via os campos created_at e updated_at
- TUR-DS-006: Definição de Tabela: A tabela turma garante integridade referencial através de chave estrangeira para a tabela unidades
- TUR-DS-007: Definição de Campo: O campo tenant_id da tabela turma suporta multi-tenancy **[MULTI-TENANCY]**
- TUR-DS-008: Definição de Tabela: A tabela turma mantém informações sobre o cronograma de aulas oferecidas na turma
- TUR-DS-010: Definição de Tabela: A tabela turma é fundamental para organização de treinamentos, capacitações e formação de cuidadores

## Sinônimos

- TUR-SN-001: Definição de Sinônimos: A tabela turma é sinônimo de: turmas, classe de treinamento, grupo de capacitação, turma de formação, curso programado
- TUR-SN-002: Definição de Sinônimos: O campo data_inicial da tabela turma é sinônimo de: início do curso, data de abertura, começo da turma
- TUR-SN-003: Definição de Sinônimos: O campo data_final da tabela turma é sinônimo de: término do curso, data de conclusão, fim da turma
- TUR-SN-004: Definição de Sinônimos: O campo aulas da tabela turma é sinônimo de: cronograma, programação, conteúdo programático, lista de aulas

## Campos

### Identificação (CP-ID)

- TUR-CP-ID-001: Definição de Campo: O campo id da tabela turma é a chave primária do tipo UUID (char 36) que identifica unicamente cada turma
- TUR-CP-ID-002: Definição de Campo: O campo tenant_id da tabela turma é chave estrangeira do tipo bigint unsigned que identifica a unidade responsável pela turma

### Acadêmico (CP-AC)

- TUR-CP-AC-001: Definição de Campo: O campo data_inicial da tabela turma é do tipo date obrigatório que registra a data de início da turma
- TUR-CP-AC-002: Definição de Campo: O campo data_final da tabela turma é do tipo date obrigatório que registra a data de término da turma
- TUR-CP-AC-003: Definição de Campo: O campo aulas da tabela turma é do tipo varchar(60) obrigatório que armazena informações sobre as aulas programadas

### Sistema (CP-SY)

- TUR-CP-SY-001: Definição de Campo: O campo created_at da tabela turma é do tipo timestamp nullable que registra quando a turma foi criada
- TUR-CP-SY-002: Definição de Campo: O campo updated_at da tabela turma é do tipo timestamp nullable que registra a última atualização da turma
- TUR-CP-SY-003: Definição de Campo: O campo tenant_id da tabela turma implementa isolamento multi-tenant garantindo que cada unidade tenha suas próprias turmas **[MULTI-TENANCY]**

## Relacionamentos

- TUR-RL-001: Definição de Relacionamento: A tabela turma se relaciona com a tabela unidades através do campo tenant_id em relacionamento muitos-para-um obrigatório
- TUR-RL-002: Definição de Relacionamento: A tabela turma é referenciada pela tabela turma_aluno para vincular alunos matriculados
- TUR-RL-003: Definição de Relacionamento: A tabela turma estabelece relacionamento muitos-para-muitos com a tabela alunos através da tabela turma_aluno
- TUR-RL-004: Definição de Relacionamento: A tabela turma pode ter múltiplos alunos matriculados através da tabela associativa turma_aluno

## Valores possíveis

- TUR-VP-001: Definição de Valores Possível: O campo aulas da tabela turma pode conter valores como: 'Aulas 1 a 10', 'Módulo Básico', 'Teoria e Prática', 'Formação Completa', lista de números de aulas
- TUR-VP-002: Definição de Valores Possível: O campo data_final da tabela turma deve ser posterior a data_inicial (período válido)

## Regras de Negócio

- TUR-RN-001: Definição de Campo: O campo data_final da tabela turma exige que seja posterior ou igual ao campo data_inicial (validação em nível de aplicação)
- TUR-RN-002: Definição de Tabela: A tabela turma permite que múltiplas turmas sejam criadas para a mesma unidade em períodos diferentes
- TUR-RN-003: Definição de Tabela: A tabela turma com 20 registros sugere turmas de capacitação realizadas ou programadas
- TUR-RN-004: Definição de Tabela: A tabela turma deve ser vinculada a alunos através da tabela turma_aluno para matrícula
- TUR-RN-005: Definição de Tabela: A tabela turma pode representar cursos de formação de cuidadores, reciclagens ou capacitações específicas
- TUR-RN-006: Definição de Tabela: A tabela turma alimenta relatórios de treinamento, certificados e controle de formação de equipes
- TUR-RN-007: Definição de Tabela: A tabela turma é essencial para gestão de capacitação, conformidade com requisitos de treinamento e desenvolvimento de equipes
- TUR-RN-008: Definição de Campo: O campo aulas da tabela turma limitado a 60 caracteres sugere formato resumido ou código de referência para o conteúdo programático
