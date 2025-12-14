/**
 * Docs Service - Serviço para exploração de documentação LYT
 *
 * Lê documentação markdown de uma pasta configurável (DOCS_FOLDER)
 * Suporta estrutura LYT com atlas/, regras/, tabelas/
 */

import { readFile, readdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join, resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import type {
  MenuData,
  TagsData,
  DocFile,
  DocFrontmatter,
  SearchResult,
  DocsConfig,
  ResolveMatch,
  ResolveResponse,
} from '../types/docs.types.js';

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
function extractTitle(content: string, arquivo: string): string {
  const titleMatch = content.match(/^#\s+(.+)$/m);
  if (titleMatch) {
    return titleMatch[1].trim();
  }
  // Fallback: usar nome do arquivo sem extensão
  return arquivo.replace(/\.md$/, '');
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

  constructor() {
    const docsFolder = process.env.DOCS_FOLDER || './docs';
    // Se for caminho absoluto, usa direto; senão, resolve relativo à raiz do projeto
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
   * Verifica se o módulo de docs está habilitado
   */
  getConfig(): DocsConfig {
    return {
      enabled: this.enabled,
      basePath: this.basePath,
    };
  }

  /**
   * Carrega menu.json da pasta inventory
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
   * Carrega tags.json da pasta inventory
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
   * @returns Resposta com matches ordenados por proximidade
   */
  async resolve(target: string, context?: string): Promise<ResolveResponse> {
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
   * Carrega um arquivo markdown
   */
  async getFile(pasta: string, arquivo: string): Promise<DocFile> {
    const filePath = pasta
      ? join(this.basePath, pasta, arquivo)
      : join(this.basePath, arquivo);

    if (!existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }

    const rawContent = await readFile(filePath, 'utf-8');
    const { frontmatter, body } = parseFrontmatter(rawContent);
    const links = extractLinks(body);

    return {
      arquivo,
      pasta,
      content: body,
      frontmatter,
      links,
    };
  }

  /**
   * Busca full-text nos documentos
   */
  async search(query: string, limit = 20): Promise<SearchResult[]> {
    if (!query || query.length < 2) {
      return [];
    }

    const results: SearchResult[] = [];
    const folders = ['atlas', 'regras', 'tabelas'];

    for (const folder of folders) {
      const folderPath = join(this.basePath, folder);
      if (!existsSync(folderPath)) continue;

      const files = await readdir(folderPath);

      for (const file of files.filter(f => f.endsWith('.md'))) {
        try {
          const content = await readFile(join(folderPath, file), 'utf-8');
          const lowerContent = content.toLowerCase();
          const lowerQuery = query.toLowerCase();

          if (lowerContent.includes(lowerQuery)) {
            const { body } = parseFrontmatter(content);
            results.push({
              arquivo: file,
              pasta: folder,
              titulo: extractTitle(body, file),
              snippet: extractSnippet(body, query),
            });

            if (results.length >= limit) {
              return results;
            }
          }
        } catch {
          // Ignora arquivos que não podem ser lidos
        }
      }
    }

    // Também busca na raiz (Índice.md, etc.)
    const rootFiles = await readdir(this.basePath);
    for (const file of rootFiles.filter(f => f.endsWith('.md'))) {
      try {
        const content = await readFile(join(this.basePath, file), 'utf-8');
        if (content.toLowerCase().includes(query.toLowerCase())) {
          const { body } = parseFrontmatter(content);
          results.push({
            arquivo: file,
            pasta: '',
            titulo: extractTitle(body, file),
            snippet: extractSnippet(body, query),
          });
        }
      } catch {
        // Ignora
      }
    }

    return results.slice(0, limit);
  }
}

// Singleton instance
export const docsService = new DocsService();
