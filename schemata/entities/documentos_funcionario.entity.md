---
entity: documentos_funcionario
type:
  - entity
  - entidade
table_name: documentos_funcionario
related_to:
  - funcionarios
domain: recursos_humanos
tags:
  - documento
  - funcionario
  - recursos_humanos
  - arquivo
  - anexo
  - PII
  - LGPD
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table documentos_funcionario

## Descrição Semântica

- DFU-DS-001: A tabela documentos_funcionario é responsável por armazenar referências a documentos e arquivos anexados aos funcionários
- DFU-DS-002: A tabela documentos_funcionario possui chave primária UUID representada pelo campo id
- DFU-DS-003: A tabela documentos_funcionario armazena dados sobre identificação do documento, tipo, caminho de armazenamento e nome do arquivo
- DFU-DS-004: A tabela documentos_funcionario possui controles de auditoria via campos created_at e updated_at
- DFU-DS-005: A tabela documentos_funcionario mantém vínculo obrigatório com funcionarios através do campo funcionario_id
- DFU-DS-006: A tabela documentos_funcionario permite anexar múltiplos documentos para cada funcionário
- DFU-DS-007: A tabela documentos_funcionario armazena metadados de arquivos mas não o conteúdo binário dos documentos
- DFU-DS-008: A tabela documentos_funcionario suporta categorização de documentos através do campo tipo

## Sinônimos

- DFU-SN-001: A tabela documentos_funcionario é sinônimo de: documento de funcionário, documentos de funcionários, arquivos de RH, anexos de colaboradores, documentação trabalhista
- DFU-SN-002: O campo documento da tabela documentos_funcionario é sinônimo de: descrição do documento, identificação do arquivo, nome do documento
- DFU-SN-003: O campo tipo da tabela documentos_funcionario é sinônimo de: categoria do documento, classificação, tipo de arquivo, natureza do documento
- DFU-SN-004: O campo caminho_arquivo da tabela documentos_funcionario é sinônimo de: file_path, path, diretório, localização do arquivo
- DFU-SN-005: O campo nome_arquivo da tabela documentos_funcionario é sinônimo de: file_name, arquivo original, nome do upload, filename
- DFU-SN-006: O campo funcionario_id da tabela documentos_funcionario é sinônimo de: ID do funcionário, referência do colaborador, identificador do empregado

## Campos

### Identificação (CP-ID)

- DFU-CP-ID-001: O campo id da tabela documentos_funcionario é do tipo char(36) UUID, chave primária, obrigatório, que identifica unicamente cada documento anexado
- DFU-CP-ID-002: O campo funcionario_id da tabela documentos_funcionario é do tipo char(36) UUID, obrigatório, que referencia o funcionário ao qual o documento pertence

### Documento (CP-DC)

- DFU-CP-DC-001: O campo documento da tabela documentos_funcionario é do tipo varchar(200), obrigatório, que armazena a descrição ou identificação do documento
- DFU-CP-DC-002: O campo tipo da tabela documentos_funcionario é do tipo varchar(191), opcional, que categoriza o tipo ou natureza do documento
- DFU-CP-DC-003: O campo nome_arquivo da tabela documentos_funcionario é do tipo varchar(191), opcional, que armazena o nome físico do arquivo no sistema de armazenamento
- DFU-CP-DC-004: O campo caminho_arquivo da tabela documentos_funcionario é do tipo varchar(191), opcional, que armazena o caminho completo onde o arquivo está armazenado

### Sistema (CP-SY)

- DFU-CP-SY-001: O campo created_at da tabela documentos_funcionario é do tipo timestamp, opcional, que registra a data e hora de criação do registro
- DFU-CP-SY-002: O campo updated_at da tabela documentos_funcionario é do tipo timestamp, opcional, que registra a data e hora da última atualização

## Relacionamentos

- DFU-RL-001: A tabela documentos_funcionario se relaciona com funcionarios através do campo funcionario_id
- DFU-RL-002: A tabela documentos_funcionario possui relacionamento N:1 com funcionarios, onde um funcionário pode ter múltiplos documentos anexados
- DFU-RL-003: A tabela documentos_funcionario possui constraint de chave estrangeira documentos_funcionario_funcionario_id_foreign

## Valores possíveis

- DFU-VP-001: O campo tipo da tabela documentos_funcionario pode conter valores como: 'admissional', 'contratual', 'pessoal', 'comprovante', 'certificado', 'exame', 'atestado', etc
- DFU-VP-002: O campo caminho_arquivo da tabela documentos_funcionario pode conter caminhos relativos ou absolutos para o sistema de armazenamento de arquivos
- DFU-VP-003: O campo nome_arquivo da tabela documentos_funcionario tipicamente contém a extensão do arquivo (pdf, jpg, png, doc, etc)
- DFU-VP-004: O campo documento da tabela documentos_funcionario pode conter descrições como: 'RG', 'CPF', 'Carteira de Trabalho', 'Comprovante de Residência', 'Exame Admissional', 'Contrato de Trabalho', 'Termo de Confidencialidade', 'Certificado de Curso', etc

## Regras de Negócio

- DFU-RN-001: A tabela documentos_funcionario exige vinculação obrigatória a um funcionário válido
- DFU-RN-002: Registros da tabela documentos_funcionario devem ter pelo menos o campo documento preenchido como identificação mínima
- DFU-RN-003: A tabela documentos_funcionario permite múltiplos documentos por funcionário sem limite específico
- DFU-RN-004: A tabela documentos_funcionario armazena apenas metadados quando nome_arquivo e caminho_arquivo são preenchidos, o conteúdo binário é armazenado no sistema de arquivos
- DFU-RN-005: A tabela documentos_funcionario permite categorização flexível através do campo tipo para facilitar organização e busca
- DFU-RN-006: A tabela documentos_funcionario é essencial para compliance trabalhista e gestão documental de RH
- DFU-RN-007: A tabela documentos_funcionario permite rastreabilidade de quando documentos foram anexados através do campo created_at
- DFU-RN-008: A tabela documentos_funcionario pode armazenar documentos sem arquivo físico (apenas descrição) para rastreamento de documentos pendentes ou não digitalizados
