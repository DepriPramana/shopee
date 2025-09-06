import api from './api';

export interface AIInsight {
  type: 'trend' | 'recommendation' | 'alert' | 'opportunity';
  message: string;
  confidence?: number;
  data?: any;
}

export interface InsightsResponse {
  insights: AIInsight[];
  confidence: number;
  generated_at: string;
}

export interface MarketTrend {
  keyword: string;
  growth: number;
  category?: string;
}

export interface MarketTrendsResponse {
  trends: MarketTrend[];
  category: string;
  updated_at: string;
}

export interface ListingOptimization {
  optimized_title: string;
  optimized_description: string;
  suggested_tags: string[];
  confidence: number;
}

export interface ProductPerformance {
  score: number;
  metrics: {
    conversion_rate: number;
    click_through_rate: number;
    engagement_score: number;
  };
  recommendations: string[];
}

class AIService {
  async generateInsights(data: any): Promise<InsightsResponse> {
    const response = await api.post('/ai/insights', data);
    return response.data;
  }

  async analyzeProductPerformance(productId: number): Promise<ProductPerformance> {
    const response = await api.get(`/ai/products/${productId}/performance`);
    return response.data;
  }

  async getMarketTrends(category?: string): Promise<MarketTrendsResponse> {
    const url = category ? `/ai/trends?category=${category}` : '/ai/trends';
    const response = await api.get(url);
    return response.data;
  }

  async optimizeListing(listingData: any): Promise<ListingOptimization> {
    const response = await api.post('/ai/optimize-listing', listingData);
    return response.data;
  }

  async getPriceRecommendation(productData: any): Promise<{ recommended_price: number; confidence: number }> {
    const response = await api.post('/ai/price-recommendation', productData);
    return response.data;
  }

  async getCompetitorAnalysis(productId: number): Promise<any> {
    const response = await api.get(`/ai/products/${productId}/competitors`);
    return response.data;
  }

  async getSalesForecasting(productId: number, timeframe: string = '30d'): Promise<any> {
    const response = await api.get(`/ai/products/${productId}/forecast?timeframe=${timeframe}`);
    return response.data;
  }

  async getKeywordSuggestions(query: string): Promise<string[]> {
    const response = await api.get(`/ai/keywords?q=${encodeURIComponent(query)}`);
    return response.data.keywords;
  }
}

export default new AIService();