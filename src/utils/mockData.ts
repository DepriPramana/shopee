import { Product, StoreMetrics, Alert } from '../types';
import { ShopMetrics, AdsMetrics, Forecast, CustomerInsight, AdsProduct, AdsOverview, AdsRecommendation } from '../types';
import { User, Team, TeamSettings, Subscription, Notification } from '../types';
import { calculateProductScore, getProductStatus } from './aiScoring';

const createMockProduct = (id: string, overrides: Partial<Product> = {}): Product => {
  const baseProduct = {
    id,
    name: `Produk ${id}`,
    sku: `SKU-${id}`,
    price: Math.floor(Math.random() * 500000) + 50000,
    stock: Math.floor(Math.random() * 100) + 10,
    category: ['Fashion', 'Elektronik', 'Kesehatan', 'Rumah Tangga'][Math.floor(Math.random() * 4)],
    ctr: Math.random() * 0.1,
    conversionRate: Math.random() * 0.2,
    rating: 3.5 + Math.random() * 1.5,
    reviewCount: Math.floor(Math.random() * 500) + 10,
    dailySales: Math.floor(Math.random() * 50) + 1,
    adsCost: Math.floor(Math.random() * 100000) + 10000,
    roas: 1 + Math.random() * 4,
    shippingSpeed: Math.floor(Math.random() * 5) + 1,
    cancelRate: Math.random() * 0.1,
    lastUpdated: new Date(),
    ...overrides
  };

  const score = calculateProductScore(baseProduct);
  const status = getProductStatus(score);

  return {
    ...baseProduct,
    score,
    status
  };
};

export const mockProducts: Product[] = [
  createMockProduct('1', {
    name: 'Kemeja Flanel Pria Premium',
    category: 'Fashion',
    ctr: 0.045,
    conversionRate: 0.12,
    rating: 4.7,
    reviewCount: 234,
    roas: 3.2
  }),
  createMockProduct('2', {
    name: 'Headphone Bluetooth Wireless',
    category: 'Elektronik',
    ctr: 0.032,
    conversionRate: 0.08,
    rating: 4.2,
    reviewCount: 156,
    roas: 2.8
  }),
  createMockProduct('3', {
    name: 'Masker Wajah Korea 10pcs',
    category: 'Kesehatan',
    ctr: 0.018,
    conversionRate: 0.04,
    rating: 3.9,
    reviewCount: 89,
    roas: 1.5
  }),
  createMockProduct('4', {
    name: 'Panci Set Stainless Steel',
    category: 'Rumah Tangga',
    ctr: 0.025,
    conversionRate: 0.06,
    rating: 4.4,
    reviewCount: 178,
    roas: 2.1
  }),
  createMockProduct('5', {
    name: 'Sepatu Sneakers Running',
    category: 'Fashion',
    ctr: 0.038,
    conversionRate: 0.09,
    rating: 4.5,
    reviewCount: 312,
    roas: 2.9
  })
];

export const mockStoreMetrics: StoreMetrics = {
  totalProducts: mockProducts.length,
  healthyProducts: mockProducts.filter(p => p.status === 'healthy').length,
  atRiskProducts: mockProducts.filter(p => p.status === 'at-risk').length,
  problematicProducts: mockProducts.filter(p => p.status === 'problematic').length,
  averageScore: Math.round(mockProducts.reduce((sum, p) => sum + p.score, 0) / mockProducts.length),
  totalRevenue: mockProducts.reduce((sum, p) => sum + (p.dailySales * p.price * 30), 0),
  totalAdSpend: mockProducts.reduce((sum, p) => sum + p.adsCost, 0),
  averageROAS: mockProducts.reduce((sum, p) => sum + p.roas, 0) / mockProducts.length
};

export const mockAlerts: Alert[] = [
  {
    id: '1',
    productId: '3',
    type: 'performance',
    severity: 'high',
    title: 'CTR Menurun Drastis',
    message: 'Masker Wajah Korea mengalami penurunan CTR 40% dalam 7 hari terakhir',
    isRead: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
  },
  {
    id: '2',
    productId: '2',
    type: 'stock',
    severity: 'medium',
    title: 'Stok Menipis',
    message: 'Headphone Bluetooth tersisa 15 unit, perkiraan habis dalam 3 hari',
    isRead: false,
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000)
  },
  {
    id: '3',
    productId: '4',
    type: 'ads',
    severity: 'medium',
    title: 'ROAS Rendah',
    message: 'Panci Set memiliki ROAS 1.2, pertimbangkan optimasi iklan',
    isRead: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
  }
];

