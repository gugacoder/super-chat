---
entity: feedbacks
type:
  - entity
  - entidade
table_name: feedbacks
related_to:
  - funcionarios
domain: recursos_humanos
tags:
  - feedback
  - performance
  - avaliacao
  - gestao_funcionarios
  - comunicacao
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table feedbacks

## Descrição Semântica

- FDB-DS-001: A tabela feedbacks é responsável por armazenar registros de feedbacks dados a funcionários sobre seu desempenho e comportamento
- FDB-DS-002: A tabela feedbacks possui chave primária UUID representada pelo campo id
- FDB-DS-003: A tabela feedbacks armazena o conteúdo do feedback, data de registro e funcionário destinatário
- FDB-DS-004: A tabela feedbacks possui controles de auditoria via campos created_at e updated_at
- FDB-DS-005: A tabela feedbacks garante unicidade através do campo id
- FDB-DS-006: A tabela feedbacks não possui campo tenant_id mas relaciona-se com funcionarios que possui tenant_id para isolamento multi-tenant indireto
- FDB-DS-007: A tabela feedbacks faz parte do sistema de gestão de desempenho e desenvolvimento de colaboradores
- FDB-DS-008: A tabela feedbacks permite rastreamento cronológico de orientações e avaliações dadas a funcionários

## Sinônimos

- FDB-SN-001: A tabela feedbacks é sinônimo de: feedback, avaliações informais, retornos sobre desempenho, observações sobre conduta, registros de orientação
- FDB-SN-002: O campo feedback da tabela feedbacks é sinônimo de: comentário, observação, avaliação, retorno, parecer
- FDB-SN-003: O campo data da tabela feedbacks é sinônimo de: data do feedback, momento do registro, data da avaliação
- FDB-SN-004: O campo funcionario_id da tabela feedbacks é sinônimo de: colaborador avaliado, destinatário do feedback, funcionário em questão

## Campos

### Identificação

- FDB-CP-ID-001: O campo id da tabela feedbacks é a chave primária char(36) UUID que identifica unicamente cada registro de feedback
- FDB-CP-ID-002: O campo funcionario_id da tabela feedbacks é chave estrangeira char(36) UUID obrigatória que referencia o funcionário destinatário em funcionarios(id)

### Operacional

- FDB-CP-OP-001: O campo feedback da tabela feedbacks é text obrigatório que armazena o conteúdo completo do feedback dado ao funcionário
- FDB-CP-OP-002: O campo data da tabela feedbacks é datetime obrigatório que registra a data e hora em que o feedback foi dado ou registrado

### Sistema

- FDB-CP-SY-001: O campo created_at da tabela feedbacks é timestamp opcional que registra a data e hora de criação do registro no sistema
- FDB-CP-SY-002: O campo updated_at da tabela feedbacks é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- FDB-RL-001: A tabela feedbacks se relaciona com funcionarios através do campo funcionario_id identificando o destinatário do feedback
- FDB-RL-002: A tabela feedbacks possui constraint feedbacks_funcionario_id_foreign garantindo integridade referencial com funcionarios
- FDB-RL-003: A tabela feedbacks possui índice feedbacks_funcionario_id_foreign para otimizar consultas de feedbacks por funcionário
- FDB-RL-004: A tabela feedbacks possui relacionamento N:1 com funcionarios (um funcionário pode ter múltiplos feedbacks)

## Valores possíveis

- FDB-VP-001: O campo feedback da tabela feedbacks pode conter textos livres com observações positivas, construtivas ou corretivas sobre desempenho
- FDB-VP-002: O campo data da tabela feedbacks registra data e hora específica do momento do feedback em formato datetime
- FDB-VP-003: O campo funcionario_id da tabela feedbacks deve conter UUID válido de funcionário existente na tabela funcionarios

## Regras de Negócio

- FDB-RN-001: A tabela feedbacks permite registro formal de feedbacks dados a funcionários para documentação e acompanhamento
- FDB-RN-002: A tabela feedbacks mantém histórico cronológico de feedbacks por funcionário através do campo data
- FDB-RN-003: A tabela feedbacks suporta multi-tenancy indireto através do relacionamento com funcionarios que possui tenant_id
- FDB-RN-004: A tabela feedbacks pode ser utilizada em processos de avaliação de desempenho e desenvolvimento profissional
- FDB-RN-005: A tabela feedbacks permite rastreamento de evolução do funcionário através de série temporal de feedbacks
- FDB-RN-006: A tabela feedbacks não armazena quem deu o feedback (supervisor/gerente) apenas o destinatário
- FDB-RN-007: A tabela feedbacks permite feedbacks tanto positivos (reconhecimento) quanto construtivos (orientação para melhoria)
- FDB-RN-008: A tabela feedbacks é fundamental como evidência em processos de promoção, advertência ou demissão
