---
entity: tipodocumento_documento
type:
  - entity
  - entidade
table_name: tipodocumento_documento
related_to:
  - tipo_documento_admissao
  - documentos_admissao
domain: recursos_humanos
tags:
  - documentos
  - admissao
  - relacionamento
  - ordenacao
  - recursos_humanos
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table tipodocumento_documento

## Descrição Semântica

- TDD-DS-001: Definição de Tabela: A tabela tipodocumento_documento tem os campos id, tipo_documento_admissao_id, documento_id, order, created_at, updated_at
- TDD-DS-002: Definição de Tabela: A tabela tipodocumento_documento é responsável por armazenar o relacionamento entre tipos de documentos admissionais e documentos específicos
- TDD-DS-003: Definição de Campo: O campo id da tabela tipodocumento_documento é a chave primária UUID que identifica unicamente cada vinculação
- TDD-DS-004: Definição de Tabela: A tabela tipodocumento_documento armazena dados sobre vinculação e ordenação de documentos dentro de seus tipos
- TDD-DS-005: Definição de Tabela: A tabela tipodocumento_documento possui controles de auditoria via os campos created_at e updated_at
- TDD-DS-006: Definição de Tabela: A tabela tipodocumento_documento funciona como tabela associativa implementando relacionamento muitos-para-muitos
- TDD-DS-007: Definição de Tabela: A tabela tipodocumento_documento mantém informações operacionais sobre a ordem de exibição dos documentos

## Sinônimos

- TDD-SN-001: Definição de Sinônimos: A tabela tipodocumento_documento é sinônimo de: tipo documento, vinculação tipo-documento, associação de documentos admissionais, mapeamento documento-categoria
- TDD-SN-002: Definição de Sinônimos: O campo tipo_documento_admissao_id da tabela tipodocumento_documento é sinônimo de: categoria de documento, tipo de documentação, classificação
- TDD-SN-003: Definição de Sinônimos: O campo documento_id da tabela tipodocumento_documento é sinônimo de: documento específico, item documental, arquivo exigido
- TDD-SN-004: Definição de Sinônimos: O campo order da tabela tipodocumento_documento é sinônimo de: ordem, sequência, posição, prioridade

## Campos

### Identificação

- TDD-CP-ID-001: Definição de Campo: O campo id da tabela tipodocumento_documento é do tipo char(36) e representa a chave primária UUID que identifica unicamente cada vinculação
- TDD-CP-ID-002: Definição de Campo: O campo tipo_documento_admissao_id da tabela tipodocumento_documento é do tipo char(36), obrigatório, e representa a chave estrangeira que identifica o tipo de documento
- TDD-CP-ID-003: Definição de Campo: O campo documento_id da tabela tipodocumento_documento é do tipo char(36), obrigatório, e representa a chave estrangeira que identifica o documento específico

### Controle de Ordenação

- TDD-CP-OP-001: Definição de Campo: O campo order da tabela tipodocumento_documento é do tipo int, obrigatório, com valor padrão 0, e define a ordem de exibição do documento dentro de seu tipo

### Sistema

- TDD-CP-SY-001: Definição de Campo: O campo created_at da tabela tipodocumento_documento é do tipo timestamp e registra a data e hora de criação do registro
- TDD-CP-SY-002: Definição de Campo: O campo updated_at da tabela tipodocumento_documento é do tipo timestamp e registra a data e hora da última atualização do registro

## Relacionamentos

- TDD-RL-001: Definição de Relacionamento: A tabela tipodocumento_documento se relaciona com a tabela tipo_documento_admissao através do campo tipo_documento_admissao_id, estabelecendo uma relação N:1 onde múltiplas vinculações podem pertencer a um tipo
- TDD-RL-002: Definição de Relacionamento: A tabela tipodocumento_documento se relaciona com a tabela documentos_admissao através do campo documento_id, estabelecendo uma relação N:1 onde múltiplas vinculações podem referenciar um documento
- TDD-RL-003: Definição de Relacionamento: A tabela tipodocumento_documento implementa relacionamento muitos-para-muitos entre a tabela tipo_documento_admissao e a tabela documentos_admissao

## Valores possíveis

- TDD-VP-001: Definição de Valores Possível: O campo tipo_documento_admissao_id da tabela tipodocumento_documento pode conter UUIDs válidos que existem na tabela tipo_documento_admissao (ex: categorias "Guardião" ou "Administrativo")
- TDD-VP-002: Definição de Valores Possível: O campo documento_id da tabela tipodocumento_documento pode conter UUIDs válidos que existem na tabela documentos_admissao
- TDD-VP-003: Definição de Valores Possível: O campo order da tabela tipodocumento_documento pode ter valores inteiros de 0 em diante, definindo a sequência de apresentação (valores menores aparecem primeiro)
- TDD-VP-004: Definição de Valores Possível: O campo updated_at da tabela tipodocumento_documento pode ser NULL em registros que não foram atualizados desde a criação

## Regras de Negócio

- TDD-RN-001: Definição de Tabela: A tabela tipodocumento_documento permite que um documento específico seja categorizado em um tipo de documento admissional
- TDD-RN-002: Definição de Tabela: A tabela tipodocumento_documento permite que múltiplos documentos sejam agrupados sob um mesmo tipo
- TDD-RN-003: Definição de Campo: O campo order da tabela tipodocumento_documento define a sequência de exibição ou solicitação dos documentos dentro de cada categoria
- TDD-RN-004: Definição de Campo: Documentos com o campo order da tabela tipodocumento_documento com valor menor são exibidos primeiro na lista de documentos do tipo
- TDD-RN-005: Definição de Tabela: A tabela tipodocumento_documento permite organização hierárquica da documentação admissional por tipo e ordem
- TDD-RN-006: Definição de Tabela: A tabela tipodocumento_documento permite que cada vinculação tipo-documento tenha uma ordem diferente, permitindo priorização específica
- TDD-RN-007: Definição de Tabela: A tabela tipodocumento_documento facilita a gestão de checklists de documentos por categoria
- TDD-RN-008: Definição de Tabela: A tabela tipodocumento_documento permite que um mesmo documento possa potencialmente pertencer a múltiplos tipos se houver múltiplas vinculações
- TDD-RN-009: Definição de Campo: O campo order da tabela tipodocumento_documento permite criar fluxos lógicos de coleta de documentação (ex: documentos básicos primeiro, depois complementares)
- TDD-RN-010: Definição de Tabela: A tabela tipodocumento_documento suporta reorganização de documentos dentro de tipos sem afetar os registros de documentos reais
- TDD-RN-011: Definição de Campo: O campo updated_at da tabela tipodocumento_documento com valor NULL indica que a vinculação não foi modificada desde a criação inicial
