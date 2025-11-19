/**
 * Mock Database - Substitui MongoDB para desenvolvimento local
 */

export interface MockData {
  notificacoes: any[];
  fila_aprovacoes: any[];
  conversas_chat: any[];
  metricas_dashboard: any[];
}

// Dados mock para desenvolvimento
const mockData: MockData = {
  notificacoes: [
    {
      _id: "1",
      priority: "critica",
      source: "recrutamento",
      title: "Candidato com score alto",
      message: "Maria Silva atingiu 95% de compatibilidade para vaga de cuidador noturno",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      read: false,
      actionUrl: "/dashboard/candidatos/123"
    },
    {
      _id: "2",
      priority: "alta",
      source: "financeiro",
      title: "Pagamento pendente",
      message: "Fatura #1234 vence em 2 dias - R$ 2.500,00",
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      read: false,
      actionUrl: "/dashboard/financeiro/faturas/1234"
    },
    {
      _id: "3",
      priority: "media",
      source: "operacional",
      title: "Escala atualizada",
      message: "Novo plantão adicionado para João Santos - Sábado 14h-22h",
      timestamp: new Date(Date.now() - 10800000).toISOString(),
      read: true,
      actionUrl: "/dashboard/escalas"
    }
  ],

  fila_aprovacoes: [
    {
      _id: "1",
      type: "candidato",
      title: "Aprovação de Candidato",
      description: "Ana Paula Oliveira - Cuidador de Idosos",
      priority: "alta",
      status: "pendente",
      requestedBy: "Sistema RH",
      requestedAt: new Date(Date.now() - 3600000).toISOString(),
      deadline: new Date(Date.now() + 86400000).toISOString(),
      metadata: {
        candidatoId: "456",
        nome: "Ana Paula Oliveira",
        cargo: "Cuidador de Idosos",
        score: 92
      }
    },
    {
      _id: "2",
      type: "contrato",
      title: "Aprovação de Contrato",
      description: "Contrato #789 - Família Souza",
      priority: "critica",
      status: "em_analise",
      requestedBy: "Comercial",
      requestedAt: new Date(Date.now() - 7200000).toISOString(),
      deadline: new Date(Date.now() + 43200000).toISOString(),
      assignedTo: "Rachel Christine",
      metadata: {
        contratoId: "789",
        cliente: "Família Souza",
        valor: 4500,
        tipo: "12x7"
      }
    }
  ],

  conversas_chat: [],

  metricas_dashboard: [
    {
      _id: "1",
      periodo: "2025-11",
      candidatos_ativos: 127,
      entrevistas_realizadas: 45,
      taxa_aprovacao: 68.5,
      tempo_medio_contratacao: 12,
      nps_score: 8.7,
      timestamp: new Date().toISOString()
    }
  ]
};

/**
 * Mock Collection - Simula operações do MongoDB
 */
class MockCollection {
  constructor(private collectionName: keyof MockData, private data: any[]) {}

  find(query: any = {}, options: any = {}) {
    let results = [...this.data];

    // Simple filtering (apenas campos exatos)
    if (Object.keys(query).length > 0) {
      results = results.filter(doc => {
        return Object.entries(query).every(([key, value]) => doc[key] === value);
      });
    }

    // Sort
    if (options.sort) {
      const [field, order] = Object.entries(options.sort)[0] as [string, number];
      results.sort((a, b) => {
        if (a[field] < b[field]) return order === 1 ? -1 : 1;
        if (a[field] > b[field]) return order === 1 ? 1 : -1;
        return 0;
      });
    }

    // Limit
    if (options.limit) {
      results = results.slice(0, options.limit);
    }

    // Skip
    if (options.skip) {
      results = results.slice(options.skip);
    }

    return {
      toArray: async () => results,
      skip: (n: number) => this.find(query, { ...options, skip: n }),
      limit: (n: number) => this.find(query, { ...options, limit: n })
    };
  }

  async findOne(query: any = {}, options: any = {}): Promise<any> {
    const result = await this.find(query, { ...options, limit: 1 });
    const arr = await result.toArray();
    return arr[0] || null;
  }

  async countDocuments(query: any = {}): Promise<number> {
    const result = await this.find(query);
    const arr = await result.toArray();
    return arr.length;
  }

  async insertOne(doc: any): Promise<any> {
    const newDoc = { ...doc, _id: String(this.data.length + 1) };
    this.data.push(newDoc);
    return { insertedId: newDoc._id, acknowledged: true };
  }

  async insertMany(docs: any[]): Promise<any> {
    const insertedIds = docs.map((doc, i) => {
      const newDoc = { ...doc, _id: String(this.data.length + i + 1) };
      this.data.push(newDoc);
      return newDoc._id;
    });
    return { insertedIds, insertedCount: docs.length, acknowledged: true };
  }

  async updateOne(filter: any, update: any): Promise<any> {
    const index = this.data.findIndex(doc =>
      Object.entries(filter).every(([key, value]) => doc[key] === value)
    );

    if (index !== -1) {
      Object.assign(this.data[index], update.$set || update);
      return { modifiedCount: 1, matchedCount: 1, acknowledged: true };
    }

    return { modifiedCount: 0, matchedCount: 0, acknowledged: true };
  }

  async deleteOne(filter: any): Promise<any> {
    const index = this.data.findIndex(doc =>
      Object.entries(filter).every(([key, value]) => doc[key] === value)
    );

    if (index !== -1) {
      this.data.splice(index, 1);
      return { deletedCount: 1, acknowledged: true };
    }

    return { deletedCount: 0, acknowledged: true };
  }
}

/**
 * Mock Database - Simula interface do MongoDB
 */
class MockDatabase {
  databaseName = 'mock_database';

  collection(name: string): MockCollection {
    const collectionName = name as keyof MockData;

    if (!mockData[collectionName]) {
      mockData[collectionName] = [];
    }

    return new MockCollection(collectionName, mockData[collectionName]);
  }

  async command(cmd: any): Promise<any> {
    if (cmd.ping) {
      return { ok: 1 };
    }
    return { ok: 1 };
  }
}

let mockDb: MockDatabase | null = null;

/**
 * Get Mock Database (singleton)
 */
export async function getMockDatabase(): Promise<MockDatabase> {
  if (!mockDb) {
    mockDb = new MockDatabase();
    console.log(`✅ Mock Database inicializado (modo desenvolvimento sem MongoDB)`);
  }
  return mockDb;
}

/**
 * Close Mock Database (no-op)
 */
export async function closeMockDatabase(): Promise<void> {
  console.log('Mock Database fechado');
  mockDb = null;
}

/**
 * Valid collections for mock database
 */
export const VALID_COLLECTIONS = [
  'notificacoes',
  'fila_aprovacoes',
  'conversas_chat',
  'metricas_dashboard',
  'candidatos',
  'funcionarios',
  'assistidos',
  'contratos'
];

/**
 * Validate if collection name is allowed
 */
export function isValidCollection(name: string): boolean {
  return VALID_COLLECTIONS.includes(name);
}
