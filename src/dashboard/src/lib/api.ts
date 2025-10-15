const API_BASE = '/api'; // Proxied by Vite to localhost:5000

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface QueryParams {
  page?: number;
  limit?: number;
  search?: string;
}

/**
 * Generic API client for CRUD operations using /api/query (MongoDB Query Proxy)
 */
export const api = {
  /**
   * Get all documents from a collection (with pagination)
   */
  async getAll<T = any>(
    collection: string,
    params?: QueryParams
  ): Promise<PaginatedResponse<T>> {
    const page = params?.page || 1;
    const limit = params?.limit || 50;
    const search = params?.search || '';

    // Construir filtro de busca se necessário
    const filter: any = {};
    if (search) {
      filter.$or = [
        { nome: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { telefone: { $regex: search, $options: 'i' } }
      ];
    }

    // Executar query usando /api/query
    const response = await fetch(`${API_BASE}/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        collection,
        command: {
          find: filter,
          limit,
          skip: (page - 1) * limit,
          sort: { _id: -1 } // Mais recentes primeiro
        }
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || `Failed to fetch ${collection}`);
    }

    const result = await response.json();

    // Buscar total de documentos para paginação
    const countResponse = await fetch(`${API_BASE}/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        collection,
        command: {
          countDocuments: filter
        }
      })
    });

    const countResult = await countResponse.json();
    const total = countResult.data || 0;

    return {
      data: result.data || [],
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    };
  },

  /**
   * Get a single document by ID
   */
  async getById<T = any>(collection: string, id: string): Promise<T> {
    const response = await fetch(`${API_BASE}/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        collection,
        command: {
          findOne: { _id: id }
        }
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch document');
    }

    const result = await response.json();
    return result.data;
  },

  /**
   * Create a new document
   */
  async create<T = any>(collection: string, data: Partial<T>): Promise<T> {
    const response = await fetch(`${API_BASE}/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        collection,
        command: {
          insertOne: data
        }
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create document');
    }

    const result = await response.json();
    return result.data;
  },

  /**
   * Update an existing document
   */
  async update<T = any>(
    collection: string,
    id: string,
    data: Partial<T>
  ): Promise<T> {
    const response = await fetch(`${API_BASE}/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        collection,
        command: {
          updateOne: {
            filter: { _id: id },
            update: { $set: data }
          }
        }
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update document');
    }

    const result = await response.json();
    return result.data;
  },

  /**
   * Delete a document
   */
  async delete(collection: string, id: string): Promise<void> {
    const response = await fetch(`${API_BASE}/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        collection,
        command: {
          deleteOne: { _id: id }
        }
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to delete document');
    }
  },

  /**
   * Get schema definition
   */
  async getSchema(): Promise<any> {
    const response = await fetch(`${API_BASE}/schema`);

    if (!response.ok) {
      throw new Error(`Failed to fetch schema: ${response.statusText}`);
    }

    return response.json();
  },
};
