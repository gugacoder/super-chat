---
entity: guardioes_assistidos
type:
  - entity
  - entidade
table_name: guardioes_assistidos
related_to:
  - assistidos
  - funcionarios
  - funcoes
  - evolucao_guardiao_assistidos
domain: assistencia
tags:
  - guardioes
  - cuidadores
  - assistidos
  - alocacao
  - escala_cuidados
  - responsabilidade_assistencial
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table guardioes_assistidos

## Descrição Semântica

- GUA-DS-001: Definição de Tabela: A tabela guardioes_assistidos tem os campos id, assistido_id, funcionario_id, status, acesso_assistido, data_inicio, data_fim, observacao, created_at, updated_at
- GUA-DS-002: Definição de Tabela: A tabela guardioes_assistidos é responsável por registrar a atribuição de funcionários cuidadores (guardiões) aos assistidos
- GUA-DS-003: Definição de Tabela: A tabela guardioes_assistidos possui chave primária UUID representada pelo campo id
- GUA-DS-004: Definição de Tabela: A tabela guardioes_assistidos armazena dados sobre vínculo entre funcionário e assistido, período de atuação, status e controle de acesso
- GUA-DS-005: Definição de Tabela: A tabela guardioes_assistidos possui controles de auditoria via campos created_at e updated_at
- GUA-DS-006: Definição de Tabela: A tabela guardioes_assistidos garante integridade referencial através de chaves estrangeiras para a tabela assistidos e a tabela funcionarios
- GUA-DS-007: Definição de Tabela: A tabela guardioes_assistidos não possui campo tenant_id próprio, herdando o contexto multi-tenant através dos relacionamentos
- GUA-DS-008: Definição de Tabela: A tabela guardioes_assistidos mantém informações operacionais como status do vínculo, permissões de acesso e período de vigência
- GUA-DS-009: Definição de Tabela: A tabela guardioes_assistidos permite controle temporal através dos campos data_inicio e data_fim para histórico de alocações
- GUA-DS-011: Definição de Tabela: A tabela guardioes_assistidos é fundamental para controle de escalas, responsabilidades assistenciais e permissões de acesso a dados de assistidos
- GUA-DS-012: Definição de Tabela: A tabela guardioes_assistidos permite que um assistido tenha múltiplos guardiões simultaneamente
- GUA-DS-013: Definição de Tabela: A tabela guardioes_assistidos permite que um funcionário seja guardião de múltiplos assistidos
- GUA-DS-014: Definição de Tabela: A tabela guardioes_assistidos com data_fim=NULL indica vínculo ativo atualmente
- GUA-DS-015: Definição de Tabela: A tabela guardioes_assistidos com data_fim preenchida indica vínculo encerrado ou programado para encerrar
- GUA-DS-016: Definição de Tabela: A tabela guardioes_assistidos exige que data_inicio seja anterior ou igual a data_fim quando preenchida (validação em nível de aplicação)
- GUA-DS-017: Definição de Tabela: A tabela guardioes_assistidos com status diferente de ativo pode ter acesso_assistido restrito ou bloqueado
- GUA-DS-018: Definição de Tabela: A tabela guardioes_assistidos com acesso_assistido adequado permite que o guardião registre evoluções, administre medicamentos e faça anotações
- GUA-DS-019: Definição de Tabela: A tabela guardioes_assistidos deve idealmente vincular apenas funcionarios com funcoes.eh_guardiao=1
- GUA-DS-020: Definição de Tabela: A tabela guardioes_assistidos mantém histórico completo de todos os cuidadores que já atuaram com cada assistido
- GUA-DS-021: Definição de Tabela: A tabela guardioes_assistidos é essencial para controle de escalas, responsabilização, auditoria de cuidados e segurança de acesso a dados sensíveis
- GUA-DS-022: Definição de Tabela: A tabela guardioes_assistidos com 1613 registros indica volume significativo de alocações e histórico de vínculos cuidador-assistido
- GUA-DS-023: Definição de Tabela: A tabela guardioes_assistidos permite rotação de equipes preservando histórico de quem cuidou de cada assistido e quando

## Sinônimos

