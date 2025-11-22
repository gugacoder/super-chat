---
entity: ocorrencias
type:
  - entity
  - entidade
table_name: ocorrencias
related_to:
  - funcionarios
  - unidades
domain: recursos_humanos
tags:
  - ocorrencias
  - disciplinar
  - recursos_humanos
  - advertencias
  - gestao_pessoas
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table ocorrencias

## Descrição Semântica

- OCO-DS-001: Definição de Tabela: A tabela ocorrencias tem os campos id, funcionario_id, tenant_id, ocorrencia, data_realizacao, data_retorno, observacao, documento, created_at, updated_at
- OCO-DS-002: Definição de Tabela: A tabela ocorrencias é responsável por armazenar os registros de ocorrências disciplinares e administrativas relacionadas a funcionários
- OCO-DS-003: Definição de Tabela: A tabela ocorrencias possui chave primária UUID representada pelo campo id
- OCO-DS-004: Definição de Tabela: A tabela ocorrencias armazena dados sobre tipo de ocorrência, datas, observações e documentos comprobatórios
- OCO-DS-005: Definição de Tabela: A tabela ocorrencias possui controles de auditoria via campos created_at e updated_at
- OCO-DS-006: Definição de Tabela: A tabela ocorrencias suporta multi-tenancy através do campo tenant_id
- OCO-DS-007: Definição de Tabela: A tabela ocorrencias suporta cascata de exclusão quando o funcionário é removido
- OCO-DS-008: Definição de Tabela: A tabela ocorrencias mantém informações operacionais sobre penalidades, advertências e eventos relacionados à conduta profissional
- OCO-DS-009: Definição de Tabela: A tabela ocorrencias exige que cada registro esteja associado a um funcionário válido através do campo funcionario_id
- OCO-DS-010: Definição de Tabela: A tabela ocorrencias exige que cada registro esteja associado a uma unidade válida através do campo tenant_id
- OCO-DS-011: Definição de Tabela: A tabela ocorrencias implementa cascata de exclusão, sendo removida automaticamente quando o funcionário é excluído
- OCO-DS-012: Definição de Campo: O campo ocorrencia da tabela ocorrencias utiliza códigos numéricos que provavelmente referenciam uma tabela de tipos ou configuração de ocorrências
- OCO-DS-013: Definição de Campo: O campo data_retorno da tabela ocorrencias define a validade ou vigência da ocorrência, sendo especialmente relevante para advertências temporárias
- OCO-DS-014: Definição de Campo: O campo observacao da tabela ocorrencias é obrigatório para documentar formalmente o motivo e circunstâncias da ocorrência
- OCO-DS-015: Definição de Campo: O campo documento da tabela ocorrencias pode conter documentos PDF anexados para formalizar e comprovar a ocorrência, especialmente em casos de advertências
- OCO-DS-016: Definição de Tabela: A tabela ocorrencias mantém histórico completo de todas as ocorrências de cada funcionário para fins de gestão e auditoria
- OCO-DS-017: Definição de Tabela: A tabela ocorrencias pode incluir advertências disciplinares, suspensões, elogios, treinamentos obrigatórios, entre outros eventos de RH
- OCO-DS-018: Definição de Campo: A diferença entre data_realizacao e data_retorno da tabela ocorrencias pode indicar o período de vigência de uma penalidade ou prazo para regularização
- OCO-DS-019: Definição de Campo: A string "null" no campo observacao da tabela ocorrencias indica registros onde não foi fornecida descrição detalhada, apenas o código da ocorrência

## Sinônimos

- OCO-SN-001: Definição de Sinônimos: A tabela ocorrencias é sinônimo de: ocorrência, registros disciplinares, advertências, penalidades, eventos de RH, histórico disciplinar
- OCO-SN-002: Definição de Sinônimos: O campo ocorrencia da tabela ocorrencias é sinônimo de: tipo de ocorrência, categoria da advertência, código de penalidade
- OCO-SN-003: Definição de Sinônimos: O campo data_realizacao da tabela ocorrencias é sinônimo de: data do evento, data da ocorrência, quando aconteceu
- OCO-SN-004: Definição de Sinônimos: O campo data_retorno da tabela ocorrencias é sinônimo de: data de validade, prazo, vigência, vencimento
- OCO-SN-005: Definição de Sinônimos: O campo observacao da tabela ocorrencias é sinônimo de: descrição, detalhamento, motivo, justificativa, notas
- OCO-SN-006: Definição de Sinônimos: O campo documento da tabela ocorrencias é sinônimo de: arquivo comprobatório, PDF da advertência, documento formal

