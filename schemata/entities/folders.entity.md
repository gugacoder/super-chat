---
entity: folders
type:
  - entity
  - entidade
table_name: folders
related_to:
  - folders
domain: gestao_documentos
tags:
  - pastas
  - organizacao_arquivos
  - gestao_documentos
  - hierarquia
  - categorias
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table folders

## Descrição Semântica

- FLD-DS-001: Definição de Tabela: A tabela folders tem os campos id, parent_id, name, category, path, color, created_at, updated_at
- FLD-DS-002: Definição de Tabela: A tabela folders é responsável por armazenar estrutura hierárquica de pastas para organização de documentos e arquivos no sistema
- FLD-DS-003: Definição de Tabela: A tabela folders possui chave primária UUID representada pelo campo id
- FLD-DS-004: Definição de Tabela: A tabela folders armazena nome, categoria, caminho físico, pasta pai e cor de identificação visual das pastas
- FLD-DS-005: Definição de Tabela: A tabela folders possui controles de auditoria via campos created_at e updated_at
- FLD-DS-006: Definição de Tabela: A tabela folders garante unicidade através do campo id (chave primária)
- FLD-DS-007: Definição de Tabela: A tabela folders não possui campo tenant_id sendo compartilhada globalmente para organização de documentos do sistema
- FLD-DS-008: Definição de Tabela: A tabela folders implementa hierarquia através de auto-relacionamento via campo parent_id permitindo árvore de pastas e subpastas
- FLD-DS-009: Definição de Tabela: A tabela folders utiliza cascade delete para remover automaticamente subpastas quando pasta pai é excluída
- FLD-DS-010: Definição de Tabela: A tabela folders implementa estrutura hierárquica permitindo organização multinível de pastas e subpastas
- FLD-DS-011: Definição de Tabela: A tabela folders utiliza exclusão em cascata garantindo que ao excluir pasta pai todas as subpastas sejam removidas automaticamente
- FLD-DS-012: Definição de Tabela: A tabela folders permite categorização de pastas através do campo category facilitando filtros e agrupamentos
- FLD-DS-013: Definição de Tabela: A tabela folders armazena caminho físico permitindo integração entre estrutura lógica (banco) e física (sistema de arquivos)
- FLD-DS-014: Definição de Tabela: A tabela folders suporta identificação visual através de cores facilitando navegação e reconhecimento na interface
- FLD-DS-015: Definição de Tabela: A tabela folders com 48 registros indica estrutura organizacional estabelecida para gestão documental
- FLD-DS-016: Definição de Tabela: A tabela folders não possui multi-tenancy sendo compartilhada globalmente mas pode ser filtrada por categorias específicas de unidades
- FLD-DS-017: Definição de Tabela: A tabela folders pode ser utilizada para organização de diversos tipos de documentos (contratos, admissão, férias, financeiro)
- FLD-DS-018: Definição de Tabela: A tabela folders permite navegação em árvore através de consultas recursivas pela hierarquia parent_id
- FLD-DS-019: Definição de Tabela: A tabela folders deve prevenir ciclos na hierarquia garantindo que parent_id nunca aponte para si mesmo ou descendentes
- FLD-DS-020: Definição de Campo: O campo name da tabela folders armazena o nome da pasta
- FLD-DS-021: Definição de Campo: O campo category da tabela folders armazena a categoria ou tipo funcional da pasta
- FLD-DS-022: Definição de Campo: O campo path da tabela folders armazena o caminho físico no sistema de arquivos onde a pasta está localizada
- FLD-DS-023: Definição de Campo: O campo color da tabela folders armazena código de cor para identificação visual da pasta na interface
- FLD-DS-024: Definição de Campo: O campo parent_id da tabela folders referencia a pasta pai em folders(id)

## Sinônimos

