/**
 * Types for LYT Documentation Explorer (Frontend)
 *
 * Aligned with n8n workflow (workflows/docs.json) response formats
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
  library: string;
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

  // Bibliotecas
  libraries: DocsLibrary[];
  currentLibrary: DocsLibrary | null;

  // Navegação
  tree: TreeNode[] | null;
  currentDoc: DocFile | null;
  history: HistoryItem[];

  // Filtros
  tags: Tag[] | null;
  activeTags: string[];
  searchResults: SearchResult[];

  // Loading states
  isLoadingTree: boolean;
  isLoadingDoc: boolean;
  isSearching: boolean;

  // Error states
  error: string | null;
}
