/**
 * Types for LYT Documentation Explorer (Frontend)
 *
 * Aligned with n8n workflow (wokflows/docs.json) response formats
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
 * Item de menu hierárquico (do menu.json - legacy)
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
 * Estrutura completa do menu.json (legacy)
 */
export interface MenuData {
  version: string;
  generatedAt?: string;
  items: MenuItem[];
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
 * Categoria de tags (do tags.json - legacy)
 */
export interface TagCategory {
  label: string;
  tags: string[];
}

/**
 * Informação de uma tag específica (legacy)
 */
export interface TagInfo {
  label: string;
  descricao?: string;
  arquivos: DocReference[];
}

/**
 * Referência a um documento (arquivo + pasta) - legacy format
 */
export interface DocReference {
  arquivo: string;
  pasta: string;
}

/**
 * Estrutura completa do tags.json (legacy)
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
 * Content response from /content endpoint
 * Returns raw content and HTTP headers from GitLab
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
  /** Página inicial (ex: "README.md" ou "pasta/README.md") */
  indexPage: string;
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

/**
 * Item no histórico de navegação
 */
export interface HistoryItem {
  folder: string;
  filename: string;
  title: string;
  visitedAt: number;  // timestamp
}

/**
 * Estado do contexto de docs
 */
export interface DocsState {
  // Config
  isEnabled: boolean;
  isConfigLoaded: boolean;

  // Navegação
  menu: MenuData | null;
  tree: TreeNode[] | null;
  currentDoc: DocFile | null;
  history: HistoryItem[];

  // Filtros
  tags: Tag[] | null;
  activeFilters: string[];
  searchResults: SearchResult[];

  // Loading states
  isLoadingMenu: boolean;
  isLoadingDoc: boolean;
  isSearching: boolean;

  // Error states
  error: string | null;
}
