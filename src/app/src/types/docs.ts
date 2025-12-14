/**
 * Types for LYT Documentation Explorer (Frontend)
 *
 * Espelha os tipos do backend com algumas adições para o estado do cliente
 */

/**
 * Item de menu hierárquico (do menu.json)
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
 * Estrutura completa do menu.json
 */
export interface MenuData {
  version: string;
  generatedAt?: string;
  items: MenuItem[];
}

/**
 * Categoria de tags (do tags.json)
 */
export interface TagCategory {
  label: string;
  tags: string[];
}

/**
 * Informação de uma tag específica
 */
export interface TagInfo {
  label: string;
  descricao?: string;
  arquivos: DocReference[];
}

/**
 * Referência a um documento (arquivo + pasta)
 */
export interface DocReference {
  arquivo: string;
  pasta: string;
}

/**
 * Estrutura completa do tags.json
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
 * Documento carregado com conteúdo e metadados
 */
export interface DocFile {
  arquivo: string;
  pasta: string;
  content: string;
  frontmatter: DocFrontmatter;
  links: string[];  // Links [[NomeArquivo]] extraídos do conteúdo
}

/**
 * Resultado de busca
 */
export interface SearchResult {
  arquivo: string;
  pasta: string;
  titulo: string;
  snippet: string;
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
  arquivo: string;
  pasta: string;
  titulo: string;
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
  currentDoc: DocFile | null;
  history: HistoryItem[];

  // Filtros
  tags: TagsData | null;
  activeFilters: string[];
  searchResults: SearchResult[];

  // Loading states
  isLoadingMenu: boolean;
  isLoadingDoc: boolean;
  isSearching: boolean;

  // Error states
  error: string | null;
}
