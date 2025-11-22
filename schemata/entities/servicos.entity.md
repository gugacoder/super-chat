---
entity: servicos
type:
  - entity
  - entidade
table_name: servicos
related_to:
  - unidades
  - proposta_servicos
  - contratos
domain: comercial
tags:
  - servicos
  - catalogo
  - precificacao
  - agendamento
  - configuracao
  - multi_tenancy
  - soft_delete
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table servicos

## Descrição Semântica

- SRV-DS-001: A tabela servicos é responsável por armazenar catálogo de serviços de cuidadores oferecidos com configurações de horário, dias da semana e preços
- SRV-DS-002: A tabela servicos possui chave primária UUID representada pelo campo id
- SRV-DS-003: A tabela servicos armazena dados sobre nome do serviço, tipo de atendimento, períodos (diurno/noturno), dias da semana disponíveis, valores e status
- SRV-DS-004: A tabela servicos possui controles de auditoria via campos created_at, updated_at e deleted_at
- SRV-DS-005: A tabela servicos garante unicidade através do campo id (chave primária)
- SRV-DS-006: A tabela servicos suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- SRV-DS-007: A tabela servicos configura disponibilidade por dia da semana através de campos booleanos (segunda a domingo)
- SRV-DS-008: A tabela servicos implementa soft delete através do campo deleted_at **[SOFT-DELETE]**

## Sinônimos

- SRV-SN-001: A tabela servicos é sinônimo de: serviço, serviços, catálogo de serviços, pacotes de cuidado, planos de atendimento, modalidades de serviço
- SRV-SN-002: O campo nome da tabela servicos é sinônimo de: descrição do serviço, título do pacote, denominação
- SRV-SN-003: O campo atendimento da tabela servicos é sinônimo de: tipo de atendimento, modalidade, formato
- SRV-SN-004: O campo diurno da tabela servicos é sinônimo de: período dia, turno manhã/tarde, horário diurno
- SRV-SN-005: O campo noturno da tabela servicos é sinônimo de: período noite, turno noturno, horário noturno
- SRV-SN-006: O campo valor da tabela servicos é sinônimo de: preço, tarifa, custo do serviço

## Campos

### Identificação
- SRV-CP-ID-001: O campo id da tabela servicos é a chave primária do tipo char(36) UUID que identifica unicamente cada serviço
- SRV-CP-ID-002: O campo tenant_id da tabela servicos é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)
- SRV-CP-ID-003: O campo identificador da tabela servicos é varchar(30) opcional que armazena código ou identificador alternativo do serviço

### Financeiro
- SRV-CP-FN-001: O campo valor da tabela servicos é decimal(10,2) obrigatório que armazena o preço do serviço

### Operacional
- SRV-CP-OP-001: O campo nome da tabela servicos é varchar(150) obrigatório que armazena o nome ou descrição do serviço
- SRV-CP-OP-002: O campo atendimento da tabela servicos é varchar(2) obrigatório que identifica o tipo de atendimento
- SRV-CP-OP-003: O campo tempo da tabela servicos é int opcional que armazena duração ou carga horária do serviço
- SRV-CP-OP-004: O campo diurno da tabela servicos é tinyint obrigatório que indica se o serviço é oferecido no período diurno
- SRV-CP-OP-005: O campo noturno da tabela servicos é tinyint obrigatório que indica se o serviço é oferecido no período noturno
- SRV-CP-OP-006: O campo ativo da tabela servicos é tinyint obrigatório que indica se o serviço está disponível para contratação
- SRV-CP-OP-007: O campo dias_combinar da tabela servicos é tinyint obrigatório que indica se os dias da semana são flexíveis/negociáveis
- SRV-CP-OP-008: O campo feriados da tabela servicos é tinyint obrigatório que indica se o serviço está disponível em feriados
- SRV-CP-OP-009: O campo segunda da tabela servicos é tinyint obrigatório que indica disponibilidade às segundas-feiras
- SRV-CP-OP-010: O campo terca da tabela servicos é tinyint obrigatório que indica disponibilidade às terças-feiras
- SRV-CP-OP-011: O campo quarta da tabela servicos é tinyint obrigatório que indica disponibilidade às quartas-feiras
- SRV-CP-OP-012: O campo quinta da tabela servicos é tinyint obrigatório que indica disponibilidade às quintas-feiras
- SRV-CP-OP-013: O campo sexta da tabela servicos é tinyint obrigatório que indica disponibilidade às sextas-feiras
- SRV-CP-OP-014: O campo sabado da tabela servicos é tinyint obrigatório que indica disponibilidade aos sábados
- SRV-CP-OP-015: O campo domingo da tabela servicos é tinyint obrigatório que indica disponibilidade aos domingos
- SRV-CP-OP-016: O campo horas_semanais_44 da tabela servicos é tinyint obrigatório que indica se o serviço segue regime de 44 horas semanais
- SRV-CP-OP-017: O campo vezes_semana da tabela servicos é varchar(3) opcional que indica quantidade de vezes por semana do serviço

