---
entity: turma_aluno
type:
  - entity
  - entidade
table_name: turma_aluno
related_to:
  - turma
  - alunos
domain: educacao
tags:
  - matricula
  - turmas
  - alunos
  - treinamento
  - capacitacao
  - vinculo
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table turma_aluno

## Descrição Semântica

- TAL-DS-001: Definição de Tabela: A tabela turma_aluno tem os campos id, turma_id, aluno_id, created_at, updated_at
- TAL-DS-002: Definição de Tabela: A tabela turma_aluno é responsável por estabelecer relacionamento muitos-para-muitos entre turmas e alunos
- TAL-DS-003: Definição de Campo: O campo id da tabela turma_aluno é a chave primária UUID que identifica unicamente cada matrícula
- TAL-DS-004: Definição de Tabela: A tabela turma_aluno armazena dados sobre matrículas de alunos em turmas de treinamento
- TAL-DS-005: Definição de Tabela: A tabela turma_aluno possui controles de auditoria via os campos created_at e updated_at
- TAL-DS-006: Definição de Tabela: A tabela turma_aluno não possui constraints de chave estrangeira explícitas mas vincula a tabela turma e a tabela alunos através de UUIDs
- TAL-DS-007: Definição de Tabela: A tabela turma_aluno é uma tabela pivô (junction table) sem campos adicionais além das chaves primária e estrangeiras
- TAL-DS-009: Definição de Tabela: A tabela turma_aluno permite que um aluno participe de múltiplas turmas e uma turma tenha múltiplos alunos

## Sinônimos

- TAL-SN-001: Definição de Sinônimos: A tabela turma_aluno é sinônimo de: turma aluno, matrícula em turma, inscrição em curso, vínculo aluno-turma, participação em treinamento
- TAL-SN-002: Definição de Sinônimos: O campo turma_id da tabela turma_aluno é sinônimo de: classe, grupo de treinamento, curso
- TAL-SN-003: Definição de Sinônimos: O campo aluno_id da tabela turma_aluno é sinônimo de: estudante, participante, trainee, capacitando

## Campos

### Identificação (CP-ID)

- TAL-CP-ID-001: Definição de Campo: O campo id da tabela turma_aluno é a chave primária do tipo UUID (char 36) que identifica unicamente cada matrícula
- TAL-CP-ID-002: Definição de Campo: O campo turma_id da tabela turma_aluno é do tipo UUID (char 36) obrigatório que referencia a turma (sem constraint explícita)
- TAL-CP-ID-003: Definição de Campo: O campo aluno_id da tabela turma_aluno é do tipo UUID (char 36) obrigatório que referencia o aluno (sem constraint explícita)

### Sistema (CP-SY)

- TAL-CP-SY-001: Definição de Campo: O campo created_at da tabela turma_aluno é do tipo timestamp nullable que registra quando a matrícula foi criada
- TAL-CP-SY-002: Definição de Campo: O campo updated_at da tabela turma_aluno é do tipo timestamp nullable que registra a última atualização da matrícula

## Relacionamentos

- TAL-RL-001: Definição de Relacionamento: A tabela turma_aluno vincula a tabela turma através do campo turma_id (relacionamento implícito sem constraint)
- TAL-RL-002: Definição de Relacionamento: A tabela turma_aluno vincula a tabela alunos através do campo aluno_id (relacionamento implícito sem constraint)
- TAL-RL-003: Definição de Relacionamento: A tabela turma_aluno estabelece relacionamento muitos-para-muitos entre a tabela turma e a tabela alunos
- TAL-RL-004: Definição de Relacionamento: A tabela turma_aluno permite que um aluno se matricule em múltiplas turmas ao longo do tempo
- TAL-RL-005: Definição de Relacionamento: A tabela turma_aluno permite que uma turma tenha múltiplos alunos matriculados

## Valores possíveis

- TAL-VP-001: Definição de Valores Possível: O campo turma_id da tabela turma_aluno contém valores UUID que devem existir na tabela turma
- TAL-VP-002: Definição de Valores Possível: O campo aluno_id da tabela turma_aluno contém valores UUID que devem existir na tabela alunos

## Regras de Negócio

- TAL-RN-001: Definição de Tabela: A tabela turma_aluno deve prevenir duplicação de matrículas (mesmo aluno na mesma turma) através de validação em nível de aplicação
- TAL-RN-002: Definição de Tabela: A tabela turma_aluno permite que um aluno participe de múltiplas turmas diferentes
- TAL-RN-003: Definição de Tabela: A tabela turma_aluno permite que uma turma tenha capacidade ilimitada de alunos (sem restrição de quantidade)
- TAL-RN-004: Definição de Tabela: A tabela turma_aluno não possui constraints de chave estrangeira, exigindo validação em nível de aplicação
- TAL-RN-005: Definição de Tabela: A tabela turma_aluno com 185 registros para 20 turmas indica média de aproximadamente 9 alunos por turma
- TAL-RN-006: Definição de Tabela: A tabela turma_aluno mantém histórico completo de participação de alunos em treinamentos
- TAL-RN-007: Definição de Tabela: A tabela turma_aluno não possui campo de status, sugerindo que exclusão remove a matrícula
- TAL-RN-008: Definição de Tabela: A tabela turma_aluno é essencial para controle de presença, emissão de certificados e relatórios de capacitação
- TAL-RN-009: Definição de Tabela: A tabela turma_aluno alimenta indicadores de treinamento, taxa de conclusão e gestão de capacitação de equipes
