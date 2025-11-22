---
entity: guias
type:
  - entity
  - entidade
table_name: guias
related_to:
  - folders
domain: gestao_documentos
tags:
  - documentos
  - guias
  - arquivos
  - armazenamento
  - base_conhecimento
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table guias

## Descrição Semântica

- GUI-DS-001: Definição de Tabela: A tabela guias tem os campos id, folder_id, name, file_name, file_path, link, created_at, updated_at
- GUI-DS-002: Definição de Tabela: A tabela guias é responsável por armazenar documentos e guias de referência organizados em pastas
- GUI-DS-003: Definição de Tabela: A tabela guias possui chave primária UUID representada pelo campo id
- GUI-DS-004: Definição de Tabela: A tabela guias armazena dados sobre nome do documento, nome do arquivo físico, caminho de armazenamento, pasta de organização e link alternativo
- GUI-DS-005: Definição de Tabela: A tabela guias possui controles de auditoria via campos created_at e updated_at
- GUI-DS-006: Definição de Tabela: A tabela guias garante unicidade através do campo id (chave primária)
- GUI-DS-007: Definição de Tabela: A tabela guias não possui suporte a multi-tenancy explícito
- GUI-DS-008: Definição de Tabela: A tabela guias permite armazenar links externos além de arquivos locais através do campo link
- GUI-DS-009: Definição de Tabela: A tabela guias está relacionada obrigatoriamente a uma pasta através de folder_id
- GUI-DS-010: Definição de Tabela: A tabela guias permite armazenar documentos tanto localmente (file_path + file_name) quanto como links externos (link)
- GUI-DS-011: Definição de Tabela: A tabela guias organiza documentos em pastas através do campo folder_id permitindo estrutura hierárquica
- GUI-DS-012: Definição de Tabela: A tabela guias exige folder_id obrigatório garantindo que todo documento esteja categorizado
- GUI-DS-013: Definição de Tabela: A tabela guias diferencia nome descritivo (name) do nome físico do arquivo (file_name) para melhor apresentação
- GUI-DS-014: Definição de Tabela: A tabela guias permite link externo opcional possibilitando referência a documentos hospedados externamente
- GUI-DS-015: Definição de Tabela: A tabela guias é fundamental para gestão de conhecimento e documentação operacional da instituição

## Sinônimos

- GUI-SN-001: Definição de Sinônimos: A tabela guias é sinônimo de: guia, guias, documentos de referência, manuais, guias de procedimento, base de conhecimento, repositório de documentos
- GUI-SN-002: Definição de Sinônimos: O campo name da tabela guias é sinônimo de: título do documento, nome da guia, descrição
- GUI-SN-003: Definição de Sinônimos: O campo file_name da tabela guias é sinônimo de: nome do arquivo físico, nome original do arquivo
- GUI-SN-004: Definição de Sinônimos: O campo file_path da tabela guias é sinônimo de: caminho do arquivo, localização, diretório de armazenamento
- GUI-SN-005: Definição de Sinônimos: O campo folder_id da tabela guias é sinônimo de: pasta, categoria, grupo de documentos
- GUI-SN-006: Definição de Sinônimos: O campo link da tabela guias é sinônimo de: URL externa, link de referência, endereço web

## Campos

### Identificação
- GUI-CP-ID-001: Definição de Campo: O campo id da tabela guias é a chave primária do tipo char(36) UUID que identifica unicamente cada guia/documento
- GUI-CP-ID-002: Definição de Campo: O campo folder_id da tabela guias é char(36) UUID obrigatório que referencia a pasta organizadora

### Documentos
- GUI-CP-DC-001: Definição de Campo: O campo name da tabela guias é varchar(191) obrigatório que armazena o título ou nome descritivo do documento
- GUI-CP-DC-002: Definição de Campo: O campo file_name da tabela guias é varchar(191) obrigatório que armazena o nome do arquivo físico incluindo extensão
- GUI-CP-DC-003: Definição de Campo: O campo file_path da tabela guias é varchar(191) opcional que armazena o caminho completo ou relativo do arquivo no sistema de armazenamento
- GUI-CP-DC-004: Definição de Campo: O campo link da tabela guias é varchar(191) opcional que armazena URL externa como alternativa ou complemento ao arquivo local

### Sistema
- GUI-CP-SY-001: Definição de Campo: O campo created_at da tabela guias é timestamp opcional que registra a data e hora de criação do registro
- GUI-CP-SY-002: Definição de Campo: O campo updated_at da tabela guias é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- GUI-RL-001: Definição de Relacionamento: A tabela guias possui relacionamento implícito com a tabela folders através do campo folder_id para organização hierárquica de documentos

## Valores possíveis

- GUI-VP-001: Definição de Valores Possível: O campo name da tabela guias aceita até 191 caracteres para títulos descritivos como: "Guia de Cuidados com Idosos", "Manual de Procedimentos", "Protocolo de Emergência"
- GUI-VP-002: Definição de Valores Possível: O campo file_name da tabela guias aceita até 191 caracteres com extensões de arquivo como: "manual_cuidador.pdf", "procedimento_01.docx", "guia_medicacao.xlsx"
- GUI-VP-003: Definição de Valores Possível: O campo file_path da tabela guias aceita até 191 caracteres com caminhos como: "storage/guias/2023/", "docs/manuais/", "/var/www/uploads/documentos/"
- GUI-VP-004: Definição de Valores Possível: O campo link da tabela guias aceita até 191 caracteres com URLs como: "https://exemplo.com/manual", "https://drive.google.com/file/123", "http://portal.saude.gov.br/guia"
