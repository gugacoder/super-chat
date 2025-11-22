---
entity: informacoes_admissionais
type:
  - entity
  - entidade
domain: recursos_humanos
table_name: informacoes_admissionais
related_to:
  - funcionarios
  - curriculo_candidato
tags:
  - admissao
  - rh
  - funcionario
  - candidato
  - processo
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table informacoes_admissionais

## Descrição Semântica

- IAD-DS-001: Definição de Tabela: A tabela informacoes_admissionais é responsável por armazenar informações e anotações relacionadas a processos admissionais
- IAD-DS-003: Definição de Tabela: A tabela informacoes_admissionais possui chave primária UUID representada pelo campo id
- IAD-DS-004: Definição de Tabela: A tabela informacoes_admissionais armazena dados sobre descrições de eventos, datas e vinculação com funcionários ou candidatos
- IAD-DS-005: Definição de Tabela: A tabela informacoes_admissionais possui controles de auditoria via campos created_at e updated_at
- IAD-DS-006: Definição de Tabela: A tabela informacoes_admissionais garante unicidade através do campo id (chave primária)
- IAD-DS-007: Definição de Tabela: A tabela informacoes_admissionais permite associação com funcionários já contratados ou candidatos em processo
- IAD-DS-008: Definição de Tabela: A tabela informacoes_admissionais mantém histórico cronológico de eventos admissionais através do campo data
- IAD-DS-009: Definição de Tabela: A tabela informacoes_admissionais funciona como log de eventos e anotações durante o processo de contratação
- IAD-DS-010: Definição de Tabela: A tabela informacoes_admissionais permite rastreamento temporal do processo seletivo e admissional

- IAD-DS-011: Definição de Tabela: A tabela informacoes_admissionais exige vinculação a um funcionário OU a um candidato (pelo menos um deve estar preenchido)
- IAD-DS-012: Definição de Tabela: A tabela informacoes_admissionais requer descrição e data obrigatórias para identificar o evento
- IAD-DS-013: Definição de Tabela: A tabela informacoes_admissionais permite rastreamento cronológico de eventos através do campo data
- IAD-DS-014: Definição de Tabela: A tabela informacoes_admissionais pode ser usada para candidatos em processo (candidato_id) ou funcionários já contratados (funcionario_id)
- IAD-DS-015: Definição de Tabela: A tabela informacoes_admissionais permite múltiplos registros por pessoa para histórico completo do processo
- IAD-DS-016: Definição de Tabela: A tabela informacoes_admissionais é essencial para compliance trabalhista e documentação de processos de contratação
- IAD-DS-016: Definição de Tabela: A tabela informacoes_admissionais permite anotações de texto livre através do campo descricao para flexibilidade
- IAD-DS-017: Definição de Tabela: A tabela informacoes_admissionais pode migrar registros de candidato_id para funcionario_id quando a contratação é efetivada
- IAD-DS-018: Definição de Tabela: A tabela informacoes_admissionais facilita auditoria e revisão de processos admissionais

## Sinônimos

- IAD-SN-001: Definição de Sinônimos: A tabela informacoes_admissionais é sinônimo de: informação admissional, informações admissionais, anotações admissionais, histórico de admissão, registro de processo seletivo, log de contratação
- IAD-SN-002: Definição de Sinônimos: O campo descricao da tabela informacoes_admissionais é sinônimo de: anotação, observação, nota, comentário, registro
- IAD-SN-003: Definição de Sinônimos: O campo data da tabela informacoes_admissionais é sinônimo de: data do evento, data e hora, timestamp do evento, momento do registro
- IAD-SN-004: Definição de Sinônimos: O campo funcionario_id da tabela informacoes_admissionais é sinônimo de: ID do funcionário, referência do colaborador, identificador do empregado
- IAD-SN-005: Definição de Sinônimos: O campo candidato_id da tabela informacoes_admissionais é sinônimo de: ID do candidato, referência do currículo, identificador do processo seletivo

## Campos

### Identificação
- IAD-CP-ID-001: O campo id da tabela informacoes_admissionais é a chave primária do tipo char(36) UUID que identifica unicamente cada informação admissional
- IAD-CP-ID-002: O campo funcionario_id da tabela informacoes_admissionais é chave estrangeira char(36) UUID opcional que referencia o funcionário ao qual a informação pertence
- IAD-CP-ID-003: O campo candidato_id da tabela informacoes_admissionais é chave estrangeira char(36) UUID opcional que referencia o candidato ao qual a informação pertence

### Informação
- IAD-CP-IN-001: O campo descricao da tabela informacoes_admissionais é text obrigatório que armazena a descrição detalhada da informação ou anotação admissional
- IAD-CP-IN-002: O campo data da tabela informacoes_admissionais é datetime obrigatório que registra a data e hora do evento ou anotação

### Sistema
- IAD-CP-SY-001: O campo created_at da tabela informacoes_admissionais é timestamp opcional que registra a data e hora de criação do registro
- IAD-CP-SY-002: O campo updated_at da tabela informacoes_admissionais é timestamp opcional que registra a data e hora da última atualização

## Relacionamentos

- IAD-RL-001: Definição de Relacionamento: A tabela informacoes_admissionais se relaciona com a tabela funcionarios através do campo funcionario_id vinculando anotações a funcionários contratados
- IAD-RL-002: Definição de Relacionamento: A tabela informacoes_admissionais se relaciona com a tabela curriculo_candidato através do campo candidato_id vinculando anotações a candidatos em processo
- IAD-RL-003: Definição de Relacionamento: A tabela informacoes_admissionais possui relacionamento N:1 com funcionarios onde um funcionário pode ter múltiplas informações admissionais
- IAD-RL-004: Definição de Relacionamento: A tabela informacoes_admissionais possui relacionamento N:1 com curriculo_candidato onde um candidato pode ter múltiplas informações admissionais
- IAD-RL-005: Definição de Relacionamento: A tabela informacoes_admissionais possui constraint de chave estrangeira informacoes_admissionais_funcionario_id_foreign
- IAD-RL-006: Definição de Relacionamento: A tabela informacoes_admissionais possui constraint de chave estrangeira informacoes_admissionais_candidato_id_foreign

## Valores possíveis

- IAD-VP-001: Definição de Valores Possível: O campo descricao da tabela informacoes_admissionais pode conter valores como: Entrevista realizada, Documentação recebida, Exame admissional agendado, Contrato assinado, Treinamento inicial concluído
- IAD-VP-002: Definição de Valores Possível: A tabela informacoes_admissionais exige que funcionario_id ou candidato_id tenha pelo menos um preenchido identificando a pessoa associada
- IAD-VP-003: Definição de Valores Possível: O campo data da tabela informacoes_admissionais pode conter datas passadas (eventos históricos) ou futuras (eventos agendados)


