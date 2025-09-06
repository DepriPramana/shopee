import { Product } from '../types';

export const calculateProductScore = (product: Partial<Product>): number => {
  const weights = {
    ctr: 0.20,           // Click Through Rate
    conversionRate: 0.25, // Conversion Rate  
    rating: 0.15,        // Product Rating
    roas: 0.20,          // Return on Ad Spend
    shippingSpeed: 0.10, // Shipping Performance
    cancelRate: 0.10     // Cancel Rate
  };

  // Normalize metrics to 0-100 scale
  const normalizedCTR = Math.min((product.ctr || 0) * 100, 100);
  const normalizedConversionRate = Math.min((product.conversionRate || 0) * 100, 100);
  const normalizedRating = ((product.rating || 0) / 5) * 100;
  const normalizedROAS = Math.min(((product.roas || 0) / 5) * 100, 100);
  const normalizedShippingSpeed = Math.max(100 - ((product.shippingSpeed || 7) - 1) * 20, 0);
  const normalizedCancelRate = Math.max(100 - (product.cancelRate || 0) * 100, 0);

  const score = (
    normalizedCTR * weights.ctr +
    normalizedConversionRate * weights.conversionRate +
    normalizedRating * weights.rating +
    normalizedROAS * weights.roas +
    normalizedShippingSpeed * weights.shippingSpeed +
    normalizedCancelRate * weights.cancelRate
  );

  return Math.round(score);
};

export const getProductStatus = (score: number): 'healthy' | 'at-risk' | 'problematic' => {
  if (score >= 75) return 'healthy';
  if (score >= 50) return 'at-risk';
  return 'problematic';
};

export const generateRecommendations = (product: Product) => {
  const recommendations = [];

  // CTR recommendations
  if (product.ctr < 0.02) {
    recommendations.push({
      id: `${product.id}-ctr`,
      productId: product.id,
      type: 'title' as const,
      priority: 'high' as const,
      title: 'Tingkatkan Click Through Rate',
      description: 'CTR produk rendah. Perbaiki judul dan foto produk untuk menarik perhatian pembeli.',
      impact: 'Meningkatkan visibilitas produk di hasil pencarian',
      estimatedImpact: 15
    });
  }

  // Conversion Rate recommendations
  if (product.conversionRate < 0.05) {
    recommendations.push({
      id: `${product.id}-cr`,
      productId: product.id,
      type: 'description' as const,
      priority: 'high' as const,
      title: 'Perbaiki Conversion Rate',
      description: 'Tingkatkan deskripsi produk, tambahkan foto detail, dan review dari pembeli.',
      impact: 'Meningkatkan penjualan dari pengunjung yang ada',
      estimatedImpact: 20
    });
  }

  // Price recommendations
  if (product.roas < 2) {
    recommendations.push({
      id: `${product.id}-price`,
      productId: product.id,
      type: 'price' as const,
      priority: 'medium' as const,
      title: 'Optimasi Harga',
      description: 'ROAS rendah. Pertimbangkan penyesuaian harga atau kurangi biaya iklan.',
      impact: 'Meningkatkan profitabilitas produk',
      estimatedImpact: 10
    });
  }

  // Stock recommendations
  if (product.stock < 20) {
    recommendations.push({
      id: `${product.id}-stock`,
      productId: product.id,
      type: 'stock' as const,
      priority: 'high' as const,
      title: 'Stok Menipis',
      description: 'Segera tambah stok untuk mencegah kehabisan yang dapat menurunkan ranking produk.',
      impact: 'Mempertahankan momentum penjualan',
      estimatedImpact: 25
    });
  }

  return recommendations;
};