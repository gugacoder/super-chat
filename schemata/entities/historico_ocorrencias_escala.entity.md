---
entity: historico_ocorrencias_escala
type:
  - entity
  - entidade
table_name: historico_ocorrencias_escala
related_to:
  - ocorrencias_escala
  - users
domain: auditoria
tags:
  - auditoria
  - historico
  - ocorrencias
  - escalas
  - rastreamento
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table historico_ocorrencias_escala

## Descrição Semântica

- HOE-DS-001: Definição de Tabela: A tabela historico_ocorrencias_escala tem os campos id, ocorrencia_escala_id, user_id, tipo_alteracao, dados_anteriores, dados_novos, created_at, updated_at
- HOE-DS-002: Definição de Tabela: A tabela historico_ocorrencias_escala é responsável por armazenar histórico de alterações em ocorrências de escala de trabalho
- HOE-DS-003: Definição de Tabela: A tabela historico_ocorrencias_escala possui chave primária UUID representada pelo campo id
- HOE-DS-004: Definição de Tabela: A tabela historico_ocorrencias_escala armazena dados sobre tipo de alteração, estados anterior e novo em formato JSON, e usuário responsável pela modificação
- HOE-DS-005: Definição de Tabela: A tabela historico_ocorrencias_escala possui controles de auditoria via campos created_at e updated_at
- HOE-DS-006: Definição de Tabela: A tabela historico_ocorrencias_escala garante unicidade através do campo id (chave primária)
- HOE-DS-007: Definição de Tabela: A tabela historico_ocorrencias_escala não possui suporte a multi-tenancy explícito mas herda através da ocorrência relacionada
- HOE-DS-008: Definição de Tabela: A tabela historico_ocorrencias_escala utiliza campos JSON para armazenar snapshots completos dos dados antes e depois da alteração
- HOE-DS-009: Definição de Tabela: A tabela historico_ocorrencias_escala permite rastreabilidade completa de mudanças com SET NULL ao deletar ocorrência
- HOE-DS-010: Definição de Tabela: A tabela historico_ocorrencias_escala registra automaticamente toda alteração feita em ocorrências de escala para auditoria completa
- HOE-DS-011: Definição de Tabela: A tabela historico_ocorrencias_escala preserva snapshots completos em JSON permitindo reconstrução exata de qualquer estado anterior
- HOE-DS-012: Definição de Tabela: A tabela historico_ocorrencias_escala identifica o usuário responsável por cada alteração através do campo user_id obrigatório
- HOE-DS-013: Definição de Tabela: A tabela historico_ocorrencias_escala mantém histórico mesmo após exclusão da ocorrência através de SET NULL
- HOE-DS-014: Definição de Tabela: A tabela historico_ocorrencias_escala categoriza alterações através do campo tipo_alteracao facilitando análise de padrões
- HOE-DS-015: Definição de Tabela: A tabela historico_ocorrencias_escala é fundamental para compliance, auditoria e rastreabilidade de mudanças em escalas
- HOE-DS-016: Definição de Tabela: A tabela historico_ocorrencias_escala registra timestamp exato de cada alteração permitindo análise temporal de modificações

## Sinônimos

- HOE-SN-001: Definição de Sinônimos: A tabela historico_ocorrencias_escala é sinônimo de: histórico de ocorrência de escala, históricos de ocorrências de escalas, log de alterações de ocorrências, auditoria de escalas, histórico de modificações, trilha de auditoria
- HOE-SN-002: Definição de Sinônimos: O campo ocorrencia_escala_id da tabela historico_ocorrencias_escala é sinônimo de: ID da ocorrência, registro de escala, evento de escala
- HOE-SN-003: Definição de Sinônimos: O campo user_id da tabela historico_ocorrencias_escala é sinônimo de: usuário modificador, quem alterou, responsável pela mudança
- HOE-SN-004: Definição de Sinônimos: O campo tipo_alteracao da tabela historico_ocorrencias_escala é sinônimo de: tipo de mudança, categoria de alteração, operação realizada
- HOE-SN-005: Definição de Sinônimos: O campo dados_anteriores da tabela historico_ocorrencias_escala é sinônimo de: estado anterior, valores antigos, snapshot before
- HOE-SN-006: Definição de Sinônimos: O campo dados_novos da tabela historico_ocorrencias_escala é sinônimo de: estado novo, valores atualizados, snapshot after

## Campos

### Identificação
- HOE-CP-ID-001: Definição de Campo: O campo id da tabela historico_ocorrencias_escala é a chave primária do tipo char(36) UUID que identifica unicamente cada entrada de histórico
- HOE-CP-ID-002: Definição de Campo: O campo ocorrencia_escala_id da tabela historico_ocorrencias_escala é chave estrangeira char(36) UUID opcional que referencia a ocorrência em ocorrencias_escala(id)
- HOE-CP-ID-003: Definição de Campo: O campo user_id da tabela historico_ocorrencias_escala é chave estrangeira char(36) UUID obrigatória que referencia o usuário que fez a alteração em users(id)

### Outros
- HOE-CP-OT-001: Definição de Campo: O campo tipo_alteracao da tabela historico_ocorrencias_escala é varchar(191) obrigatório que categoriza o tipo de modificação realizada
- HOE-CP-OT-002: Definição de Campo: O campo dados_anteriores da tabela historico_ocorrencias_escala é json opcional que armazena snapshot completo do estado antes da alteração
- HOE-CP-OT-003: Definição de Campo: O campo dados_novos da tabela historico_ocorrencias_escala é json opcional que armazena snapshot completo do estado após a alteração

### Sistema
- HOE-CP-SY-001: Definição de Campo: O campo created_at da tabela historico_ocorrencias_escala é timestamp opcional que registra a data e hora exata da alteração
- HOE-CP-SY-002: Definição de Campo: O campo updated_at da tabela historico_ocorrencias_escala é timestamp opcional que registra a data e hora da última atualização do registro de histórico

## Relacionamentos

- HOE-RL-001: Definição de Relacionamento: A tabela historico_ocorrencias_escala se relaciona com a tabela ocorrencias_escala através do campo ocorrencia_escala_id com ON DELETE SET NULL preservando histórico
- HOE-RL-002: Definição de Relacionamento: A tabela historico_ocorrencias_escala se relaciona com a tabela users através do campo user_id identificando quem realizou a alteração
- HOE-RL-003: Definição de Relacionamento: A tabela historico_ocorrencias_escala possui índice historico_ocorrencias_escala_ocorrencia_escala_id_foreign para otimizar consultas por ocorrência
- HOE-RL-004: Definição de Relacionamento: A tabela historico_ocorrencias_escala possui índice historico_ocorrencias_escala_user_id_foreign para otimizar consultas por usuário

## Valores possíveis

- HOE-VP-001: Definição de Valores Possível: O campo tipo_alteracao da tabela historico_ocorrencias_escala pode ter valores como: "criacao", "edicao", "exclusao", "aprovacao", "rejeicao", "cancelamento", ou outras operações
- HOE-VP-002: Definição de Valores Possível: O campo dados_anteriores da tabela historico_ocorrencias_escala pode conter objeto JSON com estrutura completa da ocorrência antes da alteração incluindo todos os campos relevantes
- HOE-VP-003: Definição de Valores Possível: O campo dados_novos da tabela historico_ocorrencias_escala pode conter objeto JSON com estrutura completa da ocorrência após a alteração incluindo todos os campos modificados
- HOE-VP-004: Definição de Valores Possível: O campo ocorrencia_escala_id da tabela historico_ocorrencias_escala pode ser NULL quando a ocorrência original foi excluída mas o histórico é preservado
