---
entity: avaliacoes_supervisao
type:
  - entity
  - entidade
table_name: avaliacoes_supervisao
related_to:
  - users
  - funcionarios
domain: recursos_humanos
tags:
  - desempenho
  - supervisao
  - avaliacao
  - cuidadores
  - qualidade
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table avaliacoes_supervisao

## Descrição Semântica

- AVS-DS-001: Definição de Campo: A tabela avaliacoes_supervisao possui os campos: id, user_id, funcionario_id, data_ocorrencia, nota, descricao, created_at, updated_at, deleted_at
- AVS-DS-002: Definição de Tabela: A tabela avaliacoes_supervisao é responsável por armazenar avaliações de desempenho realizadas por supervisores sobre funcionários cuidadores
- AVS-DS-003: Definição de Tabela: A tabela avaliacoes_supervisao possui chave primária UUID representada pelo campo id
- AVS-DS-004: Definição de Tabela: A tabela avaliacoes_supervisao armazena data da ocorrência, nota numérica, descrição detalhada da avaliação, identificação do supervisor avaliador e do funcionário avaliado
- AVS-DS-005: Definição de Tabela: A tabela avaliacoes_supervisao possui controles de auditoria via campos created_at, updated_at e soft delete via deleted_at
- AVS-DS-006: Definição de Tabela: A tabela avaliacoes_supervisao não possui campos de unicidade além da chave primária permitindo múltiplas avaliações por funcionário
- AVS-DS-007: Definição de Tabela: A tabela avaliacoes_supervisao não possui campo tenant_id direto herdando multi-tenancy através dos relacionamentos com users e funcionarios
- AVS-DS-008: Definição de Tabela: A tabela avaliacoes_supervisao mantém informações operacionais como nota de avaliação e descrição qualitativa

## Sinônimos

- AVS-SN-001: Definição de Sinônimos: A tabela avaliacoes_supervisao é sinônimo de: avaliação de supervisão, avaliações de supervisão, avaliações de desempenho, feedback de supervisão, registro de performance, análise de qualidade do cuidado
- AVS-SN-002: Definição de Sinônimos: O campo data_ocorrencia da tabela avaliacoes_supervisao é sinônimo de: data da avaliação, quando foi avaliado, data do evento
- AVS-SN-003: Definição de Sinônimos: O campo user_id da tabela avaliacoes_supervisao é sinônimo de: supervisor, avaliador, quem avaliou, responsável pela avaliação
- AVS-SN-004: Definição de Sinônimos: O campo funcionario_id da tabela avaliacoes_supervisao é sinônimo de: cuidador avaliado, guardião, profissional avaliado
- AVS-SN-005: Definição de Sinônimos: O campo nota da tabela avaliacoes_supervisao é sinônimo de: pontuação, score, classificação, rating
- AVS-SN-006: Definição de Sinônimos: O campo descricao da tabela avaliacoes_supervisao é sinônimo de: observações, feedback detalhado, comentários da avaliação

## Campos

### Identificação
- AVS-CP-ID-001: O campo id da tabela avaliacoes_supervisao é a chave primária do tipo char(36) UUID que identifica unicamente cada avaliação
- AVS-CP-ID-002: O campo user_id da tabela avaliacoes_supervisao é chave estrangeira char(36) UUID opcional que referencia o supervisor avaliador em users(id)
- AVS-CP-ID-003: O campo funcionario_id da tabela avaliacoes_supervisao é chave estrangeira char(36) UUID opcional que referencia o funcionário avaliado em funcionarios(id)

### Dados da Avaliação
- AVS-CP-OT-001: O campo data_ocorrencia da tabela avaliacoes_supervisao é date obrigatório que registra a data em que a avaliação foi realizada
- AVS-CP-OT-002: O campo nota da tabela avaliacoes_supervisao é int obrigatório que armazena a pontuação numérica atribuída ao funcionário
- AVS-CP-OT-003: O campo descricao da tabela avaliacoes_supervisao é text obrigatório que contém descrição qualitativa e observações sobre o desempenho

### Sistema
- AVS-CP-SY-001: O campo created_at da tabela avaliacoes_supervisao é timestamp opcional que registra a data e hora de criação do registro
- AVS-CP-SY-002: O campo updated_at da tabela avaliacoes_supervisao é timestamp opcional que registra a data e hora da última atualização do registro
- AVS-CP-SY-003: O campo deleted_at da tabela avaliacoes_supervisao é timestamp opcional que implementa soft delete marcando exclusões lógicas

## Relacionamentos

- AVS-RL-001: Definição de Relacionamento: A tabela avaliacoes_supervisao se relaciona com a tabela users através do campo user_id com constraint ON DELETE SET NULL identificando o supervisor
- AVS-RL-002: Definição de Relacionamento: A tabela avaliacoes_supervisao se relaciona com a tabela funcionarios através do campo funcionario_id com constraint ON DELETE SET NULL identificando o avaliado
- AVS-RL-003: Definição de Relacionamento: A tabela avaliacoes_supervisao possui índice avaliacoes_supervisao_user_id_foreign para otimizar consultas por supervisor
- AVS-RL-004: Definição de Relacionamento: A tabela avaliacoes_supervisao possui índice avaliacoes_supervisao_funcionario_id_foreign para otimizar consultas por funcionário

## Valores possíveis

- AVS-VP-001: Definição de Valores Possíveis: O campo nota da tabela avaliacoes_supervisao pode ter valores inteiros tipicamente em escala de 1 a 10 ou 1 a 5 representando níveis de desempenho
- AVS-VP-002: Definição de Valores Possíveis: O campo nota da tabela avaliacoes_supervisao pode seguir escalas como: 1-2 (insatisfatório), 3-4 (precisa melhorar), 5-6 (satisfatório), 7-8 (bom), 9-10 (excelente)
- AVS-VP-003: Definição de Valores Possíveis: O campo descricao da tabela avaliacoes_supervisao aceita texto livre com observações detalhadas sobre pontos fortes, áreas de melhoria, incidentes específicos

## Regras de Negócio

- AVS-RN-001: A tabela avaliacoes_supervisao permite múltiplas avaliações do mesmo funcionário ao longo do tempo para acompanhamento de evolução
- AVS-RN-002: A tabela avaliacoes_supervisao preserva avaliações mesmo quando supervisor ou funcionário são excluídos do sistema (SET NULL)
- AVS-RN-003: A tabela avaliacoes_supervisao implementa soft delete permitindo recuperação de avaliações excluídas acidentalmente
- AVS-RN-004: A tabela avaliacoes_supervisao exige descrição obrigatória garantindo feedback qualitativo além da nota numérica
- AVS-RN-005: A tabela avaliacoes_supervisao registra data específica da ocorrência permitindo rastreamento temporal de desempenho
- AVS-RN-006: A tabela avaliacoes_supervisao possui apenas 8 registros indicando que avaliações formais são pouco utilizadas ou sistema é recente
- AVS-RN-007: A tabela avaliacoes_supervisao é parte do sistema de gestão de qualidade e supervisão de cuidadores
- AVS-RN-008: A tabela avaliacoes_supervisao permite análise de tendências de desempenho individual e identificação de necessidades de treinamento
- AVS-RN-009: A tabela avaliacoes_supervisao herda isolamento multi-tenant através dos relacionamentos com users e funcionarios
