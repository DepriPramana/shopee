import api from './api';

export interface Store {
  id: number;
  name: string;
  description?: string;
  store_url?: string;
  platform?: string;
  is_active: boolean;
  is_default: boolean;
  total_products: number;
  created_at: string;
  updated_at?: string;
}

export interface CreateStoreRequest {
  name: string;
  description?: string;
  store_url?: string;
  platform?: string;
  is_active: boolean;
  is_default: boolean;
}

export interface UpdateStoreRequest {
  name?: string;
  description?: string;
  store_url?: string;
  platform?: string;
  is_active?: boolean;
  is_default?: boolean;
}

class StoreService {
  private baseUrl = '/stores';

  async getStores(): Promise<Store[]> {
    const response = await api.get(this.baseUrl);
    return response.data;
  }

  async getStore(storeId: number): Promise<Store> {
    const response = await api.get(`${this.baseUrl}/${storeId}`);
    return response.data;
  }

  async getDefaultStore(): Promise<Store | null> {
    try {
      const response = await api.get(`${this.baseUrl}/default`);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  }

  async createStore(storeData: CreateStoreRequest): Promise<Store> {
    const response = await api.post(this.baseUrl, storeData);
    return response.data;
  }

  async updateStore(storeId: number, storeData: UpdateStoreRequest): Promise<Store> {
    const response = await api.put(`${this.baseUrl}/${storeId}`, storeData);
    return response.data;
  }

  async setDefaultStore(storeId: number): Promise<Store> {
    const response = await api.put(`${this.baseUrl}/${storeId}/set-default`);
    return response.data;
  }

  async deleteStore(storeId: number): Promise<void> {
    await api.delete(`${this.baseUrl}/${storeId}`);
  }
}

export default new StoreService();