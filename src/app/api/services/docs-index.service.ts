/**
 * Docs Index Service - Gerencia o indice local de documentacao
 *
 * Responsabilidades:
 * - Carregar/salvar docs-index.json
 * - Reconstruir indice a partir do filesystem
 * - Busca por nome, tag, pasta
 * - Calcular hash SHA-256 de arquivos
 */

import { readFile, writeFile, readdir, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join, resolve, basename, extname, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createHash } from 'crypto';
import type {
  DocsIndex,
  IndexedFile,
  DocFrontmatter,
  SyncStatusType,
} from '../types/docs.types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Resolve path relativo a raiz do projeto
const PROJECT_ROOT = resolve(__dirname, '../../../../');

// Nome do arquivo de indice
const INDEX_FILENAME = '.index.json';

/**
 * Extrai frontmatter YAML de um arquivo markdown
 */
function parseFrontmatter(content: string): { frontmatter: DocFrontmatter; body: string } {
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
 * Extrai links [[NomeArquivo]] do conteudo
 */
function extractLinks(content: string): string[] {
  const linkRegex = /\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g;
  const links: string[] = [];
  let match;

  while ((match = linkRegex.exec(content)) !== null) {
    links.push(match[1].trim());
  }

  return [...new Set(links)];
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
 * Calcula hash SHA-256 de um conteudo
 */
export function calculateHash(content: string | Buffer): string {
  return createHash('sha256').update(content).digest('hex');
}

/**
 * Gera slug URL-friendly a partir de um path
 * - Remove extensao .md
 * - Normaliza acentos para ASCII
 * - Substitui espacos por +
 * - Preserva estrutura de pastas (/)
 */
export function generateSlug(path: string): string {
  // Remove extensao .md
  const withoutExt = path.replace(/\.md$/i, '');

  // Normaliza cada segmento do path
  const segments = withoutExt.split('/');
  const slugSegments = segments.map(segment => {
    return segment
      // Normaliza acentos para forma decomposta (NFD)
      .normalize('NFD')
      // Remove marcas de acentuacao
      .replace(/[\u0300-\u036f]/g, '')
      // Substitui espacos por +
      .replace(/\s+/g, '+')
      // Remove caracteres especiais exceto + e -
      .replace(/[^\w+\-]/g, '')
      // Remove multiplos + consecutivos
      .replace(/\++/g, '+')
      // Remove + no inicio e fim
      .replace(/^\+|\+$/g, '');
  });

  return slugSegments.join('/');
}

/**
 * Normaliza um slug da URL para comparacao
 * Decodifica + para espaco e normaliza
 */
export function normalizeSlug(slug: string): string {
  return slug
    .replace(/\+/g, ' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export class DocsIndexService {
  private basePath: string;
  private defaultLibrary: string = 'docs';
  private indexCache: Map<string, DocsIndex> = new Map();

  constructor() {
    const docsFolder = process.env.DOCS_FOLDER || './docs';
    this.basePath = docsFolder.startsWith('/') || docsFolder.match(/^[A-Za-z]:/)
      ? docsFolder
      : resolve(PROJECT_ROOT, docsFolder);
  }

  /**
   * Retorna o caminho base dos docs para uma biblioteca
   * Estrutura: {basePath}/{library}/
   */
  getBasePath(library?: string): string {
    const lib = library || this.defaultLibrary;
    return join(this.basePath, lib);
  }

  /**
   * Retorna o caminho do arquivo de índice para uma biblioteca
   */
  private getIndexPath(library?: string): string {
    return join(this.getBasePath(library), INDEX_FILENAME);
  }

  /**
   * Carrega o indice do disco para uma biblioteca
   * Retorna indice vazio se nao existir
   */
  async loadIndex(library?: string): Promise<DocsIndex> {
    const lib = library || this.defaultLibrary;
    const cacheKey = lib;

    if (this.indexCache.has(cacheKey)) {
      return this.indexCache.get(cacheKey)!;
    }

    const indexPath = this.getIndexPath(lib);

    if (!existsSync(indexPath)) {
      return this.createEmptyIndex();
    }

    try {
      const content = await readFile(indexPath, 'utf-8');
      const index = JSON.parse(content) as DocsIndex;
      this.indexCache.set(cacheKey, index);
      return index;
    } catch (error) {
      console.warn(`Failed to load docs index [${lib}]: ${error}`);
      return this.createEmptyIndex();
    }
  }

  /**
   * Salva o indice no disco para uma biblioteca
   */
  async saveIndex(index: DocsIndex, library?: string): Promise<void> {
    const lib = library || this.defaultLibrary;
    const basePath = this.getBasePath(lib);
    const indexPath = this.getIndexPath(lib);

    // Garante que a pasta existe
    if (!existsSync(basePath)) {
      await mkdir(basePath, { recursive: true });
    }

    await writeFile(indexPath, JSON.stringify(index, null, 2), 'utf-8');
    this.indexCache.set(lib, index);
  }

  /**
   * Cria um indice vazio
   */
  private createEmptyIndex(): DocsIndex {
    return {
      version: '',
      lastSync: null,
      syncStatus: 'never',
      generatedAt: new Date().toISOString(),
      files: [],
      tagIndex: {},
      nameIndex: {},
      folderIndex: {},
      slugIndex: {},
    };
  }

  /**
   * Invalida o cache do indice para uma biblioteca ou todas
   */
  invalidateCache(library?: string): void {
    if (library) {
      this.indexCache.delete(library);
    } else {
      this.indexCache.clear();
    }
  }

  /**
   * Atualiza o status de sync no indice de uma biblioteca
   */
  async updateSyncStatus(status: SyncStatusType, version?: string, library?: string): Promise<void> {
    const lib = library || this.defaultLibrary;
    const index = await this.loadIndex(lib);
    index.syncStatus = status;
    if (status === 'synced') {
      index.lastSync = new Date().toISOString();
      if (version) {
        index.version = version;
      }
    }
    await this.saveIndex(index, lib);
  }

  /**
   * Reconstroi o indice completo a partir do filesystem para uma biblioteca
   */
  async rebuildIndex(library?: string): Promise<DocsIndex> {
    const lib = library || this.defaultLibrary;
    const basePath = this.getBasePath(lib);

    console.log(`Rebuilding docs index [${lib}] from: ${basePath}`);

    if (!existsSync(basePath)) {
      console.warn(`Docs folder does not exist: ${basePath}`);
      return this.createEmptyIndex();
    }

    const files: IndexedFile[] = [];
    const tagIndex: Record<string, string[]> = {};
    const nameIndex: Record<string, string[]> = {};
    const folderIndex: Record<string, string[]> = {};
    const slugIndex: Record<string, string> = {};

    // Busca todos os arquivos .md recursivamente
    const allFiles = await this.getAllMarkdownFiles('', [], lib);

    for (const relativePath of allFiles) {
      try {
        const fullPath = join(basePath, relativePath);
        const content = await readFile(fullPath, 'utf-8');
        const hash = calculateHash(content);

        const { frontmatter, body } = parseFrontmatter(content);
        const links = extractLinks(body);

        const fileName = basename(relativePath);
        const fileExt = extname(relativePath);
        const fileNameWithoutExt = fileName.replace(/\.md$/i, '');
        const folder = dirname(relativePath) === '.' ? '' : dirname(relativePath);

        // Gera slug para URL limpa
        const slug = generateSlug(relativePath);

        const indexedFile: IndexedFile = {
          path: relativePath,
          slug,
          name: fileNameWithoutExt,
          extension: fileExt,
          folder,
          hash,
          title: extractTitle(body, fileName),
          tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
          links,
          type: frontmatter.type as IndexedFile['type'],
          up: typeof frontmatter.up === 'string' ? frontmatter.up : undefined,
        };

        files.push(indexedFile);

        // Atualiza slugIndex (slug -> path)
        slugIndex[slug] = relativePath;

        // Atualiza tagIndex
        for (const tag of indexedFile.tags) {
          const tagLower = tag.toLowerCase();
          if (!tagIndex[tagLower]) {
            tagIndex[tagLower] = [];
          }
          tagIndex[tagLower].push(relativePath);
        }

        // Atualiza nameIndex (lowercase para busca case-insensitive)
        const nameLower = fileNameWithoutExt.toLowerCase();
        if (!nameIndex[nameLower]) {
          nameIndex[nameLower] = [];
        }
        nameIndex[nameLower].push(relativePath);

        // Atualiza folderIndex
        if (!folderIndex[folder]) {
          folderIndex[folder] = [];
        }
        folderIndex[folder].push(relativePath);

      } catch (error) {
        console.warn(`Failed to index file ${relativePath}: ${error}`);
      }
    }

    // Carrega indice existente para preservar metadados de sync
    let existingIndex: DocsIndex;
    try {
      existingIndex = await this.loadIndex(lib);
    } catch {
      existingIndex = this.createEmptyIndex();
    }

    const index: DocsIndex = {
      version: existingIndex.version || calculateHash(new Date().toISOString()),
      lastSync: existingIndex.lastSync,
      syncStatus: existingIndex.syncStatus,
      generatedAt: new Date().toISOString(),
      files,
      tagIndex,
      nameIndex,
      folderIndex,
      slugIndex,
    };

    await this.saveIndex(index, lib);
    console.log(`Docs index [${lib}] rebuilt: ${files.length} files indexed`);

    return index;
  }

  /**
   * Busca recursivamente todos os arquivos .md de uma biblioteca
   */
  private async getAllMarkdownFiles(dir: string = '', results: string[] = [], library?: string): Promise<string[]> {
    const lib = library || this.defaultLibrary;
    const basePath = this.getBasePath(lib);
    const fullPath = dir ? join(basePath, dir) : basePath;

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
        await this.getAllMarkdownFiles(relativePath, results, lib);
      } else if (entry.name.endsWith('.md')) {
        results.push(relativePath);
      }
    }

    return results;
  }

  /**
   * Busca um arquivo pelo caminho exato em uma biblioteca
   */
  async getFileByPath(path: string, library?: string): Promise<IndexedFile | null> {
    const index = await this.loadIndex(library);
    return index.files.find(f => f.path === path) || null;
  }

  /**
   * Busca um arquivo pelo slug em uma biblioteca
   * @param slug O slug da URL (ex: "DOCUMENTACAO/Topicos/Aplicacao+de+desconto")
   * @returns O IndexedFile correspondente ou null
   */
  async getFileBySlug(slug: string, library?: string): Promise<IndexedFile | null> {
    const index = await this.loadIndex(library);

    // Busca direta no slugIndex
    const path = index.slugIndex[slug];
    if (path) {
      return index.files.find(f => f.path === path) || null;
    }

    // Fallback: busca com slug normalizado (case-insensitive)
    const normalizedInput = normalizeSlug(slug);
    for (const file of index.files) {
      if (normalizeSlug(file.slug) === normalizedInput) {
        return file;
      }
    }

    return null;
  }

  /**
   * Resolve um slug para o path real do arquivo
   * @param slug O slug da URL
   * @returns O path real ou null se nao encontrado
   */
  async resolveSlugToPath(slug: string, library?: string): Promise<string | null> {
    const file = await this.getFileBySlug(slug, library);
    return file?.path || null;
  }

  /**
   * Busca arquivos por nome (case-insensitive) em uma biblioteca
   * Retorna todos os arquivos com o nome especificado
   */
  async searchByName(name: string, library?: string): Promise<IndexedFile[]> {
    const index = await this.loadIndex(library);
    const nameLower = name.toLowerCase().replace(/\.md$/i, '');
    const paths = index.nameIndex[nameLower] || [];
    return index.files.filter(f => paths.includes(f.path));
  }

  /**
   * Busca arquivos por tag (case-insensitive) em uma biblioteca
   */
  async searchByTag(tag: string, library?: string): Promise<IndexedFile[]> {
    const index = await this.loadIndex(library);
    const tagLower = tag.toLowerCase();
    const paths = index.tagIndex[tagLower] || [];
    return index.files.filter(f => paths.includes(f.path));
  }

  /**
   * Retorna arquivos de uma pasta especifica em uma biblioteca
   */
  async getFilesInFolder(folder: string, library?: string): Promise<IndexedFile[]> {
    const index = await this.loadIndex(library);
    const paths = index.folderIndex[folder] || [];
    return index.files.filter(f => paths.includes(f.path));
  }

  /**
   * Retorna todas as tags com contagem de uma biblioteca
   */
  async getAllTags(library?: string): Promise<Array<{ name: string; count: number }>> {
    const index = await this.loadIndex(library);
    return Object.entries(index.tagIndex)
      .map(([name, paths]) => ({ name, count: paths.length }))
      .sort((a, b) => b.count - a.count);
  }

  /**
   * Verifica se um arquivo existe no indice e tem o hash especificado
   */
  async hasFileWithHash(path: string, hash: string, library?: string): Promise<boolean> {
    const file = await this.getFileByPath(path, library);
    return file !== null && file.hash === hash;
  }

  /**
   * Retorna mapa de path -> hash para comparacao de uma biblioteca
   */
  async getHashMap(library?: string): Promise<Record<string, string>> {
    const index = await this.loadIndex(library);
    const hashMap: Record<string, string> = {};
    for (const file of index.files) {
      hashMap[file.path] = file.hash;
    }
    return hashMap;
  }

  /**
   * Remove um arquivo do indice de uma biblioteca
   */
  async removeFile(path: string, library?: string): Promise<void> {
    const lib = library || this.defaultLibrary;
    const index = await this.loadIndex(lib);

    // Remove do array de files
    const fileIndex = index.files.findIndex(f => f.path === path);
    if (fileIndex === -1) return;

    const file = index.files[fileIndex];
    index.files.splice(fileIndex, 1);

    // Remove do slugIndex
    if (file.slug && index.slugIndex[file.slug]) {
      delete index.slugIndex[file.slug];
    }

    // Remove dos indices
    const nameLower = file.name.toLowerCase();
    if (index.nameIndex[nameLower]) {
      index.nameIndex[nameLower] = index.nameIndex[nameLower].filter(p => p !== path);
      if (index.nameIndex[nameLower].length === 0) {
        delete index.nameIndex[nameLower];
      }
    }

    if (index.folderIndex[file.folder]) {
      index.folderIndex[file.folder] = index.folderIndex[file.folder].filter(p => p !== path);
      if (index.folderIndex[file.folder].length === 0) {
        delete index.folderIndex[file.folder];
      }
    }

    for (const tag of file.tags) {
      const tagLower = tag.toLowerCase();
      if (index.tagIndex[tagLower]) {
        index.tagIndex[tagLower] = index.tagIndex[tagLower].filter(p => p !== path);
        if (index.tagIndex[tagLower].length === 0) {
          delete index.tagIndex[tagLower];
        }
      }
    }

    await this.saveIndex(index, lib);
  }

  /**
   * Adiciona ou atualiza um arquivo no indice de uma biblioteca
   */
  async upsertFile(file: IndexedFile, library?: string): Promise<void> {
    const lib = library || this.defaultLibrary;

    // Remove versao antiga se existir
    await this.removeFile(file.path, lib);

    // Recarrega indice apos remocao
    const updatedIndex = await this.loadIndex(lib);

    // Gera slug se nao existir
    if (!file.slug) {
      file.slug = generateSlug(file.path);
    }

    // Adiciona novo arquivo
    updatedIndex.files.push(file);

    // Atualiza slugIndex
    updatedIndex.slugIndex[file.slug] = file.path;

    // Atualiza nameIndex
    const nameLower = file.name.toLowerCase();
    if (!updatedIndex.nameIndex[nameLower]) {
      updatedIndex.nameIndex[nameLower] = [];
    }
    updatedIndex.nameIndex[nameLower].push(file.path);

    // Atualiza folderIndex
    if (!updatedIndex.folderIndex[file.folder]) {
      updatedIndex.folderIndex[file.folder] = [];
    }
    updatedIndex.folderIndex[file.folder].push(file.path);

    // Atualiza tagIndex
    for (const tag of file.tags) {
      const tagLower = tag.toLowerCase();
      if (!updatedIndex.tagIndex[tagLower]) {
        updatedIndex.tagIndex[tagLower] = [];
      }
      updatedIndex.tagIndex[tagLower].push(file.path);
    }

    await this.saveIndex(updatedIndex, lib);
  }
}

// Singleton instance
export const docsIndexService = new DocsIndexService();
