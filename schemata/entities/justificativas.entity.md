---
entity: justificativas
type:
  - entity
  - entidade
domain: operacional
table_name: justificativas
related_to:
  - funcionarios
  - assistidos
tags:
  - operacional
  - justificativa
  - funcionario
  - assistido
  - periodo
  - ausencia
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table justificativas

## Descrição Semântica

- JUS-DS-001: Definição de Tabela: A tabela justificativas é responsável por armazenar justificativas de ausências ou eventos relacionados a funcionários
- JUS-DS-003: Definição de Tabela: A tabela justificativas possui chave primária UUID representada pelo campo id
- JUS-DS-004: Definição de Tabela: A tabela justificativas armazena dados sobre justificativas, período de validade e vínculos com funcionários e assistidos
- JUS-DS-005: Definição de Tabela: A tabela justificativas possui controles de auditoria via campos created_at e updated_at
- JUS-DS-006: Definição de Tabela: A tabela justificativas garante unicidade através do campo id (chave primária)
- JUS-DS-007: Definição de Tabela: A tabela justificativas mantém informações sobre datas de início e fim do período justificado
- JUS-DS-008: Definição de Tabela: A tabela justificativas permite rastrear justificativas relacionadas a assistidos específicos ou gerais
- JUS-DS-009: Definição de Tabela: A tabela justificativas é utilizada para documentar ausências, atrasos, falta de atendimento ou outras ocorrências que necessitam justificação
- JUS-DS-010: Definição de Tabela: A tabela justificativas permite registro retroativo de justificativas com datas de início anteriores à data de criação

- JUS-DS-011: Definição de Tabela: A tabela justificativas permite documentar formalmente ausências, atrasos ou faltas de funcionários
- JUS-DS-012: Definição de Tabela: A tabela justificativas exige referência válida a um funcionário através do funcionario_id obrigatório
- JUS-DS-013: Definição de Tabela: A tabela justificativas não possui controles de soft delete permitindo exclusão direta de registros
- JUS-DS-014: Definição de Tabela: O campo assistido_id da tabela justificativas é opcional permitindo justificativas gerais não vinculadas a um assistido específico
- JUS-DS-015: Definição de Tabela: A tabela justificativas permite calcular a duração da justificativa através do período definido por startDate e endDate
- JUS-DS-015: Definição de Tabela: A tabela justificativas é fundamental para gestão de recursos humanos e controle de frequência
- JUS-DS-016: Definição de Tabela: A tabela justificativas permite rastrear impactos no atendimento quando vinculadas a assistidos específicos
- JUS-DS-017: Definição de Tabela: A tabela justificativas permite registro retroativo com data de criação (created_at) diferente da data de início (startDate)

## Sinônimos

- JUS-SN-001: Definição de Sinônimos: A tabela justificativas é sinônimo de: justificativa, justificação de ausências, documentação de faltas, atestados, explicações formais
- JUS-SN-002: Definição de Sinônimos: O campo funcionario_id da tabela justificativas é sinônimo de: identificador do funcionário, referência ao cuidador, ID do colaborador
- JUS-SN-003: Definição de Sinônimos: O campo assistido_id da tabela justificativas é sinônimo de: identificador do assistido, referência ao cliente, ID do paciente
- JUS-SN-004: Definição de Sinônimos: O campo justificativa da tabela justificativas é sinônimo de: motivo, explicação, razão, descrição da justificativa
- JUS-SN-005: Definição de Sinônimos: O campo startDate da tabela justificativas é sinônimo de: data inicial, início do período, data de início da justificativa
- JUS-SN-006: Definição de Sinônimos: O campo endDate da tabela justificativas é sinônimo de: data final, término do período, data de fim da justificativa

## Campos

### Identificação
- JUS-CP-ID-001: O campo id da tabela justificativas é a chave primária do tipo char(36) UUID que identifica unicamente cada justificativa
- JUS-CP-ID-002: O campo funcionario_id da tabela justificativas é chave estrangeira char(36) UUID obrigatória que referencia a tabela funcionarios
- JUS-CP-ID-003: O campo assistido_id da tabela justificativas é chave estrangeira char(36) UUID opcional que referencia a tabela assistidos

### Operacional
- JUS-CP-OP-001: O campo justificativa da tabela justificativas é text obrigatório que armazena a descrição detalhada da justificativa
- JUS-CP-OP-002: O campo startDate da tabela justificativas é datetime obrigatório que define o início do período justificado
- JUS-CP-OP-003: O campo endDate da tabela justificativas é datetime obrigatório que define o fim do período justificado

### Sistema
- JUS-CP-SY-001: O campo created_at da tabela justificativas é timestamp opcional que registra a data e hora de criação da justificativa
- JUS-CP-SY-002: O campo updated_at da tabela justificativas é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- JUS-RL-001: Definição de Relacionamento: A tabela justificativas se relaciona com a tabela funcionarios através do campo funcionario_id identificando o funcionário que justifica ausência ou evento
- JUS-RL-002: Definição de Relacionamento: A tabela justificativas se relaciona com a tabela assistidos através do campo assistido_id vinculando justificativa a assistido específico quando aplicável
- JUS-RL-003: Definição de Relacionamento: A tabela justificativas permite vincular uma justificativa a um assistido específico quando a ausência ou ocorrência está relacionada a um atendimento particular

## Valores possíveis

- JUS-VP-001: Definição de Valores Possível: O campo justificativa da tabela justificativas pode conter textos como: Atestado médico, Problema familiar, Falta de transporte, Assistido hospitalizado, Licença maternidade, Luto