export const mockShopMetrics: ShopMetrics = {
  organicSales: 45000000,
  adsSales: 25000000,
  totalVisitors: 12500,
  totalOrders: 890,
  totalBuyers: 750,
  shopCVR: 7.12,
  chatResponseTime: 0.8,
  repeatBuyerRatio: 0.35
};

export const mockAdsMetrics: AdsMetrics = {
  totalSpend: 8500000,
  totalRevenue: 25000000,
  avgCTR: 0.045,
  avgCVR: 0.089,
  avgROAS: 2.94,
  avgACOS: 34,
  productAds: 12,
  autoAds: 8,
  similarAds: 5,
  shopAds: 3
};

export const mockForecasts: Forecast[] = [
  {
    id: '1',
    productId: '1',
    type: 'sales',
    period: '30d',
    currentValue: 150,
    predictedValue: 185,
    confidence: 0.85,
    trend: 'up'
  },
  {
    id: '2',
    productId: '2',
    type: 'stock',
    period: '7d',
    currentValue: 45,
    predictedValue: 12,
    confidence: 0.92,
    trend: 'down'
  }
];

export const mockCustomerInsights: CustomerInsight = {
  totalCustomers: 2450,
  repeatBuyers: 858,
  avgOrderValue: 125000,
  topProducts: ['Kemeja Flanel Pria Premium', 'Sepatu Sneakers Running'],
  reviewSentiment: {
    positive: 78,
    negative: 12,
    neutral: 10
  },
  favoriteProducts: [
    {
      productId: '1',
      name: 'Kemeja Flanel Pria Premium',
      favoriteCount: 234,
      cartCount: 156
    },
    {
      productId: '5',
      name: 'Sepatu Sneakers Running',
      favoriteCount: 189,
      cartCount: 134
    }
  ]
}

export const mockUser: User = {
  id: '1',
  email: 'demo@sellora.com',
  name: 'Demo User',
  role: 'owner',
  lastLogin: new Date(),
  isActive: true
};

export const mockTeam: Team = {
  id: '1',
  name: 'Toko Demo',
  plan: 'intermediate',
  members: [
    mockUser,
    {
      id: '2',
      email: 'admin@sellora.com',
      name: 'Admin User',
      role: 'admin',
      lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000),
      isActive: true
    },
    {
      id: '3',
      email: 'member@sellora.com',
      name: 'Team Member',
      role: 'member',
      lastLogin: new Date(Date.now() - 24 * 60 * 60 * 1000),
      isActive: true
    }
  ],
  owner: mockUser,
  createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
  settings: {
    notifications: {
      email: true,
      telegram: false,
      urgentAlerts: true
    },
    dataRetention: 90,
    autoAnalysis: true
  }
};

export const mockSubscription: Subscription = {
  id: '1',
  plan: 'intermediate',
  status: 'active',
  currentPeriodStart: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
  currentPeriodEnd: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
  productsAnalyzed: 32,
  productsLimit: 50
};

export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'warning',
    title: 'Stok Produk Menipis',
    message: 'Headphone Bluetooth tersisa 5 unit. Segera lakukan restock.',
    isRead: false,
    createdAt: new Date(Date.now() - 30 * 60 * 1000),
    actionUrl: '/products'
  },
  {
    id: '2',
    type: 'success',
    title: 'Upload Data Berhasil',
    message: '25 produk berhasil dianalisis. 8 rekomendasi baru tersedia.',
    isRead: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    actionUrl: '/recommendations'
  },
  {
    id: '3',
    type: 'error',
    title: 'ROAS Produk Menurun',
    message: 'Masker Wajah Korea mengalami penurunan ROAS 40% dalam 7 hari.',
    isRead: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    actionUrl: '/ads'
  },
  {
    id: '4',
    type: 'info',
    title: 'Laporan Mingguan Siap',
    message: 'Laporan performa toko minggu ini sudah tersedia untuk diunduh.',
    isRead: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    actionUrl: '/reports'
  }
];

