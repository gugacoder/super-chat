---
entity: historico_proposta_servicos
type:
  - entity
  - entidade
table_name: historico_proposta_servicos
related_to:
  - propostas
  - servicos
  - historico_propostas
domain: comercial
tags:
  - auditoria
  - historico
  - propostas
  - servicos
  - rastreamento
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table historico_proposta_servicos

## Descrição Semântica

- HPS-DS-001: Definição de Tabela: A tabela historico_proposta_servicos tem os campos id, proposta_id, servico_id, historico_proposta_id, tipo_alteracao, dados_anteriores, dados_novos, created_at, updated_at
- HPS-DS-002: Definição de Tabela: A tabela historico_proposta_servicos é responsável por armazenar histórico de alterações nos serviços vinculados a propostas comerciais
- HPS-DS-003: Definição de Tabela: A tabela historico_proposta_servicos possui chave primária UUID representada pelo campo id
- HPS-DS-004: Definição de Tabela: A tabela historico_proposta_servicos armazena dados sobre proposta, serviço específico, entrada de histórico principal, tipo de alteração e snapshots em JSON
- HPS-DS-005: Definição de Tabela: A tabela historico_proposta_servicos possui controles de auditoria via campos created_at e updated_at
- HPS-DS-006: Definição de Tabela: A tabela historico_proposta_servicos garante unicidade através do campo id (chave primária)
- HPS-DS-007: Definição de Tabela: A tabela historico_proposta_servicos não possui suporte a multi-tenancy explícito mas herda através da proposta relacionada
- HPS-DS-008: Definição de Tabela: A tabela historico_proposta_servicos é uma tabela de detalhe vinculada ao histórico principal através de historico_proposta_id
- HPS-DS-009: Definição de Tabela: A tabela historico_proposta_servicos possui cascade delete para todas as chaves estrangeiras garantindo integridade referencial
- HPS-DS-010: Definição de Tabela: A tabela historico_proposta_servicos registra alterações específicas em cada serviço de uma proposta separadamente
- HPS-DS-011: Definição de Tabela: A tabela historico_proposta_servicos está sempre vinculada a uma entrada na tabela historico_propostas através de historico_proposta_id
- HPS-DS-012: Definição de Tabela: A tabela historico_proposta_servicos permite rastreamento granular de mudanças em itens individuais da proposta
- HPS-DS-013: Definição de Tabela: A tabela historico_proposta_servicos armazena snapshots completos em JSON permitindo reconstrução de estados anteriores
- HPS-DS-014: Definição de Tabela: A tabela historico_proposta_servicos diferencia tipos de alteração facilitando análise de padrões de modificação
- HPS-DS-015: Definição de Tabela: A tabela historico_proposta_servicos é fundamental para auditoria comercial e compliance em processos de cotação
- HPS-DS-016: Definição de Tabela: A tabela historico_proposta_servicos permite análise de evolução de propostas comerciais ao longo do tempo

## Sinônimos

- HPS-SN-001: Definição de Sinônimos: A tabela historico_proposta_servicos é sinônimo de: histórico de proposta de serviço, históricos de propostas de serviços, log de alterações de serviços, auditoria de itens de proposta, histórico de serviços contratados
- HPS-SN-002: Definição de Sinônimos: O campo proposta_id da tabela historico_proposta_servicos é sinônimo de: ID da proposta comercial, orçamento, cotação
- HPS-SN-003: Definição de Sinônimos: O campo servico_id da tabela historico_proposta_servicos é sinônimo de: ID do serviço, item da proposta, produto contratado
- HPS-SN-004: Definição de Sinônimos: O campo historico_proposta_id da tabela historico_proposta_servicos é sinônimo de: ID do histórico principal, entrada de auditoria da proposta
- HPS-SN-005: Definição de Sinônimos: O campo tipo_alteracao da tabela historico_proposta_servicos é sinônimo de: tipo de mudança, operação realizada, categoria de alteração
- HPS-SN-006: Definição de Sinônimos: O campo dados_anteriores da tabela historico_proposta_servicos é sinônimo de: estado anterior do serviço, valores antigos
- HPS-SN-007: Definição de Sinônimos: O campo dados_novos da tabela historico_proposta_servicos é sinônimo de: estado novo do serviço, valores atualizados

