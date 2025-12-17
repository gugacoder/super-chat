/**
 * Types for LYT Documentation Explorer (Frontend)
 *
 * Aligned with n8n workflow (workflows/docs.json) response formats
 * Extended for new navigation architecture with semantic URLs
 */

/**
 * Standard API response wrapper
 * Success: { code: 200, data: T }
 * Error: { code: 4XX, message: string }
 */
export interface ApiResponse<T> {
  code: number;
  data?: T;
  message?: string;
}

/**
 * Biblioteca de documentacao
 * Representa uma colecao de documentos com tema/proposito especifico
 */
export interface DocsLibrary {
  /** Identificador unico (ex: "docs", "emconstrucao") */
  name: string;
  /** Titulo para exibicao (ex: "Documentacao Oficial") */
  title: string;
  /** Descricao curta */
  description: string;
  /** Tags da biblioteca (ex: ["oficial", "producao"]) */
  tags: string[];
  /** Icone lucide (opcional) */
  icon?: string;
  /** Cor tailwind (opcional, ex: "emerald", "amber") */
  color?: string;
  /** Status da biblioteca */
  status?: 'stable' | 'draft' | 'archived';
  /** Pagina inicial da biblioteca */
  indexPage?: string;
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
  color?: string;
}

/**
 * Frontmatter parseado de um arquivo markdown
 */
export interface DocFrontmatter {
  type?: 'mapa' | 'tabela' | 'regra';
  tags?: string[];
  up?: string;  // Link para pagina pai, ex: "[[Indice]]"
  titulo?: string;
  [key: string]: unknown;
}

/**
 * Content response from /content endpoint
 * Returns raw content and HTTP headers from GitLab
 */
export interface ContentResponse {
  content: string;
  headers: Record<string, string>;
}

/**
 * Documento carregado com conteudo e metadados
 */
export interface DocFile {
  folder: string;
  filename: string;
  content: string;
  frontmatter: DocFrontmatter;
  links: string[];  // Links [[NomeArquivo]] extraidos do conteudo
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
 * Configuracao do modulo de docs
 */
export interface DocsConfig {
  enabled: boolean;
  basePath: string;
}

/**
 * Match encontrado na busca por nome
 */
export interface ResolveMatch {
  /** Caminho completo relativo a raiz docs (ex: "A/B/README.md") */
  path: string;
  /** Score de proximidade (menor = mais proximo, 0 = mesmo diretorio) */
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
  /** True se ha empate no topo (precisa desambiguacao) */
  disambiguation: boolean;
  /** Nome do arquivo buscado (para exibicao) */
  target: string;
}

/**
 * Item no historico de navegacao (legacy - for compatibility)
 */
export interface HistoryItem {
  library: string;
  folder: string;
  filename: string;
  title: string;
  visitedAt: number;  // timestamp
}

/**
 * TOC item for document outline
 */
export interface TocItem {
  id: string;
  text: string;
  level: number;  // 1-6 for h1-h6
  children: TocItem[];
}

/**
 * Resolved wikilink for rendering
 */
export interface ResolvedLink {
  /** Original wikilink text (e.g., "[[Name|Display]]") */
  original: string;
  /** Target name */
  target: string;
  /** Display text (if different from target) */
  displayText: string;
  /** Anchor if present */
  anchor?: string;
  /** Resolved path or null if broken */
  resolvedPath: string | null;
  /** If disambiguation is needed */
  disambiguation: boolean;
  /** Multiple matches (for disambiguation) */
  matches?: ResolveMatch[];
}

/**
 * Backlink info
 */
export interface BacklinkInfo {
  path: string;
  title: string;
}

/**
 * Navigation entry for history
 */
export interface NavigationEntry {
  library: string;
  path: string;
  anchor?: string;
  scrollPosition: number;
  timestamp: number;
}

/**
 * Disambiguation state
 */
export interface DisambiguationState {
  target: string;
  options: ResolveMatch[];
  position?: { x: number; y: number };
}

/**
 * Estado do contexto de docs
 */
export interface DocsState {
  // Config
  isEnabled: boolean;
  isConfigLoaded: boolean;

  // Bibliotecas
  libraries: DocsLibrary[];
  currentLibrary: DocsLibrary | null;

  // Navegacao
  tree: TreeNode[] | null;
  currentDoc: DocFile | null;
  currentPath: string | null;
  currentAnchor: string | null;

  // TOC
  toc: TocItem[];
  activeHeading: string | null;

  // History
  history: NavigationEntry[];
  historyIndex: number;

  // Connections
  outboundLinks: ResolvedLink[];
  backlinks: BacklinkInfo[];

  // Filtros
  tags: Tag[] | null;
  activeTags: string[];
  searchResults: SearchResult[];

  // Loading states
  isLoadingTree: boolean;
  isLoadingDoc: boolean;
  isSearching: boolean;

  // UI State
  sidebarOpen: boolean;
  rightPanelOpen: boolean;

  // Error states
  error: string | null;

  // Disambiguation
  disambiguation: DisambiguationState | null;
}