export const mockAdsProducts: AdsProduct[] = [
  {
    id: '1',
    name: 'Kemeja Flanel Pria Premium',
    status: 'active',
    traffic: { clicks: 15420, views: 89650 },
    conversion: { ordersCreated: 156, ordersShipped: 142 },
    roas: { actual: 2.8, recommended: 2.5, healthy: true },
    acos: 28,
    insight: 'ROAS bagus (2.8x). Traffic stabil. Pertahankan budget saat ini.',
    healthStatus: 'healthy'
  },
  {
    id: '2',
    name: 'Headphone Bluetooth Wireless',
    status: 'active',
    traffic: { clicks: 8950, views: 45200 },
    conversion: { ordersCreated: 45, ordersShipped: 41 },
    roas: { actual: 1.2, recommended: 2.0, healthy: false },
    acos: 65,
    insight: 'ROAS terlalu rendah (1.2x). Rekomendasi sehat: 2.0x. Kurangi budget 30%.',
    healthStatus: 'critical'
  },
  {
    id: '3',
    name: 'Masker Wajah Korea 10pcs',
    status: 'paused',
    traffic: { clicks: 3420, views: 18900 },
    conversion: { ordersCreated: 12, ordersShipped: 10 },
    roas: { actual: 0.8, recommended: 1.8, healthy: false },
    acos: 85,
    insight: 'Iklan dihentikan. ROAS sangat rendah (0.8x). Perlu optimasi listing.',
    healthStatus: 'critical'
  },
  {
    id: '4',
    name: 'Panci Set Stainless Steel',
    status: 'active',
    traffic: { clicks: 12800, views: 67400 },
    conversion: { ordersCreated: 89, ordersShipped: 85 },
    roas: { actual: 3.2, recommended: 2.2, healthy: true },
    acos: 22,
    insight: 'Performa excellent! ROAS 3.2x. Scale up budget 25% untuk maksimalkan profit.',
    healthStatus: 'healthy'
  },
  {
    id: '5',
    name: 'Sepatu Sneakers Running',
    status: 'active',
    traffic: { clicks: 18650, views: 95200 },
    conversion: { ordersCreated: 78, ordersShipped: 72 },
    roas: { actual: 2.1, recommended: 2.3, healthy: false },
    acos: 38,
    insight: 'Traffic bagus (18K klik), tapi konversi rendah (0.4%). Optimasi judul/foto.',
    healthStatus: 'warning'
  }
];

export const mockAdsOverview = {
  totalTraffic: 59240,
  conversionRate: 6.2,
  actualROAS: 2.1,
  recommendedROAS: 2.2,
  isHealthy: false
};

export const mockAdsRecommendations: AdsRecommendation[] = [
  {
    id: '1',
    type: 'scale_up',
    priority: 'high',
    title: 'Scale Up Budget - Panci Set',
    description: 'ROAS 3.2x sangat baik. Naikkan budget 25% untuk maksimalkan profit.',
    productId: '4',
    impact: 'high'
  },
  {
    id: '2',
    type: 'optimize_listing',
    priority: 'high',
    title: 'Optimasi Listing - Sepatu Sneakers',
    description: 'Traffic tinggi (18K) tapi konversi rendah. Perbaiki judul dan foto produk.',
    productId: '5',
    impact: 'medium'
  },
  {
    id: '3',
    type: 'scale_down',
    priority: 'medium',
    title: 'Kurangi Budget - Headphone Bluetooth',
    description: 'ROAS rendah (1.2x). Kurangi budget 30% atau pause iklan.',
    productId: '2',
    impact: 'medium'
  },
  {
    id: '4',
    type: 'pause_ads',
    priority: 'high',
    title: 'Hentikan Iklan - Masker Wajah',
    description: 'ROAS sangat rendah (0.8x). Hentikan iklan dan fokus optimasi organic.',
    productId: '3',
    impact: 'high'
  },
  {
    id: '5',
    type: 'add_variants',
    priority: 'low',
    title: 'Tambah Varian - Kemeja Flanel',
    description: 'Performa stabil. Pertimbangkan tambah warna/ukuran baru.',
    productId: '1',
    impact: 'low'
  }
];