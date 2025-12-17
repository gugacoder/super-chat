/**
 * Docs Service - Servico para exploracao de documentacao LYT
 *
 * Refatorado para usar sempre o filesystem local + indice
 * Sync com backbone e feito pelo DocsSyncService
 *
 * Response formats aligned with n8n workflow (workflows/docs.json)
 */

import { readFile, readdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import type {
  DocFrontmatter,
  SearchResult,
  DocsConfig,
  DocsConfigMultiLib,
  DocsLibrary,
  ResolveMatch,
  ResolveResponse,
  TreeNode,
  Tag,
  ContentResponse,
} from '../types/docs.types.js';
import { docsIndexService } from './docs-index.service.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Resolve path relativo a raiz do projeto
const PROJECT_ROOT = resolve(__dirname, '../../../../');

/**
 * Extrai frontmatter YAML de um arquivo markdown
 */
export function parseFrontmatter(content: string): { frontmatter: DocFrontmatter; body: string } {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n?/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    return { frontmatter: {}, body: content };
  }

  const frontmatterStr = match[1];
  const body = content.slice(match[0].length);

  const frontmatter: DocFrontmatter = {};

  for (const line of frontmatterStr.split('\n')) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;

    const key = line.slice(0, colonIndex).trim();
    let value = line.slice(colonIndex + 1).trim();

    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }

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
 * Extrai links [[NomeArquivo]] do conteudo
 */
