---
entity: tipo_documento_admissao
type:
  - entity
  - entidade
table_name: tipo_documento_admissao
related_to:
  - documentos_admissao
  - tipodocumento_documento
domain: recursos_humanos
tags:
  - documentos
  - admissao
  - tipos
  - configuracao
  - recursos_humanos
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table tipo_documento_admissao

## Descrição Semântica

- TDA-DS-001: A tabela tipo_documento_admissao é responsável por armazenar os tipos de documentos exigidos no processo de admissão de funcionários
- TDA-DS-002: A tabela tipo_documento_admissao possui chave primária UUID representada pelo campo id
- TDA-DS-003: A tabela tipo_documento_admissao armazena dados sobre categorias de documentos admissionais
- TDA-DS-004: A tabela tipo_documento_admissao possui controles de auditoria via campos created_at e updated_at
- TDA-DS-005: A tabela tipo_documento_admissao funciona como tabela de configuração para categorizar documentos admissionais

## Sinônimos

- TDA-SN-001: A tabela tipo_documento_admissao é sinônimo de: tipo de documento de admissão, tipos de documentos de admissão, categorias de documentos admissionais, tipos de documentação, classificação de documentos de admissão
- TDA-SN-002: O campo tipo_documento é sinônimo de: categoria de documento, tipo de documentação, classificação

## Campos

### Identificação

- TDA-CP-ID-001: O campo id da tabela tipo_documento_admissao é do tipo char(36) e representa a chave primária UUID que identifica unicamente cada tipo de documento

### Dados do Tipo

- TDA-CP-OT-001: O campo tipo_documento da tabela tipo_documento_admissao é do tipo varchar(100), obrigatório, e armazena o nome ou descrição do tipo de documento admissional

### Sistema

- TDA-CP-SY-001: O campo created_at da tabela tipo_documento_admissao é do tipo timestamp e registra a data e hora de criação do registro
- TDA-CP-SY-002: O campo updated_at da tabela tipo_documento_admissao é do tipo timestamp e registra a data e hora da última atualização do registro

## Relacionamentos

- TDA-RL-001: A tabela tipo_documento_admissao se relaciona conceitualmente com documentos_admissao que armazena os documentos reais por tipo
- TDA-RL-002: A tabela tipo_documento_admissao se relaciona conceitualmente com tipodocumento_documento que vincula tipos de documentos a documentos específicos

## Valores possíveis

- TDA-VP-001: O campo tipo_documento pode conter valores como: "Guardião" (documentos relacionados a guardiões ou responsáveis), "Administrativo" (documentos administrativos do processo)
- TDA-VP-002: O campo tipo_documento define categorias abrangentes para organizar a documentação admissional

## Regras de Negócio

- TDA-RN-001: A tabela tipo_documento_admissao funciona como tabela de configuração para categorizar documentos no processo de admissão
- TDA-RN-002: O campo tipo_documento deve ser único e descritivo para facilitar identificação da categoria
- TDA-RN-003: Os tipos "Guardião" e "Administrativo" representam duas categorias principais de documentação admissional
- TDA-RN-004: Documentos categorizados como "Guardião" provavelmente referem-se a documentação de responsáveis, tutores ou familiares
- TDA-RN-005: Documentos categorizados como "Administrativo" provavelmente referem-se a documentação interna do processo de contratação
- TDA-RN-006: A estrutura permite adição de novos tipos de documentos conforme necessidades do processo admissional evoluem
- TDA-RN-007: A tabela tipo_documento_admissao serve como referência para organizar e categorizar a documentação exigida na admissão
- TDA-RN-008: Cada tipo de documento pode estar associado a múltiplos documentos específicos através de tabelas relacionadas
