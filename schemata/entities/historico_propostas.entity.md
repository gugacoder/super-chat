---
entity: historico_propostas
type:
  - entity
  - entidade
domain: comercial
table_name: historico_propostas
related_to:
  - propostas
  - users
  - historico_proposta_servicos
tags:
  - auditoria
  - historico
  - propostas
  - rastreamento
  - vendas
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table historico_propostas

## Descrição Semântica

- HPR-DS-001: Definição de Tabela: A tabela historico_propostas é responsável por armazenar histórico de alterações em propostas comerciais
- HPR-DS-003: Definição de Tabela: A tabela historico_propostas possui chave primária UUID representada pelo campo id
- HPR-DS-004: Definição de Tabela: A tabela historico_propostas armazena dados sobre proposta modificada, usuário responsável, tipo de alteração e snapshots completos em JSON
- HPR-DS-005: Definição de Tabela: A tabela historico_propostas possui controles de auditoria via campos created_at e updated_at
- HPR-DS-006: Definição de Tabela: A tabela historico_propostas garante unicidade através do campo id (chave primária)
- HPR-DS-007: Definição de Tabela: A tabela historico_propostas não possui suporte a multi-tenancy explícito mas herda através da proposta relacionada
- HPR-DS-008: Definição de Tabela: A tabela historico_propostas é a tabela principal de auditoria sendo referenciada por a tabela historico_proposta_servicos para detalhamento
- HPR-DS-009: Definição de Tabela: A tabela historico_propostas preserva histórico mesmo após exclusão da proposta através de SET NULL

- HPR-DS-010: Definição de Tabela: A tabela historico_propostas registra automaticamente toda alteração feita em propostas comerciais para auditoria completa
- HPR-DS-011: Definição de Tabela: A tabela historico_propostas preserva snapshots completos em JSON permitindo reconstrução exata de qualquer versão anterior da proposta
- HPR-DS-012: Definição de Tabela: A tabela historico_propostas identifica o usuário responsável por cada alteração através do campo user_id obrigatório
- HPR-DS-013: Definição de Tabela: A tabela historico_propostas mantém histórico mesmo após exclusão da proposta através de SET NULL
- HPR-DS-014: Definição de Tabela: A tabela historico_propostas categoriza alterações através do campo tipo_alteracao facilitando análise de padrões comerciais
- HPR-DS-015: Definição de Tabela: A tabela historico_propostas permite comparação de estados da proposta através dos campos dados_anteriores e dados_novos
- HPR-DS-015: Definição de Tabela: A tabela historico_propostas serve como entrada principal sendo detalhada por historico_proposta_servicos para mudanças granulares
- HPR-DS-016: Definição de Tabela: A tabela historico_propostas é fundamental para compliance comercial, auditoria de vendas e análise de negociações
- HPR-DS-017: Definição de Tabela: A tabela historico_propostas registra timestamp exato de cada alteração permitindo análise temporal do processo de vendas

## Sinônimos

- HPR-SN-001: Definição de Sinônimos: A tabela historico_propostas é sinônimo de: histórico de proposta, históricos de propostas, log de alterações de propostas, auditoria comercial, histórico de orçamentos, trilha de cotações
- HPR-SN-002: Definição de Sinônimos: O campo proposta_id da tabela historico_propostas é sinônimo de: ID da proposta, orçamento, cotação comercial
- HPR-SN-003: Definição de Sinônimos: O campo user_id da tabela historico_propostas é sinônimo de: usuário modificador, vendedor, quem alterou, responsável pela mudança
- HPR-SN-004: Definição de Sinônimos: O campo tipo_alteracao da tabela historico_propostas é sinônimo de: tipo de mudança, operação realizada, categoria de modificação
- HPR-SN-005: Definição de Sinônimos: O campo dados_anteriores da tabela historico_propostas é sinônimo de: estado anterior da proposta, valores antigos, snapshot before
- HPR-SN-006: Definição de Sinônimos: O campo dados_novos da tabela historico_propostas é sinônimo de: estado novo da proposta, valores atualizados, snapshot after

## Campos

### Identificação
- HPR-CP-ID-001: O campo id da tabela historico_propostas é a chave primária do tipo char(36) UUID que identifica unicamente cada entrada de histórico
- HPR-CP-ID-002: O campo proposta_id da tabela historico_propostas é chave estrangeira char(36) UUID opcional que referencia a proposta em propostas(id)
- HPR-CP-ID-003: O campo user_id da tabela historico_propostas é chave estrangeira char(36) UUID obrigatória que referencia o usuário que fez a alteração em users(id)

### Outros
- HPR-CP-OT-001: O campo tipo_alteracao da tabela historico_propostas é varchar(191) obrigatório que categoriza o tipo de modificação realizada
- HPR-CP-OT-002: O campo dados_anteriores da tabela historico_propostas é json opcional que armazena snapshot completo do estado antes da alteração
- HPR-CP-OT-003: O campo dados_novos da tabela historico_propostas é json opcional que armazena snapshot completo do estado após a alteração

### Sistema
- HPR-CP-SY-001: O campo created_at da tabela historico_propostas é timestamp opcional que registra a data e hora exata da alteração
- HPR-CP-SY-002: O campo updated_at da tabela historico_propostas é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- HPR-RL-001: Definição de Relacionamento: A tabela historico_propostas se relaciona com a tabela propostas através do campo proposta_id com ON DELETE SET NULL preservando histórico
- HPR-RL-002: Definição de Relacionamento: A tabela historico_propostas se relaciona com a tabela users através do campo user_id identificando quem realizou a alteração
- HPR-RL-003: Definição de Relacionamento: A tabela historico_propostas é referenciada por a tabela historico_proposta_servicos para detalhamento de alterações em serviços específicos
- HPR-RL-004: Definição de Relacionamento: A tabela historico_propostas possui índice historico_propostas_proposta_id_foreign para otimizar consultas por proposta
- HPR-RL-005: Definição de Relacionamento: A tabela historico_propostas possui índice historico_propostas_user_id_foreign para otimizar consultas por usuário

## Valores possíveis

- HPR-VP-001: Definição de Valores Possível: O campo tipo_alteracao da tabela historico_propostas pode ter valores como: criacao, edicao, aprovacao, rejeicao, cancelamento, envio, revisao ou outras operações
- HPR-VP-002: Definição de Valores Possível: O campo dados_anteriores da tabela historico_propostas pode conter objeto JSON com estrutura completa da proposta incluindo cliente, valor_total, desconto, prazo, status
- HPR-VP-003: Definição de Valores Possível: O campo dados_novos da tabela historico_propostas pode conter objeto JSON com estrutura completa da proposta após alteração com todos os campos modificados
- HPR-VP-004: Definição de Valores Possível: O campo proposta_id da tabela historico_propostas pode ser NULL quando a proposta original foi excluída mas o histórico é preservado


