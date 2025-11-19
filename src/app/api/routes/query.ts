/**
 * Rota universal para queries MongoDB com validação de permissões
 */

import { Router, Request, Response } from 'express';
import { getMockDatabase } from '../config/mockDatabase.js';
import { detectOperation, validateCommand } from '../utils/operationDetector.js';
import { permissionsCache } from '../utils/permissions.js';

const router = Router();

/**
 * POST /api/query
 *
 * Executa query MongoDB após validar permissões via actions.json
 *
 * Body:
 * {
 *   "collection": "candidatos",
 *   "command": {
 *     "find": { "status": "ativo" },
 *     "limit": 10,
 *     "sort": { "nome": 1 }
 *   }
 * }
 */
router.post('/', async (req: Request, res: Response) => {
  try {
    const { collection, command } = req.body;

    // 1. Validação básica do payload
    if (!collection || typeof collection !== 'string') {
      res.status(400).json({
        error: 'Campo "collection" é obrigatório e deve ser string'
      });
      return;
    }

    if (!command || typeof command !== 'object') {
      res.status(400).json({
        error: 'Campo "command" é obrigatório e deve ser objeto'
      });
      return;
    }

    // 2. Detectar operação (READ, CREATE, UPDATE, DELETE)
    let operation;
    try {
      operation = detectOperation(command);
    } catch (error: any) {
      res.status(400).json({
        error: 'Operação inválida',
        message: error.message
      });
      return;
    }

    // 3. Validar operadores perigosos
    const validation = validateCommand(command);
    if (!validation.valid) {
      res.status(403).json({
        error: 'Comando bloqueado por segurança',
        reason: validation.reason
      });
      return;
    }

    // 4. Verificar permissão no actions.json
    const isGranted = permissionsCache.isGranted(collection, operation);

    if (!isGranted) {
      res.status(403).json({
        error: 'Operação não autorizada',
        details: {
          collection,
          operation,
          message: `Operação ${operation} na collection "${collection}" não está liberada no actions.json`
        }
      });
      return;
    }

    // 5. Executar query no Mock Database
    const db = await getMockDatabase();
    const coll = db.collection(collection);

    let result;

    // Executa baseado no tipo de operação
    const commandKeys = Object.keys(command);
    const mainOperation = commandKeys[0]; // find, aggregate, insert, update, delete, etc.

    switch (operation) {
      case 'READ':
        if (mainOperation === 'find') {
          const query = command.find || {};
          const options: any = {};
          if (command.limit) options.limit = command.limit;
          if (command.skip) options.skip = command.skip;
          if (command.sort) options.sort = command.sort;
          if (command.projection) options.projection = command.projection;

          result = await coll.find(query, options).toArray();
        }
        else if (mainOperation === 'findOne') {
          const query = command.findOne || {};
          const options: any = {};
          if (command.projection) options.projection = command.projection;

          result = await coll.findOne(query, options);
        }
        else if (mainOperation === 'aggregate') {
          const pipeline = command.aggregate || [];
          result = await coll.aggregate(pipeline).toArray();
        }
        else if (mainOperation === 'count' || mainOperation === 'countDocuments') {
          const query = command[mainOperation] || {};
          result = await coll.countDocuments(query);
        }
        else if (mainOperation === 'distinct') {
          const field = command.distinct;
          const query = command.query || {};
          result = await coll.distinct(field, query);
        }
        break;

      case 'CREATE':
        if (mainOperation === 'insertOne') {
          const doc = command.insertOne;
          result = await coll.insertOne(doc);
        }
        else if (mainOperation === 'insertMany' || mainOperation === 'insert') {
          const docs = command[mainOperation];
          result = await coll.insertMany(docs);
        }
        break;

      case 'UPDATE':
        if (mainOperation === 'updateOne') {
          const { filter, update } = command.updateOne;
          result = await coll.updateOne(filter, update);
        }
        else if (mainOperation === 'updateMany' || mainOperation === 'update') {
          const { filter, update } = command[mainOperation];
          result = await coll.updateMany(filter, update);
        }
        else if (mainOperation === 'findOneAndUpdate') {
          const { filter, update, options } = command.findOneAndUpdate;
          result = await coll.findOneAndUpdate(filter, update, options);
        }
        break;

      case 'DELETE':
        if (mainOperation === 'deleteOne') {
          const filter = command.deleteOne;
          result = await coll.deleteOne(filter);
        }
        else if (mainOperation === 'deleteMany' || mainOperation === 'delete') {
          const filter = command[mainOperation];
          result = await coll.deleteMany(filter);
        }
        break;

      default:
        res.status(400).json({ error: 'Operação não implementada' });
        return;
    }

    // 6. Retornar resultado
    res.json({
      success: true,
      operation,
      collection,
      data: result,
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('Erro ao executar query:', error);
    res.status(500).json({
      error: 'Erro ao executar query',
      message: error.message
    });
  }
});

/**
 * GET /api/query/permissions
 *
 * Retorna informações sobre permissões carregadas
 */
router.get('/permissions', (req: Request, res: Response) => {
  const stats = permissionsCache.getStats();
  res.json(stats);
});

/**
 * GET /api/query/permissions/all
 *
 * Retorna todas as permissões (array completo de actions)
 */
router.get('/permissions/all', (req: Request, res: Response) => {
  const actions = permissionsCache.getAllActions();
  res.json({
    success: true,
    data: actions,
    total: actions.length
  });
});

/**
 * GET /api/query/permissions/:collection
 *
 * Retorna operações permitidas para uma collection específica
 */
router.get('/permissions/:collection', (req: Request, res: Response) => {
  const { collection } = req.params;
  const operations = permissionsCache.getAllowedOperations(collection);
  const actions = permissionsCache.getActionsByCollection(collection);

  res.json({
    collection,
    allowedOperations: operations,
    actions: actions.map(a => ({
      method: a.method
    }))
  });
});

/**
 * POST /api/query/permissions/reload
 *
 * Recarrega actions.json (útil para desenvolvimento)
 */
router.post('/permissions/reload', (req: Request, res: Response) => {
  try {
    permissionsCache.reload();
    res.json({
      success: true,
      message: 'Permissões recarregadas',
      stats: permissionsCache.getStats()
    });
  } catch (error: any) {
    res.status(500).json({
      error: 'Erro ao recarregar permissões',
      message: error.message
    });
  }
});

/**
 * POST /api/query/permissions/update
 *
 * Atualiza uma permissão específica e salva no actions.json
 *
 * Body:
 * {
 *   "collection": "audit_logs",
 *   "method": "UPDATE",
 *   "granted": true
 * }
 */
router.post('/permissions/update', (req: Request, res: Response) => {
  try {
    const { collection, method, granted } = req.body;

    // Validar campos obrigatórios
    if (!collection || typeof collection !== 'string') {
      res.status(400).json({
        error: 'Campo "collection" é obrigatório e deve ser string'
      });
      return;
    }

    if (!method || typeof method !== 'string') {
      res.status(400).json({
        error: 'Campo "method" é obrigatório e deve ser string'
      });
      return;
    }

    if (typeof granted !== 'boolean') {
      res.status(400).json({
        error: 'Campo "granted" é obrigatório e deve ser boolean'
      });
      return;
    }

    // Validar method
    const validMethods = ['CREATE', 'READ', 'UPDATE', 'DELETE'];
    if (!validMethods.includes(method.toUpperCase())) {
      res.status(400).json({
        error: `Method inválido. Use: ${validMethods.join(', ')}`
      });
      return;
    }

    // Atualizar permissão
    permissionsCache.updatePermission(
      collection,
      method.toUpperCase() as any,
      granted
    );

    res.json({
      success: true,
      message: 'Permissão atualizada com sucesso',
      permission: {
        collection,
        method: method.toUpperCase(),
        granted
      }
    });
  } catch (error: any) {
    console.error('Erro ao atualizar permissão:', error);
    res.status(500).json({
      error: 'Erro ao atualizar permissão',
      message: error.message
    });
  }
});

export default router;
