---
entity: documentos_candidato_assistidos
type:
  - entity
  - entidade
table_name: documentos_candidato_assistidos
related_to:
  - candidato_assistidos
domain: documentacao_cuidados
tags:
  - documento
  - candidato
  - assistido
  - arquivo
  - anexo
  - PHI
  - LGPD
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table documentos_candidato_assistidos

## Descrição Semântica

- DCA-DS-001: A tabela documentos_candidato_assistidos é responsável por armazenar referências a documentos e arquivos anexados aos candidatos a assistidos
- DCA-DS-002: A tabela documentos_candidato_assistidos possui chave primária UUID representada pelo campo id
- DCA-DS-003: A tabela documentos_candidato_assistidos armazena dados sobre identificação do documento, caminho de armazenamento e nome do arquivo
- DCA-DS-004: A tabela documentos_candidato_assistidos possui controles de auditoria via campos created_at e updated_at
- DCA-DS-005: A tabela documentos_candidato_assistidos mantém vínculo obrigatório com candidato_assistidos através do campo candidato_assistido_id
- DCA-DS-006: A tabela documentos_candidato_assistidos permite anexar múltiplos documentos para cada candidato a assistido
- DCA-DS-007: A tabela documentos_candidato_assistidos armazena metadados de arquivos mas não o conteúdo binário dos documentos

## Sinônimos

- DCA-SN-001: A tabela documentos_candidato_assistidos é sinônimo de: documento de candidato a assistido, documentos de candidatos a assistidos, documentos de candidatos, arquivos de candidatura, anexos de candidatos a assistidos, documentação de triagem
- DCA-SN-002: O campo name da tabela documentos_candidato_assistidos é sinônimo de: nome do documento, título do arquivo, descrição do documento, identificação
- DCA-SN-003: O campo file_path da tabela documentos_candidato_assistidos é sinônimo de: caminho do arquivo, path, diretório, localização do arquivo
- DCA-SN-004: O campo file_name da tabela documentos_candidato_assistidos é sinônimo de: nome físico do arquivo, arquivo original, nome do upload, filename
- DCA-SN-005: O campo candidato_assistido_id da tabela documentos_candidato_assistidos é sinônimo de: ID do candidato, referência do candidato a assistido, identificador do potencial assistido

## Campos

### Identificação (CP-ID)

- DCA-CP-ID-001: O campo id da tabela documentos_candidato_assistidos é do tipo char(36) UUID, chave primária, obrigatório, que identifica unicamente cada documento anexado
- DCA-CP-ID-002: O campo candidato_assistido_id da tabela documentos_candidato_assistidos é do tipo char(36) UUID, obrigatório, que referencia o candidato a assistido ao qual o documento pertence

### Documento (CP-DC)

- DCA-CP-DC-001: O campo name da tabela documentos_candidato_assistidos é do tipo varchar(191), obrigatório, que armazena o nome ou descrição do documento
- DCA-CP-DC-002: O campo file_path da tabela documentos_candidato_assistidos é do tipo varchar(191), obrigatório, que armazena o caminho completo onde o arquivo está armazenado
- DCA-CP-DC-003: O campo file_name da tabela documentos_candidato_assistidos é do tipo varchar(191), obrigatório, que armazena o nome físico do arquivo no sistema de armazenamento

### Sistema (CP-SY)

- DCA-CP-SY-001: O campo created_at da tabela documentos_candidato_assistidos é do tipo timestamp, opcional, que registra a data e hora de criação do registro
- DCA-CP-SY-002: O campo updated_at da tabela documentos_candidato_assistidos é do tipo timestamp, opcional, que registra a data e hora da última atualização

## Relacionamentos

- DCA-RL-001: A tabela documentos_candidato_assistidos se relaciona com candidato_assistidos através do campo candidato_assistido_id
- DCA-RL-002: A tabela documentos_candidato_assistidos possui relacionamento N:1 com candidato_assistidos, onde um candidato pode ter múltiplos documentos anexados
- DCA-RL-003: A tabela documentos_candidato_assistidos não possui constraint de chave estrangeira explícita, mas mantém integridade referencial lógica com candidato_assistidos

## Valores possíveis

- DCA-VP-001: O campo file_path da tabela documentos_candidato_assistidos pode conter caminhos relativos ou absolutos para o sistema de armazenamento de arquivos
- DCA-VP-002: O campo file_name da tabela documentos_candidato_assistidos tipicamente contém a extensão do arquivo (pdf, jpg, png, doc, etc)
- DCA-VP-003: O campo name da tabela documentos_candidato_assistidos pode conter descrições como: 'RG', 'CPF', 'Laudo Médico', 'Receita', 'Exame', 'Comprovante de Residência', 'Foto', etc

## Regras de Negócio

- DCA-RN-001: A tabela documentos_candidato_assistidos exige vinculação obrigatória a um candidato a assistido válido
- DCA-RN-002: Registros da tabela documentos_candidato_assistidos devem ter todos os campos de identificação de arquivo preenchidos (name, file_path, file_name)
- DCA-RN-003: A tabela documentos_candidato_assistidos permite múltiplos documentos por candidato sem limite específico
- DCA-RN-004: A tabela documentos_candidato_assistidos armazena apenas metadados, o conteúdo binário é armazenado no sistema de arquivos referenciado por file_path
- DCA-RN-005: A tabela documentos_candidato_assistidos não implementa soft delete, documentos podem ser removidos fisicamente
- DCA-RN-006: A tabela documentos_candidato_assistidos é essencial para processo de triagem e análise de candidaturas de assistidos
- DCA-RN-007: A tabela documentos_candidato_assistidos permite rastreabilidade de quando documentos foram anexados através do campo created_at
- DCA-RN-008: A tabela documentos_candidato_assistidos armazena documentação que pode ser posteriormente transferida quando o candidato for aprovado e convertido em assistido
