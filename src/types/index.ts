export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
  ctr: number; // Click Through Rate
  conversionRate: number;
  rating: number;
  reviewCount: number;
  dailySales: number;
  adsCost: number;
  roas: number; // Return on Ad Spend
  shippingSpeed: number; // days
  cancelRate: number;
  score: number;
  status: 'healthy' | 'at-risk' | 'problematic';
  lastUpdated: Date;
}

export interface ProductVariant {
  id: number;
  store_id: number;
  upload_session_id: number;
  parent_sku?: string;
  variant_sku?: string;
  product_name: string;
  variation_name?: string;
  variation_1_name?: string;
  variation_1_value?: string;
  variation_2_name?: string;
  variation_2_value?: string;
  price?: number;
  stock?: number;
  impressions?: number;
  clicks?: number;
  ctr?: number;
  orders?: number;
  conversion_rate?: number;
  gmv?: number;
  ads_fee?: number;
  ads_cost?: number;
  roas?: number;
  rating?: number;
  review_count?: number;
  cancel_rate?: number;
  return_rate?: number;
  is_processed: boolean;
  processing_notes?: string;
  created_at: string;
  updated_at?: string;
}

export interface Recommendation {
  id: string;
  productId: string;
  type: 'price' | 'title' | 'description' | 'ads' | 'stock' | 'promotion';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  impact: string;
  estimatedImpact: number;
}

export interface StoreMetrics {
  totalProducts: number;
  healthyProducts: number;
  atRiskProducts: number;
  problematicProducts: number;
  averageScore: number;
  totalRevenue: number;
  totalAdSpend: number;
  averageROAS: number;
}

export interface Alert {
  id: string;
  productId: string;
  type: 'stock' | 'performance' | 'ads' | 'competitor';
  severity: 'high' | 'medium' | 'low';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}

export interface ShopMetrics {
  organicSales: number;
  adsSales: number;
  totalVisitors: number;
  totalOrders: number;
  totalBuyers: number;
  shopCVR: number;
  chatResponseTime: number;
  repeatBuyerRatio: number;
}

export interface AdsMetrics {
  totalSpend: number;
  totalRevenue: number;
  avgCTR: number;
  avgCVR: number;
  avgROAS: number;
  avgACOS: number;
  productAds: number;
  autoAds: number;
  similarAds: number;
  shopAds: number;
}

export interface Forecast {
  id: string;
  productId: string;
  type: 'sales' | 'stock';
  period: '7d' | '30d' | '90d';
  currentValue: number;
  predictedValue: number;
  confidence: number;
  trend: 'up' | 'down' | 'stable';
}

export interface CustomerInsight {
  totalCustomers: number;
  repeatBuyers: number;
  avgOrderValue: number;
  topProducts: string[];
  reviewSentiment: {
    positive: number;
    negative: number;
    neutral: number;
  };
  favoriteProducts: Array<{
    productId: string;
    name: string;
    favoriteCount: number;
    cartCount: number;
  }>;
}

export interface AdsProduct {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'ended';
  traffic: {
    clicks: number;
    views: number;
    ctr: number;
  };
  conversion: {
    ordersCreated: number;
    ordersShipped: number;
    conversionRate: number;
  };
  roas: {
    actual: number;
    recommended: number;
    status: 'healthy' | 'too-high' | 'too-low';
  };
  spend: number;
  revenue: number;
  acos: number;
  insight: string;
  healthStatus: 'healthy' | 'warning' | 'critical';
  lastUpdated: Date;
}

export interface AdsOverview {
  totalTraffic: number;
  overallConversionRate: number;
  actualROAS: number;
  recommendedROAS: number;
  totalSpend: number;
  totalRevenue: number;
}

export interface AdsRecommendation {
  id: string;
  productId: string;
  type: 'scale-up' | 'scale-down' | 'optimize-listing' | 'add-variants' | 'pause-ads' | 'increase-budget';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  estimatedImpact: string;
  completed: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  avatar?: string;
  lastLogin: Date;
  isActive: boolean;
}

export interface Team {
  id: string;
  name: string;
  plan: 'lite' | 'intermediate' | 'advanced';
  members: User[];
  owner: User;
  createdAt: Date;
  settings: TeamSettings;
}

export interface TeamSettings {
  notifications: {
    email: boolean;
    telegram: boolean;
    urgentAlerts: boolean;
  };
  dataRetention: number; // days
  autoAnalysis: boolean;
}

export interface Subscription {
  id: string;
  plan: 'lite' | 'intermediate' | 'advanced';
  status: 'active' | 'cancelled' | 'expired';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  productsAnalyzed: number;
  productsLimit: number;
}

export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  actionUrl?: string;
}

export interface UploadProgress {
  fileName: string;
  progress: number;
  status: 'uploading' | 'processing' | 'analyzing' | 'completed' | 'error';
  productsProcessed: number;
  totalProducts: number;
  errors: string[];
}