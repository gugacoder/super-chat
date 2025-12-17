/**
 * Types for LYT Documentation Explorer
 *
 * Aligned with n8n workflow (wokflows/docs.json) response formats
 * All API responses follow: { code: 200, data: T } or { code: 4XX, message: string }
 */

/**
 * Standard API response wrapper
 */
export interface ApiResponse<T> {
  code: number;
  data?: T;
  message?: string;
}

/**
 * Tree node item (hierarchical)
 */
export interface TreeNode {
  id: string;
  label: string;
  path: string;
  type: 'folder' | 'file';
  children: TreeNode[];
}

/**
 * Tag from tags endpoint
 */
export interface Tag {
  name: string;
  count: number;
  color: string;
}

/**
 * Item de menu hierárquico (do menu.json - legacy, FOLDER provider)
 */
export interface MenuItem {
  titulo: string;
  descricao?: string;
  icone?: string;
  arquivo: string;
  pasta: string;
  children?: MenuItem[];
}

/**
 * Estrutura completa do menu.json (legacy, FOLDER provider)
 */
export interface MenuData {
  version: string;
  generatedAt?: string;
  items: MenuItem[];
}

/**
 * Categoria de tags (do tags.json - legacy, FOLDER provider)
 */
export interface TagCategory {
  label: string;
  tags: string[];
}

/**
 * Informação de uma tag específica (legacy, FOLDER provider)
 */
export interface TagInfo {
  label: string;
  descricao?: string;
  arquivos: DocReference[];
}

/**
 * Referência a um documento - legacy format (FOLDER provider)
 */
export interface DocReference {
  arquivo: string;
  pasta: string;
}

/**
 * Estrutura completa do tags.json (legacy, FOLDER provider)
 */
export interface TagsData {
  version: string;
  generatedAt?: string;
  categorias: Record<string, TagCategory>;
  tags: Record<string, TagInfo>;
}

/**
 * Frontmatter parseado de um arquivo markdown
 */
export interface DocFrontmatter {
  type?: 'mapa' | 'tabela' | 'regra';
  tags?: string[];
  up?: string;  // Link para página pai, ex: "[[Índice]]"
  [key: string]: unknown;
}

/**
 * Content response from /content endpoint (BACKBONE provider)
 */
export interface ContentResponse {
  content: string;
  headers: Record<string, string>;
}

/**
 * Documento carregado com conteúdo e metadados
 */
export interface DocFile {
  folder: string;
  filename: string;
  content: string;
  frontmatter: DocFrontmatter;
  links: string[];  // Links [[NomeArquivo]] extraídos do conteúdo
}

/**
 * Search result item from /search endpoint
 */
export interface SearchResult {
  folder: string;
  filename: string;
  title: string;
  excerpt: string;
  score?: number;
}

/**
 * Configuração do módulo de docs
 */
export interface DocsConfig {
  enabled: boolean;
  basePath: string;
}

/**
 * Biblioteca de documentação
 * Representa uma coleção de documentos com tema/propósito específico
 */
export interface DocsLibrary {
  /** Identificador único (ex: "docs", "emconstrucao") */
  name: string;
  /** Título para exibição (ex: "Documentação Oficial") */
  title: string;
  /** Descrição curta */
  description: string;
  /** Tags da biblioteca (ex: ["oficial", "producao"]) */
  tags: string[];
  /** Ícone lucide (opcional) */
  icon?: string;
  /** Cor tailwind (opcional, ex: "emerald", "amber") */
  color?: string;
  /** Status da biblioteca */
  status?: 'stable' | 'draft' | 'archived';
  /** Página inicial da biblioteca */
  indexPage?: string;
  /** Versão da biblioteca (SHA do último commit) - vem do backbone */
  version?: string;
}

/**
 * Configuração estendida com suporte a múltiplas bibliotecas
 */
export interface DocsConfigMultiLib extends DocsConfig {
  /** Lista de bibliotecas disponíveis */
  libraries: DocsLibrary[];
  /** Biblioteca padrão */
  defaultLibrary: string;
}

/**
 * Match encontrado na busca por nome
 */
export interface ResolveMatch {
  /** Caminho completo relativo à raiz docs (ex: "A/B/README.md") */
  path: string;
  /** Score de proximidade (menor = mais próximo, 0 = mesmo diretório) */
  score: number;
}

/**
 * Resposta do endpoint /resolve com suporte a proximidade
 */
export interface ResolveResponse {
  /** Se encontrou pelo menos um arquivo */
  found: boolean;
  /** Lista de matches ordenados por score (menor primeiro) */
  results: ResolveMatch[];
  /** True se há empate no topo (precisa desambiguação) */
  disambiguation: boolean;
  /** Nome do arquivo buscado (para exibição) */
  target: string;
}

// ============================================
// SYNC & INDEX TYPES
// ============================================