export function extractLinks(content: string): string[] {
  const linkRegex = /\[\[([^\]]+)\]\]/g;
  const links: string[] = [];
  let match;

  while ((match = linkRegex.exec(content)) !== null) {
    links.push(match[1]);
  }

  return [...new Set(links)];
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
 * Extrai titulo do documento (primeiro # Titulo)
 */
function extractTitle(content: string, filename: string): string {
  const titleMatch = content.match(/^#\s+(.+)$/m);
  if (titleMatch) {
    return titleMatch[1].trim();
  }
  return filename.replace(/\.md$/, '');
}

/**
 * Extrai o diretorio de um caminho de arquivo
 */
function getDirectory(filePath: string): string {
  const lastSlash = filePath.lastIndexOf('/');
  return lastSlash === -1 ? '' : filePath.slice(0, lastSlash);
}

/**
 * Calcula o score de proximidade entre dois caminhos
 *
 * Estrategia: Pasta atual -> Ancestrais (subindo) -> Siblings
 * - Score 0: Mesmo diretorio
 * - Score 1-N: Ancestrais (pai=1, avo=2, etc)
 * - Score N+: Siblings (distancia = subida + descida)
 */
export function calculateProximityScore(targetPath: string, contextPath: string): number {
  const contextDir = getDirectory(contextPath);
  const targetDir = getDirectory(targetPath);

  const contextParts = contextDir ? contextDir.split('/') : [];
  const targetParts = targetDir ? targetDir.split('/') : [];

  // Mesmo diretorio
  if (contextDir === targetDir) {
    return 0;
  }

  // Verifica se targetDir e ancestral de contextDir
  if (targetDir === '' || contextDir.startsWith(targetDir + '/')) {
    const depth = contextParts.length - targetParts.length;
    return depth;
  }

  // Siblings - encontrar ancestral comum
  let commonAncestor = 0;
  for (let i = 0; i < Math.min(contextParts.length, targetParts.length); i++) {
    if (contextParts[i] === targetParts[i]) {
      commonAncestor = i + 1;
    } else {
      break;
    }
  }

  const upToCommon = contextParts.length - commonAncestor;
  const downToTarget = targetParts.length - commonAncestor;
  const ancestralOffset = contextParts.length;

  return ancestralOffset + upToCommon + downToTarget;
}

export class DocsService {
  private basePath: string;
  private enabled: boolean;
  private librariesCache: DocsLibrary[] | null = null;
  private defaultLibrary: string = 'docs';

  constructor() {
    const docsFolder = process.env.DOCS_FOLDER || './docs';
    this.basePath = docsFolder.startsWith('/') || docsFolder.match(/^[A-Za-z]:/)
      ? docsFolder
      : resolve(PROJECT_ROOT, docsFolder);
    this.enabled = process.env.DOCS_ENABLED === 'true';

    console.log(`📚 Docs Service initialized:`);
    console.log(`   Enabled: ${this.enabled}`);
    console.log(`   Base path: ${this.basePath}`);
    console.log(`   Exists: ${existsSync(this.basePath)}`);
  }

  /**
   * Retorna o caminho base para uma biblioteca específica
   * Estrutura: {basePath}/{library}/
   */
  getLibraryPath(library: string): string {
    return join(this.basePath, library);
  }

  /**
   * Busca bibliotecas disponíveis
   * 1. Tenta buscar do backbone (se token disponível)
   * 2. Fallback: descobre das pastas locais
   *
   * @param authToken Token de autenticação para chamar backbone
   */
  async getLibraries(authToken?: string): Promise<DocsLibrary[]> {
    // Retorna cache se disponível (e não vazio)
    if (this.librariesCache && this.librariesCache.length > 0) {
      return this.librariesCache;
    }

    const backbonePrefix = process.env.BACKBONE_N8N_PREFIX;

    // Tenta buscar do backbone se tiver token
    if (backbonePrefix && authToken) {
      try {
        const url = `${backbonePrefix.replace(/\/$/, '')}/docs/libraries`;
        const response = await fetch(url, {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authToken}`,
          },
        });

        if (response.ok) {
          const data = await response.json() as { code: number; data?: { libraries: DocsLibrary[] } };
          if (data.code === 200 && data.data?.libraries) {
            this.librariesCache = data.data.libraries;

            if (this.librariesCache.length > 0) {
              this.defaultLibrary = this.librariesCache[0].name;
            }

            console.log(`📚 Docs: Loaded ${this.librariesCache.length} libraries from backbone`);
            return this.librariesCache;
          }
        }
      } catch (error) {
        console.warn('Docs: Failed to fetch libraries from backbone, falling back to local:', error instanceof Error ? error.message : error);
      }
    }

    // Fallback: descobre das pastas locais
    return this.discoverLocalLibraries();
  }

  /**
   * Descobre bibliotecas das pastas locais em DOCS_FOLDER
   */
  private async discoverLocalLibraries(): Promise<DocsLibrary[]> {
    if (!existsSync(this.basePath)) {
      console.warn(`Docs: Base path does not exist: ${this.basePath}`);
      return [];
    }

    try {
      const entries = await readdir(this.basePath, { withFileTypes: true });
      const libraries: DocsLibrary[] = [];

      for (const entry of entries) {
        if (!entry.isDirectory() || entry.name.startsWith('.')) {
          continue;
        }

        const libPath = join(this.basePath, entry.name);
        const configPath = join(libPath, '.library.json');

        let libConfig: Partial<DocsLibrary> = {};
        if (existsSync(configPath)) {
          try {
            const configContent = await readFile(configPath, 'utf-8');
            libConfig = JSON.parse(configContent);
          } catch {
            // Ignora erro de parse
          }
        }

        libraries.push({
          name: entry.name,
          title: libConfig.title || entry.name.charAt(0).toUpperCase() + entry.name.slice(1),
          description: libConfig.description || `Biblioteca ${entry.name}`,
          tags: libConfig.tags || [],
          icon: libConfig.icon,
          color: libConfig.color,
          status: libConfig.status || 'stable',
          indexPage: libConfig.indexPage || 'README.md',
        });
      }

      libraries.sort((a, b) => a.name.localeCompare(b.name));
      this.librariesCache = libraries;

      if (this.librariesCache.length > 0) {
        this.defaultLibrary = this.librariesCache[0].name;
      }

      if (libraries.length > 0) {
        console.log(`📚 Docs: Found ${libraries.length} local libraries:`, libraries.map(l => l.name).join(', '));
      }
      return this.librariesCache;
    } catch (error) {
      console.error('Docs: Error discovering local libraries:', error);
      return [];
    }
  }

  /**
   * Limpa cache de bibliotecas (forçar refresh)
   */
  clearLibrariesCache(): void {
    this.librariesCache = null;
  }

  /**
   * Verifica se o modulo de docs esta habilitado
   */
  getConfig(): DocsConfig {
    return {
      enabled: this.enabled,
      basePath: this.basePath,
    };
  }

  /**
   * Retorna configuração completa com bibliotecas
   * @param authToken Token de autenticação para buscar bibliotecas do backbone
   *
   * Nota: basePath é omitido por segurança (não expor estrutura do servidor)
   */
  async getConfigWithLibraries(authToken?: string): Promise<Omit<DocsConfigMultiLib, 'basePath'>> {
    const libraries = await this.getLibraries(authToken);
    return {
      enabled: this.enabled,
      libraries,
      defaultLibrary: this.defaultLibrary,
    };
  }

  /**
   * Busca recursivamente todos os arquivos .md em um diretorio
   * @param library - Biblioteca para buscar (usa estrutura libs/{library}/)
   * @param dir - Subdiretório relativo dentro da biblioteca
   */
  private async getAllMarkdownFiles(library?: string, dir: string = '', results: string[] = []): Promise<string[]> {
    const libraryBase = library ? this.getLibraryPath(library) : this.basePath;
    const fullPath = dir ? join(libraryBase, dir) : libraryBase;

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
        await this.getAllMarkdownFiles(library, relativePath, results);
      } else if (entry.name.endsWith('.md')) {
        results.push(relativePath);
      }
    }

    return results;
  }

  /**
   * Retorna arvore hierarquica de documentos
   * @param library - Biblioteca para buscar
   */
  async getTree(library?: string): Promise<TreeNode[]> {
    const allFiles = await this.getAllMarkdownFiles(library);
    const root: TreeNode[] = [];
    const map: Record<string, TreeNode> = {};

    // Cria folders
    const folders = new Set<string>();
    allFiles.forEach(filePath => {
      const parts = filePath.split('/');
      for (let i = 1; i < parts.length; i++) {
        folders.add(parts.slice(0, i).join('/'));
      }
    });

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

    // Cria file nodes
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

    // Constroi hierarquia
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

    // Ordena: folders primeiro, depois alfabeticamente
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
   * Retorna lista de tags com contagem
   * @param library - Biblioteca para buscar tags
   */
  async getTagsList(library?: string): Promise<Tag[]> {
    // Tenta usar indice primeiro
    try {
      const index = await docsIndexService.loadIndex(library);
      if (index.files.length > 0) {
        const tagCounts = await docsIndexService.getAllTags(library);
        const colors = ['amber', 'emerald', 'blue', 'purple', 'rose', 'cyan', 'orange', 'teal'];
        return tagCounts.map((t, idx) => ({
          name: t.name,
          count: t.count,
          color: colors[idx % colors.length],
        }));
      }
    } catch {
      // Fallback para contagem manual
    }

    // Fallback: conta tags do frontmatter dos arquivos
    const allFiles = await this.getAllMarkdownFiles(library);
    const tagCounts: Record<string, number> = {};
    const colors = ['amber', 'emerald', 'blue', 'purple', 'rose', 'cyan', 'orange', 'teal'];
    const libraryBase = library ? this.getLibraryPath(library) : this.basePath;

    for (const filePath of allFiles) {
      try {
        const fullPath = join(libraryBase, filePath);
        const content = await readFile(fullPath, 'utf-8');
        const { frontmatter } = parseFrontmatter(content);
        if (frontmatter.tags && Array.isArray(frontmatter.tags)) {
          for (const tag of frontmatter.tags) {
            tagCounts[tag] = (tagCounts[tag] || 0) + 1;
          }
        }
      } catch {
        // Ignora arquivos que não podem ser lidos
      }
    }

    return Object.entries(tagCounts)
      .map(([name, count], idx) => ({
        name,
        count,
        color: colors[idx % colors.length],
      }))
      .sort((a, b) => b.count - a.count);
  }

  /**
   * Busca arquivos com determinado nome (usa indice)
   * @param library - Biblioteca para buscar
   */
  async searchByName(name: string, library?: string): Promise<string[]> {
    // Tenta usar indice primeiro
    try {
      const files = await docsIndexService.searchByName(name, library);
      if (files.length > 0) {
        return files.map(f => f.path);
      }
    } catch {
      // Fallback
    }

    // Fallback: busca no filesystem
    const normalizedName = name.replace(/\.md$/i, '').toLowerCase();
    const allFiles = await this.getAllMarkdownFiles(library);

    return allFiles.filter(filePath => {
      const fileName = filePath.split('/').pop()?.replace(/\.md$/i, '').toLowerCase();
      return fileName === normalizedName;
    });
  }

  /**
   * Resolve um link [[NomeArquivo]] para o arquivo mais proximo
   * @param library - Biblioteca para buscar
   *
   * Desambiguação só ocorre quando:
   * - Há múltiplos matches com o MESMO score mais baixo
   * - Se um arquivo é claramente mais próximo (score único menor), não há desambiguação
   */
  async resolve(target: string, context?: string, library?: string): Promise<ResolveResponse> {
    const matches = await this.searchByName(target, library);

    if (matches.length === 0) {
      return {
        found: false,
        results: [],
        disambiguation: false,
        target,
      };
    }

    if (matches.length === 1) {
      return {
        found: true,
        results: [{ path: matches[0], score: 0 }],
        disambiguation: false,
        target,
      };
    }

    // Calcula score de proximidade
    // Se não há contexto, usa um desempate por ordem alfabética de path
    const scored: ResolveMatch[] = matches.map(path => ({
      path,
      score: context ? calculateProximityScore(path, context) : Infinity,
    }));

    // Ordena por score (menor = mais próximo), desempata por path alfabético
    scored.sort((a, b) => {
      if (a.score !== b.score) return a.score - b.score;
      return a.path.localeCompare(b.path);
    });

    const topScore = scored[0].score;

    // Conta quantos têm exatamente o mesmo score mais baixo
    // Se score é Infinity (sem contexto), todos empatam
    const isFinite = topScore !== Infinity;
    const topMatches = isFinite
      ? scored.filter(m => m.score === topScore)
      : scored; // Sem contexto, todos empatam

    // Desambiguação só quando há empate real no score mais baixo
    // E o score é finito (ou seja, temos contexto para calcular)
    const needsDisambiguation = topMatches.length > 1 && isFinite;

    return {
      found: true,
      results: scored,
      disambiguation: needsDisambiguation,
      target,
    };
  }

  /**
   * Carrega conteudo de um arquivo markdown
   * @param library - Biblioteca para buscar
   */
  async getContent(folder: string, filename: string, library?: string): Promise<ContentResponse> {
    const libraryBase = library ? this.getLibraryPath(library) : this.basePath;
    const filePath = folder
      ? join(libraryBase, folder, filename)
      : join(libraryBase, filename);

    if (!existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }

    const rawContent = await readFile(filePath, 'utf-8');

    return {
      content: rawContent,
      headers: {},
    };
  }

  /**
   * Busca full-text nos documentos (conteudo e nome de arquivo)
   * @param library - Biblioteca para buscar
   */
  async searchDocs(query: string, limit = 20, library?: string): Promise<SearchResult[]> {
    if (!query || query.length < 2) {
      return [];
    }

    const results: SearchResult[] = [];
    const allFiles = await this.getAllMarkdownFiles(library);
    const lowerQuery = query.toLowerCase();
    const libraryBase = library ? this.getLibraryPath(library) : this.basePath;

    for (const relativePath of allFiles) {
      try {
        const parts = relativePath.split('/');
        const filename = parts.pop() || '';
        const folder = parts.join('/');
        const filenameWithoutExt = filename.replace(/\.md$/i, '').toLowerCase();

        // Verifica match no nome do arquivo
        const filenameMatch = filenameWithoutExt.includes(lowerQuery);

        // Le conteudo para busca e extracao de titulo/excerpt
        const fullPath = join(libraryBase, relativePath);
        const content = await readFile(fullPath, 'utf-8');
        const lowerContent = content.toLowerCase();
        const contentMatch = lowerContent.includes(lowerQuery);

        // Inclui se match em nome OU conteudo
        if (filenameMatch || contentMatch) {
          const { body } = parseFrontmatter(content);

          // Score: nome do arquivo tem prioridade maior
          let score = 0;
          if (filenameMatch) {
            // Match exato no nome = score mais alto
            score = filenameWithoutExt === lowerQuery ? 1.0 : 0.9;
          } else {
            // Match apenas no conteudo = score menor
            score = 0.5 - (results.length * 0.01);
          }

          results.push({
            folder,
            filename,
            title: extractTitle(body, filename),
            excerpt: filenameMatch && !contentMatch
              ? `Arquivo: ${filename}`
              : extractSnippet(body, query),
            score,
          });

          if (results.length >= limit) {
            break;
          }
        }
      } catch {
        // Ignora arquivos que nao podem ser lidos
      }
    }

    // Ordena por score (maior primeiro)
    results.sort((a, b) => b.score - a.score);

    return results;
  }

  /**
   * Busca arquivos por tag
   * @param library - Biblioteca para buscar
   */
  async searchByTag(tag: string, library?: string): Promise<SearchResult[]> {
    const allFiles = await this.getAllMarkdownFiles(library);
    const results: SearchResult[] = [];
    const libraryBase = library ? this.getLibraryPath(library) : this.basePath;

    for (const relativePath of allFiles) {
      try {
        const fullPath = join(libraryBase, relativePath);
        const content = await readFile(fullPath, 'utf-8');
        const { frontmatter, body } = parseFrontmatter(content);

        if (frontmatter.tags && Array.isArray(frontmatter.tags)) {
          const normalizedTag = tag.toLowerCase();
          const hasTag = frontmatter.tags.some(t => t.toLowerCase() === normalizedTag);

          if (hasTag) {
            const parts = relativePath.split('/');
            const filename = parts.pop() || '';
            const folder = parts.join('/');

            results.push({
              folder,
              filename,
              title: extractTitle(body, filename),
              excerpt: frontmatter.tags.join(', '),
              score: 1.0,
            });
          }
        }
      } catch {
        // Ignora arquivos que não podem ser lidos
      }
    }

    return results;
  }
}

// Singleton instance
export const docsService = new DocsService();
