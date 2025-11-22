---
entity: ferias
type:
  - entity
  - entidade
table_name: ferias
related_to:
  - funcionarios
  - unidades
  - calendario_escalas
domain: recursos_humanos
tags:
  - ferias
  - descanso_remunerado
  - beneficios_trabalhistas
  - recursos_humanos
  - financeiro
  - legislacao_trabalhista
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table ferias

## Descrição Semântica

- FRS-DS-001: Definição de Tabela: A tabela ferias tem os campos id, funcionario_id, tenant_id, data_inicio_ferias, data_final_ferias, valor_pago_ferias, documento, observacao, created_at, updated_at
- FRS-DS-002: Definição de Tabela: A tabela ferias é responsável por armazenar registros de períodos de férias de funcionários incluindo datas e valores pagos
- FRS-DS-003: Definição de Tabela: A tabela ferias possui chave primária UUID representada pelo campo id
- FRS-DS-004: Definição de Tabela: A tabela ferias armazena data de início, data de fim, valor pago, documento comprobatório e observações sobre férias
- FRS-DS-005: Definição de Tabela: A tabela ferias possui controles de auditoria via campos created_at e updated_at
- FRS-DS-006: Definição de Tabela: A tabela ferias garante unicidade através do campo id (chave primária)
- FRS-DS-007: Definição de Tabela: A tabela ferias suporta multi-tenancy através do campo tenant_id permitindo isolamento de férias por unidade **[MULTI-TENANCY]**
- FRS-DS-008: Definição de Tabela: A tabela ferias registra valores financeiros pagos como adiantamento ou abono de férias conforme legislação trabalhista
- FRS-DS-009: Definição de Tabela: A tabela ferias permite anexo de documentos comprobatórios como recibos de férias
- FRS-DS-010: Definição de Tabela: A tabela ferias permite registro de períodos de férias de funcionários conforme legislação trabalhista brasileira (CLT)
- FRS-DS-011: Definição de Tabela: A tabela ferias suporta multi-tenancy garantindo isolamento de férias entre diferentes unidades operacionais
- FRS-DS-012: Definição de Tabela: A tabela ferias registra valores pagos permitindo controle financeiro de desembolsos relacionados a férias
- FRS-DS-013: Definição de Tabela: A tabela ferias permite anexo de documentos comprobatórios para auditoria e conformidade trabalhista
- FRS-DS-014: Definição de Tabela: A tabela ferias com 169 registros indica gestão ativa de férias de funcionários ao longo do tempo
- FRS-DS-015: Definição de Tabela: A tabela ferias permite cálculo de período de férias através da diferença entre data_final_ferias e data_inicio_ferias
- FRS-DS-016: Definição de Tabela: A tabela ferias pode ser utilizada para bloqueio automático de escalas de trabalho durante período de férias do funcionário
- FRS-DS-017: Definição de Tabela: A tabela ferias permite rastreamento histórico de todos os períodos de férias usufruídos por cada funcionário
- FRS-DS-018: Definição de Tabela: A tabela ferias suporta férias fracionadas através de múltiplos registros com períodos menores para o mesmo funcionário
- FRS-DS-019: Definição de Tabela: A tabela ferias deve validar que data_final_ferias seja posterior a data_inicio_ferias para garantir período válido
- FRS-DS-020: Definição de Tabela: A tabela ferias pode incluir abono pecuniário (venda de férias) através do campo valor_pago_ferias e observacao
- FRS-DS-021: Definição de Campo: O campo data_inicio_ferias da tabela ferias armazena a data de início do período de férias
- FRS-DS-022: Definição de Campo: O campo data_final_ferias da tabela ferias armazena a data de término do período de férias
- FRS-DS-023: Definição de Campo: O campo valor_pago_ferias da tabela ferias armazena o valor monetário pago ao funcionário referente às férias
- FRS-DS-024: Definição de Campo: O campo documento da tabela ferias armazena caminho ou identificador de documento comprobatório de férias
- FRS-DS-025: Definição de Campo: O campo funcionario_id da tabela ferias referencia o funcionário em férias

## Sinônimos

