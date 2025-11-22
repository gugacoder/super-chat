---
entity: interval_configs
type:
  - entity
  - entidade
domain: operacional
table_name: interval_configs
related_to:
  - alimentacaos
tags:
  - configuracao
  - intervalo
  - horario
  - refeicao
  - periodo
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table interval_configs

## Descrição Semântica

- ITC-DS-001: Definição de Tabela: A tabela interval_configs é responsável por armazenar as configurações de intervalos de horários para diferentes períodos do dia
- ITC-DS-003: Definição de Tabela: A tabela interval_configs possui chave primária UUID representada pelo campo id
- ITC-DS-004: Definição de Tabela: A tabela interval_configs armazena dados sobre intervalos de refeições e períodos com horários de início e fim
- ITC-DS-005: Definição de Tabela: A tabela interval_configs possui controles de auditoria via campos created_at e updated_at
- ITC-DS-006: Definição de Tabela: A tabela interval_configs garante unicidade através do campo id (chave primária)
- ITC-DS-007: Definição de Tabela: A tabela interval_configs funciona como tabela de configuração do sistema para definir períodos do dia
- ITC-DS-008: Definição de Tabela: A tabela interval_configs permite definir horários padrão para café da manhã, almoço, café da tarde, janta e período noturno
- ITC-DS-009: Definição de Tabela: A tabela interval_configs é utilizada para organização de rotinas e controle de horários de refeições
- ITC-DS-010: Definição de Tabela: A tabela interval_configs padroniza cinco períodos principais do dia para gestão de rotinas de cuidados

- ITC-DS-011: Definição de Tabela: A tabela interval_configs exige que cada intervalo tenha horário de início e fim definidos
- ITC-DS-012: Definição de Tabela: A tabela interval_configs requer que start seja anterior a end para garantir intervalos válidos
- ITC-DS-013: Definição de Tabela: A tabela interval_configs funciona como tabela de configuração do sistema
- ITC-DS-014: Definição de Tabela: A tabela interval_configs permite definir horários padrão que podem ser utilizados em diferentes contextos do sistema
- ITC-DS-015: Definição de Tabela: A tabela interval_configs é essencial para organização de rotinas e controle de horários de atividades
- ITC-DS-015: Definição de Tabela: A tabela interval_configs deve ter exatamente um registro para cada valor do enum interval totalizando 5 registros
- ITC-DS-016: Definição de Tabela: A tabela interval_configs permite flexibilidade na definição de horários conforme necessidades da organização
- ITC-DS-017: Definição de Tabela: A tabela interval_configs é utilizada para padronizar horários de refeições e períodos em todo o sistema

## Sinônimos

- ITC-SN-001: Definição de Sinônimos: A tabela interval_configs é sinônimo de: configuração de intervalo, configurações de intervalos, horários de refeições, períodos do dia, configuração de turnos
- ITC-SN-002: Definição de Sinônimos: O campo interval da tabela interval_configs é sinônimo de: tipo de intervalo, período, refeição, turno
- ITC-SN-003: Definição de Sinônimos: O campo start da tabela interval_configs é sinônimo de: hora inicial, início do período, abertura do intervalo
- ITC-SN-004: Definição de Sinônimos: O campo end da tabela interval_configs é sinônimo de: hora final, término do período, fechamento do intervalo

## Campos

### Identificação
- ITC-CP-ID-001: O campo id da tabela interval_configs é a chave primária do tipo char(36) UUID que identifica unicamente cada configuração de intervalo

### Configuração
- ITC-CP-CF-001: O campo interval da tabela interval_configs é enum obrigatório com valores cafe_manha, almoco, cafe_tarde, janta, noturno que define o tipo de intervalo ou período
- ITC-CP-CF-002: O campo start da tabela interval_configs é time obrigatório que define o horário de início do intervalo
- ITC-CP-CF-003: O campo end da tabela interval_configs é time obrigatório que define o horário de término do intervalo

### Sistema
- ITC-CP-SY-001: O campo created_at da tabela interval_configs é timestamp opcional que registra a data e hora de criação do registro
- ITC-CP-SY-002: O campo updated_at da tabela interval_configs é timestamp opcional que registra a data e hora da última atualização

## Relacionamentos

- ITC-RL-001: Definição de Relacionamento: A tabela interval_configs pode ser referenciada por a tabela alimentacaos para controle de horários de refeições
- ITC-RL-002: Definição de Relacionamento: A tabela interval_configs pode ser utilizada por módulos de rotina e agendamento de atividades
- ITC-RL-003: Definição de Relacionamento: A tabela interval_configs funciona como tabela de referência para definição de períodos do dia

## Valores possíveis

- ITC-VP-001: Definição de Valores Possível: O campo interval da tabela interval_configs pode ter os valores: cafe_manha (café da manhã), almoco (almoço), cafe_tarde (café da tarde), janta (jantar), noturno (período noturno)
- ITC-VP-002: Definição de Valores Possível: A tabela interval_configs exige que o campo start tenha valor anterior ao campo end para definir um intervalo válido
- ITC-VP-003: Definição de Valores Possível: O campo interval da tabela interval_configs possui exatamente 5 valores possíveis cobrindo os principais períodos do dia


