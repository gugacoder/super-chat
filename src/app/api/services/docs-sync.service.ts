/**
 * Docs Sync Service - Sincronizacao de documentacao com backbone
 *
 * Responsabilidades:
 * - Verificar versao remota vs local
 * - Buscar indice de arquivos do backbone
 * - Comparar hashes e gerar plano de sync
 * - Baixar arquivos novos/modificados
 * - Verificar integridade via hash
 * - Remover arquivos obsoletos
 */

import { writeFile, mkdir, unlink, rename } from 'fs/promises';
import { existsSync } from 'fs';
import { join, dirname, basename, extname } from 'path';
import axios from 'axios';
import type {
  SyncStatus,
  SyncProgress,
  SyncPlan,
  SyncResult,
  SyncError,
  SyncStatusType,
  RemoteIndexFile,
  BackboneIndexResponse,
  BackboneDownloadResponse,
  ApiResponse,
  IndexedFile,
  DocFrontmatter,
  DocsLibrary,
} from '../types/docs.types.js';
import { docsIndexService, calculateHash } from './docs-index.service.js';

// Pasta temporaria para downloads
const TEMP_FOLDER = '.docs-sync-temp';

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
 * Extrai titulo do documento
 */
function extractTitle(content: string, filename: string): string {
  const titleMatch = content.match(/^#\s+(.+)$/m);
  if (titleMatch) {
    return titleMatch[1].trim();
  }
  return filename.replace(/\.md$/, '');
}

export class DocsSyncService {
  private backbonePrefix: string;
  private serviceKey: string;
  private enabled: boolean;
  private defaultLibrary: string = 'docs';

  // Estado do sync em andamento por biblioteca
  private progressMap: Map<string, SyncProgress> = new Map();
  private syncingSet: Set<string> = new Set();

  // Mapeamento path -> hash para download por biblioteca
  private remoteHashMaps: Map<string, Record<string, string>> = new Map();

  // Cache de bibliotecas com suas versões (vem do backbone)
  private librariesCache: DocsLibrary[] | null = null;
  private librariesCacheTime: number = 0;
  private readonly LIBRARIES_CACHE_TTL = 60000; // 1 minuto

  constructor() {
    this.backbonePrefix = process.env.BACKBONE_N8N_PREFIX || '';
    this.serviceKey = process.env.BACKBONE_SERVICE_KEY || '';
    this.enabled = process.env.DOCS_SYNC_ENABLED === 'true';
  }

  /**
   * Retorna o caminho base para uma biblioteca
   */
  private getBasePath(library?: string): string {
    return docsIndexService.getBasePath(library);
  }

  /**
   * Retorna o caminho temporário para uma biblioteca
   */
  private getTempPath(library?: string): string {
    return join(this.getBasePath(library), TEMP_FOLDER);
  }

  /**
   * Retorna o progresso de uma biblioteca
   */
  private getProgress(library?: string): SyncProgress {
    const lib = library || this.defaultLibrary;
    if (!this.progressMap.has(lib)) {
      this.progressMap.set(lib, this.createEmptyProgress());
    }
    return this.progressMap.get(lib)!;
  }

  /**
   * Cria objeto de progresso vazio
   */
  private createEmptyProgress(): SyncProgress {
    return {
      phase: 'idle',
      progress: 0,
      currentFile: null,
      totalFiles: 0,
      processedFiles: 0,
      errors: [],
    };
  }

  /**
   * Verifica se o sync esta habilitado
   */
  isEnabled(): boolean {
    return this.enabled && !!this.backbonePrefix;
  }

  /**
   * Retorna o status atual da sincronizacao de uma biblioteca
   */
  async getSyncStatus(library?: string): Promise<SyncStatus> {
    const lib = library || this.defaultLibrary;
    const index = await docsIndexService.loadIndex(lib);
    const progress = this.getProgress(lib);

    // Se estiver sincronizando, retorna status syncing
    if (this.syncingSet.has(lib)) {
      return {
        status: 'syncing',
        lastSync: index.lastSync,
        localVersion: index.version || null,
        backboneVersion: null,
        pendingChanges: progress.totalFiles - progress.processedFiles,
      };
    }

    // Se sync nao esta habilitado
    if (!this.isEnabled()) {
      return {
        status: 'offline',
        lastSync: index.lastSync,
        localVersion: index.version || null,
        backboneVersion: null,
        pendingChanges: 0,
        errorMessage: 'Sync is disabled or backbone not configured',
      };
    }

    return {
      status: index.syncStatus,
      lastSync: index.lastSync,
      localVersion: index.version || null,
      backboneVersion: null, // Sera preenchido ao checar versao
      pendingChanges: 0,
    };
  }

  /**
   * Retorna o progresso do sync em andamento de uma biblioteca
   */
  getSyncProgress(library?: string): SyncProgress {
    return { ...this.getProgress(library) };
  }

  /**
   * Busca bibliotecas do backbone (com versões)
   * Usa cache de 1 minuto para evitar requisições excessivas
   */
  async fetchLibraries(): Promise<DocsLibrary[]> {
    const now = Date.now();

    // Retorna cache se ainda válido
    if (this.librariesCache && (now - this.librariesCacheTime) < this.LIBRARIES_CACHE_TTL) {
      return this.librariesCache;
    }

    if (!this.isEnabled()) {
      return [];
    }

    try {
      const url = `${this.backbonePrefix.replace(/\/$/, '')}/docs/libraries`;
      const headers: Record<string, string> = {};
      if (this.serviceKey) {
        headers['Authorization'] = `Service ${this.serviceKey}`;
      }

      const response = await axios.get<ApiResponse<{ libraries: DocsLibrary[] }>>(url, { headers });
      const result = response.data;

      if (result.code === 200 && result.data?.libraries) {
        this.librariesCache = result.data.libraries;
        this.librariesCacheTime = now;
        return this.librariesCache;
      }

      return [];
    } catch (error) {
      console.warn('Failed to fetch libraries from backbone:', error instanceof Error ? error.message : error);
      return [];
    }
  }

  /**
   * Verifica versao remota vs local de uma biblioteca
   * Versão remota vem do endpoint /docs/libraries (junto com metadata)
   */
  async checkVersion(library?: string): Promise<{ local: string | null; remote: string | null; needsSync: boolean }> {
    const lib = library || this.defaultLibrary;
    const index = await docsIndexService.loadIndex(lib);
    const local = index.version || null;

    if (!this.isEnabled()) {
      return { local, remote: null, needsSync: false };
    }

    try {
      const libraries = await this.fetchLibraries();
      const targetLib = libraries.find(l => l.name === lib);
      const remote = targetLib?.version || null;

      return {
        local,
        remote,
        needsSync: remote !== null && local !== remote,
      };
    } catch (error) {
      console.warn(`Failed to check backbone version [${lib}]:`, error);
      return { local, remote: null, needsSync: false };
    }
  }

  /**
   * Busca indice de arquivos do backbone para uma biblioteca
   */
  async fetchRemoteIndex(library?: string): Promise<{ version: string; files: RemoteIndexFile[] }> {
    const lib = library || this.defaultLibrary;
    const response = await this.fetchBackbone<BackboneIndexResponse>('index', { lib });
    return {
      version: response.version,
      files: response.files,
    };
  }

  /**
   * Baixa um arquivo do backbone via blobs API
   * @param path - Caminho do arquivo (para logging)
   * @param hash - SHA do blob no GitLab (necessário para blobs API)
   * @param library - Biblioteca (opcional)
   */
  async downloadFile(path: string, hash: string, library?: string): Promise<{ content: string; hash: string }> {
    const lib = library || this.defaultLibrary;
    const response = await this.fetchBackbone<BackboneDownloadResponse>('download', { path, hash, lib });
    return {
      content: response.content,
      hash: response.hash,
    };
  }

  /**
   * Compara indices local e remoto de uma biblioteca, gera plano de sync
   */
  async compareIndexes(remoteFiles: RemoteIndexFile[], library?: string): Promise<SyncPlan> {
    const localHashMap = await docsIndexService.getHashMap(library);
    const remoteHashMap: Record<string, string> = {};

    for (const file of remoteFiles) {
      remoteHashMap[file.path] = file.hash;
    }

    const toDownload: string[] = [];
    const toUpdate: string[] = [];
    const toDelete: string[] = [];

    // Arquivos novos ou modificados
    for (const file of remoteFiles) {
      if (!localHashMap[file.path]) {
        toDownload.push(file.path);
      } else if (localHashMap[file.path] !== file.hash) {
        toUpdate.push(file.path);
      }
    }

    // Arquivos para remover (existem local mas nao no remoto)
    for (const localPath of Object.keys(localHashMap)) {
      if (!remoteHashMap[localPath]) {
        toDelete.push(localPath);
      }
    }

    return {
      toDownload,
      toUpdate,
      toDelete,
      totalOperations: toDownload.length + toUpdate.length + toDelete.length,
    };
  }

  /**
   * Executa a sincronizacao completa de uma biblioteca
   * @param options.force - Se true, pula verificacao de versao e baixa tudo
   * @param options.library - Biblioteca para sincronizar
   */
  async executeSync(options?: { force?: boolean; library?: string }): Promise<SyncResult> {
    const { force = false, library } = options || {};
    const lib = library || this.defaultLibrary;

    if (this.syncingSet.has(lib)) {
      return {
        success: false,
        downloaded: 0,
        updated: 0,
        deleted: 0,
        failed: 0,
        errors: [{ path: '', message: `Sync already in progress for library: ${lib}`, type: 'download' }],
        newVersion: null,
        duration: 0,
      };
    }

    if (!this.isEnabled()) {
      return {
        success: false,
        downloaded: 0,
        updated: 0,
        deleted: 0,
        failed: 0,
        errors: [{ path: '', message: 'Sync is disabled', type: 'download' }],
        newVersion: null,
        duration: 0,
      };
    }

    const startTime = Date.now();
    this.syncingSet.add(lib);
    this.resetProgress(lib);

    const progress = this.getProgress(lib);
    const basePath = this.getBasePath(lib);
    const tempPath = this.getTempPath(lib);

    const errors: SyncError[] = [];
    let downloaded = 0;
    let updated = 0;
    let deleted = 0;
    let failed = 0;
    let newVersion: string | null = null;

    try {
      // Fase 1: Verificar versao (pula se force=true)
      this.updateProgressFor(lib, 'checking', 0);

      if (!force) {
        const versionCheck = await this.checkVersion(lib);

        if (!versionCheck.needsSync) {
          this.updateProgressFor(lib, 'idle', 100);
          this.syncingSet.delete(lib);
          return {
            success: true,
            downloaded: 0,
            updated: 0,
            deleted: 0,
            failed: 0,
            errors: [],
            newVersion: versionCheck.local,
            duration: Date.now() - startTime,
          };
        }
      }

      // Fase 2: Buscar indice remoto
      this.updateProgressFor(lib, 'comparing', 10);
      const remoteIndex = await this.fetchRemoteIndex(lib);
      newVersion = remoteIndex.version;

      // Preencher mapeamento path -> hash para downloads
      const remoteHashMap: Record<string, string> = {};
      for (const file of remoteIndex.files) {
        remoteHashMap[file.path] = file.hash;
      }
      this.remoteHashMaps.set(lib, remoteHashMap);

      // Fase 3: Comparar e gerar plano
      const plan = await this.compareIndexes(remoteIndex.files, lib);
      const totalOps = plan.totalOperations;

      if (totalOps === 0) {
        // Apenas atualiza versao
        await docsIndexService.updateSyncStatus('synced', newVersion, lib);
        this.updateProgressFor(lib, 'idle', 100);
        this.syncingSet.delete(lib);
        return {
          success: true,
          downloaded: 0,
          updated: 0,
          deleted: 0,
          failed: 0,
          errors: [],
          newVersion,
          duration: Date.now() - startTime,
        };
      }

      progress.totalFiles = totalOps;

      // Criar pasta temporaria
      if (!existsSync(tempPath)) {
        await mkdir(tempPath, { recursive: true });
      }

      // Fase 4: Baixar arquivos novos
      this.updateProgressFor(lib, 'downloading', 20);
      for (const path of plan.toDownload) {
        try {
          progress.currentFile = path;
          const success = await this.downloadAndVerify(path, lib, tempPath);
          if (success) {
            downloaded++;
          } else {
            failed++;
            errors.push({ path, message: 'Hash verification failed', type: 'hash_mismatch' });
          }
        } catch (error) {
          failed++;
          errors.push({ path, message: String(error), type: 'download' });
        }
        progress.processedFiles++;
        this.updateProgressPercentFor(lib);
      }

      // Fase 5: Atualizar arquivos modificados
      for (const path of plan.toUpdate) {
        try {
          progress.currentFile = path;
          const success = await this.downloadAndVerify(path, lib, tempPath);
          if (success) {
            updated++;
          } else {
            failed++;
            errors.push({ path, message: 'Hash verification failed', type: 'hash_mismatch' });
          }
        } catch (error) {
          failed++;
          errors.push({ path, message: String(error), type: 'download' });
        }
        progress.processedFiles++;
        this.updateProgressPercentFor(lib);
      }

      // Fase 6: Aplicar mudancas (mover de temp para final)
      this.updateProgressFor(lib, 'applying', 80);
      await this.applyDownloads(lib, tempPath, basePath);

      // Fase 7: Remover arquivos obsoletos
      for (const path of plan.toDelete) {
        try {
          progress.currentFile = path;
          await this.deleteLocalFile(path, lib, basePath);
          deleted++;
        } catch (error) {
          failed++;
          errors.push({ path, message: String(error), type: 'delete' });
        }
        progress.processedFiles++;
        this.updateProgressPercentFor(lib);
      }

      // Fase 8: Reconstruir indice
      this.updateProgressFor(lib, 'indexing', 95);
      await docsIndexService.rebuildIndex(lib);
      await docsIndexService.updateSyncStatus('synced', newVersion, lib);

      this.updateProgressFor(lib, 'idle', 100);
      progress.errors = errors;

    } catch (error) {
      console.error(`Sync failed [${lib}]:`, error);
      errors.push({ path: '', message: String(error), type: 'download' });
      await docsIndexService.updateSyncStatus('failed', undefined, lib);
    } finally {
      this.syncingSet.delete(lib);
      // Limpar pasta temporaria
      await this.cleanupTemp(tempPath);
    }

    return {
      success: failed === 0 && errors.length === 0,
      downloaded,
      updated,
      deleted,
      failed,
      errors,
      newVersion,
      duration: Date.now() - startTime,
    };
  }

  /**
   * Baixa arquivo para pasta temporaria de uma biblioteca
   *
   * Nota: Nao verificamos hash do conteudo pois GitLab usa blob SHA (SHA-1 do objeto git)
   * enquanto nos computamos SHA-256 do conteudo. A integridade eh garantida pela API do GitLab
   * que retorna o arquivo exato baseado no blob SHA usado na requisicao.
   */
  private async downloadAndVerify(path: string, library: string, tempPath: string): Promise<boolean> {
    // Obter hash do remoto para usar na blobs API
    const remoteHashMap = this.remoteHashMaps.get(library) || {};
    const remoteHash = remoteHashMap[path];
    if (!remoteHash) {
      throw new Error(`Hash not found for path: ${path}`);
    }

    try {
      const { content } = await this.downloadFile(path, remoteHash, library);

      // Verifica se content eh valido
      if (content === undefined || content === null) {
        throw new Error('Downloaded content is undefined or null');
      }

      await this.saveTempFile(path, content, tempPath);
      return true;
    } catch (error) {
      // Retry uma vez em caso de erro
      try {
        const retry = await this.downloadFile(path, remoteHash, library);

        if (retry.content === undefined || retry.content === null) {
          throw new Error('Retry content is undefined or null');
        }

        await this.saveTempFile(path, retry.content, tempPath);
        return true;
      } catch {
        return false;
      }
    }
  }

  /**
   * Salva arquivo na pasta temporaria
   */
  private async saveTempFile(path: string, content: string, tempPath: string): Promise<void> {
    const tempFilePath = join(tempPath, path);
    const tempDir = dirname(tempFilePath);

    if (!existsSync(tempDir)) {
      await mkdir(tempDir, { recursive: true });
    }

    await writeFile(tempFilePath, content, 'utf-8');
  }

  /**
   * Move arquivos da pasta temporaria para o destino final
   */
  private async applyDownloads(library: string, tempPath: string, basePath: string): Promise<void> {
    const tempFiles = await this.getAllFilesInDir(tempPath);

    for (const tempFile of tempFiles) {
      const relativePath = tempFile.replace(tempPath + '/', '').replace(tempPath + '\\', '');
      const finalPath = join(basePath, relativePath);
      const finalDir = dirname(finalPath);

      if (!existsSync(finalDir)) {
        await mkdir(finalDir, { recursive: true });
      }

      await rename(tempFile, finalPath);
    }
  }

  /**
   * Remove arquivo local e do indice de uma biblioteca
   */
  private async deleteLocalFile(path: string, library: string, basePath: string): Promise<void> {
    const fullPath = join(basePath, path);

    if (existsSync(fullPath)) {
      await unlink(fullPath);
    }

    await docsIndexService.removeFile(path, library);
  }

  /**
   * Lista todos os arquivos em um diretorio recursivamente
   */
  private async getAllFilesInDir(dir: string, results: string[] = []): Promise<string[]> {
    if (!existsSync(dir)) {
      return results;
    }

    const { readdir } = await import('fs/promises');
    const entries = await readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = join(dir, entry.name);
      if (entry.isDirectory()) {
        await this.getAllFilesInDir(fullPath, results);
      } else {
        results.push(fullPath);
      }
    }

    return results;
  }

  /**
   * Limpa pasta temporaria
   */
  private async cleanupTemp(tempPath: string): Promise<void> {
    if (!existsSync(tempPath)) {
      return;
    }

    try {
      const { rm } = await import('fs/promises');
      await rm(tempPath, { recursive: true, force: true });
    } catch (error) {
      console.warn('Failed to cleanup temp folder:', error);
    }
  }

  /**
   * Helper para requisicoes ao backbone
   * Autenticacao via service key (server-to-server)
   */
  private async fetchBackbone<T>(
    endpoint: string,
    params?: Record<string, string>
  ): Promise<T> {
    const url = new URL(`${this.backbonePrefix}/docs/${endpoint}`);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.set(key, value);
        }
      });
    }

    try {
      const headers: Record<string, string> = {};
      if (this.serviceKey) {
        headers['Authorization'] = `Service ${this.serviceKey}`;
      }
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
      if (axios.isAxiosError(err) && err.response) {
        const data = err.response.data as ApiResponse<T> | undefined;
        const message = data?.message || `Backbone returned ${err.response.status}`;
        const error = new Error(message);
        (error as Error & { code: number }).code = data?.code || err.response.status;
        throw error;
      }
      throw err;
    }
  }

  /**
   * Reseta o progresso de uma biblioteca
   */
  private resetProgress(library?: string): void {
    const lib = library || this.defaultLibrary;
    this.progressMap.set(lib, this.createEmptyProgress());
  }

  /**
   * Atualiza fase e progresso de uma biblioteca
   */
  private updateProgressFor(library: string, phase: SyncProgress['phase'], progress: number): void {
    const progressObj = this.getProgress(library);
    progressObj.phase = phase;
    progressObj.progress = progress;
  }

  /**
   * Calcula e atualiza porcentagem baseado em arquivos processados de uma biblioteca
   */
  private updateProgressPercentFor(library: string): void {
    const progressObj = this.getProgress(library);
    if (progressObj.totalFiles === 0) {
      progressObj.progress = 0;
      return;
    }
    // Progresso vai de 20 a 90 durante downloads (10 pontos reservados no inicio e fim)
    const downloadProgress = (progressObj.processedFiles / progressObj.totalFiles) * 70;
    progressObj.progress = 20 + downloadProgress;
  }
}

// Singleton instance
export const docsSyncService = new DocsSyncService();
