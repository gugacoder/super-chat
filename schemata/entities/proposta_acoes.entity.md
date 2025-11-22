---
entity: proposta_acoes
type:
  - entity
  - entidade
table_name: proposta_acoes
related_to:
  - propostas
  - users
domain: comercial
tags:
  - propostas
  - acoes
  - workflow
  - tracking
  - vendas
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table proposta_acoes

## Descrição Semântica

- PAC-DS-001: A tabela proposta_acoes é responsável por registrar ações e interações realizadas em propostas comerciais
- PAC-DS-002: A tabela proposta_acoes possui chave primária UUID representada pelo campo id
- PAC-DS-003: A tabela proposta_acoes armazena dados sobre descrição da ação, proposta relacionada e usuário que executou a ação
- PAC-DS-004: A tabela proposta_acoes possui controles de auditoria via campos created_at e updated_at
- PAC-DS-005: A tabela proposta_acoes garante unicidade através do campo id
- PAC-DS-006: A tabela proposta_acoes não possui suporte a multi-tenancy explícito mas herda através da proposta
- PAC-DS-007: A tabela proposta_acoes possui cascade delete tanto para proposta quanto para usuário
- PAC-DS-008: A tabela proposta_acoes permite rastreamento cronológico de interações através do campo created_at

## Sinônimos

- PAC-SN-001: A tabela proposta_acoes é sinônimo de: ação de proposta, ações de proposta, log de ações comerciais, histórico de interações, timeline da proposta, atividades de venda
- PAC-SN-002: O campo acao da tabela proposta_acoes é sinônimo de: descrição da atividade, evento registrado, interação realizada
- PAC-SN-003: O campo proposta_id da tabela proposta_acoes é sinônimo de: orçamento, cotação, proposta comercial
- PAC-SN-004: O campo user_id da tabela proposta_acoes é sinônimo de: vendedor, usuário executor, responsável pela ação

## Campos

### Identificação

- PAC-CP-ID-001: O campo id da tabela proposta_acoes é a chave primária char(36) UUID que identifica unicamente cada ação registrada
- PAC-CP-ID-002: O campo proposta_id da tabela proposta_acoes é chave estrangeira char(36) UUID obrigatória que referencia a proposta em propostas(id)
- PAC-CP-ID-003: O campo user_id da tabela proposta_acoes é chave estrangeira char(36) UUID obrigatória que referencia o usuário executor em users(id)

### Operacional

- PAC-CP-OP-001: O campo acao da tabela proposta_acoes é varchar(256) obrigatório que armazena a descrição textual da ação realizada

### Sistema

- PAC-CP-SY-001: O campo created_at da tabela proposta_acoes é timestamp opcional que registra quando a ação foi executada
- PAC-CP-SY-002: O campo updated_at da tabela proposta_acoes é timestamp opcional que registra a última atualização

## Relacionamentos

- PAC-RL-001: A tabela proposta_acoes se relaciona com propostas através do campo proposta_id com ON DELETE CASCADE
- PAC-RL-002: A tabela proposta_acoes se relaciona com users através do campo user_id com ON DELETE CASCADE
- PAC-RL-003: A tabela proposta_acoes possui índice proposta_acoes_proposta_id_foreign para otimizar consultas por proposta
- PAC-RL-004: A tabela proposta_acoes possui índice proposta_acoes_user_id_foreign para otimizar consultas por usuário

## Valores possíveis

- PAC-VP-001: O campo acao da tabela proposta_acoes aceita até 256 caracteres para descrições como: "Email enviado ao cliente", "Ligação realizada", "Proposta apresentada", "Cliente solicitou alterações"

## Regras de Negócio

- PAC-RN-001: A tabela proposta_acoes registra cronologicamente todas as ações e interações relacionadas a propostas comerciais
- PAC-RN-002: A tabela proposta_acoes identifica o usuário responsável por cada ação através do campo user_id obrigatório
- PAC-RN-003: A tabela proposta_acoes permite descrições textuais livres de até 256 caracteres para flexibilidade no registro
- PAC-RN-004: A tabela proposta_acoes possui cascade delete garantindo exclusão automática ao remover proposta ou usuário
- PAC-RN-005: A tabela proposta_acoes utiliza created_at como timestamp da ação permitindo timeline cronológica
- PAC-RN-006: A tabela proposta_acoes complementa o sistema de histórico formal com registro de ações ad-hoc
- PAC-RN-007: A tabela proposta_acoes é útil para análise de processo de vendas e follow-up de propostas