### Sistema
- SRV-CP-SY-001: O campo tenant_id da tabela servicos é a referência à unidade para isolamento multi-tenant
- SRV-CP-SY-002: O campo created_at da tabela servicos é timestamp opcional que registra a data e hora de criação do registro
- SRV-CP-SY-003: O campo updated_at da tabela servicos é timestamp opcional que registra a data e hora da última atualização do registro
- SRV-CP-SY-004: O campo deleted_at da tabela servicos é timestamp opcional que registra a data e hora de exclusão lógica (soft delete)

## Relacionamentos

- SRV-RL-001: A tabela servicos se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- SRV-RL-002: A tabela servicos possui constraint servicos_tenant_id_foreign garantindo integridade referencial com unidades
- SRV-RL-003: A tabela servicos possui índice servicos_tenant_id_foreign para otimizar consultas por unidade
- SRV-RL-004: A tabela servicos é referenciada por proposta_servicos para composição de propostas comerciais
- SRV-RL-005: A tabela servicos é referenciada por contratos para definição de serviços contratados

## Valores possíveis

- SRV-VP-001: O campo atendimento pode ter valores como: "12" (12 horas), "24" (24 horas), "H" (horário), "D" (diária)
- SRV-VP-002: O campo tempo pode conter valores em horas como: 12, 24, 44, 6, 8
- SRV-VP-003: O campo diurno pode ter os valores: 1 (disponível no período diurno), 0 (não disponível)
- SRV-VP-004: O campo noturno pode ter os valores: 1 (disponível no período noturno), 0 (não disponível)
- SRV-VP-005: O campo ativo pode ter os valores: 1 (serviço ativo e disponível), 0 (serviço inativo)
- SRV-VP-006: Os campos de dias da semana (segunda a domingo) podem ter valores: 1 (disponível), 0 (não disponível)
- SRV-VP-007: O campo feriados pode ter os valores: 1 (disponível em feriados), 0 (não disponível em feriados)
- SRV-VP-008: O campo horas_semanais_44 pode ter os valores: 1 (regime 44h), 0 (outro regime)
- SRV-VP-009: O campo vezes_semana pode ter valores como: "1", "2", "3", "5", "7"

## Regras de Negócio

- SRV-RN-001: A tabela servicos permite configuração flexível de catálogo de serviços por unidade através de multi-tenancy
- SRV-RN-002: A tabela servicos configura disponibilidade granular por dia da semana através de campos booleanos individuais
- SRV-RN-003: A tabela servicos diferencia serviços por período (diurno/noturno) permitindo precificação adequada
- SRV-RN-004: A tabela servicos com 879 registros indica variedade de pacotes e modalidades de serviço disponíveis
- SRV-RN-005: A tabela servicos implementa soft delete permitindo inativação de serviços sem perda de histórico
- SRV-RN-006: A tabela servicos permite serviços com dias flexíveis através do campo dias_combinar
- SRV-RN-007: A tabela servicos suporta diferentes regimes de trabalho através do campo horas_semanais_44
- SRV-RN-008: A tabela servicos permite configuração de disponibilidade em feriados para serviços especiais
- SRV-RN-009: A tabela servicos é utilizada na composição de propostas comerciais e contratos de prestação de serviço
- SRV-RN-010: A tabela servicos permite identificadores alternativos através do campo identificador para integração com sistemas legados
- SRV-RN-011: A tabela servicos deve ter ao menos um período ativo (diurno ou noturno) para ser válido
- SRV-RN-012: A tabela servicos pode combinar múltiplos dias da semana para criar pacotes personalizados
