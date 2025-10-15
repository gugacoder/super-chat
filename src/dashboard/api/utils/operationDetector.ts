/**
 * Detecta o tipo de operação MongoDB baseado no comando recebido
 */

export type MongoOperation = 'READ' | 'CREATE' | 'UPDATE' | 'DELETE';

const READ_OPERATIONS = [
  'find',
  'findOne',
  'aggregate',
  'count',
  'countDocuments',
  'distinct',
  'estimatedDocumentCount'
];

const CREATE_OPERATIONS = [
  'insert',
  'insertOne',
  'insertMany'
];

const UPDATE_OPERATIONS = [
  'update',
  'updateOne',
  'updateMany',
  'findOneAndUpdate',
  'replaceOne',
  'findOneAndReplace'
];

const DELETE_OPERATIONS = [
  'delete',
  'deleteOne',
  'deleteMany',
  'findOneAndDelete',
  'remove'
];

/**
 * Detecta operação baseado nas chaves do comando
 */
export function detectOperation(command: any): MongoOperation {
  if (!command || typeof command !== 'object') {
    throw new Error('Comando inválido: deve ser um objeto');
  }

  const keys = Object.keys(command);

  // Procura por operações READ
  if (keys.some(k => READ_OPERATIONS.includes(k))) {
    return 'READ';
  }

  // Procura por operações CREATE
  if (keys.some(k => CREATE_OPERATIONS.includes(k))) {
    return 'CREATE';
  }

  // Procura por operações UPDATE
  if (keys.some(k => UPDATE_OPERATIONS.includes(k))) {
    return 'UPDATE';
  }

  // Procura por operações DELETE
  if (keys.some(k => DELETE_OPERATIONS.includes(k))) {
    return 'DELETE';
  }

  throw new Error(`Operação não reconhecida. Chaves encontradas: ${keys.join(', ')}`);
}

/**
 * Valida se comando contém operadores perigosos
 */
export function validateCommand(command: any): { valid: boolean; reason?: string } {
  const dangerousOperators = [
    '$where',     // Permite execução de JavaScript arbitrário
    '$function',  // Permite execução de funções customizadas
    '$accumulator' // Permite código customizado em aggregation
  ];

  const commandStr = JSON.stringify(command);

  for (const op of dangerousOperators) {
    if (commandStr.includes(op)) {
      return {
        valid: false,
        reason: `Operador proibido detectado: ${op}`
      };
    }
  }

  return { valid: true };
}