- GUA-SN-001: Definição de Sinônimos: A tabela guardioes_assistidos é sinônimo de: guardião assistido, guardiões assistidos, cuidadores designados, responsáveis assistenciais, alocação de cuidadores, vínculo cuidador-assistido, equipe de cuidados
- GUA-SN-002: Definição de Sinônimos: O campo funcionario_id da tabela guardioes_assistidos é sinônimo de: cuidador, guardião, responsável, profissional designado
- GUA-SN-003: Definição de Sinônimos: O campo assistido_id da tabela guardioes_assistidos é sinônimo de: paciente, beneficiário, pessoa assistida, cliente
- GUA-SN-004: Definição de Sinônimos: O campo status da tabela guardioes_assistidos é sinônimo de: situação, estado do vínculo, condição
- GUA-SN-005: Definição de Sinônimos: O campo acesso_assistido da tabela guardioes_assistidos é sinônimo de: permissão, nível de acesso, autorização, privilégios
- GUA-SN-006: Definição de Sinônimos: O campo data_inicio da tabela guardioes_assistidos é sinônimo de: início de atuação, data de atribuição, começo do vínculo
- GUA-SN-007: Definição de Sinônimos: O campo data_fim da tabela guardioes_assistidos é sinônimo de: término de atuação, fim do vínculo, data de desligamento

## Campos

### Identificação (CP-ID)

- GUA-CP-ID-001: Definição de Campo: O campo id da tabela guardioes_assistidos é a chave primária do tipo UUID (char 36) que identifica unicamente cada vínculo guardião-assistido
- GUA-CP-ID-002: Definição de Campo: O campo assistido_id da tabela guardioes_assistidos é chave estrangeira do tipo UUID (char 36) obrigatória que referencia o assistido sob cuidados
- GUA-CP-ID-003: Definição de Campo: O campo funcionario_id da tabela guardioes_assistidos é chave estrangeira do tipo UUID (char 36) obrigatória que referencia o funcionário cuidador

### Operacional (CP-OP)

- GUA-CP-OP-001: Definição de Campo: O campo status da tabela guardioes_assistidos é do tipo tinyint obrigatório que indica a situação atual do vínculo cuidador-assistido
- GUA-CP-OP-002: Definição de Campo: O campo acesso_assistido da tabela guardioes_assistidos é do tipo int obrigatório que define o nível de acesso e permissões do guardião aos dados do assistido
- GUA-CP-OP-003: Definição de Campo: O campo data_inicio da tabela guardioes_assistidos é do tipo date obrigatório que registra quando o guardião iniciou os cuidados ao assistido
- GUA-CP-OP-004: Definição de Campo: O campo data_fim da tabela guardioes_assistidos é do tipo date nullable que registra quando o guardião finalizou ou será finalizado o vínculo com o assistido
- GUA-CP-OP-005: Definição de Campo: O campo observacao da tabela guardioes_assistidos é do tipo text nullable que armazena anotações sobre o vínculo, transferências ou particularidades

### Sistema (CP-SY)

- GUA-CP-SY-001: Definição de Campo: O campo created_at da tabela guardioes_assistidos é do tipo timestamp nullable que registra quando o vínculo foi criado
- GUA-CP-SY-002: Definição de Campo: O campo updated_at da tabela guardioes_assistidos é do tipo timestamp nullable que registra a última atualização do vínculo

## Relacionamentos

- GUA-RL-001: Definição de Relacionamento: A tabela guardioes_assistidos se relaciona com a tabela assistidos através do campo assistido_id em relacionamento muitos-para-um obrigatório
- GUA-RL-002: Definição de Relacionamento: A tabela guardioes_assistidos se relaciona com a tabela funcionarios através do campo funcionario_id em relacionamento muitos-para-um obrigatório
- GUA-RL-003: Definição de Relacionamento: A tabela guardioes_assistidos estabelece relacionamento muitos-para-muitos entre a tabela funcionarios e a tabela assistidos com atributos adicionais
- GUA-RL-004: Definição de Relacionamento: A tabela guardioes_assistidos é referenciada pela tabela evolucao_guardiao_assistidos para registro de evoluções e observações dos cuidadores
- GUA-RL-005: Definição de Relacionamento: A tabela guardioes_assistidos valida implicitamente que funcionarios vinculados devem ter a tabela funcoes com eh_guardiao=1

## Valores possíveis

- GUA-VP-001: Definição de Valores Possível: O campo status da tabela guardioes_assistidos pode ter valores como: 0 (inativo), 1 (ativo), 2 (suspenso), 3 (transferido)
- GUA-VP-002: Definição de Valores Possível: O campo acesso_assistido da tabela guardioes_assistidos pode ter valores como: 0 (sem acesso), 1 (acesso leitura), 2 (acesso completo), 3 (acesso restrito)
- GUA-VP-003: Definição de Valores Possível: O campo data_fim da tabela guardioes_assistidos pode ser NULL indicando vínculo ainda ativo
