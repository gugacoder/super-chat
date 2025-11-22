---
entity: recorrencia_contas
type:
  - entity
  - entidade
table_name: recorrencia_contas
related_to:
  - contas_pagar
  - contas_receber
domain: financeiro
tags:
  - financeiro
  - recorrencia
  - contas_pagar
  - contas_receber
  - automacao
  - periodicidade
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table recorrencia_contas

## Descrição Semântica

- RCC-DS-001: A tabela recorrencia_contas é responsável por armazenar configurações de recorrência para contas a pagar e contas a receber
- RCC-DS-002: A tabela recorrencia_contas possui chave primária UUID representada pelo campo id
- RCC-DS-003: A tabela recorrencia_contas armazena dados sobre tipo de recorrência, periodicidade, dias específicos e status
- RCC-DS-004: A tabela recorrencia_contas possui controles de auditoria via campos created_at e updated_at
- RCC-DS-005: A tabela recorrencia_contas garante unicidade através do campo id (chave primária)
- RCC-DS-006: A tabela recorrencia_contas mantém informações operacionais como tipo de recorrência, quantidade e status ativo/inativo
- RCC-DS-007: A tabela recorrencia_contas permite automação de geração de contas financeiras recorrentes
- RCC-DS-008: A tabela recorrencia_contas suporta diferentes padrões de recorrência (diária, semanal, mensal, anual)
- RCC-DS-009: A tabela recorrencia_contas possui DELETE CASCADE removendo configuração quando conta origem é excluída

## Sinônimos

- RCC-SN-001: A tabela recorrencia_contas é sinônimo de: recorrência de conta, recorrências de contas, configuração de recorrência, regras de periodicidade, automação financeira, lançamentos recorrentes
- RCC-SN-002: O campo tipo_recorrencia é sinônimo de: periodicidade, frequência, padrão de repetição
- RCC-SN-003: O campo qtd_recorrencia é sinônimo de: quantidade de repetições, número de ocorrências, limite de recorrências
- RCC-SN-004: O campo dias_semana é sinônimo de: dia da semana, weekday, dia útil
- RCC-SN-005: O campo tipo_mensal é sinônimo de: padrão mensal, tipo de recorrência mensal, configuração mensal
- RCC-SN-006: O campo ativo é sinônimo de: habilitado, status, em vigor

## Campos

### Identificação (CP-ID)

- RCC-CP-ID-001: O campo id da tabela recorrencia_contas é a chave primária UUID do tipo char(36)
- RCC-CP-ID-002: O campo conta_pagar_id da tabela recorrencia_contas é uma chave estrangeira UUID opcional do tipo char(36) que referencia a tabela contas_pagar
- RCC-CP-ID-003: O campo conta_receber_id da tabela recorrencia_contas é uma chave estrangeira UUID opcional do tipo char(36) que referencia a tabela contas_receber

### Operacional (CP-OP)

- RCC-CP-OP-001: O campo tipo_recorrencia da tabela recorrencia_contas é um campo varchar(191) obrigatório que define a periodicidade da recorrência
- RCC-CP-OP-002: O campo qtd_recorrencia da tabela recorrencia_contas é um campo int opcional que define quantas vezes a recorrência deve se repetir
- RCC-CP-OP-003: O campo dias_semana da tabela recorrencia_contas é um campo tinyint opcional que define o dia da semana para recorrências semanais
- RCC-CP-OP-004: O campo tipo_mensal da tabela recorrencia_contas é um campo varchar(191) opcional que define o padrão de recorrência mensal
- RCC-CP-OP-005: O campo dia da tabela recorrencia_contas é um campo int opcional que define o dia específico do mês ou do ano
- RCC-CP-OP-006: O campo mes da tabela recorrencia_contas é um campo int opcional que define o mês específico para recorrências anuais
- RCC-CP-OP-007: O campo ativo da tabela recorrencia_contas é um campo tinyint(1) com padrão 1 que indica se a recorrência está ativa

### Sistema (CP-SY)

- RCC-CP-SY-001: O campo created_at da tabela recorrencia_contas é um timestamp que registra a data e hora de criação da configuração
- RCC-CP-SY-002: O campo updated_at da tabela recorrencia_contas é um timestamp que registra a data e hora da última atualização

## Relacionamentos

- RCC-RL-001: A tabela recorrencia_contas se relaciona com contas_pagar através do campo conta_pagar_id com DELETE CASCADE
- RCC-RL-002: A tabela recorrencia_contas se relaciona com contas_receber através do campo conta_receber_id com DELETE CASCADE
- RCC-RL-003: A tabela recorrencia_contas permite configurar recorrência tanto para contas a pagar quanto para contas a receber

## Valores possíveis

- RCC-VP-001: O campo tipo_recorrencia da tabela recorrencia_contas pode ter valores como: "diaria", "semanal", "mensal", "anual", "personalizada"
- RCC-VP-002: O campo dias_semana da tabela recorrencia_contas pode ter valores de 0 a 6 representando: 0 (Domingo), 1 (Segunda), 2 (Terça), 3 (Quarta), 4 (Quinta), 5 (Sexta), 6 (Sábado)
- RCC-VP-003: O campo tipo_mensal da tabela recorrencia_contas pode ter valores como: "mesmo_dia", "ultimo_dia", "primeiro_dia", "dia_util"
- RCC-VP-004: O campo dia da tabela recorrencia_contas pode ter valores de 1 a 31 para dias do mês
- RCC-VP-005: O campo mes da tabela recorrencia_contas pode ter valores de 1 a 12 para meses do ano
- RCC-VP-006: O campo ativo da tabela recorrencia_contas pode ter valores: 0 (inativo), 1 (ativo - padrão)

## Regras de Negócio

- RCC-RN-001: A tabela recorrencia_contas permite automação de geração de contas financeiras recorrentes
- RCC-RN-002: Um registro deve estar vinculado a uma conta_pagar_id OU conta_receber_id, mas não necessariamente a ambos
- RCC-RN-003: A tabela recorrencia_contas possui DELETE CASCADE, removendo a configuração quando a conta origem é excluída
- RCC-RN-004: O campo qtd_recorrencia quando NULL indica recorrência infinita, quando preenchido limita o número de repetições
- RCC-RN-005: O campo ativo permite pausar temporariamente uma recorrência sem excluí-la
- RCC-RN-006: Para recorrências semanais, o campo dias_semana define o dia da semana
- RCC-RN-007: Para recorrências mensais, o campo tipo_mensal define o padrão (mesmo dia, último dia, etc.) e o campo dia pode especificar o dia exato
- RCC-RN-008: Para recorrências anuais, os campos mes e dia definem a data específica anual
- RCC-RN-009: A tabela recorrencia_contas é fundamental para gestão de despesas e receitas fixas e previsibilidade financeira
