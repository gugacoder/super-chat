---
entity: config_exame_admissional
type:
  - entity
  - entidade
domain: configuracao_recursos_humanos
table_name: config_exame_admissional
related_to:
  - unidades
  - processo_admissional
  - funcionarios
tags:
  - configuracao
  - admissao
  - exame_medico
  - medicina_ocupacional
  - saude_ocupacional
  - clinicas
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table config_exame_admissional

## Descrição Semântica

- CEA-DS-001: Definição de Tabela: A tabela config_exame_admissional tem os campos id, tenant_id, clinica, endereco, informacao, created_at, updated_at
- CEA-DS-002: Definição de Tabela: A tabela config_exame_admissional é responsável por armazenar configurações de clínicas parceiras para realização de exames admissionais de novos funcionários
- CEA-DS-003: Definição de Tabela: A tabela config_exame_admissional possui chave primária UUID representada pelo campo id
- CEA-DS-004: Definição de Tabela: A tabela config_exame_admissional armazena dados sobre clínicas médicas, endereços completos e instruções para agendamento de exames admissionais
- CEA-DS-005: Definição de Tabela: A tabela config_exame_admissional possui controles de auditoria via campos created_at e updated_at
- CEA-DS-006: Definição de Tabela: A tabela config_exame_admissional garante unicidade através do campo id como chave primária
- CEA-DS-007: Definição de Tabela: A tabela config_exame_admissional suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CEA-DS-008: Definição de Tabela: A tabela config_exame_admissional registra informações de clínicas médicas para orientação de candidatos aprovados no processo seletivo
- CEA-DS-009: Definição de Tabela: A tabela config_exame_admissional mantém relacionamento com cascade delete para garantir integridade referencial com unidades
- CEA-DS-010: Definição de Tabela: A tabela config_exame_admissional permite configuração específica de clínicas parceiras por unidade através de multi-tenancy
- CEA-DS-011: Definição de Tabela: A tabela config_exame_admissional é utilizada em processos de admissão para encaminhar candidatos aprovados a exames médicos obrigatórios **[LGPD]**
- CEA-DS-012: Definição de Tabela: A tabela config_exame_admissional garante conformidade com legislação trabalhista brasileira que exige exame admissional para novos funcionários
- CEA-DS-013: Definição de Tabela: A tabela config_exame_admissional facilita automação de comunicação com candidatos fornecendo informações de clínicas e instruções de agendamento
- CEA-DS-014: Definição de Tabela: A tabela config_exame_admissional permite que cada unidade mantenha parceria com clínicas locais próximas à sua região de atuação
- CEA-DS-015: Definição de Tabela: A tabela config_exame_admissional pode ter múltiplos registros por unidade caso existam clínicas alternativas ou especializadas por função
- CEA-DS-016: Definição de Tabela: A tabela config_exame_admissional é essencial para fluxo de admissão de cuidadores e demais funcionários garantindo aptidão médica para o trabalho **[PHI]**
- CEA-DS-017: Definição de Tabela: A tabela config_exame_admissional armazena informações que podem ser incluídas automaticamente em mensagens de WhatsApp ou emails para candidatos aprovados
- CEA-DS-018: Definição de Campo: O campo clinica da tabela config_exame_admissional é varchar(150) obrigatório que armazena o nome da clínica médica parceira para exames admissionais
- CEA-DS-019: Definição de Campo: O campo endereco da tabela config_exame_admissional é varchar(150) obrigatório que registra o endereço completo da clínica para orientação de candidatos
- CEA-DS-020: Definição de Campo: O campo informacao da tabela config_exame_admissional é varchar(150) opcional que contém instruções adicionais sobre agendamento, horários, documentos necessários

## Sinônimos

- CEA-SN-001: Definição de Sinônimos: A tabela config_exame_admissional é sinônimo de: configuração de exame admissional, configurações de exames admissionais, configuração de exame médico, clínicas conveniadas, configuração de medicina ocupacional, parceiros de saúde ocupacional
- CEA-SN-002: Definição de Sinônimos: O campo clinica da tabela config_exame_admissional é sinônimo de: clínica médica, consultório, centro médico, estabelecimento de saúde ocupacional
- CEA-SN-003: Definição de Sinônimos: O campo endereco da tabela config_exame_admissional é sinônimo de: localização da clínica, local de atendimento, endereço do consultório
- CEA-SN-004: Definição de Sinônimos: O campo informacao da tabela config_exame_admissional é sinônimo de: instruções, observações, informações adicionais, detalhes de agendamento

## Campos

### Identificação
- CEA-CP-ID-001: Definição de Campo: O campo id da tabela config_exame_admissional é a chave primária do tipo char(36) UUID que identifica unicamente cada configuração de clínica
- CEA-CP-ID-002: Definição de Campo: O campo tenant_id da tabela config_exame_admissional é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)

### Operacional
- CEA-CP-OP-001: Definição de Campo: O campo clinica da tabela config_exame_admissional é varchar(150) obrigatório que armazena o nome da clínica médica parceira para exames admissionais
- CEA-CP-OP-002: Definição de Campo: O campo endereco da tabela config_exame_admissional é varchar(150) obrigatório que registra o endereço completo da clínica para orientação de candidatos
- CEA-CP-OP-003: Definição de Campo: O campo informacao da tabela config_exame_admissional é varchar(150) opcional que contém instruções adicionais sobre agendamento, horários, documentos necessários

### Sistema
- CEA-CP-SY-001: Definição de Campo: O campo tenant_id da tabela config_exame_admissional é a referência à unidade para isolamento multi-tenant **[MULTI-TENANCY]**
- CEA-CP-SY-002: Definição de Campo: O campo created_at da tabela config_exame_admissional é timestamp opcional que registra a data e hora de criação do registro
- CEA-CP-SY-003: Definição de Campo: O campo updated_at da tabela config_exame_admissional é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CEA-RL-001: Definição de Relacionamento: A tabela config_exame_admissional se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- CEA-RL-002: Definição de Relacionamento: A tabela config_exame_admissional possui índice config_exame_admissional_tenant_id_foreign para otimizar consultas por unidade
- CEA-RL-003: Definição de Relacionamento: A tabela config_exame_admissional possui constraint config_exame_admissional_tenant_id_foreign garantindo integridade referencial com unidades
- CEA-RL-004: Definição de Relacionamento: A tabela config_exame_admissional é referenciada logicamente por processo_admissional para indicar onde candidatos devem realizar exames médicos

## Valores possíveis

- CEA-VP-001: Definição de Valores Possível: O campo clinica da tabela config_exame_admissional pode conter nomes de clínicas médicas, consultórios de medicina ocupacional, centros de saúde conveniados
- CEA-VP-002: Definição de Valores Possível: O campo endereco da tabela config_exame_admissional deve conter endereço completo incluindo rua, número, bairro, cidade para localização precisa
- CEA-VP-003: Definição de Valores Possível: O campo informacao da tabela config_exame_admissional pode conter instruções como horários de atendimento, telefone para agendamento, documentos necessários, protocolo de chegada
