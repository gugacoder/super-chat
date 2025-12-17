# Docs System - Especificação Técnica

Sistema de exploração de documentação LYT (Link Your Thinking) com sincronização de arquivos Markdown a partir do backbone (n8n/GitLab).

## Visão Geral

O sistema de documentação permite:
- Armazenamento local de arquivos Markdown organizados em **bibliotecas**
- Sincronização com repositório GitLab via backbone n8n
- Indexação local para buscas rápidas
- Resolução de links wikilink `[[NomeArquivo]]` com algoritmo de proximidade

---

## Arquitetura de Dados

### Estrutura de Pastas

```
{DOCS_FOLDER}/                     # Definido em .env (default: ./docs/libs)
├── {library}/                     # Uma pasta por biblioteca
│   ├── .library.json              # Metadados da biblioteca (opcional)
│   ├── .index.json                # Índice gerado automaticamente
│   ├── README.md                  # Página inicial (indexPage)
│   ├── pasta1/
│   │   ├── documento1.md
│   │   └── documento2.md
│   └── pasta2/
│       └── documento3.md
└── {outra-biblioteca}/
    └── ...
```

### Variáveis de Ambiente

| Variável | Descrição | Default |
|----------|-----------|---------|
| `DOCS_ENABLED` | Habilita o módulo de documentação | `false` |
| `DOCS_FOLDER` | Pasta base das bibliotecas | `./docs/libs` |
| `DOCS_SYNC_ENABLED` | Habilita sincronização com backbone | `false` |
| `DOCS_SYNC_ON_STARTUP` | Executa sync ao iniciar o servidor | `false` |
| `BACKBONE_N8N_PREFIX` | URL base do backbone n8n | - |
| `BACKBONE_SERVICE_KEY` | Chave de autenticação server-to-server | - |

---

## Biblioteca (DocsLibrary)

Uma biblioteca é uma coleção de documentos com tema/propósito específico.

### Estrutura

```typescript
interface DocsLibrary {
  name: string           // Identificador único (ex: "docs", "rascunhos")
  title: string          // Título para exibição
  description: string    // Descrição curta
  tags: string[]         // Tags da biblioteca
  icon?: string          // Ícone lucide (opcional)
  color?: string         // Cor tailwind (opcional)
  status?: 'stable' | 'draft' | 'archived'
  indexPage?: string     // Página inicial (default: "README.md")
  version?: string       // SHA do último commit (vem do backbone)
}
```

### Descoberta de Bibliotecas

O sistema descobre bibliotecas de duas formas:

1. **Via Backbone** (preferencial): `GET /docs/libraries`
   - Retorna lista com versões atualizadas
   - Usado quando há token de autenticação

2. **Via Filesystem** (fallback): Lê pastas em `DOCS_FOLDER`
   - Cada subpasta é uma biblioteca
   - Metadados opcionais em `.library.json`

### Arquivo .library.json (opcional)

```json
{
  "title": "Documentação Oficial",
  "description": "Manuais e procedimentos aprovados",
  "tags": ["oficial", "producao"],
  "icon": "book-open",
  "color": "emerald",
  "status": "stable",
  "indexPage": "README.md"
}
```

---

## Índice Local (DocsIndex)

Cada biblioteca possui um arquivo `.index.json` com metadados de todos os arquivos.

### Estrutura do Índice

```typescript
interface DocsIndex {
  version: string                        // Hash da última versão sincronizada
  lastSync: string | null                // ISO timestamp do último sync
  syncStatus: SyncStatusType             // Status atual
  generatedAt: string                    // ISO timestamp de geração
  files: IndexedFile[]                   // Lista de arquivos
  tagIndex: Record<string, string[]>     // tag (lowercase) → [paths]
  nameIndex: Record<string, string[]>    // nome (lowercase) → [paths]
  folderIndex: Record<string, string[]>  // pasta → [paths]
}

type SyncStatusType =
  | 'synced'    // Sincronizado com backbone
  | 'pending'   // Há mudanças pendentes
  | 'syncing'   // Sincronização em andamento
  | 'failed'    // Última sincronização falhou
  | 'offline'   // Backbone indisponível
  | 'never'     // Nunca sincronizado
  | 'unknown'   // Status desconhecido
```

### Arquivo Indexado

```typescript
interface IndexedFile {
  path: string           // Caminho relativo (ex: "pasta/doc.md")
  name: string           // Nome sem extensão (ex: "doc")
  extension: string      // Extensão (ex: ".md")
  folder: string         // Pasta (ex: "pasta")
  hash: string           // SHA-256 do conteúdo
  title: string          // Título (frontmatter ou primeiro h1)
  tags: string[]         // Tags do frontmatter
  links: string[]        // Links [[wikilink]] extraídos
  type?: 'mapa' | 'tabela' | 'regra'
  up?: string            // Link para página pai
}
```

### Índices Secundários

O índice mantém três mapas para busca rápida:

- **nameIndex**: Nome do arquivo (lowercase) → Lista de paths
  - Permite busca O(1) por nome
  - Detecta arquivos com mesmo nome em pastas diferentes

- **tagIndex**: Tag (lowercase) → Lista de paths
  - Permite listar todos os arquivos de uma tag

- **folderIndex**: Pasta → Lista de paths
  - Permite listar conteúdo de uma pasta

### Reconstrução do Índice

O índice pode ser reconstruído a qualquer momento via:

```
POST /api/1/docs/index/rebuild?lib=xxx
```

Processo:
1. Varre recursivamente a pasta da biblioteca
2. Para cada arquivo `.md`:
   - Calcula hash SHA-256
   - Extrai frontmatter YAML
   - Extrai links wikilink
   - Extrai título (frontmatter ou primeiro `# Título`)
3. Atualiza índices secundários
4. Salva `.index.json`

---

## Formato de Arquivo Markdown

### Frontmatter YAML

Os arquivos suportam frontmatter no início:

```yaml
---
type: mapa
tags: [atendimento, procedimento]
up: "[[Índice]]"
titulo: "Nome do Documento"
---

# Conteúdo do documento

Texto com links para [[OutroDocumento]] e [[Mais Um]].
```

### Campos do Frontmatter

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `type` | `'mapa' \| 'tabela' \| 'regra'` | Tipo do documento |
| `tags` | `string[]` | Tags para categorização |
| `up` | `string` | Link para página pai `"[[Página]]"` |
| `titulo` | `string` | Título alternativo |

### Links Wikilink

Links no formato `[[NomeArquivo]]` ou `[[NomeArquivo|Texto Exibido]]`:

```markdown
Veja mais em [[Manual de Atendimento]].
Para detalhes, consulte [[Regras|as regras do sistema]].
```

---

## Sincronização com Backbone

### Fluxo de Sincronização

```
┌─────────────────────────────────────────────────────────────────┐
│                     SYNC FLOW                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. CHECK VERSION                                                │
│     ├─ GET /docs/libraries                                       │
│     ├─ Compara version local vs remote                           │
│     └─ Se iguais → "not_needed" (skip)                          │
│                                                                  │
│  2. FETCH REMOTE INDEX                                           │
│     ├─ GET /docs/index?lib=xxx                                   │
│     └─ Retorna: { version, files: [{ path, hash, size }] }      │
│                                                                  │
│  3. COMPARE INDEXES                                              │
│     ├─ toDownload: arquivos novos (não existem local)           │
│     ├─ toUpdate: arquivos modificados (hash diferente)          │
│     └─ toDelete: arquivos obsoletos (não existem no remoto)     │
│                                                                  │
│  4. DOWNLOAD FILES                                               │
│     ├─ Para cada arquivo em toDownload + toUpdate:              │
│     │   ├─ GET /docs/download?path=xxx&hash=yyy&lib=zzz         │
│     │   ├─ Salva em pasta temporária                            │
│     │   └─ (Retry 1x em caso de erro)                           │
│     └─ Hash do backbone usa blob SHA do GitLab                   │
│                                                                  │
│  5. APPLY CHANGES                                                │
│     ├─ Move arquivos da pasta temp para destino final           │
│     └─ Remove arquivos em toDelete                               │
│                                                                  │
│  6. REBUILD INDEX                                                │
│     ├─ Reconstrói .index.json                                    │
│     └─ Atualiza syncStatus = 'synced'                           │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Endpoints do Backbone (n8n)

O backbone n8n expõe os seguintes endpoints para documentação:

#### `GET /docs/libraries`
Retorna lista de bibliotecas com versões.

```json
{
  "code": 200,
  "data": {
    "libraries": [
      {
        "name": "docs",
        "title": "Documentação",
        "version": "abc123...",
        ...
      }
    ]
  }
}
```

#### `GET /docs/index?lib=xxx`
Retorna índice de arquivos do repositório GitLab.

```json
{
  "code": 200,
  "data": {
    "version": "abc123...",
    "files": [
      { "path": "README.md", "hash": "sha1...", "size": 1234 },
      { "path": "pasta/doc.md", "hash": "sha1...", "size": 567 }
    ]
  }
}
```

#### `GET /docs/download?path=xxx&hash=yyy&lib=zzz`
Baixa conteúdo de um arquivo via GitLab blobs API.

> **Importante**: O `hash` é o blob SHA do GitLab (SHA-1 do objeto git), não o SHA-256 do conteúdo. Isso evita problemas de URL encoding com paths que contém `/` ou caracteres especiais.

```json
{
  "code": 200,
  "data": {
    "content": "# Conteúdo do arquivo...",
    "hash": "sha1...",
    "path": "pasta/doc.md"
  }
}
```

### Autenticação

- **Frontend → Backend**: HTTP-only cookies (token JWT)
- **Backend → Backbone**: Header `Authorization: Service <BACKBONE_SERVICE_KEY>`

### Progress Tracking

Durante a sincronização, o progresso pode ser consultado:

```
GET /api/1/docs/sync/progress?lib=xxx
```

```typescript
interface SyncProgress {
  phase: 'idle' | 'checking' | 'comparing' | 'downloading' | 'applying' | 'indexing'
  progress: number         // 0-100
  currentFile: string | null
  totalFiles: number
  processedFiles: number
  errors: SyncError[]
}
```

---

## Resolução de Links

### Algoritmo de Proximidade

Quando um link `[[NomeArquivo]]` precisa ser resolvido, o sistema busca o arquivo mais próximo do documento atual (contexto).

#### Cálculo de Score

```typescript
function calculateProximityScore(targetPath: string, contextPath: string): number {
  const contextDir = getDirectory(contextPath)  // "A/B/doc.md" → "A/B"
  const targetDir = getDirectory(targetPath)

  // Mesmo diretório = score 0 (melhor)
  if (contextDir === targetDir) return 0

  // Target é ancestral do context
  // Ex: target em "A/", context em "A/B/" → score = 1
  if (contextDir.startsWith(targetDir + '/')) {
    return depth(contextDir) - depth(targetDir)
  }

  // Siblings (primos) - calcula distância via ancestral comum
  // Ex: context em "A/B/", target em "A/C/" → common="A", up=1, down=1
  const upToCommon = depth(contextDir) - depth(commonAncestor)
  const downToTarget = depth(targetDir) - depth(commonAncestor)
  return ancestralOffset + upToCommon + downToTarget
}
```

#### Regras de Desambiguação

1. **Um único match**: Retorna resultado direto
2. **Múltiplos matches com scores diferentes**: Retorna o de menor score
3. **Múltiplos matches com mesmo score (empate)**: Retorna `disambiguation: true` para o cliente decidir

### Endpoint de Resolução

```
GET /api/1/docs/resolve?target=NomeArquivo&context=pasta/atual.md&lib=xxx
```

```typescript
interface ResolveResponse {
  found: boolean           // Se encontrou pelo menos um
  results: ResolveMatch[]  // Ordenados por score (menor primeiro)
  disambiguation: boolean  // True se precisa escolher
  target: string           // Nome buscado
}

interface ResolveMatch {
  path: string   // Caminho completo (ex: "pasta/doc.md")
  score: number  // Score de proximidade (menor = melhor)
}
```

---

## API REST (Backend)

Todas as respostas seguem o padrão:

```typescript
// Sucesso
{ "code": 200, "data": T }

// Erro
{ "code": 4XX, "message": "Descrição do erro" }
```

### GET `/api/1/docs/config`

Retorna configuração do módulo com lista de bibliotecas disponíveis.

```json
{
  "code": 200,
  "data": {
    "enabled": true,
    "libraries": [
      {
        "name": "docs",
        "title": "Documentação",
        "description": "Manuais e procedimentos",
        "tags": ["oficial"],
        "icon": "book-open",
        "color": "emerald",
        "status": "stable",
        "indexPage": "README.md",
        "version": "abc123..."
      }
    ],
    "defaultLibrary": "docs"
  }
}
```

### GET `/api/1/docs/libraries`

Retorna apenas a lista de bibliotecas (sem config).

```json
{
  "code": 200,
  "data": [
    { "name": "docs", "title": "Documentação", ... },
    { "name": "rascunhos", "title": "Em Construção", ... }
  ]
}
```

### GET `/api/1/docs/tree?lib=xxx`

Retorna árvore hierárquica de documentos da biblioteca.

```json
{
  "code": 200,
  "data": [
    {
      "id": "pasta1",
      "label": "pasta1",
      "path": "pasta1/",
      "type": "folder",
      "children": [
        {
          "id": "pasta1-documento1",
          "label": "documento1",
          "path": "pasta1/documento1.md",
          "type": "file",
          "children": []
        }
      ]
    },
    {
      "id": "README",
      "label": "README",
      "path": "README.md",
      "type": "file",
      "children": []
    }
  ]
}
```

### GET `/api/1/docs/tags?lib=xxx`

Retorna lista de tags com contagem de documentos.

```json
{
  "code": 200,
  "data": [
    { "name": "atendimento", "count": 15, "color": "amber" },
    { "name": "procedimento", "count": 8, "color": "emerald" },
    { "name": "regra", "count": 5, "color": "blue" }
  ]
}
```

### GET `/api/1/docs/content?lib=xxx&folder=xxx&filename=xxx`

Retorna conteúdo bruto de um arquivo markdown.

**Parâmetros**:
- `lib` (opcional): Nome da biblioteca
- `folder` (opcional): Pasta do arquivo (ex: "pasta1/subpasta")
- `filename` (obrigatório): Nome do arquivo com extensão (ex: "README.md")

```json
{
  "code": 200,
  "data": {
    "content": "---\ntype: mapa\ntags: [atendimento]\n---\n\n# Título do Documento\n\nConteúdo com [[links]] para outros docs.",
    "headers": {}
  }
}
```

**Nota**: O conteúdo retornado é RAW (inclui frontmatter). O cliente deve fazer o parse do frontmatter e extrair links wikilink.

### GET `/api/1/docs/resolve?lib=xxx&target=xxx&context=xxx`

Resolve um nome de arquivo para o caminho completo mais próximo.

**Parâmetros**:
- `lib` (opcional): Nome da biblioteca
- `target` (obrigatório): Nome do arquivo buscado (ex: "README")
- `context` (opcional): Caminho do documento atual para cálculo de proximidade

```json
{
  "code": 200,
  "data": {
    "found": true,
    "results": [
      { "path": "pasta1/README.md", "score": 0 },
      { "path": "pasta2/README.md", "score": 2 }
    ],
    "disambiguation": false,
    "target": "README"
  }
}
```

**Quando `disambiguation: true`**: Múltiplos arquivos têm o mesmo score (empate). O cliente deve apresentar opções ao usuário.

### GET `/api/1/docs/search?lib=xxx&q=xxx&limit=20`

Busca full-text em nome de arquivo e conteúdo.

**Parâmetros**:
- `lib` (opcional): Nome da biblioteca
- `q` (obrigatório): Query de busca (mínimo 2 caracteres)
- `limit` (opcional): Máximo de resultados (default: 20)

```json
{
  "code": 200,
  "data": [
    {
      "folder": "pasta1",
      "filename": "documento.md",
      "title": "Manual de Atendimento",
      "excerpt": "...texto com a palavra **buscada** destacada...",
      "score": 0.95
    }
  ]
}
```

**Score**:
- Match exato no nome: 1.0
- Match parcial no nome: 0.9
- Match no conteúdo: < 0.5

### GET `/api/1/docs/files/by-tag?lib=xxx&tag=xxx`

Retorna todos os documentos com determinada tag.

```json
{
  "code": 200,
  "data": [
    {
      "folder": "pasta1",
      "filename": "doc1.md",
      "title": "Documento 1",
      "excerpt": "atendimento, procedimento",
      "score": 1.0
    }
  ]
}
```

---

### Endpoints de Sincronização

### GET `/api/1/docs/sync/status?lib=xxx`

Retorna status atual da sincronização.

```json
{
  "code": 200,
  "data": {
    "status": "synced",
    "lastSync": "2024-01-15T10:30:00.000Z",
    "localVersion": "abc123...",
    "backboneVersion": "abc123...",
    "pendingChanges": 0
  }
}
```

**Status possíveis**: `synced`, `pending`, `syncing`, `failed`, `offline`, `never`, `unknown`

### POST `/api/1/docs/sync/trigger?lib=xxx`

Dispara sincronização manual.

**Body** (opcional):
```json
{ "force": true }
```

**Respostas possíveis**:

```json
// Sync iniciado
{ "code": 200, "data": { "status": "started", "message": "Sync started in background", "canRetry": false } }

// Já em andamento
{ "code": 200, "data": { "status": "already_running", "progress": {...}, "canRetry": false } }

// Não necessário
{ "code": 200, "data": { "status": "not_needed", "localVersion": "abc...", "remoteVersion": "abc...", "canRetry": false } }

// Sync desabilitado
{ "code": 200, "data": { "status": "disabled", "message": "Set DOCS_SYNC_ENABLED=true", "canRetry": false } }

// Backbone offline
{ "code": 200, "data": { "status": "backbone_offline", "message": "Cannot connect to backbone", "canRetry": true } }
```

### GET `/api/1/docs/sync/progress?lib=xxx`

Retorna progresso do sync em andamento.

```json
{
  "code": 200,
  "data": {
    "phase": "downloading",
    "progress": 45,
    "currentFile": "pasta/documento.md",
    "totalFiles": 20,
    "processedFiles": 9,
    "errors": []
  }
}
```

**Fases**: `idle`, `checking`, `comparing`, `downloading`, `applying`, `indexing`

### POST `/api/1/docs/index/rebuild?lib=xxx`

Reconstrói o índice local a partir do filesystem.

```json
{
  "code": 200,
  "data": {
    "success": true,
    "library": "docs",
    "filesIndexed": 47,
    "tagsFound": 12,
    "duration": 1523
  }
}
```

### GET `/api/1/docs/index/status?lib=xxx`

Retorna informações sobre o índice local.

```json
{
  "code": 200,
  "data": {
    "library": "docs",
    "version": "abc123...",
    "lastSync": "2024-01-15T10:30:00.000Z",
    "syncStatus": "synced",
    "generatedAt": "2024-01-15T10:31:00.000Z",
    "fileCount": 47,
    "tagCount": 12
  }
}
```

---

## Services (Backend)

### DocsService (`docs.service.ts`)

Serviço principal para leitura de documentos do filesystem local.

**Responsabilidades**:
- Descobrir bibliotecas locais
- Ler árvore de arquivos
- Buscar conteúdo de arquivos
- Busca full-text
- Resolver links por proximidade

### DocsIndexService (`docs-index.service.ts`)

Gerencia o índice local de documentação.

**Responsabilidades**:
- Carregar/salvar `.index.json`
- Reconstruir índice a partir do filesystem
- Busca por nome, tag, pasta
- Calcular hash SHA-256 de arquivos
- Manter índices secundários

### DocsSyncService (`docs-sync.service.ts`)

Sincronização de documentação com backbone.

**Responsabilidades**:
- Verificar versão remota vs local
- Buscar índice de arquivos do backbone
- Comparar hashes e gerar plano de sync
- Baixar arquivos novos/modificados
- Remover arquivos obsoletos
- Verificar integridade via hash

---

## Tipos Principais

```typescript
// src/app/api/types/docs.types.ts

interface DocsLibrary { ... }
interface DocsIndex { ... }
interface IndexedFile { ... }
interface DocFrontmatter { ... }
interface ResolveResponse { ... }
interface ResolveMatch { ... }
interface SyncStatus { ... }
interface SyncProgress { ... }
interface SyncPlan { ... }
interface SyncResult { ... }
interface TreeNode { ... }
interface Tag { ... }
interface SearchResult { ... }
```

---

## Fluxo de Dados

```
┌─────────────────────────────────────────────────────────────────┐
│                     DATA FLOW                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  [GitLab Repo]                                                   │
│       │                                                          │
│       ▼                                                          │
│  [n8n Backbone] ◄─── BACKBONE_SERVICE_KEY                       │
│       │                                                          │
│       ▼ (via DocsSyncService)                                    │
│  [Local Filesystem: DOCS_FOLDER/{library}/]                      │
│       │                                                          │
│       ▼ (DocsIndexService rebuilds)                              │
│  [Local Index: .index.json]                                      │
│       │                                                          │
│       ▼ (DocsService reads)                                      │
│  [Express API: /api/1/docs/*]                                    │
│       │                                                          │
│       ▼                                                          │
│  [Clients: Frontend, outros serviços]                            │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Limitações Conhecidas

### Apache + GitLab API - URL Encoding

O Apache que faz proxy para o GitLab decodifica URLs automaticamente, fazendo `encodeURIComponent()` falhar para paths com `/` ou espaços.

**Solução**: Usar a API de blobs do GitLab passando o SHA do blob ao invés do path.

```
✗ /api/v4/projects/:id/repository/files/{encoded_path}?ref=main
✓ /api/v4/projects/:id/repository/blobs/:sha
```

### Hash Mismatch

O backbone usa blob SHA do GitLab (SHA-1 do objeto git), enquanto o índice local usa SHA-256 do conteúdo. A integridade é garantida pela API do GitLab que retorna o arquivo exato baseado no blob SHA.

---

## Referências

- **Services**: `src/app/api/services/docs*.ts`
- **Routes**: `src/app/api/routes/docs.routes.ts`
- **Types**: `src/app/api/types/docs.types.ts`
