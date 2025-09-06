import api from './api';
import { ProductVariant } from '../types';

export interface Product {
  id: number;
  name: string;
  description?: string;
  price?: number;
  category?: string;
  status: 'active' | 'inactive' | 'draft';
  user_id: number;
  store_id?: number;
  created_at: string;
  updated_at: string;
}

export interface ProductCreate {
  name: string;
  description?: string;
  price?: number;
  category?: string;
  status?: 'active' | 'inactive' | 'draft';
}

export interface ProductUpdate {
  name?: string;
  description?: string;
  price?: number;
  category?: string;
  status?: 'active' | 'inactive' | 'draft';
}

export interface ProductAnalysis {
  score: number;
  recommendations: string[];
  metrics?: {
    conversion_rate?: number;
    click_through_rate?: number;
    engagement_score?: number;
  };
}

class ProductService {
  async getProducts(storeId?: number): Promise<Product[]> {
    const params = storeId ? { store_id: storeId } : {};
    const response = await api.get('/products/', { params });
    return response.data;
  }

  async getProduct(id: number): Promise<Product> {
    const response = await api.get(`/products/${id}`);
    return response.data;
  }

  async createProduct(productData: ProductCreate): Promise<Product> {
    const response = await api.post('/products', productData);
    return response.data;
  }

  async updateProduct(id: number, productData: ProductUpdate): Promise<Product> {
    const response = await api.put(`/products/${id}`, productData);
    return response.data;
  }

  async deleteProduct(id: number): Promise<void> {
    await api.delete(`/products/${id}`);
  }

  async analyzeProduct(id: number): Promise<ProductAnalysis> {
    const response = await api.post(`/products/${id}/analyze`);
    return response.data;
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    const response = await api.get(`/products?category=${category}`);
    return response.data;
  }

  async searchProducts(query: string): Promise<Product[]> {
    const response = await api.get('/products/search', { params: { q: query } });
    return response.data;
  }

  // Product Variants methods
  async getProductVariants(storeId?: number, skip: number = 0, limit: number = 100): Promise<{ variants: ProductVariant[], total: number }> {
    const params: any = { skip, limit };
    if (storeId) {
      params.store_id = storeId;
    }
    const response = await api.get('/product-variants/', { params });
    return response.data;
  }

  async getProductVariant(id: number): Promise<ProductVariant> {
    const response = await api.get(`/product-variants/${id}`);
    return response.data;
  }

  async deleteProductVariant(id: number): Promise<void> {
    await api.delete(`/product-variants/${id}`);
  }
}

export default new ProductService();