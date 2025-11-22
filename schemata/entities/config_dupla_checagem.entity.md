---
entity: config_dupla_checagem
type:
  - entity
  - entidade
domain: operacional
table_name: config_dupla_checagem
related_to:
  - unidades
  - users
  - funcionarios
tags:
  - configuracao
  - validacao
  - dupla_checagem
  - controle_qualidade
  - supervisao
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table config_dupla_checagem

## Descrição Semântica

- CDC-DS-001: Definição de Tabela: A tabela config_dupla_checagem tem os campos id, tenant_id, check1, check2, created_at, updated_at
- CDC-DS-002: Definição de Tabela: A tabela config_dupla_checagem é responsável por armazenar configurações de dupla checagem para validação e controle de qualidade de processos operacionais
- CDC-DS-003: Definição de Tabela: A tabela config_dupla_checagem possui chave primária UUID representada pelo campo id
- CDC-DS-004: Definição de Tabela: A tabela config_dupla_checagem armazena identificadores de dois responsáveis (check1 e check2) que devem validar ou aprovar processos críticos
- CDC-DS-005: Definição de Tabela: A tabela config_dupla_checagem possui controles de auditoria via campos created_at e updated_at
- CDC-DS-006: Definição de Tabela: A tabela config_dupla_checagem garante unicidade através do campo id (chave primária)
- CDC-DS-007: Definição de Tabela: A tabela config_dupla_checagem suporta multi-tenancy através do campo tenant_id permitindo configurações específicas por unidade **[MULTI-TENANCY]**
- CDC-DS-008: Definição de Tabela: A tabela config_dupla_checagem implementa mecanismo de controle de qualidade exigindo validação de dois profissionais independentes para processos sensíveis
- CDC-DS-009: Definição de Tabela: A tabela config_dupla_checagem garante segregação de funções através da exigência de dois validadores distintos
- CDC-DS-011: Definição de Tabela: A tabela config_dupla_checagem permite configuração específica de validadores por unidade através de multi-tenancy
- CDC-DS-012: Definição de Tabela: A tabela config_dupla_checagem implementa protocolo de segurança e qualidade exigindo aprovação de dois profissionais independentes
- CDC-DS-013: Definição de Tabela: A tabela config_dupla_checagem é utilizada em processos críticos que requerem dupla validação como medicação, procedimentos médicos, transferências financeiras
- CDC-DS-014: Definição de Tabela: A tabela config_dupla_checagem garante rastreabilidade de responsabilidades atribuindo validadores específicos a cada unidade
- CDC-DS-015: Definição de Tabela: A tabela config_dupla_checagem exige que check1 e check2 sejam diferentes para evitar auto-aprovação e garantir segregação de funções
- CDC-DS-016: Definição de Tabela: A tabela config_dupla_checagem deve ter idealmente um registro por unidade que opera com protocolos de dupla checagem
- CDC-DS-017: Definição de Tabela: A tabela config_dupla_checagem é fundamental para conformidade com protocolos de qualidade e segurança em serviços de saúde e cuidados
- CDC-DS-018: Definição de Tabela: A tabela config_dupla_checagem pode ser utilizada em fluxos de aprovação de prescrições médicas, administração de medicamentos, e procedimentos de enfermagem

## Sinônimos

- CDC-SN-001: Definição de Sinônimos: A tabela config_dupla_checagem é sinônimo de: configuração de dupla checagem, configurações de dupla checagem, configuração de dupla validação, controle de duas assinaturas, configuração de aprovação dupla, double-check
- CDC-SN-002: Definição de Sinônimos: O campo check1 da tabela config_dupla_checagem é sinônimo de: primeiro validador, primeiro aprovador, revisor primário, responsável 1
- CDC-SN-003: Definição de Sinônimos: O campo check2 da tabela config_dupla_checagem é sinônimo de: segundo validador, segundo aprovador, revisor secundário, responsável 2

## Campos

### Identificação
- CDC-CP-ID-001: Definição de Campo: O campo id da tabela config_dupla_checagem é a chave primária do tipo char(36) UUID que identifica unicamente cada configuração de dupla checagem
- CDC-CP-ID-002: Definição de Campo: O campo tenant_id da tabela config_dupla_checagem é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)
- CDC-CP-ID-003: Definição de Campo: O campo check1 da tabela config_dupla_checagem é char(36) UUID obrigatório que referencia o primeiro responsável por validação (provavelmente users.id ou funcionarios.id)
- CDC-CP-ID-004: Definição de Campo: O campo check2 da tabela config_dupla_checagem é char(36) UUID obrigatório que referencia o segundo responsável por validação (provavelmente users.id ou funcionarios.id)

### Sistema
- CDC-CP-SY-001: Definição de Campo: O campo tenant_id da tabela config_dupla_checagem é a referência à unidade para isolamento multi-tenant
- CDC-CP-SY-002: Definição de Campo: O campo created_at da tabela config_dupla_checagem é timestamp opcional que registra a data e hora de criação do registro
- CDC-CP-SY-003: Definição de Campo: O campo updated_at da tabela config_dupla_checagem é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CDC-RL-001: Definição de Relacionamento: A tabela config_dupla_checagem se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- CDC-RL-002: Definição de Relacionamento: A tabela config_dupla_checagem possui constraint config_dupla_checagem_tenant_id_foreign garantindo integridade referencial com unidades
- CDC-RL-003: Definição de Relacionamento: A tabela config_dupla_checagem possui índice config_dupla_checagem_tenant_id_foreign para otimizar consultas por unidade
- CDC-RL-004: Definição de Relacionamento: A tabela config_dupla_checagem referencia logicamente users ou funcionarios através do campo check1 para identificação do primeiro validador
- CDC-RL-005: Definição de Relacionamento: A tabela config_dupla_checagem referencia logicamente users ou funcionarios através do campo check2 para identificação do segundo validador

## Valores possíveis

- CDC-VP-001: Definição de Valores Possível: O campo check1 da tabela config_dupla_checagem deve conter UUID válido de usuário ou funcionário autorizado a realizar validações
- CDC-VP-002: Definição de Valores Possível: O campo check2 da tabela config_dupla_checagem deve conter UUID válido de usuário ou funcionário autorizado a realizar validações
- CDC-VP-003: Definição de Valores Possível: A tabela config_dupla_checagem exige que os campos check1 e check2 referenciem usuários/funcionários diferentes para garantir independência da validação