## Campos

### Identificação

- OCO-CP-ID-001: Definição de Campo: O campo id da tabela ocorrencias é do tipo char(36) e representa a chave primária UUID que identifica unicamente cada ocorrência
- OCO-CP-ID-002: Definição de Campo: O campo funcionario_id da tabela ocorrencias é do tipo char(36), obrigatório, e representa a chave estrangeira que identifica o funcionário relacionado à ocorrência
- OCO-CP-ID-003: Definição de Campo: O campo tenant_id da tabela ocorrencias é do tipo bigint unsigned e representa a chave estrangeira que identifica a unidade à qual a ocorrência pertence

### Dados da Ocorrência

- OCO-CP-OP-001: Definição de Campo: O campo ocorrencia da tabela ocorrencias é do tipo tinyint, obrigatório, e armazena o código numérico que identifica o tipo de ocorrência
- OCO-CP-OT-001: Definição de Campo: O campo data_realizacao da tabela ocorrencias é do tipo date, obrigatório, e armazena a data em que a ocorrência foi registrada ou aconteceu
- OCO-CP-OT-002: Definição de Campo: O campo data_retorno da tabela ocorrencias é do tipo date, obrigatório, e armazena a data de validade, retorno ou vigência da ocorrência
- OCO-CP-OT-003: Definição de Campo: O campo observacao da tabela ocorrencias é do tipo text, obrigatório, e armazena a descrição detalhada da ocorrência, motivos e circunstâncias
- OCO-CP-DC-001: Definição de Campo: O campo documento da tabela ocorrencias é do tipo varchar(191), opcional, e armazena o nome do arquivo PDF ou documento comprobatório da ocorrência

### Sistema

- OCO-CP-SY-001: Definição de Campo: O campo created_at da tabela ocorrencias é do tipo timestamp e registra a data e hora de criação do registro
- OCO-CP-SY-002: Definição de Campo: O campo updated_at da tabela ocorrencias é do tipo timestamp e registra a data e hora da última atualização do registro

## Relacionamentos

- OCO-RL-001: Definição de Relacionamento: A tabela ocorrencias se relaciona com funcionarios através do campo funcionario_id, estabelecendo uma relação N:1 onde múltiplas ocorrências podem pertencer a um funcionário
- OCO-RL-002: Definição de Relacionamento: A tabela ocorrencias se relaciona com unidades através do campo tenant_id, estabelecendo uma relação N:1 onde múltiplas ocorrências podem pertencer a uma unidade
- OCO-RL-003: Definição de Relacionamento: A tabela ocorrencias possui constraint ocorrencias_funcionario_id_foreign com ON DELETE CASCADE que remove automaticamente as ocorrências quando o funcionário é excluído
- OCO-RL-004: Definição de Relacionamento: A tabela ocorrencias possui constraint ocorrencias_tenant_id_foreign que garante a integridade referencial com a tabela unidades

## Valores possíveis

- OCO-VP-001: Definição de Valores Possível: O campo ocorrencia da tabela ocorrencias pode ter valores numéricos como: 4, 12, 13, entre outros, cada um representando um tipo específico de ocorrência
- OCO-VP-002: Definição de Valores Possível: O campo observacao da tabela ocorrencias pode conter descrições detalhadas como: "Advertência aplicada devido a administração de medicamentos sem autorização da familia e orientação médica", ou string "null" quando não há observação
- OCO-VP-003: Definição de Valores Possível: O campo documento da tabela ocorrencias pode conter nomes de arquivos PDF no formato UUID (ex: "1eeb9eb3-76dc-68e8-8a89-cea72fd3c137.pdf") ou ser NULL quando não há documento anexado
- OCO-VP-004: Definição de Valores Possível: O campo data_retorno da tabela ocorrencias pode ser igual ou posterior à data_realizacao, indicando prazo de validade ou vigência da ocorrência
