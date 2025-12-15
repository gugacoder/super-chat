/**
 * Docs Service - Serviço para exploração de documentação LYT
 *
 * Supports two providers controlled by DOCS_SOURCE env var:
 * - FOLDER: Reads from local filesystem (DOCS_FOLDER)
 * - BACKBONE: Proxies to n8n workflow via BACKBONE_N8N_PREFIX
 *
 * Response formats aligned with n8n workflow (wokflows/docs.json)
 */

import { readFile, readdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join, resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import axios from 'axios';
import type {
  MenuData,
  TagsData,
  DocFile,
  DocFrontmatter,
  SearchResult,
  DocsConfig,
  ResolveMatch,
  ResolveResponse,
  TreeNode,
  Tag,
  ContentResponse,
  ApiResponse,
} from '../types/docs.types.js';

type DocsSource = 'FOLDER' | 'BACKBONE';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Resolve path relativo à raiz do projeto (4 níveis: services/ -> api/ -> app/ -> src/ -> raiz)
const PROJECT_ROOT = resolve(__dirname, '../../../../');

/**
 * Extrai frontmatter YAML de um arquivo markdown
 * Formato: --- \n key: value \n ---
 */
function parseFrontmatter(content: string): { frontmatter: DocFrontmatter; body: string } {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n?/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    return { frontmatter: {}, body: content };
  }

  const frontmatterStr = match[1];
  const body = content.slice(match[0].length);

  // Parse simples de YAML (apenas key: value e arrays)
  const frontmatter: DocFrontmatter = {};

  for (const line of frontmatterStr.split('\n')) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;

    const key = line.slice(0, colonIndex).trim();
    let value = line.slice(colonIndex + 1).trim();

    // Remove aspas
    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }

    // Parse array inline [tag1, tag2]
    if (value.startsWith('[') && value.endsWith(']')) {
      const arrayContent = value.slice(1, -1);
      frontmatter[key] = arrayContent
        .split(',')
        .map(item => item.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else {
      frontmatter[key] = value;
    }
  }

  return { frontmatter, body };
}

/**
 * Extrai links [[NomeArquivo]] do conteúdo
 */
function extractLinks(content: string): string[] {
  const linkRegex = /\[\[([^\]]+)\]\]/g;
  const links: string[] = [];
  let match;

  while ((match = linkRegex.exec(content)) !== null) {
    links.push(match[1]);
  }

  return [...new Set(links)]; // Remove duplicatas
}

/**
 * Extrai snippet de texto com contexto para busca
 */
function extractSnippet(content: string, query: string, contextLength = 100): string {
  const lowerContent = content.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const index = lowerContent.indexOf(lowerQuery);

  if (index === -1) {
    return content.slice(0, contextLength * 2) + '...';
  }

  const start = Math.max(0, index - contextLength);
  const end = Math.min(content.length, index + query.length + contextLength);

  let snippet = content.slice(start, end);
  if (start > 0) snippet = '...' + snippet;
  if (end < content.length) snippet = snippet + '...';

  return snippet;
}

/**
 * Extrai título do documento (primeiro # Título)
 */