/**
 * Arquivo indexado localmente
 */
export interface IndexedFile {
  /** Caminho completo relativo (ex: "A/B/README.md") */
  path: string;
  /** Slug para URL (ex: "A/B/README") - sem acentos, + para espacos */
  slug: string;
  /** Nome do arquivo sem extensão (ex: "README") */
  name: string;
  /** Extensão do arquivo (ex: ".md") */
  extension: string;
  /** Pasta do arquivo (ex: "A/B") */
  folder: string;
  /** Hash SHA-256 do conteúdo */
  hash: string;
  /** Título extraído do frontmatter ou primeiro h1 */
  title: string;
  /** Tags extraídas do frontmatter */
  tags: string[];
  /** Links [[wikilink]] extraídos do conteúdo */
  links: string[];
  /** Tipo do documento (mapa/tabela/regra) */
  type?: 'mapa' | 'tabela' | 'regra';
  /** Link para página pai */
  up?: string;
}

/**
 * Índice completo de documentação local
 */
export interface DocsIndex {
  /** Versão do índice (hash do último sync ou geração) */
  version: string;
  /** Data/hora da última sincronização */
  lastSync: string | null;
  /** Status da sincronização */
  syncStatus: SyncStatusType;
  /** Data/hora de geração do índice */
  generatedAt: string;
  /** Lista de arquivos indexados */
  files: IndexedFile[];
  /** Índice por tag: tag -> [paths] */
  tagIndex: Record<string, string[]>;
  /** Índice por nome (lowercase): name -> [paths] */
  nameIndex: Record<string, string[]>;
  /** Índice por pasta: folder -> [paths] */
  folderIndex: Record<string, string[]>;
  /** Índice por slug: slug -> path */
  slugIndex: Record<string, string>;
}

/**
 * Tipos de status de sincronização
 */
export type SyncStatusType = 'synced' | 'pending' | 'syncing' | 'failed' | 'offline' | 'never' | 'unknown';

/**
 * Status da sincronização para API
 */
export interface SyncStatus {
  /** Status atual */
  status: SyncStatusType;
  /** Data/hora da última sincronização bem-sucedida */
  lastSync: string | null;
  /** Versão local do índice */
  localVersion: string | null;
  /** Versão remota (backbone) */
  backboneVersion: string | null;
  /** Número de alterações pendentes (se conhecido) */
  pendingChanges: number;
  /** Mensagem de erro (se status = failed) */
  errorMessage?: string;
}

/**
 * Progresso da sincronização em andamento
 */
export interface SyncProgress {
  /** Fase atual */
  phase: 'idle' | 'checking' | 'comparing' | 'downloading' | 'applying' | 'indexing';
  /** Progresso de 0 a 100 */
  progress: number;
  /** Arquivo sendo processado atualmente */
  currentFile: string | null;
  /** Total de arquivos a processar */
  totalFiles: number;
  /** Arquivos já processados */
  processedFiles: number;
  /** Lista de erros ocorridos */
  errors: SyncError[];
}

/**
 * Erro durante sincronização
 */
export interface SyncError {
  /** Caminho do arquivo com erro */
  path: string;
  /** Mensagem de erro */
  message: string;
  /** Tipo de erro */
  type: 'download' | 'hash_mismatch' | 'write' | 'delete';
}

/**
 * Arquivo no índice remoto (backbone)
 */
export interface RemoteIndexFile {
  /** Caminho do arquivo */
  path: string;
  /** Hash SHA-256 do conteúdo */
  hash: string;
  /** Tamanho em bytes */
  size: number;
}

/**
 * Resposta do backbone para /docs/index
 */
export interface BackboneIndexResponse {
  version: string;
  files: RemoteIndexFile[];
}

/**
 * Resposta do backbone para /docs/download
 */
export interface BackboneDownloadResponse {
  content: string;
  hash: string;
  path: string;
}

/**
 * Plano de sincronização (comparação local vs remoto)
 */
export interface SyncPlan {
  /** Arquivos novos para baixar */
  toDownload: string[];
  /** Arquivos modificados para atualizar */
  toUpdate: string[];
  /** Arquivos para remover (não existem mais no remoto) */
  toDelete: string[];
  /** Total de operações */
  totalOperations: number;
}

/**
 * Resultado da sincronização
 */
export interface SyncResult {
  /** Se a sincronização foi bem-sucedida */
  success: boolean;
  /** Arquivos baixados com sucesso */
  downloaded: number;
  /** Arquivos atualizados com sucesso */
  updated: number;
  /** Arquivos removidos com sucesso */
  deleted: number;
  /** Arquivos que falharam */
  failed: number;
  /** Lista de erros */
  errors: SyncError[];
  /** Nova versão local após sync */
  newVersion: string | null;
  /** Duração em ms */
  duration: number;
}