## Campos

### Identificação
- HPS-CP-ID-001: Definição de Campo: O campo id da tabela historico_proposta_servicos é a chave primária do tipo char(36) UUID que identifica unicamente cada entrada de histórico de serviço
- HPS-CP-ID-002: Definição de Campo: O campo proposta_id da tabela historico_proposta_servicos é chave estrangeira char(36) UUID obrigatória que referencia a proposta em propostas(id)
- HPS-CP-ID-003: Definição de Campo: O campo servico_id da tabela historico_proposta_servicos é chave estrangeira char(36) UUID obrigatória que referencia o serviço em servicos(id)
- HPS-CP-ID-004: Definição de Campo: O campo historico_proposta_id da tabela historico_proposta_servicos é chave estrangeira char(36) UUID obrigatória que referencia o histórico principal em historico_propostas(id)

### Outros
- HPS-CP-OT-001: Definição de Campo: O campo tipo_alteracao da tabela historico_proposta_servicos é varchar(191) obrigatório que categoriza o tipo de modificação realizada no serviço
- HPS-CP-OT-002: Definição de Campo: O campo dados_anteriores da tabela historico_proposta_servicos é json opcional que armazena snapshot do estado anterior do serviço
- HPS-CP-OT-003: Definição de Campo: O campo dados_novos da tabela historico_proposta_servicos é json opcional que armazena snapshot do estado novo do serviço

### Sistema
- HPS-CP-SY-001: Definição de Campo: O campo created_at da tabela historico_proposta_servicos é timestamp opcional que registra a data e hora da alteração do serviço
- HPS-CP-SY-002: Definição de Campo: O campo updated_at da tabela historico_proposta_servicos é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- HPS-RL-001: Definição de Relacionamento: A tabela historico_proposta_servicos se relaciona com a tabela propostas através do campo proposta_id com ON DELETE CASCADE
- HPS-RL-002: Definição de Relacionamento: A tabela historico_proposta_servicos se relaciona com a tabela servicos através do campo servico_id com ON DELETE CASCADE
- HPS-RL-003: Definição de Relacionamento: A tabela historico_proposta_servicos se relaciona com a tabela historico_propostas através do campo historico_proposta_id com ON DELETE CASCADE
- HPS-RL-004: Definição de Relacionamento: A tabela historico_proposta_servicos possui índice historico_proposta_servicos_proposta_id_foreign para otimizar consultas por proposta
- HPS-RL-005: Definição de Relacionamento: A tabela historico_proposta_servicos possui índice historico_proposta_servicos_servico_id_foreign para otimizar consultas por serviço
- HPS-RL-006: Definição de Relacionamento: A tabela historico_proposta_servicos possui índice historico_proposta_servicos_historico_proposta_id_foreign para otimizar consultas por histórico

## Valores possíveis

- HPS-VP-001: Definição de Valores Possível: O campo tipo_alteracao da tabela historico_proposta_servicos pode ter valores como: "adicao", "remocao", "edicao_valor", "edicao_quantidade", "edicao_desconto", ou outras operações específicas
- HPS-VP-002: Definição de Valores Possível: O campo dados_anteriores da tabela historico_proposta_servicos pode conter objeto JSON com campos do serviço como: valor, quantidade, desconto, observacoes, etc
- HPS-VP-003: Definição de Valores Possível: O campo dados_novos da tabela historico_proposta_servicos pode conter objeto JSON com os mesmos campos atualizados após a modificação
- HPS-VP-004: Definição de Valores Possível: Campos JSON da tabela historico_proposta_servicos podem incluir informações como: preco_unitario, quantidade, desconto_percentual, valor_total, observacoes
