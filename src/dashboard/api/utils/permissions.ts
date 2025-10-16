/**
 * Sistema de cache e validação de permissões baseado em actions.json
 */

import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import type { MongoOperation } from './operationDetector.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

interface Action {
  collection: string;
  method: MongoOperation;
  granted: boolean;
}

/**
 * Cache de permissões em memória
 */
class PermissionsCache {
  private actions: Action[] = [];
  private permissionsMap: Map<string, boolean> = new Map();
  private lastLoadTime: number = 0;

  constructor() {
    this.loadActions();
  }

  /**
   * Carrega actions.json e constrói o cache
   */
  private loadActions() {
    try {
      // Caminho relativo para actions.json
      const actionsPath = join(__dirname, '../../../model/actions.json');
      const actionsData = readFileSync(actionsPath, 'utf-8');
      this.actions = JSON.parse(actionsData);

      // Constrói Map para lookup O(1)
      this.permissionsMap.clear();
      this.actions.forEach(action => {
        const key = this.makeKey(action.collection, action.method);
        // Se houver múltiplas actions, considera granted=true se QUALQUER uma permitir
        if (action.granted) {
          this.permissionsMap.set(key, true);
        }
      });

      this.lastLoadTime = Date.now();
      console.log(`✅ Permissões carregadas: ${this.actions.length} actions`);
      console.log(`✅ Permissões únicas: ${this.permissionsMap.size} combinações collection:method`);
    } catch (error: any) {
      console.error('❌ Erro ao carregar actions.json:', error.message);
      throw new Error('Falha ao carregar permissões');
    }
  }

  /**
   * Cria chave única para collection + method
   */
  private makeKey(collection: string, method: MongoOperation): string {
    return `${collection}:${method}`;
  }

  /**
   * Verifica se operação é permitida
   */
  isGranted(collection: string, method: MongoOperation): boolean {
    const key = this.makeKey(collection, method);
    return this.permissionsMap.get(key) === true;
  }

  /**
   * Retorna lista de collections permitidas
   */
  getAllowedCollections(): string[] {
    const collections = new Set<string>();
    this.actions.forEach(action => {
      if (action.granted) {
        collections.add(action.collection);
      }
    });
    return Array.from(collections);
  }

  /**
   * Retorna lista de operações permitidas para uma collection
   */
  getAllowedOperations(collection: string): MongoOperation[] {
    const operations = new Set<MongoOperation>();
    this.actions.forEach(action => {
      if (action.collection === collection && action.granted) {
        operations.add(action.method);
      }
    });
    return Array.from(operations);
  }

  /**
   * Retorna todas as actions de uma collection
   */
  getActionsByCollection(collection: string): Action[] {
    return this.actions.filter(a => a.collection === collection && a.granted);
  }

  /**
   * Estatísticas do cache
   */
  getStats() {
    return {
      totalActions: this.actions.length,
      grantedActions: this.actions.filter(a => a.granted).length,
      deniedActions: this.actions.filter(a => !a.granted).length,
      uniquePermissions: this.permissionsMap.size,
      collections: this.getAllowedCollections().length,
      lastLoadTime: new Date(this.lastLoadTime).toISOString()
    };
  }

  /**
   * Recarrega actions.json (útil para desenvolvimento)
   */
  reload() {
    console.log('🔄 Recarregando permissões...');
    this.loadActions();
  }

  /**
   * Retorna todas as actions (para API pública)
   */
  getAllActions(): Action[] {
    return this.actions;
  }

  /**
   * Atualiza permissão de uma collection/method e salva no actions.json
   */
  updatePermission(collection: string, method: MongoOperation, granted: boolean): void {
    // 1. Atualizar array de actions
    const actionIndex = this.actions.findIndex(
      a => a.collection === collection && a.method === method
    );

    if (actionIndex === -1) {
      // Criar nova action se não existir
      this.actions.push({ collection, method, granted });
    } else {
      // Atualizar action existente
      this.actions[actionIndex].granted = granted;
    }

    // 2. Atualizar mapa de permissões em memória
    const key = this.makeKey(collection, method);
    if (granted) {
      this.permissionsMap.set(key, true);
    } else {
      this.permissionsMap.delete(key);
    }

    // 3. Salvar no arquivo actions.json
    this.saveActions();

    console.log(`✅ Permissão atualizada: ${collection}:${method} = ${granted}`);
  }

  /**
   * Salva actions no arquivo actions.json
   */
  private saveActions(): void {
    try {
      const actionsPath = join(__dirname, '../../../model/actions.json');
      const jsonContent = JSON.stringify(this.actions, null, 2);
      writeFileSync(actionsPath, jsonContent, 'utf-8');
      console.log(`💾 actions.json salvo com ${this.actions.length} actions`);
    } catch (error: any) {
      console.error('❌ Erro ao salvar actions.json:', error.message);
      throw new Error('Falha ao salvar permissões');
    }
  }
}

// Singleton global
export const permissionsCache = new PermissionsCache();
