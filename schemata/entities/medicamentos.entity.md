---
entity: medicamentos
type:
  - entity
  - entidade
table_name: medicamentos
related_to:
  - prescricao_medicos
  - prescrioes_realizadas
domain: saude
tags:
  - saude
  - medicamentos
  - farmacia
  - prescricao
  - catalogo
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table medicamentos

## Descrição Semântica

- MED-DS-001: Definição de Tabela: A tabela medicamentos tem os campos id, nome, via_administracao, dosagem, restricao, descricao, efeitos_colaterais, created_at, updated_at
- MED-DS-002: Definição de Tabela: A tabela medicamentos é responsável por armazenar o catálogo de medicamentos utilizados no sistema
- MED-DS-003: Definição de Tabela: A tabela medicamentos possui chave primária UUID representada pelo campo id
- MED-DS-004: Definição de Tabela: A tabela medicamentos armazena dados sobre nome, via de administração, dosagem, restrições, descrição e efeitos colaterais
- MED-DS-005: Definição de Tabela: A tabela medicamentos possui controles de auditoria via campos created_at e updated_at
- MED-DS-006: Definição de Tabela: A tabela medicamentos garante unicidade através do campo id (chave primária)
- MED-DS-007: Definição de Tabela: A tabela medicamentos mantém informações técnicas sobre medicamentos para referência em prescrições médicas
- MED-DS-008: Definição de Tabela: A tabela medicamentos é uma tabela de referência centralizada para uso em prescrições e controle de medicação
- MED-DS-009: Definição de Tabela: A tabela medicamentos permite padronizar informações sobre medicamentos no sistema
- MED-DS-010: Definição de Tabela: A tabela medicamentos não possui campo tenant_id sendo compartilhada globalmente para referência em todas as unidades
- MED-DS-011: Definição de Tabela: A tabela medicamentos serve como catálogo centralizado de referência para prescrições médicas
- MED-DS-012: Definição de Tabela: A tabela medicamentos não possui controles de soft delete
- MED-DS-013: Definição de Tabela: A tabela medicamentos permite manter um registro histórico de medicamentos utilizados no sistema
- MED-DS-014: Definição de Tabela: A tabela medicamentos não possui vinculação direta com assistidos, sendo uma tabela de referência geral

## Sinônimos

- MED-SN-001: Definição de Sinônimos: A tabela medicamentos é sinônimo de: medicamento, medicamentos, catálogo de medicamentos, base de medicamentos, registro de fármacos, dicionário farmacêutico
- MED-SN-002: Definição de Sinônimos: O campo nome da tabela medicamentos é sinônimo de: nome do medicamento, fármaco, princípio ativo, nome comercial
- MED-SN-003: Definição de Sinônimos: O campo via_administracao da tabela medicamentos é sinônimo de: forma de administração, rota de administração, via de aplicação
- MED-SN-004: Definição de Sinônimos: O campo dosagem da tabela medicamentos é sinônimo de: dose, concentração, posologia padrão
- MED-SN-005: Definição de Sinônimos: O campo restricao da tabela medicamentos é sinônimo de: contraindicações, limitações de uso, restrições de uso
- MED-SN-006: Definição de Sinônimos: O campo efeitos_colaterais da tabela medicamentos é sinônimo de: reações adversas, efeitos secundários, efeitos indesejados

## Campos

### Identificação
- MED-CP-ID-001: Definição de Campo: O campo id da tabela medicamentos é a chave primária UUID do tipo char(36)

### Operacional
- MED-CP-OP-001: Definição de Campo: O campo nome da tabela medicamentos é um campo varchar(100) obrigatório que identifica o medicamento
- MED-CP-OP-002: Definição de Campo: O campo via_administracao da tabela medicamentos é um campo tinyint obrigatório que define a via de administração do medicamento
- MED-CP-OP-003: Definição de Campo: O campo dosagem da tabela medicamentos é um campo varchar(191) obrigatório que especifica a dosagem padrão
- MED-CP-OP-004: Definição de Campo: O campo restricao da tabela medicamentos é um campo text opcional que descreve restrições e contraindicações
- MED-CP-OP-005: Definição de Campo: O campo descricao da tabela medicamentos é um campo text opcional que contém informações gerais sobre o medicamento
- MED-CP-OP-006: Definição de Campo: O campo efeitos_colaterais da tabela medicamentos é um campo text opcional que lista possíveis efeitos colaterais

### Sistema
- MED-CP-SY-001: Definição de Campo: O campo created_at da tabela medicamentos é um timestamp que registra a data e hora de criação do registro
- MED-CP-SY-002: Definição de Campo: O campo updated_at da tabela medicamentos é um timestamp que registra a data e hora da última atualização do registro

## Relacionamentos

- MED-RL-001: Definição de Relacionamento: A tabela medicamentos serve como referência para a tabela prescricao_medicos
- MED-RL-002: Definição de Relacionamento: A tabela medicamentos serve como referência para a tabela prescrioes_realizadas
- MED-RL-003: Definição de Relacionamento: A tabela medicamentos é uma tabela mestre para padronização de informações farmacológicas

## Valores possíveis

- MED-VP-001: Definição de Valores Possível: O campo via_administracao da tabela medicamentos pode ter valores numéricos representando: 1 (Oral), 2 (Intravenosa), 3 (Intramuscular), 4 (Subcutânea), 5 (Tópica), 6 (Sublingual), 7 (Inalatória), 8 (Retal), 9 (Oftálmica), 10 (Nasal)
- MED-VP-002: Definição de Valores Possível: O campo dosagem da tabela medicamentos pode conter valores como: "500mg", "10mg/ml", "100mcg", "50UI", etc.
- MED-VP-003: Definição de Valores Possível: O campo nome da tabela medicamentos pode conter nomes comerciais ou princípios ativos como: "Dipirona", "Paracetamol", "Omeprazol", etc.
