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
