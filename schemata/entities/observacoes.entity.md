---
entity: observacoes
type:
  - entity
  - entidade
table_name: observacoes
related_to:
  - calendario_escalas
domain: gestao_escalas
tags:
  - observacoes
  - anotacoes
  - escalas
  - comentarios
  - workflow
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table observacoes

## Descrição Semântica

- OBS-DS-001: Definição de Tabela: A tabela observacoes tem os campos id, escala_id, observacao, created_at, updated_at
- OBS-DS-002: Definição de Tabela: A tabela observacoes é responsável por armazenar observações e anotações relacionadas a escalas de trabalho de cuidadores
- OBS-DS-003: Definição de Tabela: A tabela observacoes possui chave primária UUID representada pelo campo id
- OBS-DS-004: Definição de Tabela: A tabela observacoes armazena texto da observação e vinculação com escala específica
- OBS-DS-005: Definição de Tabela: A tabela observacoes possui controles de auditoria via campos created_at e updated_at
- OBS-DS-006: Definição de Tabela: A tabela observacoes garante unicidade através do campo id (chave primária)
- OBS-DS-007: Definição de Tabela: A tabela observacoes não possui campo tenant_id mas herda multi-tenancy através do relacionamento com calendario_escalas
- OBS-DS-008: Definição de Tabela: A tabela observacoes permite múltiplas observações por escala através de relacionamento N:1 com calendario_escalas
- OBS-DS-009: Definição de Tabela: A tabela observacoes facilita comunicação e documentação de eventos relacionados a escalas de trabalho
- OBS-DS-010: Definição de Tabela: A tabela observacoes permite registro de múltiplas anotações por escala de trabalho
- OBS-DS-011: Definição de Tabela: A tabela observacoes suporta multi-tenancy indireto através do relacionamento com calendario_escalas que possui tenant_id
- OBS-DS-012: Definição de Tabela: A tabela observacoes com 0 registros indica que a funcionalidade está implementada mas ainda não é utilizada na prática
- OBS-DS-013: Definição de Tabela: A tabela observacoes mantém rastreabilidade através de created_at permitindo identificar quando observação foi adicionada
- OBS-DS-014: Definição de Tabela: A tabela observacoes pode ser utilizada para registrar trocas de plantão, ausências, orientações especiais para cuidadores
- OBS-DS-015: Definição de Tabela: A tabela observacoes permite edição de observações através do campo updated_at que rastreia modificações
- OBS-DS-016: Definição de Tabela: A tabela observacoes está vinculada a calendario_escalas e será excluída em cascata se a escala for removida

## Sinônimos

- OBS-SN-001: Definição de Sinônimos: A tabela observacoes é sinônimo de: observação, observações, anotações de escala, comentários de plantão, notas sobre turno, registros de ocorrências
- OBS-SN-002: Definição de Sinônimos: O campo observacao da tabela observacoes é sinônimo de: comentário, nota, anotação, descrição, registro
- OBS-SN-003: Definição de Sinônimos: O campo escala_id da tabela observacoes é sinônimo de: plantão, turno, agendamento

## Campos

### Identificação
- OBS-CP-ID-001: Definição de Campo: O campo id da tabela observacoes é a chave primária do tipo char(36) UUID que identifica unicamente cada observação
- OBS-CP-ID-002: Definição de Campo: O campo escala_id da tabela observacoes é chave estrangeira char(36) UUID obrigatória que referencia a escala em calendario_escalas(id)

### Outros
- OBS-CP-OT-001: Definição de Campo: O campo observacao da tabela observacoes é varchar(255) obrigatório que armazena o texto da observação ou anotação sobre a escala

### Sistema
- OBS-CP-SY-001: Definição de Campo: O campo created_at da tabela observacoes é timestamp opcional que registra a data e hora de criação da observação
- OBS-CP-SY-002: Definição de Campo: O campo updated_at da tabela observacoes é timestamp opcional que registra a data e hora da última atualização da observação

## Relacionamentos

- OBS-RL-001: Definição de Relacionamento: A tabela observacoes se relaciona com calendario_escalas através do campo escala_id identificando a escala referenciada
- OBS-RL-002: Definição de Relacionamento: A tabela observacoes possui constraint observacoes_escala_id_foreign garantindo integridade referencial com calendario_escalas
- OBS-RL-003: Definição de Relacionamento: A tabela observacoes possui índice observacoes_escala_id_foreign para otimizar consultas de observações por escala
- OBS-RL-004: Definição de Relacionamento: A tabela observacoes possui relacionamento N:1 com calendario_escalas (uma escala pode ter múltiplas observações)

## Valores possíveis

- OBS-VP-001: Definição de Valores Possível: O campo observacao da tabela observacoes pode conter textos livres de até 255 caracteres com anotações sobre escalas
- OBS-VP-002: Definição de Valores Possível: O campo observacao da tabela observacoes pode incluir informações como: ausências, trocas de turno, ocorrências, orientações especiais
- OBS-VP-003: Definição de Valores Possível: O campo escala_id da tabela observacoes deve conter UUID válido de escala existente na tabela calendario_escalas
