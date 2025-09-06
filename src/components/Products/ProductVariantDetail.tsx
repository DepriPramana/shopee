import React from 'react';
import { ProductVariant } from '../../types';
import { 
  ArrowLeft, 
  Package, 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Eye, 
  MousePointer, 
  ShoppingCart, 
  Star,
  AlertTriangle,
  BarChart3,
  Target,
  Zap
} from 'lucide-react';

interface ProductVariantDetailProps {
  variant: ProductVariant;
  onBack: () => void;
  isDarkMode?: boolean;
}

const ProductVariantDetail: React.FC<ProductVariantDetailProps> = ({ 
  variant, 
  onBack, 
  isDarkMode = false 
}) => {
  const getPerformanceStatus = () => {
    const roas = variant.roas || 0;
    const ctr = variant.ctr || 0;
    const conversionRate = variant.conversion_rate || 0;
    
    if (roas >= 3 && ctr >= 2 && conversionRate >= 5) return 'healthy';
    if (roas >= 2 || ctr >= 1 || conversionRate >= 3) return 'at-risk';
    return 'problematic';
  };

  const getStatusColor = (status: string) => {
    if (isDarkMode) {
      switch (status) {
        case 'healthy': return 'bg-green-900/30 text-green-300 border-green-500/30';
        case 'at-risk': return 'bg-yellow-900/30 text-yellow-300 border-yellow-500/30';
        case 'problematic': return 'bg-red-900/30 text-red-300 border-red-500/30';
        default: return 'bg-gray-700/30 text-gray-300 border-gray-500/30';
      }
    } else {
      switch (status) {
        case 'healthy': return 'bg-green-50 text-green-800 border-green-200';
        case 'at-risk': return 'bg-yellow-50 text-yellow-800 border-yellow-200';
        case 'problematic': return 'bg-red-50 text-red-800 border-red-200';
        default: return 'bg-gray-50 text-gray-800 border-gray-200';
      }
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return <TrendingUp className="w-5 h-5" />;
      case 'at-risk': return <AlertTriangle className="w-5 h-5" />;
      case 'problematic': return <TrendingDown className="w-5 h-5" />;
      default: return null;
    }
  };

  const formatCurrency = (amount?: number) => {
    if (!amount) return 'Rp 0';
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatPercentage = (value?: number) => {
    if (value === undefined || value === null) return '0%';
    return `${value.toFixed(2)}%`;
  };

  const formatNumber = (value?: number) => {
    if (value === undefined || value === null) return '0';
    return new Intl.NumberFormat('id-ID').format(value);
  };

  const status = getPerformanceStatus();
  const statusText = {
    healthy: 'Sehat',
    'at-risk': 'Perlu Perhatian',
    problematic: 'Bermasalah'
  }[status] || 'Unknown';

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className={`flex items-center gap-2 mb-4 px-4 py-2 rounded-lg transition-colors ${
              isDarkMode 
                ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Daftar Produk
          </button>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {variant.product_name}
              </h1>
              <p className={`mt-2 text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                SKU: {variant.variant_sku || variant.parent_sku || 'N/A'}
              </p>
            </div>
            
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
              getStatusColor(status)
            }`}>
              {getStatusIcon(status)}
              <span className="font-medium">{statusText}</span>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Product Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className={`rounded-lg shadow-sm border p-6 ${
              isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <h2 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Informasi Produk
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className={`text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Detail Produk
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Nama:</span>
                      <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>{variant.product_name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Parent SKU:</span>
                      <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>{variant.parent_sku || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Variant SKU:</span>
                      <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>{variant.variant_sku || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Harga:</span>
                      <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        {formatCurrency(variant.price)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Stok:</span>
                      <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>{formatNumber(variant.stock)}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className={`text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Variasi
                  </h3>
                  <div className="space-y-2">
                    {variant.variation_name && (
                      <div className="flex justify-between">
                        <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Nama Variasi:</span>
                        <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>{variant.variation_name}</span>
                      </div>
                    )}
                    {variant.variation_1_name && variant.variation_1_value && (
                      <div className="flex justify-between">
                        <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>{variant.variation_1_name}:</span>
                        <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>{variant.variation_1_value}</span>
                      </div>
                    )}
                    {variant.variation_2_name && variant.variation_2_value && (
                      <div className="flex justify-between">
                        <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>{variant.variation_2_name}:</span>
                        <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>{variant.variation_2_value}</span>
                      </div>
                    )}
                    {!variant.variation_1_name && !variant.variation_2_name && (
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>Tidak ada variasi</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className={`rounded-lg shadow-sm border p-6 ${
              isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <h2 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Metrik Performa
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-3 ${
                    isDarkMode ? 'bg-blue-900/30' : 'bg-blue-100'
                  }`}>
                    <Eye className={`w-6 h-6 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                  </div>
                  <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {formatNumber(variant.impressions)}
                  </div>
                  <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Impressions
                  </div>
                </div>
                
                <div className="text-center">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-3 ${
                    isDarkMode ? 'bg-green-900/30' : 'bg-green-100'
                  }`}>
                    <MousePointer className={`w-6 h-6 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} />
                  </div>
                  <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {formatNumber(variant.clicks)}
                  </div>
                  <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Clicks
                  </div>
                </div>
                
                <div className="text-center">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-3 ${
                    isDarkMode ? 'bg-purple-900/30' : 'bg-purple-100'
                  }`}>
                    <ShoppingCart className={`w-6 h-6 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                  </div>
                  <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {formatNumber(variant.orders)}
                  </div>
                  <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Orders
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Metrics */}
            <div className={`rounded-lg shadow-sm border p-6 ${
              isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <h2 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Metrik Finansial
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className={`p-4 rounded-lg ${
                  isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className={`w-4 h-4 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} />
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      GMV
                    </span>
                  </div>
                  <div className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {formatCurrency(variant.gmv)}
                  </div>
                </div>
                
                <div className={`p-4 rounded-lg ${
                  isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Target className={`w-4 h-4 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Ads Cost
                    </span>
                  </div>
                  <div className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {formatCurrency(variant.ads_cost)}
                  </div>
                </div>
                
                <div className={`p-4 rounded-lg ${
                  isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className={`w-4 h-4 ${isDarkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Ads Fee
                    </span>
                  </div>
                  <div className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {formatCurrency(variant.ads_fee)}
                  </div>
                </div>
                
                <div className={`p-4 rounded-lg ${
                  isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className={`w-4 h-4 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      ROAS
                    </span>
                  </div>
                  <div className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {variant.roas ? variant.roas.toFixed(2) : '0.00'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Key Metrics */}
          <div className="space-y-6">
            {/* Key Performance Indicators */}
            <div className={`rounded-lg shadow-sm border p-6 ${
              isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <h2 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                KPI Utama
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>CTR</span>
                  <span className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {formatPercentage(variant.ctr)}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Conversion Rate</span>
                  <span className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {formatPercentage(variant.conversion_rate)}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Rating</span>
                  <div className="flex items-center gap-1">
                    <Star className={`w-4 h-4 ${variant.rating && variant.rating > 0 ? 'text-yellow-400 fill-current' : 'text-gray-400'}`} />
                    <span className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {variant.rating ? variant.rating.toFixed(1) : '0.0'}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Reviews</span>
                  <span className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {formatNumber(variant.review_count)}
                  </span>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className={`rounded-lg shadow-sm border p-6 ${
              isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <h2 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Informasi Tambahan
              </h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Store ID:</span>
                  <span className={`text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {variant.store_id || 'N/A'}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Upload Session:</span>
                  <span className={`text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {variant.upload_session_id || 'N/A'}
                  </span>
                </div>
                
                {variant.created_at && (
                  <div className="flex justify-between">
                    <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Created:</span>
                    <span className={`text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {new Date(variant.created_at).toLocaleDateString('id-ID')}
                    </span>
                  </div>
                )}
                
                {variant.updated_at && (
                  <div className="flex justify-between">
                    <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Updated:</span>
                    <span className={`text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {new Date(variant.updated_at).toLocaleDateString('id-ID')}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductVariantDetail;