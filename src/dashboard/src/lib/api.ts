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
 * Generic API client for CRUD operations on any collection
 */
export const api = {
  /**
   * Get all documents from a collection (with pagination)
   */
  async getAll<T = any>(
    collection: string,
    params?: QueryParams
  ): Promise<PaginatedResponse<T>> {
    const queryString = new URLSearchParams(
      params as Record<string, string>
    ).toString();
    const url = `${API_BASE}/collections/${collection}${queryString ? `?${queryString}` : ''}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch ${collection}: ${response.statusText}`);
    }

    return response.json();
  },

  /**
   * Get a single document by ID
   */
  async getById<T = any>(collection: string, id: string): Promise<T> {
    const response = await fetch(`${API_BASE}/collections/${collection}/${id}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch document: ${response.statusText}`);
    }

    return response.json();
  },

  /**
   * Create a new document
   */
  async create<T = any>(collection: string, data: Partial<T>): Promise<T> {
    const response = await fetch(`${API_BASE}/collections/${collection}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Failed to create document: ${response.statusText}`);
    }

    return response.json();
  },

  /**
   * Update an existing document
   */
  async update<T = any>(
    collection: string,
    id: string,
    data: Partial<T>
  ): Promise<T> {
    const response = await fetch(`${API_BASE}/collections/${collection}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Failed to update document: ${response.statusText}`);
    }

    return response.json();
  },

  /**
   * Delete a document
   */
  async delete(collection: string, id: string): Promise<void> {
    const response = await fetch(`${API_BASE}/collections/${collection}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`Failed to delete document: ${response.statusText}`);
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
