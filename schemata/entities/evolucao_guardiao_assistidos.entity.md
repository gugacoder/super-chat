---
entity: evolucao_guardiao_assistidos
type:
  - entity
  - entidade
table_name: evolucao_guardiao_assistidos
related_to:
  - assistidos
  - users
  - unidades
  - guardioes_assistidos
domain: documentacao_cuidados
tags:
  - assistencia
  - evolucao
  - guardiao
  - assistido
  - relatorio
  - comunicacao
  - multi_tenancy
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table evolucao_guardiao_assistidos

## Descrição Semântica

- EGA-DS-001: A tabela evolucao_guardiao_assistidos é responsável por armazenar registros de evolução dos assistidos reportados pelos guardiões (familiares/responsáveis)
- EGA-DS-002: A tabela evolucao_guardiao_assistidos possui chave primária UUID representada pelo campo id
- EGA-DS-003: A tabela evolucao_guardiao_assistidos armazena dados sobre observações, relatos e atualizações fornecidas por familiares sobre o estado do assistido
- EGA-DS-004: A tabela evolucao_guardiao_assistidos possui controles de auditoria via campos created_at e updated_at
- EGA-DS-005: A tabela evolucao_guardiao_assistidos garante unicidade através do campo id
- EGA-DS-006: A tabela evolucao_guardiao_assistidos suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- EGA-DS-007: A tabela evolucao_guardiao_assistidos mantém informações sobre envio de relatórios aos responsáveis
- EGA-DS-008: A tabela evolucao_guardiao_assistidos permite comunicação bidirecional entre guardiões e a equipe de cuidados
- EGA-DS-009: A tabela evolucao_guardiao_assistidos facilita o acompanhamento familiar do estado do paciente através de registros estruturados

## Sinônimos

- EGA-SN-001: A tabela evolucao_guardiao_assistidos é sinônimo de: evolução de guardião de assistido, evoluções de guardião de assistidos, relatos de guardiões, feedback de familiares, observações de responsáveis, evolução reportada
- EGA-SN-002: O campo assistido_id da tabela evolucao_guardiao_assistidos é sinônimo de: identificador do paciente, referência ao assistido, ID do cliente
- EGA-SN-003: O campo guardiao_id da tabela evolucao_guardiao_assistidos é sinônimo de: identificador do responsável, referência ao familiar, ID do guardião
- EGA-SN-004: O campo descricao da tabela evolucao_guardiao_assistidos é sinônimo de: relato, observação, anotação, comentário do guardião
- EGA-SN-005: O campo relatorio_enviado da tabela evolucao_guardiao_assistidos é sinônimo de: status de envio, relatório compartilhado, notificação enviada

## Campos

### Identificação

- EGA-CP-ID-001: O campo id da tabela evolucao_guardiao_assistidos é a chave primária char(36) UUID que identifica unicamente cada registro de evolução
- EGA-CP-ID-002: O campo assistido_id da tabela evolucao_guardiao_assistidos é chave estrangeira char(36) UUID obrigatória que referencia o assistido em assistidos(id)
- EGA-CP-ID-003: O campo guardiao_id da tabela evolucao_guardiao_assistidos é chave estrangeira char(36) UUID obrigatória que referencia o guardião em users(id)
- EGA-CP-ID-004: O campo tenant_id da tabela evolucao_guardiao_assistidos é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id) **[MULTI-TENANCY]**

### Operacional

- EGA-CP-OP-001: O campo descricao da tabela evolucao_guardiao_assistidos é text opcional que armazena o relato ou observação fornecida pelo guardião
- EGA-CP-OP-002: O campo relatorio_enviado da tabela evolucao_guardiao_assistidos é tinyint com padrão 0 que indica se o relatório foi enviado

### Sistema

- EGA-CP-SY-001: O campo created_at da tabela evolucao_guardiao_assistidos é timestamp opcional que registra a data e hora em que a evolução foi registrada
- EGA-CP-SY-002: O campo updated_at da tabela evolucao_guardiao_assistidos é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- EGA-RL-001: A tabela evolucao_guardiao_assistidos se relaciona com assistidos através do campo assistido_id com DELETE CASCADE identificando o assistido sobre o qual a evolução se refere
- EGA-RL-002: A tabela evolucao_guardiao_assistidos se relaciona com users através do campo guardiao_id identificando o guardião que fez o relato
- EGA-RL-003: A tabela evolucao_guardiao_assistidos se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- EGA-RL-004: A tabela evolucao_guardiao_assistidos complementa a tabela guardioes_assistidos ao registrar comunicações e observações dos guardiões

## Valores possíveis

- EGA-VP-001: O campo relatorio_enviado da tabela evolucao_guardiao_assistidos pode ter os valores: 0 (não enviado - padrão), 1 (enviado)

## Regras de Negócio

- EGA-RN-001: A tabela evolucao_guardiao_assistidos permite que guardiões (familiares/responsáveis) registrem observações sobre o assistido
- EGA-RN-002: A tabela evolucao_guardiao_assistidos exige que cada registro referencie um assistido e um guardião válidos
- EGA-RN-003: A tabela evolucao_guardiao_assistidos possui DELETE CASCADE no relacionamento com assistidos, removendo evoluções quando o assistido é excluído
- EGA-RN-004: A tabela evolucao_guardiao_assistidos utiliza o campo relatorio_enviado para controlar se a evolução foi compartilhada ou notificada aos interessados
- EGA-RN-005: A tabela evolucao_guardiao_assistidos suporta multi-tenancy permitindo isolar evoluções por unidade
- EGA-RN-006: A tabela evolucao_guardiao_assistidos facilita a comunicação entre familiares e equipe de cuidados
- EGA-RN-007: A tabela evolucao_guardiao_assistidos permite múltiplas evoluções para o mesmo assistido ao longo do tempo
- EGA-RN-008: A tabela evolucao_guardiao_assistidos é fundamental para manter familiares informados e engajados no cuidado do assistido
