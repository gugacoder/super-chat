/**
 * Journey Service - Serviço para o sistema de jornada de onboarding
 *
 * Lê configuração e documentação da pasta JOURNEY_DOCS_FOLDER
 */

import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import { join, resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import type {
  JourneyConfig,
  JourneyStep,
  JourneyConfigResponse,
  JourneyDocResponse,
} from '../types/journey.types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Resolve path relativo à raiz do projeto (4 níveis: services/ -> api/ -> app/ -> src/ -> raiz)
const PROJECT_ROOT = resolve(__dirname, '../../../../');

export class JourneyService {
  private basePath: string;
  private enabled: boolean;
  private configCache: JourneyConfig | null = null;
  private stepsCache: JourneyStep[] | null = null;

  constructor() {
    const journeyFolder = process.env.JOURNEY_DOCS_FOLDER || './docs/journey';
    // Se for caminho absoluto, usa direto; senão, resolve relativo à raiz do projeto
    this.basePath = journeyFolder.startsWith('/') || journeyFolder.match(/^[A-Za-z]:/)
      ? journeyFolder
      : resolve(PROJECT_ROOT, journeyFolder);
    this.enabled = process.env.VITE_JOURNEY_ENABLED === 'true';

    console.log(`🗺️  Journey Service initialized:`);
    console.log(`   Enabled: ${this.enabled}`);
    console.log(`   Base path: ${this.basePath}`);
    console.log(`   Exists: ${existsSync(this.basePath)}`);
  }

  /**
   * Carrega journey.json e enriquece os steps
   */
  private async loadConfig(): Promise<{ config: JourneyConfig; steps: JourneyStep[] }> {
    if (this.configCache && this.stepsCache) {
      return { config: this.configCache, steps: this.stepsCache };
    }

    const configPath = join(this.basePath, 'journey.json');

    if (!existsSync(configPath)) {
      console.warn(`Journey config not found: ${configPath}`);
      return {
        config: { version: '1.0', steps: [] },
        steps: []
      };
    }

    const content = await readFile(configPath, 'utf-8');
    const config = JSON.parse(content) as JourneyConfig;

    // Enriquece os steps com arquivos derivados
    const steps: JourneyStep[] = config.steps.map(step => ({
      ...step,
      docFile: `${step.id}.md`,
      cardFile: `${step.id}.card.md`
    }));

    // Cache
    this.configCache = config;
    this.stepsCache = steps;

    return { config, steps };
  }

  /**
   * Retorna configuração completa da jornada
   */
  async getConfig(): Promise<JourneyConfigResponse> {
    if (!this.enabled) {
      return {
        enabled: false,
        basePath: this.basePath,
        config: null,
        steps: []
      };
    }

    const { config, steps } = await this.loadConfig();

    return {
      enabled: this.enabled,
      basePath: this.basePath,
      config,
      steps
    };
  }

  /**
   * Carrega um documento markdown (doc completo ou card)
   */
  async getDoc(filename: string): Promise<JourneyDocResponse> {
    // Validação de segurança: apenas arquivos .md permitidos
    if (!filename.endsWith('.md')) {
      throw new Error('Only .md files are allowed');
    }

    // Evita path traversal
    const sanitizedFilename = filename.replace(/\.\./g, '').replace(/[\/\\]/g, '');
    const filePath = join(this.basePath, sanitizedFilename);

    if (!existsSync(filePath)) {
      throw new Error(`Document not found: ${sanitizedFilename}`);
    }

    const content = await readFile(filePath, 'utf-8');

    // Extrai ID do filename (remove .md e .card se presente)
    const id = sanitizedFilename.replace(/\.card\.md$/, '').replace(/\.md$/, '');

    return {
      id,
      filename: sanitizedFilename,
      content
    };
  }

  /**
   * Carrega documento por step ID (doc completo)
   */
  async getDocById(id: string): Promise<JourneyDocResponse> {
    return this.getDoc(`${id}.md`);
  }

  /**
   * Carrega card por step ID
   */
  async getCardById(id: string): Promise<JourneyDocResponse> {
    return this.getDoc(`${id}.card.md`);
  }

  /**
   * Invalida cache (útil para hot reload em dev)
   */
  invalidateCache(): void {
    this.configCache = null;
    this.stepsCache = null;
  }
}

// Singleton instance
export const journeyService = new JourneyService();
