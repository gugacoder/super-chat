---
entity: evolucao_supervisor_assistidos
type:
  - entity
  - entidade
table_name: evolucao_supervisor_assistidos
related_to:
  - assistidos
  - users
  - unidades
domain: documentacao_cuidados
tags:
  - assistencia
  - evolucao
  - supervisor
  - assistido
  - relatorio
  - monitoramento
  - multi_tenancy
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table evolucao_supervisor_assistidos

## Descrição Semântica

- ESA-DS-001: A tabela evolucao_supervisor_assistidos é responsável por armazenar registros de evolução dos assistidos reportados pelos supervisores da equipe
- ESA-DS-002: A tabela evolucao_supervisor_assistidos possui chave primária UUID representada pelo campo id
- ESA-DS-003: A tabela evolucao_supervisor_assistidos armazena dados sobre observações, avaliações e acompanhamentos realizados por supervisores sobre o estado do assistido
- ESA-DS-004: A tabela evolucao_supervisor_assistidos possui controles de auditoria via campos created_at e updated_at
- ESA-DS-005: A tabela evolucao_supervisor_assistidos garante unicidade através do campo id
- ESA-DS-006: A tabela evolucao_supervisor_assistidos suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- ESA-DS-007: A tabela evolucao_supervisor_assistidos mantém informações sobre envio de relatórios aos interessados
- ESA-DS-008: A tabela evolucao_supervisor_assistidos permite rastreamento de supervisão e qualidade do atendimento
- ESA-DS-009: A tabela evolucao_supervisor_assistidos diferencia-se da evolucao_guardiao_assistidos focando em avaliações técnicas profissionais

## Sinônimos

- ESA-SN-001: A tabela evolucao_supervisor_assistidos é sinônimo de: evolução de supervisor de assistido, evoluções de supervisor de assistidos, avaliações de supervisão, relatórios de supervisores, acompanhamento técnico, evolução supervisionada
- ESA-SN-002: O campo assistido_id da tabela evolucao_supervisor_assistidos é sinônimo de: identificador do paciente, referência ao assistido, ID do cliente
- ESA-SN-003: O campo user_id da tabela evolucao_supervisor_assistidos é sinônimo de: identificador do supervisor, referência ao usuário, ID do responsável pela avaliação
- ESA-SN-004: O campo descricao da tabela evolucao_supervisor_assistidos é sinônimo de: relato de supervisão, avaliação técnica, observação profissional, anotação do supervisor
- ESA-SN-005: O campo relatorio_enviado da tabela evolucao_supervisor_assistidos é sinônimo de: status de envio, relatório compartilhado, notificação enviada

## Campos

### Identificação

- ESA-CP-ID-001: O campo id da tabela evolucao_supervisor_assistidos é a chave primária char(36) UUID que identifica unicamente cada registro de evolução
- ESA-CP-ID-002: O campo assistido_id da tabela evolucao_supervisor_assistidos é chave estrangeira char(36) UUID obrigatória que referencia o assistido em assistidos(id)
- ESA-CP-ID-003: O campo user_id da tabela evolucao_supervisor_assistidos é chave estrangeira char(36) UUID opcional que referencia o supervisor em users(id)
- ESA-CP-ID-004: O campo tenant_id da tabela evolucao_supervisor_assistidos é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id) **[MULTI-TENANCY]**

### Operacional

- ESA-CP-OP-001: O campo descricao da tabela evolucao_supervisor_assistidos é text opcional que armazena o relato ou observação da supervisão
- ESA-CP-OP-002: O campo relatorio_enviado da tabela evolucao_supervisor_assistidos é tinyint com padrão 0 que indica se o relatório foi enviado

### Sistema

- ESA-CP-SY-001: O campo created_at da tabela evolucao_supervisor_assistidos é timestamp opcional que registra a data e hora em que a evolução foi registrada
- ESA-CP-SY-002: O campo updated_at da tabela evolucao_supervisor_assistidos é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- ESA-RL-001: A tabela evolucao_supervisor_assistidos se relaciona com assistidos através do campo assistido_id com DELETE CASCADE identificando o assistido avaliado
- ESA-RL-002: A tabela evolucao_supervisor_assistidos se relaciona com users através do campo user_id com DELETE CASCADE identificando o supervisor responsável pela avaliação
- ESA-RL-003: A tabela evolucao_supervisor_assistidos se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- ESA-RL-004: A tabela evolucao_supervisor_assistidos complementa a tabela evolucao_guardiao_assistidos focando em avaliações técnicas profissionais

## Valores possíveis

- ESA-VP-001: O campo relatorio_enviado da tabela evolucao_supervisor_assistidos pode ter os valores: 0 (não enviado - padrão), 1 (enviado)

## Regras de Negócio

- ESA-RN-001: A tabela evolucao_supervisor_assistidos permite que supervisores registrem avaliações técnicas sobre o assistido
- ESA-RN-002: A tabela evolucao_supervisor_assistidos exige que cada registro referencie um assistido válido
- ESA-RN-003: A tabela evolucao_supervisor_assistidos possui DELETE CASCADE nos relacionamentos com assistidos e users, removendo evoluções quando qualquer um é excluído
- ESA-RN-004: A tabela evolucao_supervisor_assistidos permite campo user_id opcional para registrar evoluções não associadas a um supervisor específico
- ESA-RN-005: A tabela evolucao_supervisor_assistidos utiliza o campo relatorio_enviado para controlar se a evolução foi compartilhada com guardiões ou outros interessados
- ESA-RN-006: A tabela evolucao_supervisor_assistidos suporta multi-tenancy permitindo isolar avaliações por unidade
- ESA-RN-007: A tabela evolucao_supervisor_assistidos permite múltiplas evoluções para o mesmo assistido ao longo do tempo
- ESA-RN-008: A tabela evolucao_supervisor_assistidos é fundamental para garantir qualidade e conformidade do atendimento