- FLD-SN-001: Definição de Sinônimos: A tabela folders é sinônimo de: pasta, pastas, diretórios, pastas de arquivos, categorias de documentos, estrutura de organização
- FLD-SN-002: Definição de Sinônimos: O campo name da tabela folders é sinônimo de: nome da pasta, título do diretório, denominação da categoria
- FLD-SN-003: Definição de Sinônimos: O campo category da tabela folders é sinônimo de: tipo de pasta, classificação, grupo funcional
- FLD-SN-004: Definição de Sinônimos: O campo path da tabela folders é sinônimo de: caminho físico, localização no sistema de arquivos, diretório no servidor
- FLD-SN-005: Definição de Sinônimos: O campo parent_id da tabela folders é sinônimo de: pasta pai, diretório superior, nível acima na hierarquia
- FLD-SN-006: Definição de Sinônimos: O campo color da tabela folders é sinônimo de: cor de identificação, marcador visual, código de cor

## Campos

### Identificação
- FLD-CP-ID-001: Definição de Campo: O campo id da tabela folders é a chave primária do tipo char(36) UUID que identifica unicamente cada pasta
- FLD-CP-ID-002: Definição de Campo: O campo parent_id da tabela folders é chave estrangeira char(36) UUID opcional que referencia a pasta pai em folders(id)

### Outros
- FLD-CP-OT-001: Definição de Campo: O campo name da tabela folders é varchar(191) obrigatório que armazena o nome da pasta
- FLD-CP-OT-002: Definição de Campo: O campo category da tabela folders é varchar(191) opcional que armazena a categoria ou tipo funcional da pasta
- FLD-CP-OT-003: Definição de Campo: O campo path da tabela folders é varchar(191) opcional que armazena o caminho físico no sistema de arquivos onde a pasta está localizada
- FLD-CP-OT-004: Definição de Campo: O campo color da tabela folders é varchar(191) opcional que armazena código de cor para identificação visual da pasta na interface

### Sistema
- FLD-CP-SY-001: Definição de Campo: O campo created_at da tabela folders é timestamp opcional que registra a data e hora de criação da pasta
- FLD-CP-SY-002: Definição de Campo: O campo updated_at da tabela folders é timestamp opcional que registra a data e hora da última atualização da pasta

## Relacionamentos

- FLD-RL-001: Definição de Relacionamento: A tabela folders possui auto-relacionamento através do campo parent_id criando estrutura hierárquica de pastas e subpastas
- FLD-RL-002: Definição de Relacionamento: A tabela folders possui constraint folders_parent_id_foreign com ON DELETE CASCADE garantindo exclusão em cascata de subpastas
- FLD-RL-003: Definição de Relacionamento: A tabela folders possui índice folders_parent_id_foreign para otimizar consultas de subpastas por pasta pai
- FLD-RL-004: Definição de Relacionamento: A tabela folders pode ter múltiplos níveis de hierarquia através de relacionamento recursivo pai-filho
- FLD-RL-005: Definição de Relacionamento: A tabela folders pode ser referenciada por outras tabelas de documentos para categorização e organização

## Valores possíveis

- FLD-VP-001: Definição de Valores Possível: O campo name da tabela folders pode conter nomes descritivos de pastas como: "Contratos", "RH", "Financeiro", "Documentos Admissionais", "Férias"
- FLD-VP-002: Definição de Valores Possível: O campo category da tabela folders pode conter classificações como: "administrativo", "operacional", "financeiro", "juridico", "rh"
- FLD-VP-003: Definição de Valores Possível: O campo path da tabela folders pode conter caminhos de sistema de arquivos como: "/storage/documents", "/uploads/contratos", "/files/rh"
- FLD-VP-004: Definição de Valores Possível: O campo color da tabela folders pode conter códigos hexadecimais de cores como: "#FF5733", "#3498DB", "#2ECC71" ou nomes de cores
- FLD-VP-005: Definição de Valores Possível: O campo parent_id da tabela folders é NULL para pastas raiz (nível superior) e contém UUID para subpastas
