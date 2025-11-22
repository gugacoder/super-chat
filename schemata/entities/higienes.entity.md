---
entity: higienes
type:
  - entity
  - entidade
table_name: higienes
related_to:
  - assistidos
  - users
  - unidades
domain: documentacao_cuidados
tags:
  - saude
  - higiene
  - cuidados_diarios
  - monitoramento
  - phi
  - lgpd
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table higienes

## Descrição Semântica

- HIG-DS-001: Definição de Tabela: A tabela higienes tem os campos id, assistido_id, guardiao_id, tenant_id, realizou_higiene_oral, aplicou_hidratante, tomou_banho, como_tomou, onde_tomou, lavou_cabeca, troca_fralda, quantas_fraldas, observacao, enviado, failure_counter, created_at, updated_at
- HIG-DS-002: Definição de Tabela: A tabela higienes é responsável por armazenar registros de cuidados de higiene pessoal realizados em pacientes assistidos
- HIG-DS-003: Definição de Tabela: A tabela higienes possui chave primária UUID representada pelo campo id
- HIG-DS-004: Definição de Tabela: A tabela higienes armazena dados sobre higiene oral, banho (tipo e local), aplicação de hidratante, lavagem de cabelo, troca de fraldas e observações do cuidador
- HIG-DS-005: Definição de Tabela: A tabela higienes possui controles de auditoria via campos created_at e updated_at
- HIG-DS-006: Definição de Tabela: A tabela higienes garante unicidade através do campo id (chave primária)
- HIG-DS-007: Definição de Tabela: A tabela higienes suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- HIG-DS-008: Definição de Tabela: A tabela higienes mantém informações operacionais como status de envio (enviado) e contador de falhas (failure_counter)
- HIG-DS-009: Definição de Tabela: A tabela higienes armazena informações protegidas de saúde (PHI) sujeitas a regulamentações de proteção de dados
- HIG-DS-010: Definição de Tabela: A tabela higienes documenta cuidados de higiene pessoal diários incluindo banho, higiene oral, hidratação e troca de fraldas
- HIG-DS-011: Definição de Tabela: A tabela higienes permite rastreamento detalhado do tipo e local de banho através dos campos como_tomou e onde_tomou
- HIG-DS-012: Definição de Tabela: A tabela higienes registra quantidade de fraldas trocadas para controle de consumo e monitoramento de eliminações
- HIG-DS-013: Definição de Tabela: A tabela higienes possui sistema de controle de envio/sincronização através dos campos enviado e failure_counter
- HIG-DS-014: Definição de Tabela: A tabela higienes registra o cuidador responsável pela documentação através do campo guardiao_id
- HIG-DS-015: Definição de Tabela: A tabela higienes é parte essencial do sistema de documentação de cuidados diários para monitoramento de higiene pessoal

## Sinônimos

- HIG-SN-001: Definição de Sinônimos: A tabela higienes é sinônimo de: higiene, higienes, cuidados de higiene, registro de banho, controle de higiene pessoal, documentação de higiene
- HIG-SN-002: Definição de Sinônimos: O campo realizou_higiene_oral da tabela higienes é sinônimo de: escovou dentes, fez higiene bucal, limpou boca
- HIG-SN-003: Definição de Sinônimos: O campo aplicou_hidratante da tabela higienes é sinônimo de: passou creme, hidratou pele, aplicou loção
- HIG-SN-004: Definição de Sinônimos: O campo tomou_banho da tabela higienes é sinônimo de: banhou-se, fez higiene corporal
- HIG-SN-005: Definição de Sinônimos: O campo como_tomou da tabela higienes é sinônimo de: tipo de banho, forma de higienização
- HIG-SN-006: Definição de Sinônimos: O campo onde_tomou da tabela higienes é sinônimo de: local do banho, ambiente de higienização
- HIG-SN-007: Definição de Sinônimos: O campo lavou_cabeca da tabela higienes é sinônimo de: lavou cabelo, higienizou cabelo, fez shampoo
- HIG-SN-008: Definição de Sinônimos: O campo troca_fralda da tabela higienes é sinônimo de: trocou fralda, higiene íntima
- HIG-SN-009: Definição de Sinônimos: O campo quantas_fraldas da tabela higienes é sinônimo de: número de fraldas, quantidade de trocas
- HIG-SN-010: Definição de Sinônimos: O campo guardiao_id da tabela higienes é sinônimo de: cuidador, responsável pelo registro, profissional de enfermagem

## Campos

### Identificação
- HIG-CP-ID-001: Definição de Campo: O campo id da tabela higienes é a chave primária do tipo char(36) UUID que identifica unicamente cada registro de higiene
- HIG-CP-ID-002: Definição de Campo: O campo assistido_id da tabela higienes é chave estrangeira char(36) UUID obrigatória que referencia o paciente em assistidos(id)
- HIG-CP-ID-003: Definição de Campo: O campo guardiao_id da tabela higienes é chave estrangeira char(36) UUID opcional que referencia o cuidador responsável em users(id)
- HIG-CP-ID-004: Definição de Campo: O campo tenant_id da tabela higienes é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)

### Outros
- HIG-CP-OT-001: Definição de Campo: O campo realizou_higiene_oral da tabela higienes é tinyint opcional que indica se foi realizada higiene bucal
- HIG-CP-OT-002: Definição de Campo: O campo aplicou_hidratante da tabela higienes é tinyint opcional que indica se foi aplicado creme hidratante na pele
- HIG-CP-OT-003: Definição de Campo: O campo tomou_banho da tabela higienes é tinyint opcional que indica se o assistido tomou banho
- HIG-CP-OT-004: Definição de Campo: O campo como_tomou da tabela higienes é tinyint opcional que categoriza a forma como o banho foi realizado
- HIG-CP-OT-005: Definição de Campo: O campo onde_tomou da tabela higienes é tinyint opcional que categoriza o local onde o banho foi realizado
- HIG-CP-OT-006: Definição de Campo: O campo lavou_cabeca da tabela higienes é tinyint opcional que indica se foi realizada lavagem de cabelo
- HIG-CP-OT-007: Definição de Campo: O campo troca_fralda da tabela higienes é tinyint opcional que indica se houve troca de fralda
- HIG-CP-OT-008: Definição de Campo: O campo quantas_fraldas da tabela higienes é tinyint opcional que registra a quantidade de fraldas trocadas
- HIG-CP-OT-009: Definição de Campo: O campo observacao da tabela higienes é text opcional que armazena observações adicionais do cuidador sobre os cuidados de higiene

### Sistema
- HIG-CP-SY-001: Definição de Campo: O campo tenant_id da tabela higienes é a referência à unidade para isolamento multi-tenant
- HIG-CP-SY-002: Definição de Campo: O campo created_at da tabela higienes é timestamp opcional que registra a data e hora de criação do registro
- HIG-CP-SY-003: Definição de Campo: O campo updated_at da tabela higienes é timestamp opcional que registra a data e hora da última atualização do registro
- HIG-CP-SY-004: Definição de Campo: O campo enviado da tabela higienes é char(36) obrigatório com valor padrão '0' que controla o status de envio/sincronização do registro
- HIG-CP-SY-005: Definição de Campo: O campo failure_counter da tabela higienes é int obrigatório com valor padrão 0 que conta falhas de processamento ou sincronização

## Relacionamentos

- HIG-RL-001: Definição de Relacionamento: A tabela higienes se relaciona com a tabela assistidos através do campo assistido_id com constraint ON DELETE CASCADE
- HIG-RL-002: Definição de Relacionamento: A tabela higienes se relaciona com a tabela users através do campo guardiao_id para identificar o cuidador responsável
- HIG-RL-003: Definição de Relacionamento: A tabela higienes se relaciona com a tabela unidades através do campo tenant_id para isolamento multi-tenant
- HIG-RL-004: Definição de Relacionamento: A tabela higienes possui índice higienes_tenant_id_foreign para otimizar consultas por unidade
- HIG-RL-005: Definição de Relacionamento: A tabela higienes possui índice higienes_assistido_id_foreign para otimizar consultas por assistido
- HIG-RL-006: Definição de Relacionamento: A tabela higienes possui índice higienes_guardiao_id_foreign para otimizar consultas por cuidador

## Valores possíveis

- HIG-VP-001: Definição de Valores Possível: Os campos booleanos (realizou_higiene_oral, aplicou_hidratante, tomou_banho, lavou_cabeca, troca_fralda) da tabela higienes podem ter os valores: 1 (sim, realizado), 0 (não, não realizado), NULL (não informado)
- HIG-VP-002: Definição de Valores Possível: O campo como_tomou da tabela higienes pode ter valores como: 1 (chuveiro), 2 (banheira), 3 (leito), 4 (esponja), ou outras formas de banho
- HIG-VP-003: Definição de Valores Possível: O campo onde_tomou da tabela higienes pode ter valores como: 1 (banheiro), 2 (quarto), 3 (leito), ou outros locais
- HIG-VP-004: Definição de Valores Possível: O campo quantas_fraldas da tabela higienes aceita valores numéricos pequenos tipicamente entre 0 e 10
- HIG-VP-005: Definição de Valores Possível: O campo observacao da tabela higienes aceita texto livre para detalhes adicionais sobre os cuidados de higiene
- HIG-VP-006: Definição de Valores Possível: O campo enviado da tabela higienes pode ter valores como: '0' (não enviado), UUID (identificador de envio), ou outros valores de controle
- HIG-VP-007: Definição de Valores Possível: O campo failure_counter da tabela higienes aceita valores inteiros não negativos indicando quantidade de falhas
