---
entity: config_contratos
type:
  - entity
  - entidade
domain: financeiro
table_name: config_contratos
related_to:
  - contas_gerenciais
  - alunos
  - contratos
tags:
  - configuracao
  - contratos
  - contabilidade
  - contas_financeiras
  - taxas
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table config_contratos

## Descrição Semântica

- CCO-DS-001: Definição de Tabela: A tabela config_contratos tem os campos id, plano_de_contas_para_aluno, plano_de_contas_para_assistencia, multa, juros, created_at, updated_at
- CCO-DS-002: Definição de Tabela: A tabela config_contratos é responsável por armazenar configurações financeiras globais para gestão de contratos de alunos e serviços de assistência
- CCO-DS-003: Definição de Tabela: A tabela config_contratos possui chave primária UUID representada pelo campo id
- CCO-DS-004: Definição de Tabela: A tabela config_contratos armazena planos de contas contábeis para categorização de receitas por tipo de serviço (alunos e assistência) e configurações de multas e juros
- CCO-DS-005: Definição de Tabela: A tabela config_contratos possui controles de auditoria via campos created_at e updated_at
- CCO-DS-006: Definição de Tabela: A tabela config_contratos garante unicidade através do campo id (chave primária)
- CCO-DS-007: Definição de Tabela: A tabela config_contratos é uma tabela de configuração singleton que define parâmetros financeiros globais do sistema
- CCO-DS-008: Definição de Tabela: A tabela config_contratos não possui campo tenant_id sendo uma configuração global compartilhada entre todas as unidades
- CCO-DS-009: Definição de Tabela: A tabela config_contratos permite diferenciação contábil entre receitas de formação e receitas operacionais
- CCO-DS-010: Definição de Tabela: A tabela config_contratos é uma tabela singleton contendo apenas um registro de configuração global
- CCO-DS-011: Definição de Tabela: A tabela config_contratos define o mapeamento entre tipos de contratos (alunos vs assistência) e suas respectivas categorias contábeis
- CCO-DS-012: Definição de Tabela: A tabela config_contratos permite diferenciação contábil entre receitas de treinamento (alunos) e receitas de serviços operacionais (assistência)
- CCO-DS-013: Definição de Tabela: A tabela config_contratos não suporta multi-tenancy sendo configuração compartilhada globalmente entre todas as unidades do sistema
- CCO-DS-014: Definição de Tabela: A tabela config_contratos define percentuais de multa e juros aplicados automaticamente em cálculos de cobrança para pagamentos em atraso
- CCO-DS-015: Definição de Tabela: A tabela config_contratos é utilizada por processos de faturamento e cobrança para automatizar lançamentos contábeis e cálculos de encargos
- CCO-DS-016: Definição de Tabela: A tabela config_contratos mantém separação clara entre receitas de formação (alunos) e receitas operacionais (assistência) para análise de DRE
- CCO-DS-017: Definição de Tabela: A tabela config_contratos pode estar vazia no ambiente de produção indicando que configurações de contratos ainda não foram ativadas

## Sinônimos

- CCO-SN-001: Definição de Sinônimos: A tabela config_contratos é sinônimo de: configuração de contrato, configurações de contratos, configuração de contratos, parâmetros financeiros de contratos, configuração de cobrança
- CCO-SN-002: Definição de Sinônimos: O campo plano_de_contas_para_aluno da tabela config_contratos é sinônimo de: conta de receita de alunos, plano contábil de treinamento, categoria contábil de formação
- CCO-SN-003: Definição de Sinônimos: O campo plano_de_contas_para_assistencia da tabela config_contratos é sinônimo de: conta de receita de assistência, plano contábil de cuidados, categoria contábil de serviços
- CCO-SN-004: Definição de Sinônimos: O campo multa da tabela config_contratos é sinônimo de: penalidade, taxa de atraso, percentual de multa
- CCO-SN-005: Definição de Sinônimos: O campo juros da tabela config_contratos é sinônimo de: encargos, taxa de mora, percentual de juros

## Campos

### Identificação
- CCO-CP-ID-001: Definição de Campo: O campo id da tabela config_contratos é a chave primária do tipo char(36) UUID que identifica unicamente a configuração de contratos

### Financeiro
- CCO-CP-FN-001: Definição de Campo: O campo plano_de_contas_para_aluno da tabela config_contratos é varchar(191) obrigatório que armazena o código ou identificador do plano de contas para receitas de contratos de alunos
- CCO-CP-FN-002: Definição de Campo: O campo plano_de_contas_para_assistencia da tabela config_contratos é varchar(191) obrigatório que armazena o código ou identificador do plano de contas para receitas de contratos de assistência/cuidados
- CCO-CP-FN-003: Definição de Campo: O campo multa da tabela config_contratos é double obrigatório que armazena o percentual de multa aplicado a pagamentos em atraso
- CCO-CP-FN-004: Definição de Campo: O campo juros da tabela config_contratos é double obrigatório que armazena o percentual de juros por período aplicado a pagamentos em atraso

### Sistema
- CCO-CP-SY-001: Definição de Campo: O campo created_at da tabela config_contratos é timestamp opcional que registra a data e hora de criação do registro de configuração
- CCO-CP-SY-002: Definição de Campo: O campo updated_at da tabela config_contratos é timestamp opcional que registra a data e hora da última atualização da configuração

## Relacionamentos

- CCO-RL-001: Definição de Relacionamento: A tabela config_contratos referencia logicamente contas_gerenciais através do campo plano_de_contas_para_aluno que pode corresponder a códigos de contas
- CCO-RL-002: Definição de Relacionamento: A tabela config_contratos referencia logicamente contas_gerenciais através do campo plano_de_contas_para_assistencia que pode corresponder a códigos de contas
- CCO-RL-003: Definição de Relacionamento: A tabela config_contratos não possui chaves estrangeiras formais mas mantém relacionamento conceitual com alunos e contratos

## Valores possíveis

- CCO-VP-001: Definição de Valores Possível: O campo plano_de_contas_para_aluno da tabela config_contratos deve conter identificador válido de plano de contas para receitas de formação
- CCO-VP-002: Definição de Valores Possível: O campo plano_de_contas_para_assistencia da tabela config_contratos deve conter identificador válido de plano de contas para receitas de serviços de cuidados
- CCO-VP-003: Definição de Valores Possível: O campo multa da tabela config_contratos pode ter valores entre 0 e 100 representando percentual de multa como 2.0 para 2%
- CCO-VP-004: Definição de Valores Possível: O campo juros da tabela config_contratos pode ter valores entre 0 e 100 representando percentual de juros mensal como 1.0 para 1% ao mês
