---
entity: demissoes
type:
  - entity
  - entidade
domain: recursos_humanos
table_name: demissoes
related_to:
  - funcionarios
  - unidades
  - users
tags:
  - demissoes
  - desligamentos
  - recursos_humanos
  - gestao_pessoal
  - rescisoes
  - turnover
  - funcionarios
  - auditoria_rh
  - multi_tenancy
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table demissoes

## Descrição Semântica

- DEM-DS-001: A tabela demissoes é responsável por armazenar registros de demissões e desligamentos de funcionários
- DEM-DS-002: A tabela demissoes possui chave primária UUID representada pelo campo id
- DEM-DS-003: A tabela demissoes armazena dados sobre data do desligamento, motivo categorizado, observações adicionais e usuário responsável pelo registro
- DEM-DS-004: A tabela demissoes possui controles de auditoria via campos created_at e updated_at
- DEM-DS-005: A tabela demissoes garante unicidade através do campo id (chave primária)
- DEM-DS-006: A tabela demissoes suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- DEM-DS-007: A tabela demissoes registra o usuário do sistema que efetuou o registro de demissão permitindo rastreabilidade
- DEM-DS-008: A tabela demissoes mantém relacionamento com cascade delete para o usuário registrador

## Sinônimos

- DEM-SN-001: A tabela demissoes é sinônimo de: desligamentos, rescisões contratuais, términos de contrato, saídas de funcionários
- DEM-SN-002: O campo funcionario_id da tabela demissoes é sinônimo de: empregado demitido, colaborador desligado, ex-funcionário
- DEM-SN-003: O campo data da tabela demissoes é sinônimo de: data de desligamento, data de rescisão, último dia de trabalho
- DEM-SN-004: O campo motivo da tabela demissoes é sinônimo de: razão da demissão, causa do desligamento, tipo de rescisão
- DEM-SN-005: O campo observacoes da tabela demissoes é sinônimo de: notas adicionais, detalhes da demissão, comentários
- DEM-SN-006: O campo user_id da tabela demissoes é sinônimo de: usuário registrador, responsável pelo registro, quem registrou

## Campos

### Identificação
- DEM-CP-ID-001: O campo id da tabela demissoes é a chave primária do tipo char(36) UUID que identifica unicamente cada registro de demissão
- DEM-CP-ID-002: O campo funcionario_id da tabela demissoes é chave estrangeira char(36) UUID obrigatória que referencia o funcionário demitido em funcionarios(id)
- DEM-CP-ID-003: O campo tenant_id da tabela demissoes é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)
- DEM-CP-ID-004: O campo user_id da tabela demissoes é chave estrangeira char(36) UUID opcional que referencia o usuário que registrou a demissão em users(id)

### Operacional
- DEM-CP-OP-001: O campo motivo da tabela demissoes é tinyint obrigatório que categoriza numericamente o motivo da demissão

### Outros
- DEM-CP-OT-001: O campo data da tabela demissoes é date obrigatório que registra a data efetiva do desligamento do funcionário
- DEM-CP-OT-002: O campo observacoes da tabela demissoes é varchar(256) opcional que armazena observações e detalhes adicionais sobre a demissão

### Sistema
- DEM-CP-SY-001: O campo tenant_id da tabela demissoes é a referência à unidade para isolamento multi-tenant
- DEM-CP-SY-002: O campo created_at da tabela demissoes é timestamp opcional que registra a data e hora de criação do registro
- DEM-CP-SY-003: O campo updated_at da tabela demissoes é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- DEM-RL-001: A tabela demissoes se relaciona com funcionarios através do campo funcionario_id identificando o funcionário demitido
- DEM-RL-002: A tabela demissoes se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- DEM-RL-003: A tabela demissoes se relaciona com users através do campo user_id identificando o usuário que registrou a demissão
- DEM-RL-004: A tabela demissoes possui índice demissaos_funcionario_id_foreign para otimizar consultas por funcionário
- DEM-RL-005: A tabela demissoes possui índice demissaos_tenant_id_foreign para otimizar consultas por unidade
- DEM-RL-006: A tabela demissoes possui índice demissoes_user_id_foreign para otimizar consultas por usuário registrador
- DEM-RL-007: A tabela demissoes possui constraint demissaos_funcionario_id_foreign com foreign key para funcionarios(id)
- DEM-RL-008: A tabela demissoes possui constraint demissaos_tenant_id_foreign com foreign key para unidades(id)
- DEM-RL-009: A tabela demissoes possui constraint demissoes_user_id_foreign com foreign key para users(id) e ON DELETE CASCADE

## Valores possíveis

- DEM-VP-001: O campo motivo da tabela demissoes pode ter valores como: 1 (demissão sem justa causa), 2 (demissão com justa causa), 3 (pedido de demissão), 4 (rescisão por acordo), 5 (término de contrato), ou outras categorias
- DEM-VP-002: O campo observacoes da tabela demissoes aceita até 256 caracteres para detalhes adicionais sobre a demissão
- DEM-VP-003: O campo data da tabela demissoes aceita datas no formato: YYYY-MM-DD

## Regras de Negócio

- DEM-RN-001: A tabela demissoes registra formalmente o desligamento de funcionários com data e motivo categorizado
- DEM-RN-002: A tabela demissoes permite observações adicionais de até 256 caracteres para detalhes específicos da demissão
- DEM-RN-003: A tabela demissoes rastreia qual usuário do sistema efetuou o registro de demissão através do campo user_id
- DEM-RN-004: A tabela demissoes possui cascade delete para user_id garantindo exclusão automática se o usuário registrador for removido
- DEM-RN-005: A tabela demissoes possui isolamento por unidade através de tenant_id permitindo gestão multi-tenant
- DEM-RN-006: A tabela demissoes categoriza motivos de demissão através de código numérico facilitando relatórios estatísticos
- DEM-RN-008: A tabela demissoes é fundamental para controle de turnover e gestão de recursos humanos