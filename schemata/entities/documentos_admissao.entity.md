---
entity: documentos_admissao
type:
  - entity
  - entidade
table_name: documentos_admissao
related_to:
  - tipo_documento_admissao
  - processo_admissional
domain: recursos_humanos
tags:
  - documento
  - admissao
  - recursos_humanos
  - cadastro
  - funcionario
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table documentos_admissao

## Descrição Semântica

- DAD-DS-001: A tabela documentos_admissao é responsável por armazenar a catalogação de tipos de documentos necessários para processos admissionais
- DAD-DS-002: A tabela documentos_admissao possui chave primária UUID representada pelo campo id
- DAD-DS-003: A tabela documentos_admissao armazena dados sobre a descrição de cada tipo de documento admissional
- DAD-DS-004: A tabela documentos_admissao possui controles de auditoria via campos created_at e updated_at
- DAD-DS-005: A tabela documentos_admissao funciona como um catálogo ou dicionário de documentos requeridos em admissões
- DAD-DS-006: A tabela documentos_admissao é uma tabela de configuração que define quais documentos são necessários no processo de contratação
- DAD-DS-007: A tabela documentos_admissao serve como base para checklist de documentação em processos admissionais

## Sinônimos

- DAD-SN-001: A tabela documentos_admissao é sinônimo de: documento de admissão, documentos de admissão, tipos de documentos admissionais, catálogo de documentos RH, checklist admissional, documentação obrigatória
- DAD-SN-002: O campo descricao da tabela documentos_admissao é sinônimo de: nome do documento, tipo de documento, descrição do item, identificação do documento

## Campos

### Identificação (CP-ID)

- DAD-CP-ID-001: O campo id da tabela documentos_admissao é do tipo char(36) UUID, chave primária, obrigatório, que identifica unicamente cada tipo de documento admissional

### Documento (CP-DC)

- DAD-CP-DC-001: O campo descricao da tabela documentos_admissao é do tipo varchar(100), obrigatório, que armazena a descrição ou nome do tipo de documento admissional

### Sistema (CP-SY)

- DAD-CP-SY-001: O campo created_at da tabela documentos_admissao é do tipo timestamp, opcional, que registra a data e hora de criação do registro
- DAD-CP-SY-002: O campo updated_at da tabela documentos_admissao é do tipo timestamp, opcional, que registra a data e hora da última atualização

## Relacionamentos

- DAD-RL-001: A tabela documentos_admissao é referenciada por tipo_documento_admissao para associação de tipos de documentos
- DAD-RL-002: A tabela documentos_admissao pode ser referenciada por processo_admissional para checklist de documentação
- DAD-RL-003: A tabela documentos_admissao possui relacionamento 1:N com outras tabelas que referenciam tipos de documentos admissionais

## Valores possíveis

- DAD-VP-001: O campo descricao da tabela documentos_admissao pode conter valores como: 'RG', 'CPF', 'Carteira de Trabalho', 'Comprovante de Residência', 'Certidão de Nascimento', 'Título de Eleitor', 'Certificado de Reservista', 'Foto 3x4', 'Cartão PIS/PASEP', 'Exame Admissional', 'Comprovante de Escolaridade', etc
- DAD-VP-002: O campo descricao da tabela documentos_admissao deve ser descritivo e autoexplicativo sobre o tipo de documento

## Regras de Negócio

- DAD-RN-001: A tabela documentos_admissao funciona como tabela de configuração do sistema
- DAD-RN-002: Registros da tabela documentos_admissao devem ter descrições únicas e claras para evitar duplicidade
- DAD-RN-003: A tabela documentos_admissao é utilizada para padronizar os documentos solicitados em processos admissionais
- DAD-RN-004: A tabela documentos_admissao permite gerenciar de forma centralizada quais documentos são necessários para contratação
- DAD-RN-005: A tabela documentos_admissao é essencial para compliance trabalhista e gestão de RH
- DAD-RN-006: A tabela documentos_admissao não armazena os arquivos físicos, apenas define os tipos de documentos requeridos
- DAD-RN-007: A tabela documentos_admissao permite criar checklists personalizados para diferentes tipos de admissão ou cargos
