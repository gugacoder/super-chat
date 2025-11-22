---
entity: funcionarios_unidades
type:
  - entity
  - entidade
table_name: funcionarios_unidades
related_to:
  - funcionarios
  - unidades
domain: recursos_humanos
tags:
  - funcionarios
  - unidades
  - alocacao
  - vinculo
  - multi_unidade
  - mobilidade
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table funcionarios_unidades

## Descrição Semântica

- FNU-DS-001: Definição de Tabela: A tabela funcionarios_unidades tem os campos id, funcionario_id, tenant_id, created_at, updated_at
- FNU-DS-002: Definição de Tabela: A tabela funcionarios_unidades é responsável por estabelecer relacionamento muitos-para-muitos entre funcionários e unidades
- FNU-DS-003: Definição de Tabela: A tabela funcionarios_unidades possui chave primária UUID representada pelo campo id
- FNU-DS-004: Definição de Tabela: A tabela funcionarios_unidades armazena dados sobre vínculos de funcionários a múltiplas unidades organizacionais
- FNU-DS-005: Definição de Tabela: A tabela funcionarios_unidades possui controles de auditoria via campos created_at e updated_at
- FNU-DS-006: Definição de Tabela: A tabela funcionarios_unidades garante integridade referencial através de chaves estrangeiras para a tabela funcionarios e a tabela unidades
- FNU-DS-007: Definição de Tabela: A tabela funcionarios_unidades permite que um funcionário trabalhe em múltiplas unidades simultaneamente
- FNU-DS-008: Definição de Tabela: A tabela funcionarios_unidades está atualmente vazia (0 registros) indicando que a funcionalidade pode estar em desenvolvimento ou não utilizada
- FNU-DS-009: Definição de Tabela: A tabela funcionarios_unidades complementa o tenant_id da tabela funcionarios permitindo alocação flexível a múltiplas unidades
- FNU-DS-010: Definição de Tabela: A tabela funcionarios_unidades é uma tabela pivô (junction table) sem campos adicionais além das chaves primária e estrangeiras
- FNU-DS-011: Definição de Tabela: A tabela funcionarios_unidades permite que um funcionário esteja vinculado a múltiplas unidades simultaneamente
- FNU-DS-012: Definição de Tabela: A tabela funcionarios_unidades exige que ambas as chaves estrangeiras (funcionario_id, tenant_id) sejam válidas e existentes
- FNU-DS-013: Definição de Tabela: A tabela funcionarios_unidades deve prevenir duplicação de vínculos (mesmo funcionário na mesma unidade registrado múltiplas vezes) através de validação em nível de aplicação
- FNU-DS-014: Definição de Tabela: A tabela funcionarios_unidades está atualmente sem registros (0 registros), indicando que a funcionalidade multi-unidade pode não estar ativa
- FNU-DS-015: Definição de Tabela: A tabela funcionarios_unidades é essencial para cenários onde funcionários precisam atuar em múltiplos estabelecimentos ou unidades organizacionais
- FNU-DS-016: Definição de Tabela: A tabela funcionarios_unidades pode ser utilizada para controle de escalas inter-unidades, permissões de acesso e relatórios consolidados
- FNU-DS-017: Definição de Tabela: A tabela funcionarios_unidades não possui campo de status ativo/inativo, sugerindo que a remoção do vínculo é feita por exclusão do registro

## Sinônimos

- FNU-SN-001: Definição de Sinônimos: A tabela funcionarios_unidades é sinônimo de: funcionário unidade, funcionários unidades, alocação de funcionários, vínculo multi-unidade, associação funcionário-unidade, lotação múltipla
- FNU-SN-002: Definição de Sinônimos: O campo funcionario_id da tabela funcionarios_unidades é sinônimo de: colaborador, empregado, trabalhador
- FNU-SN-003: Definição de Sinônimos: O campo tenant_id da tabela funcionarios_unidades é sinônimo de: unidade, filial, estabelecimento, local de trabalho

## Campos

### Identificação (CP-ID)

- FNU-CP-ID-001: Definição de Campo: O campo id da tabela funcionarios_unidades é a chave primária do tipo UUID (char 36) que identifica unicamente cada vínculo funcionário-unidade
- FNU-CP-ID-002: Definição de Campo: O campo funcionario_id da tabela funcionarios_unidades é chave estrangeira do tipo UUID (char 36) obrigatória que referencia o funcionário
- FNU-CP-ID-003: Definição de Campo: O campo tenant_id da tabela funcionarios_unidades é chave estrangeira do tipo bigint unsigned obrigatória que referencia a unidade

### Sistema (CP-SY)

- FNU-CP-SY-001: Definição de Campo: O campo created_at da tabela funcionarios_unidades é do tipo timestamp nullable que registra quando o vínculo foi criado
- FNU-CP-SY-002: Definição de Campo: O campo updated_at da tabela funcionarios_unidades é do tipo timestamp nullable que registra a última atualização do vínculo

## Relacionamentos

- FNU-RL-001: Definição de Relacionamento: A tabela funcionarios_unidades se relaciona com a tabela funcionarios através do campo funcionario_id em relacionamento muitos-para-um obrigatório
- FNU-RL-002: Definição de Relacionamento: A tabela funcionarios_unidades se relaciona com a tabela unidades através do campo tenant_id em relacionamento muitos-para-um obrigatório
- FNU-RL-003: Definição de Relacionamento: A tabela funcionarios_unidades estabelece relacionamento muitos-para-muitos entre a tabela funcionarios e a tabela unidades
- FNU-RL-004: Definição de Relacionamento: A tabela funcionarios_unidades permite que um funcionário seja alocado a múltiplas unidades além da unidade principal (tenant_id na tabela funcionarios)

## Valores possíveis

- FNU-VP-001: Definição de Valores Possível: O campo id da tabela funcionarios_unidades contém valores UUID no formato xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
- FNU-VP-002: Definição de Valores Possível: O campo funcionario_id da tabela funcionarios_unidades contém valores UUID válidos que devem existir na tabela funcionarios
- FNU-VP-003: Definição de Valores Possível: O campo tenant_id da tabela funcionarios_unidades contém valores válidos que devem existir na tabela unidades
