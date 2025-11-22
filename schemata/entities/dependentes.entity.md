---
entity: dependentes
type:
  - entity
  - entidade
table_name: dependentes
related_to:
  - funcionarios
  - unidades
domain: recursos_humanos
tags:
  - funcionarios
  - dependentes
  - familia
  - beneficios
  - multi_tenancy
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table dependentes

## Descrição Semântica

- DEP-DS-001: A tabela dependentes é responsável por armazenar informações sobre dependentes de funcionários para fins de benefícios e contato de emergência
- DEP-DS-002: A tabela dependentes possui chave primária UUID representada pelo campo id
- DEP-DS-003: A tabela dependentes armazena dados sobre nome, número de celular e grau de parentesco dos dependentes de funcionários
- DEP-DS-004: A tabela dependentes possui controles de auditoria via campos created_at e updated_at
- DEP-DS-005: A tabela dependentes garante unicidade através do campo id (chave primária)
- DEP-DS-006: A tabela dependentes suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- DEP-DS-007: A tabela dependentes categoriza o tipo de relacionamento familiar através de código numérico no campo grau_parentesco
- DEP-DS-008: A tabela dependentes possui cascade delete tanto para funcionário quanto para unidade

## Sinônimos

- DEP-SN-001: A tabela dependentes é sinônimo de: dependente, familiares de funcionários, beneficiários, dependentes de benefícios
- DEP-SN-002: O campo nome da tabela dependentes é sinônimo de: nome completo do dependente, nome do familiar
- DEP-SN-003: O campo numero_celular da tabela dependentes é sinônimo de: telefone, celular, contato, whatsapp
- DEP-SN-004: O campo grau_parentesco da tabela dependentes é sinônimo de: tipo de parentesco, relação familiar, vínculo familiar
- DEP-SN-005: O campo funcionario_id da tabela dependentes é sinônimo de: empregado, colaborador, titular

## Campos

### Identificação
- DEP-CP-ID-001: O campo id da tabela dependentes é a chave primária do tipo char(36) UUID que identifica unicamente cada dependente
- DEP-CP-ID-002: O campo funcionario_id da tabela dependentes é chave estrangeira char(36) UUID obrigatória que referencia o funcionário titular em funcionarios(id)
- DEP-CP-ID-003: O campo tenant_id da tabela dependentes é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)

### Dados Pessoais
- DEP-CP-PS-001: O campo nome da tabela dependentes é varchar(60) obrigatório que armazena o nome completo do dependente

### Contato
- DEP-CP-CT-001: O campo numero_celular da tabela dependentes é varchar(20) opcional que armazena o número de telefone celular do dependente

### Outros
- DEP-CP-OT-001: O campo grau_parentesco da tabela dependentes é tinyint obrigatório que categoriza numericamente o tipo de relacionamento familiar

### Sistema
- DEP-CP-SY-001: O campo tenant_id da tabela dependentes é a referência à unidade para isolamento multi-tenant
- DEP-CP-SY-002: O campo created_at da tabela dependentes é timestamp opcional que registra a data e hora de criação do registro
- DEP-CP-SY-003: O campo updated_at da tabela dependentes é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- DEP-RL-001: A tabela dependentes se relaciona com funcionarios através do campo funcionario_id identificando o funcionário titular
- DEP-RL-002: A tabela dependentes se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- DEP-RL-003: A tabela dependentes possui índice dependentes_funcionario_id_foreign para otimizar consultas por funcionário
- DEP-RL-004: A tabela dependentes possui índice dependentes_tenant_id_foreign para otimizar consultas por unidade
- DEP-RL-005: A tabela dependentes possui constraint dependentes_funcionario_id_foreign com foreign key para funcionarios(id) e ON DELETE CASCADE
- DEP-RL-006: A tabela dependentes possui constraint dependentes_tenant_id_foreign com foreign key para unidades(id) e ON DELETE CASCADE

## Valores possíveis

- DEP-VP-001: O campo grau_parentesco pode ter valores como: 1 (cônjuge/companheiro), 2 (filho/filha), 3 (pai/mãe), 4 (irmão/irmã), 5 (avô/avó), 6 (neto/neta), 7 (sobrinho/sobrinha), ou outras categorias de parentesco
- DEP-VP-002: O campo nome aceita até 60 caracteres para o nome completo do dependente
- DEP-VP-003: O campo numero_celular aceita até 20 caracteres permitindo formatos variados: "(00) 00000-0000", "00000000000", etc

## Regras de Negócio

- DEP-RN-001: A tabela dependentes permite cadastro de múltiplos dependentes por funcionário sem limite definido
- DEP-RN-002: A tabela dependentes categoriza o grau de parentesco através de código numérico facilitando relatórios e regras de benefícios
- DEP-RN-003: A tabela dependentes permite contato telefônico opcional do dependente para situações de emergência
- DEP-RN-004: A tabela dependentes possui cascade delete para funcionário garantindo exclusão automática de dependentes ao remover funcionário
- DEP-RN-005: A tabela dependentes possui cascade delete para unidade garantindo exclusão automática ao remover unidade
- DEP-RN-006: A tabela dependentes possui isolamento por unidade através de tenant_id permitindo gestão multi-tenant
- DEP-RN-008: A tabela dependentes é fundamental para gestão de benefícios de funcionários como plano de saúde, vale-transporte, salário-família
- DEP-RN-009: A tabela dependentes complementa a tabela dados_familias com funcionalidade mais robusta incluindo grau de parentesco e multi-tenancy
