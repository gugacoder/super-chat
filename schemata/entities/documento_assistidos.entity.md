---
entity: documento_assistidos
type:
  - entity
  - entidade
table_name: documento_assistidos
related_to:
  - assistidos
domain: documentacao_cuidados
tags:
  - documento
  - assistido
  - arquivo
  - anexo
  - PHI
  - LGPD
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table documento_assistidos

## Descrição Semântica

- DAS-DS-001: A tabela documento_assistidos é responsável por armazenar referências a documentos e arquivos anexados aos assistidos
- DAS-DS-002: A tabela documento_assistidos possui chave primária UUID representada pelo campo id
- DAS-DS-003: A tabela documento_assistidos armazena dados sobre identificação do documento, caminho de armazenamento e nome do arquivo
- DAS-DS-004: A tabela documento_assistidos possui controles de auditoria via campos created_at e updated_at
- DAS-DS-005: A tabela documento_assistidos mantém vínculo obrigatório com assistidos através do campo assistido_id
- DAS-DS-006: A tabela documento_assistidos permite anexar múltiplos documentos para cada assistido
- DAS-DS-007: A tabela documento_assistidos armazena metadados de arquivos mas não o conteúdo binário dos documentos

## Sinônimos

- DAS-SN-001: A tabela documento_assistidos é sinônimo de: documento de assistido, documentos de assistidos, arquivos de pacientes, anexos de assistidos, arquivos médicos
- DAS-SN-002: O campo name da tabela documento_assistidos é sinônimo de: nome do documento, título do arquivo, descrição do documento, identificação
- DAS-SN-003: O campo file_path da tabela documento_assistidos é sinônimo de: caminho do arquivo, path, diretório, localização do arquivo
- DAS-SN-004: O campo file_name da tabela documento_assistidos é sinônimo de: nome físico do arquivo, arquivo original, nome do upload, filename
- DAS-SN-005: O campo assistido_id da tabela documento_assistidos é sinônimo de: ID do assistido, referência do paciente, identificador do assistido

## Campos

### Identificação (CP-ID)

- DAS-CP-ID-001: O campo id da tabela documento_assistidos é do tipo char(36) UUID, chave primária, obrigatório, que identifica unicamente cada documento anexado
- DAS-CP-ID-002: O campo assistido_id da tabela documento_assistidos é do tipo char(36) UUID, obrigatório, que referencia o assistido ao qual o documento pertence

### Documento (CP-DC)

- DAS-CP-DC-001: O campo name da tabela documento_assistidos é do tipo varchar(191), obrigatório, que armazena o nome ou descrição do documento
- DAS-CP-DC-002: O campo file_path da tabela documento_assistidos é do tipo varchar(191), obrigatório, que armazena o caminho completo onde o arquivo está armazenado
- DAS-CP-DC-003: O campo file_name da tabela documento_assistidos é do tipo varchar(191), obrigatório, que armazena o nome físico do arquivo no sistema de armazenamento

### Sistema (CP-SY)

- DAS-CP-SY-001: O campo created_at da tabela documento_assistidos é do tipo timestamp, opcional, que registra a data e hora de criação do registro
- DAS-CP-SY-002: O campo updated_at da tabela documento_assistidos é do tipo timestamp, opcional, que registra a data e hora da última atualização

## Relacionamentos

- DAS-RL-001: A tabela documento_assistidos se relaciona com assistidos através do campo assistido_id
- DAS-RL-002: A tabela documento_assistidos possui relacionamento N:1 com assistidos, onde um assistido pode ter múltiplos documentos anexados
- DAS-RL-003: A tabela documento_assistidos não possui constraint de chave estrangeira explícita, mas mantém integridade referencial lógica com assistidos

## Valores possíveis

- DAS-VP-001: O campo file_path da tabela documento_assistidos pode conter caminhos relativos ou absolutos para o sistema de armazenamento de arquivos
- DAS-VP-002: O campo file_name da tabela documento_assistidos tipicamente contém a extensão do arquivo (pdf, jpg, png, doc, etc)
- DAS-VP-003: O campo name da tabela documento_assistidos pode conter descrições como: 'RG', 'CPF', 'Laudo Médico', 'Receita', 'Exame', etc

## Regras de Negócio

- DAS-RN-001: A tabela documento_assistidos exige vinculação obrigatória a um assistido válido
- DAS-RN-002: Registros da tabela documento_assistidos devem ter todos os campos de identificação de arquivo preenchidos (name, file_path, file_name)
- DAS-RN-003: A tabela documento_assistidos permite múltiplos documentos por assistido sem limite específico
- DAS-RN-004: A tabela documento_assistidos armazena apenas metadados, o conteúdo binário é armazenado no sistema de arquivos referenciado por file_path
- DAS-RN-005: A tabela documento_assistidos não implementa soft delete, documentos podem ser removidos fisicamente
- DAS-RN-006: A tabela documento_assistidos é essencial para gestão documental e compliance de registros médicos
- DAS-RN-007: A tabela documento_assistidos permite rastreabilidade de quando documentos foram anexados através do campo created_at