- FRS-SN-001: Definição de Sinônimos: A tabela ferias é sinônimo de: férias, períodos de descanso, afastamento por férias, recesso anual, licença remunerada
- FRS-SN-002: Definição de Sinônimos: O campo data_inicio_ferias da tabela ferias é sinônimo de: início do período de férias, primeiro dia de descanso, começo das férias
- FRS-SN-003: Definição de Sinônimos: O campo data_final_ferias da tabela ferias é sinônimo de: fim do período de férias, último dia de descanso, término das férias
- FRS-SN-004: Definição de Sinônimos: O campo valor_pago_ferias da tabela ferias é sinônimo de: pagamento de férias, valor de adiantamento, abono pecuniário
- FRS-SN-005: Definição de Sinônimos: O campo documento da tabela ferias é sinônimo de: recibo de férias, comprovante de pagamento, arquivo anexo
- FRS-SN-006: Definição de Sinônimos: O campo funcionario_id da tabela ferias é sinônimo de: colaborador em férias, empregado de férias

## Campos

### Identificação
- FRS-CP-ID-001: Definição de Campo: O campo id da tabela ferias é a chave primária do tipo char(36) UUID que identifica unicamente cada período de férias
- FRS-CP-ID-002: Definição de Campo: O campo funcionario_id da tabela ferias é chave estrangeira char(36) UUID obrigatória que referencia o funcionário em funcionarios(id)
- FRS-CP-ID-003: Definição de Campo: O campo tenant_id da tabela ferias é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)

### Financeiro
- FRS-CP-FN-001: Definição de Campo: O campo valor_pago_ferias da tabela ferias é double(12,2) obrigatório que armazena o valor monetário pago ao funcionário referente às férias

### Documentos
- FRS-CP-DC-001: Definição de Campo: O campo documento da tabela ferias é varchar(191) opcional que armazena caminho ou identificador de documento comprobatório de férias

### Outros
- FRS-CP-OT-001: Definição de Campo: O campo data_inicio_ferias da tabela ferias é date obrigatório que registra a data de início do período de férias
- FRS-CP-OT-002: Definição de Campo: O campo data_final_ferias da tabela ferias é date obrigatório que registra a data de término do período de férias
- FRS-CP-OT-003: Definição de Campo: O campo observacao da tabela ferias é text opcional que armazena comentários ou observações sobre o período de férias

### Sistema
- FRS-CP-SY-001: Definição de Campo: O campo tenant_id da tabela ferias é a referência à unidade para isolamento multi-tenant
- FRS-CP-SY-002: Definição de Campo: O campo created_at da tabela ferias é timestamp opcional que registra a data e hora de criação do registro
- FRS-CP-SY-003: Definição de Campo: O campo updated_at da tabela ferias é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- FRS-RL-001: Definição de Relacionamento: A tabela ferias se relaciona com a tabela funcionarios através do campo funcionario_id identificando o funcionário em férias
- FRS-RL-002: Definição de Relacionamento: A tabela ferias se relaciona com a tabela unidades através do campo tenant_id para isolamento multi-tenant
- FRS-RL-003: Definição de Relacionamento: A tabela ferias possui constraint ferias_funcionario_id_foreign garantindo integridade referencial com a tabela funcionarios
- FRS-RL-004: Definição de Relacionamento: A tabela ferias possui constraint ferias_tenant_id_foreign garantindo integridade referencial com a tabela unidades
- FRS-RL-005: Definição de Relacionamento: A tabela ferias possui índice ferias_funcionario_id_foreign para otimizar consultas de férias por funcionário
- FRS-RL-006: Definição de Relacionamento: A tabela ferias possui índice ferias_tenant_id_foreign para otimizar consultas de férias por unidade
- FRS-RL-007: Definição de Relacionamento: A tabela ferias possui relacionamento N:1 com a tabela funcionarios (um funcionário pode ter múltiplos períodos de férias)
- FRS-RL-008: Definição de Relacionamento: A tabela ferias relaciona-se conceitualmente com a tabela calendario_escalas para bloqueio de escalas durante período de férias

## Valores possíveis

- FRS-VP-001: Definição de Valores Possível: O campo data_inicio_ferias da tabela ferias deve ser uma data válida anterior ou igual a data_final_ferias
- FRS-VP-002: Definição de Valores Possível: O campo data_final_ferias da tabela ferias deve ser uma data válida posterior ou igual a data_inicio_ferias
- FRS-VP-003: Definição de Valores Possível: O campo valor_pago_ferias da tabela ferias pode ter valores positivos representando pagamento de férias, abono pecuniário ou adiantamento salarial
- FRS-VP-004: Definição de Valores Possível: O campo documento da tabela ferias pode conter caminhos de arquivo ou URLs para recibos de férias digitalizados
- FRS-VP-005: Definição de Valores Possível: O campo observacao da tabela ferias pode conter textos livres com informações sobre venda de férias, abono, fracionamento, etc