function extractTitle(content: string, filename: string): string {
  const titleMatch = content.match(/^#\s+(.+)$/m);
  if (titleMatch) {
    return titleMatch[1].trim();
  }
  // Fallback: usar nome do arquivo sem extensão
  return filename.replace(/\.md$/, '');
}

/**
 * Extrai o diretório de um caminho de arquivo
 * "A/B/C/doc.md" → "A/B/C"
 * "doc.md" → ""
 */
function getDirectory(filePath: string): string {
  const lastSlash = filePath.lastIndexOf('/');
  return lastSlash === -1 ? '' : filePath.slice(0, lastSlash);
}

/**
 * Calcula o score de proximidade entre dois caminhos
 *
 * Estratégia: Pasta atual → Ancestrais (subindo) → Siblings
 * - Score 0: Mesmo diretório
 * - Score 1-N: Ancestrais (pai=1, avô=2, etc)
 * - Score N+: Siblings (distância = subida + descida)
 */
function calculateProximityScore(targetPath: string, contextPath: string): number {
  const contextDir = getDirectory(contextPath);
  const targetDir = getDirectory(targetPath);

  // Normaliza para comparação
  const contextParts = contextDir ? contextDir.split('/') : [];
  const targetParts = targetDir ? targetDir.split('/') : [];

  // Fase 1: Mesmo diretório
  if (contextDir === targetDir) {
    return 0;
  }

  // Fase 2: Verifica se targetDir é ancestral de contextDir
  // contextDir="A/B/C", targetDir="A/B" → target é ancestral
  // contextDir="A/B/C", targetDir="" (raiz) → raiz é ancestral
  if (targetDir === '' || contextDir.startsWith(targetDir + '/')) {
    // Conta quantos níveis subiu
    const depth = contextParts.length - targetParts.length;
    return depth;
  }

  // Fase 3: Siblings - encontrar ancestral comum
  let commonAncestor = 0;
  for (let i = 0; i < Math.min(contextParts.length, targetParts.length); i++) {
    if (contextParts[i] === targetParts[i]) {
      commonAncestor = i + 1;
    } else {
      break;
    }
  }

  // Score = profundidade do contexto + (subida até comum) + (descida até target)
  const upToCommon = contextParts.length - commonAncestor;
  const downToTarget = targetParts.length - commonAncestor;

  // Ancestrais têm scores 1 a contextParts.length
  // Siblings começam após isso
  const ancestralOffset = contextParts.length;
  return ancestralOffset + upToCommon + downToTarget;
}

export class DocsService {
  private basePath: string;
  private enabled: boolean;
  private source: DocsSource;
  private backbonePrefix: string;
  private indexPage: string;

  constructor() {
    const docsFolder = process.env.DOCS_FOLDER || './docs';
    // Se for caminho absoluto, usa direto; senão, resolve relativo à raiz do projeto
    this.basePath = docsFolder.startsWith('/') || docsFolder.match(/^[A-Za-z]:/)
      ? docsFolder
      : resolve(PROJECT_ROOT, docsFolder);
    this.enabled = process.env.DOCS_ENABLED === 'true';
    this.source = (process.env.DOCS_SOURCE as DocsSource) || 'FOLDER';
    this.backbonePrefix = process.env.BACKBONE_N8N_PREFIX || '';
    this.indexPage = process.env.DOCS_INDEX_PAGE || 'README.md';

    console.log(`📚 Docs Service initialized:`);
    console.log(`   Enabled: ${this.enabled}`);
    console.log(`   Source: ${this.source}`);
    console.log(`   Index page: ${this.indexPage}`);
    if (this.source === 'FOLDER') {
      console.log(`   Base path: ${this.basePath}`);
      console.log(`   Exists: ${existsSync(this.basePath)}`);
    } else {
      console.log(`   Backbone: ${this.backbonePrefix}/docs/*`);
    }
  }

  /**
   * Helper para fazer requisições ao backbone
   * Trata erros do axios e retorna mensagem útil
   * @param endpoint Endpoint do backbone (ex: 'tree', 'content')
   * @param params Query parameters
   * @param authHeader Authorization header to forward to n8n
   */
  private async fetchBackbone<T>(
    endpoint: string,
    params?: Record<string, string>,
    authHeader?: string
  ): Promise<T> {
    const url = new URL(`${this.backbonePrefix}/docs/${endpoint}`);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        // Inclui o parâmetro mesmo se for string vazia (folder="" é válido)
        if (value !== undefined && value !== null) {
          url.searchParams.set(key, value);
        }
      });
    }

    // Build headers (forward Authorization if provided)
    const headers: Record<string, string> = {};
    if (authHeader) {
      headers['Authorization'] = authHeader;
    }

    try {
      const response = await axios.get<ApiResponse<T>>(url.toString(), { headers });
      const result = response.data;

      if (result.code >= 400) {
        const error = new Error(result.message || `Backbone error ${result.code}`);
        (error as Error & { code: number }).code = result.code;
        throw error;
      }

      if (result.data === undefined) {
        throw new Error('Invalid backbone response: missing data');
      }

      return result.data;
    } catch (err) {
      // Axios error (non-2xx response)
      if (axios.isAxiosError(err) && err.response) {
        const data = err.response.data as ApiResponse<T> | undefined;
        const message = data?.message || `Backbone returned ${err.response.status}`;
        const error = new Error(message);
        (error as Error & { code: number }).code = data?.code || err.response.status;
        throw error;
      }
      // Re-throw other errors
      throw err;
    }
  }

  /**
   * Verifica se o módulo de docs está habilitado
   */
  getConfig(): DocsConfig {
    return {
      enabled: this.enabled,
      basePath: this.basePath,
      indexPage: this.indexPage,
    };
  }

  /**
   * Carrega menu.json da pasta inventory (legacy, FOLDER provider)
   */
  async getMenu(): Promise<MenuData> {
    const menuPath = join(this.basePath, 'inventory', 'menu.json');

    if (!existsSync(menuPath)) {
      console.warn(`Menu file not found: ${menuPath}`);
      return { version: '1.0', items: [] };
    }

    const content = await readFile(menuPath, 'utf-8');
    return JSON.parse(content) as MenuData;
  }

  /**
   * Carrega tags.json da pasta inventory (legacy, FOLDER provider)
   */
  async getTags(): Promise<TagsData> {
    const tagsPath = join(this.basePath, 'inventory', 'tags.json');

    if (!existsSync(tagsPath)) {
      console.warn(`Tags file not found: ${tagsPath}`);
      return { version: '1.0', categorias: {}, tags: {} };
    }

    const content = await readFile(tagsPath, 'utf-8');
    return JSON.parse(content) as TagsData;
  }

  /**
   * Busca recursivamente todos os arquivos .md em um diretório
   * Retorna caminhos relativos à basePath
   */
  private async getAllMarkdownFiles(dir: string = '', results: string[] = []): Promise<string[]> {
    const fullPath = dir ? join(this.basePath, dir) : this.basePath;

    if (!existsSync(fullPath)) {
      return results;
    }

    const entries = await readdir(fullPath, { withFileTypes: true });

    for (const entry of entries) {
      const relativePath = dir ? `${dir}/${entry.name}` : entry.name;

      if (entry.isDirectory()) {
        // Ignora pastas especiais
        if (entry.name === 'inventory' || entry.name.startsWith('.')) {
          continue;
        }
        await this.getAllMarkdownFiles(relativePath, results);
      } else if (entry.name.endsWith('.md')) {
        results.push(relativePath);
      }
    }

    return results;
  }

  /**
   * Retorna árvore hierárquica de documentos
   * @param authHeader Authorization header to forward to n8n (BACKBONE only)
   */
  async getTree(authHeader?: string): Promise<TreeNode[]> {
    // BACKBONE: proxy to n8n workflow
    if (this.source === 'BACKBONE') {
      return this.fetchBackbone<TreeNode[]>('tree', undefined, authHeader);
    }

    // FOLDER: read from local filesystem
    const allFiles = await this.getAllMarkdownFiles();
    const root: TreeNode[] = [];
    const map: Record<string, TreeNode> = {};

    // First pass: create folders
    const folders = new Set<string>();
    allFiles.forEach(filePath => {
      const parts = filePath.split('/');
      for (let i = 1; i < parts.length; i++) {
        folders.add(parts.slice(0, i).join('/'));
      }
    });

    // Create folder nodes
    folders.forEach(folderPath => {
      const parts = folderPath.split('/');
      const label = parts[parts.length - 1];
      map[folderPath] = {
        id: folderPath.replace(/\//g, '-'),
        label,
        path: folderPath + '/',
        type: 'folder',
        children: [],
      };
    });

    // Create file nodes
    allFiles.forEach(filePath => {
      const parts = filePath.split('/');
      const label = parts[parts.length - 1].replace(/\.md$/, '');
      map[filePath] = {
        id: filePath.replace(/\//g, '-'),
        label,
        path: filePath,
        type: 'file',
        children: [],
      };
    });

    // Build hierarchy
    Object.keys(map).forEach(path => {
      const node = map[path];
      const parts = path.split('/');

      if (parts.length === 1) {
        root.push(node);
      } else {
        const parentPath = parts.slice(0, -1).join('/');
        if (map[parentPath]) {
          map[parentPath].children.push(node);
        } else {
          root.push(node);
        }
      }
    });

    // Sort: folders first, then alphabetically
    const sortNodes = (nodes: TreeNode[]) => {
      nodes.sort((a, b) => {
        if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
        return a.label.localeCompare(b.label);
      });
      nodes.forEach(n => sortNodes(n.children));
    };
    sortNodes(root);

    return root;
  }

  /**
   * Retorna lista de tags baseada em pastas (new format)
   * @param authHeader Authorization header to forward to n8n (BACKBONE only)
   */
  async getTagsList(authHeader?: string): Promise<Tag[]> {
    // BACKBONE: proxy to n8n workflow
    if (this.source === 'BACKBONE') {
      return this.fetchBackbone<Tag[]>('tags', undefined, authHeader);
    }

    // FOLDER: read from local filesystem
    const allFiles = await this.getAllMarkdownFiles();
    const tagCounts: Record<string, number> = {};
    const colors = ['amber', 'emerald', 'blue', 'purple', 'rose', 'cyan', 'orange', 'teal'];

    allFiles.forEach(filePath => {
      const parts = filePath.split('/');
      if (parts.length >= 2) {
        // First folder as tag
        const tag = parts[0].toLowerCase().replace(/^\d+-/, '');
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      }
    });

    return Object.entries(tagCounts)
      .map(([name, count], idx) => ({
        name,
        count,
        color: colors[idx % colors.length],
      }))
      .sort((a, b) => b.count - a.count);
  }

  /**
   * Busca todos os arquivos com determinado nome (ignorando extensão e case)
   * @param name Nome do arquivo (ex: "README" ou "README.md")
   * @returns Lista de caminhos relativos (ex: ["A/B/README.md", "README.md"])
   */
  async searchByName(name: string): Promise<string[]> {
    // Normaliza o nome (remove .md se presente, lowercase)
    const normalizedName = name.replace(/\.md$/i, '').toLowerCase();

    const allFiles = await this.getAllMarkdownFiles();

    return allFiles.filter(filePath => {
      // Extrai só o nome do arquivo (sem path e sem extensão)
      const fileName = filePath.split('/').pop()?.replace(/\.md$/i, '').toLowerCase();
      return fileName === normalizedName;
    });
  }

  /**
   * Resolve um link [[NomeArquivo]] para o arquivo mais próximo do contexto atual
   *
   * @param target Nome do arquivo buscado (ex: "README")
   * @param context Caminho do documento atual (ex: "A/B/doc.md") - opcional
   * @param authHeader Authorization header to forward to n8n (BACKBONE only)
   * @returns Resposta com matches ordenados por proximidade
   */
  async resolve(target: string, context?: string, authHeader?: string): Promise<ResolveResponse> {
    // BACKBONE: proxy to n8n workflow
    if (this.source === 'BACKBONE') {
      return this.fetchBackbone<ResolveResponse>('resolve', { target, context: context || '' }, authHeader);
    }

    // FOLDER: resolve locally
    const matches = await this.searchByName(target);

    if (matches.length === 0) {
      return {
        found: false,
        results: [],
        disambiguation: false,
        target,
      };
    }

    // Se só tem um match, retorna direto
    if (matches.length === 1) {
      return {
        found: true,
        results: [{ path: matches[0], score: 0 }],
        disambiguation: false,
        target,
      };
    }

    // Calcula score de proximidade para cada match
    const scored: ResolveMatch[] = matches.map(path => ({
      path,
      score: context ? calculateProximityScore(path, context) : Infinity,
    }));

    // Ordena por score (menor = mais próximo)
    scored.sort((a, b) => a.score - b.score);

    // Verifica se há empate no topo
    const topScore = scored[0].score;
    const topMatches = scored.filter(m => m.score === topScore);

    return {
      found: true,
      results: scored,
      disambiguation: topMatches.length > 1,
      target,
    };
  }

  /**
   * Carrega conteúdo de um arquivo markdown (new format for API)
   * Returns raw content and headers (BACKBONE has HTTP headers from GitLab)
   * @param authHeader Authorization header to forward to n8n (BACKBONE only)
   */
  async getContent(folder: string, filename: string, authHeader?: string): Promise<ContentResponse> {
    // BACKBONE: proxy to n8n workflow
    if (this.source === 'BACKBONE') {
      return this.fetchBackbone<ContentResponse>('content', { folder, filename }, authHeader);
    }

    // FOLDER: read from local filesystem
    const filePath = folder
      ? join(this.basePath, folder, filename)
      : join(this.basePath, filename);

    if (!existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }

    const rawContent = await readFile(filePath, 'utf-8');

    return {
      content: rawContent,
      headers: {},  // FOLDER provider doesn't have HTTP headers
    };
  }

  /**
   * Carrega um arquivo markdown (legacy method, returns DocFile)
   * @deprecated Use getContent() for new API
   */
  async getFile(folder: string, filename: string): Promise<DocFile> {
    const filePath = folder
      ? join(this.basePath, folder, filename)
      : join(this.basePath, filename);

    if (!existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }

    const rawContent = await readFile(filePath, 'utf-8');
    const { frontmatter, body } = parseFrontmatter(rawContent);
    const links = extractLinks(body);

    return {
      filename,
      folder,
      content: body,
      frontmatter,
      links,
    };
  }

  /**
   * Busca full-text nos documentos (new format)
   * @param authHeader Authorization header to forward to n8n (BACKBONE only)
   */
  async searchDocs(query: string, limit = 20, authHeader?: string): Promise<SearchResult[]> {
    if (!query || query.length < 2) {
      return [];
    }

    // BACKBONE: proxy to n8n workflow
    if (this.source === 'BACKBONE') {
      return this.fetchBackbone<SearchResult[]>('search', { q: query, limit: String(limit) }, authHeader);
    }

    // FOLDER: search locally
    const results: SearchResult[] = [];
    const allFiles = await this.getAllMarkdownFiles();

    for (const relativePath of allFiles) {
      try {
        const fullPath = join(this.basePath, relativePath);
        const content = await readFile(fullPath, 'utf-8');
        const lowerContent = content.toLowerCase();
        const lowerQuery = query.toLowerCase();

        if (lowerContent.includes(lowerQuery)) {
          const { body } = parseFrontmatter(content);
          const parts = relativePath.split('/');
          const filename = parts.pop() || '';
          const folder = parts.join('/');

          results.push({
            folder,
            filename,
            title: extractTitle(body, filename),
            excerpt: extractSnippet(body, query),
            score: 1 - (results.length * 0.05),  // Decreasing score by order
          });

          if (results.length >= limit) {
            break;
          }
        }
      } catch {
        // Ignora arquivos que não podem ser lidos
      }
    }

    return results;
  }

  /**
   * Busca full-text nos documentos (legacy method)
   * @deprecated Use searchDocs() for new API
   */
  async search(query: string, limit = 20): Promise<SearchResult[]> {
    return this.searchDocs(query, limit);
  }
}

// Singleton instance
export const docsService = new DocsService();
