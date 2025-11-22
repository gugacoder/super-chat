---
entity: feriados
type:
  - entity
  - entidade
table_name: feriados
related_to:
  - unidades
  - calendario_escalas
  - ferias
domain: operacional
tags:
  - calendario
  - feriados
  - escalas
  - configuracao
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table feriados

## Descrição Semântica

- FER-DS-001: A tabela feriados é responsável por armazenar cadastro de feriados nacionais, estaduais e municipais que afetam operações e escalas de trabalho
- FER-DS-002: A tabela feriados possui chave primária UUID representada pelo campo id
- FER-DS-003: A tabela feriados armazena dia, mês, descrição e tipo de feriado para cada unidade operacional
- FER-DS-004: A tabela feriados possui controles de auditoria via campos created_at e updated_at
- FER-DS-005: A tabela feriados garante unicidade através do campo id
- FER-DS-006: A tabela feriados suporta multi-tenancy através do campo tenant_id permitindo configuração específica de feriados por unidade **[MULTI-TENANCY]**
- FER-DS-007: A tabela feriados utiliza estrutura dia/mês (sem ano) para feriados fixos que se repetem anualmente
- FER-DS-008: A tabela feriados classifica feriados em três tipos: nacional (todo Brasil), estadual (específico de UF) e municipal (específico de cidade)

## Sinônimos

- FER-SN-001: A tabela feriados é sinônimo de: feriado, dias não úteis, calendário de feriados, datas comemorativas, folgas obrigatórias
- FER-SN-002: O campo dia da tabela feriados é sinônimo de: dia do mês, data do feriado
- FER-SN-003: O campo mes da tabela feriados é sinônimo de: mês do ano, período do feriado
- FER-SN-004: O campo descricao da tabela feriados é sinônimo de: nome do feriado, denominação, título da data comemorativa
- FER-SN-005: O campo tipo da tabela feriados é sinônimo de: abrangência do feriado, categoria, escopo territorial

## Campos

### Identificação

- FER-CP-ID-001: O campo id da tabela feriados é a chave primária char(36) UUID que identifica unicamente cada feriado cadastrado
- FER-CP-ID-002: O campo tenant_id da tabela feriados é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id) **[MULTI-TENANCY]**

### Operacional

- FER-CP-OP-001: O campo dia da tabela feriados é int obrigatório que armazena o dia do mês do feriado (1-31)
- FER-CP-OP-002: O campo mes da tabela feriados é int obrigatório que armazena o mês do ano do feriado (1-12)
- FER-CP-OP-003: O campo descricao da tabela feriados é varchar(191) obrigatório que armazena o nome ou descrição do feriado
- FER-CP-OP-004: O campo tipo da tabela feriados é enum obrigatório que classifica o feriado em 'nacional', 'estadual' ou 'municipal'

### Sistema

- FER-CP-SY-001: O campo tenant_id da tabela feriados é a referência à unidade para isolamento multi-tenant
- FER-CP-SY-002: O campo created_at da tabela feriados é timestamp opcional que registra a data e hora de criação do registro
- FER-CP-SY-003: O campo updated_at da tabela feriados é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- FER-RL-001: A tabela feriados se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- FER-RL-002: A tabela feriados possui constraint feriados_tenant_id_foreign garantindo integridade referencial com unidades
- FER-RL-003: A tabela feriados possui índice feriados_tenant_id_foreign para otimizar consultas de feriados por unidade
- FER-RL-004: A tabela feriados é utilizada por calendario_escalas para identificar dias que requerem escala especial ou adicional trabalhista
- FER-RL-005: A tabela feriados relaciona-se conceitualmente com ferias para evitar agendamento de férias em períodos de feriados

## Valores possíveis

- FER-VP-001: O campo dia da tabela feriados pode ter valores de 1 a 31 representando o dia do mês
- FER-VP-002: O campo mes da tabela feriados pode ter valores de 1 a 12 representando o mês do ano (1=Janeiro, 12=Dezembro)
- FER-VP-003: O campo tipo da tabela feriados pode ter os valores: 'nacional' (feriado em todo Brasil), 'estadual' (feriado em estado específico), 'municipal' (feriado em cidade específica)
- FER-VP-004: O campo descricao da tabela feriados pode conter valores como: "Ano Novo", "Carnaval", "Tiradentes", "Dia do Trabalho", "Corpus Christi", "Independência", "Nossa Senhora Aparecida", "Finados", "Proclamação da República", "Natal"

## Regras de Negócio

- FER-RN-001: A tabela feriados permite configuração específica de calendário de feriados por unidade através de multi-tenancy
- FER-RN-002: A tabela feriados armazena apenas dia e mês para feriados fixos que se repetem anualmente na mesma data
- FER-RN-003: A tabela feriados classifica feriados por abrangência territorial permitindo diferenciação entre nacional, estadual e municipal
- FER-RN-004: A tabela feriados é utilizada em cálculos de escala de trabalho para identificar dias que podem requerer pagamento de adicional trabalhista
- FER-RN-005: A tabela feriados permite que unidades em diferentes estados/municípios mantenham calendários específicos com feriados locais
- FER-RN-006: A tabela feriados não armazena feriados móveis (como Páscoa, Carnaval) que variam de ano para ano baseados em cálculo
- FER-RN-007: A tabela feriados é essencial para gestão de escalas de cuidadores garantindo conformidade com legislação trabalhista sobre trabalho em feriados
- FER-RN-008: A tabela feriados é fundamental para bloqueio automático de agendamentos ou alerta de necessidade de escala especial
