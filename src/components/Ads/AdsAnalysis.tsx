import React, { useState } from 'react';
import { AdsProduct, AdsOverview, AdsRecommendation } from '../../types';
import { 
  Target, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  Eye, 
  MousePointer, 
  ShoppingCart,
  DollarSign,
  Filter,
  Calendar,
  Play,
  Pause,
  StopCircle
} from 'lucide-react';

interface AdsAnalysisProps {
  adsProducts: AdsProduct[];
  overview: AdsOverview;
  recommendations: AdsRecommendation[];
  isDarkMode?: boolean;
}

const AdsAnalysis: React.FC<AdsAnalysisProps> = ({ adsProducts, overview, recommendations, isDarkMode }) => {
  const [selectedProduct, setSelectedProduct] = useState<string>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('30d');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const getHealthColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-green-50 border-green-200';
      case 'warning': return 'bg-yellow-50 border-yellow-200';
      case 'critical': return 'bg-red-50 border-red-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  const getHealthIndicator = (status: string) => {
    switch (status) {
      case 'healthy': return <div className="w-3 h-3 bg-green-500 rounded-full" />;
      case 'warning': return <div className="w-3 h-3 bg-yellow-500 rounded-full" />;
      case 'critical': return <div className="w-3 h-3 bg-red-500 rounded-full" />;
      default: return <div className="w-3 h-3 bg-gray-500 rounded-full" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Play className="w-4 h-4 text-green-600" />;
      case 'paused': return <Pause className="w-4 h-4 text-yellow-600" />;
      case 'ended': return <StopCircle className="w-4 h-4 text-red-600" />;
      default: return null;
    }
  };

  const getROASStatus = (roas: AdsProduct['roas']) => {
    switch (roas.status) {
      case 'healthy': return 'text-green-600';
      case 'too-high': return 'text-blue-600';
      case 'too-low': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'scale-up': return <TrendingUp className="w-5 h-5 text-green-600" />;
      case 'scale-down': return <TrendingDown className="w-5 h-5 text-red-600" />;
      case 'optimize-listing': return <Target className="w-5 h-5 text-blue-600" />;
      case 'add-variants': return <ShoppingCart className="w-5 h-5 text-purple-600" />;
      case 'pause-ads': return <Pause className="w-5 h-5 text-orange-600" />;
      case 'increase-budget': return <DollarSign className="w-5 h-5 text-green-600" />;
      default: return <AlertTriangle className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Analisa Iklan</h2>
          <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Insight dan rekomendasi berbasis data untuk optimasi iklan Shopee
          </p>
        </div>
        
        {/* Filters */}
        <div className="mt-4 lg:mt-0 flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <select 
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className={`pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm ${
                isDarkMode 
                  ? 'bg-gray-800 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="all">Semua Produk</option>
              {adsProducts.map(product => (
                <option key={product.id} value={product.id}>{product.name}</option>
              ))}
            </select>
          </div>
          
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <select 
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className={`pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm ${
                isDarkMode 
                  ? 'bg-gray-800 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="7d">7 Hari Terakhir</option>
              <option value="30d">30 Hari Terakhir</option>
              <option value="90d">90 Hari Terakhir</option>
            </select>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border hover:shadow-xl hover:scale-105 transition-all duration-300 ${
          isDarkMode 
            ? 'bg-gray-800/80 border-gray-700/50' 
            : 'bg-white/80 border-gray-200/50'
        }`}>
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-primary-900/40 to-primary-800/40 text-primary-300 border-primary-700/50'
                    : 'bg-gradient-to-br from-primary-50 to-primary-100 text-primary-600 border-primary-200'
                }`}>
                  <MousePointer className="w-6 h-6" />
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className={`text-sm font-medium truncate ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    Total Traffic dari Iklan
                  </dt>
                  <dd className="flex items-baseline">
                    <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {formatNumber(overview.totalTraffic)}
                    </div>
                  </dd>
                  <dd className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    klik dari semua produk
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border hover:shadow-xl hover:scale-105 transition-all duration-300 ${
          isDarkMode 
            ? 'bg-gray-800/80 border-gray-700/50' 
            : 'bg-white/80 border-gray-200/50'
        }`}>
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-accent-900/40 to-accent-800/40 text-accent-300 border-accent-700/50'
                    : 'bg-gradient-to-br from-accent-50 to-accent-100 text-accent-600 border-accent-200'
                }`}>
                  <ShoppingCart className="w-6 h-6" />
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className={`text-sm font-medium truncate ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    Tingkat Konversi
                  </dt>
                  <dd className="flex items-baseline">
                    <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {overview.overallConversionRate}%
                    </div>
                  </dd>
                  <dd className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    pesanan siap dikirim
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border hover:shadow-xl hover:scale-105 transition-all duration-300 ${
          isDarkMode 
            ? 'bg-gray-800/80 border-gray-700/50' 
            : 'bg-white/80 border-gray-200/50'
        }`}>
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-secondary-900/40 to-secondary-800/40 text-secondary-300 border-secondary-700/50'
                    : 'bg-gradient-to-br from-secondary-50 to-secondary-100 text-secondary-600 border-secondary-200'
                }`}>
                  <Target className="w-6 h-6" />
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className={`text-sm font-medium truncate ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    ROAS Aktual vs Target ROAS
                  </dt>
                  <dd className="flex items-baseline">
                    <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {overview.actualROAS}x
                    </div>
                    <div className={`ml-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      / {overview.recommendedROAS}x
                    </div>
                  </dd>
                  <dd className={`text-sm ${
                    overview.actualROAS >= overview.recommendedROAS 
                      ? 'text-green-600' 
                      : 'text-red-600'
                  }`}>
                    {overview.actualROAS >= overview.recommendedROAS ? 'Target Tercapai' : 'Perlu Optimasi'}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Performa Per Produk</h3>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {adsProducts.map((product) => (
            <div 
              key={product.id}
              className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border hover:shadow-xl hover:scale-105 transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-gray-800/80 border-gray-700/50' 
                  : 'bg-white/80 border-gray-200/50'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                {/* Product Info */}
                <div className="flex items-center space-x-4">
                  {getHealthIndicator(product.healthStatus)}
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{product.name}</h4>
                      {getStatusIcon(product.status)}
                    </div>
                    <p className={`text-sm capitalize ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Status: {product.status}</p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <Eye className={`w-4 h-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Traffic</p>
                    </div>
                    <p className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{formatNumber(product.traffic.clicks)}</p>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>CTR: {product.traffic.ctr}%</p>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <ShoppingCart className={`w-4 h-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Konversi</p>
                    </div>
                    <p className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{product.conversion.ordersShipped}</p>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Rate: {product.conversion.conversionRate}%</p>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <Target className={`w-4 h-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>ROAS</p>
                    </div>
                    <p className={`text-lg font-bold ${getROASStatus(product.roas)}`}>
                      {product.roas.actual}x
                    </p>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Target: {product.roas.recommended}x</p>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <DollarSign className={`w-4 h-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>ACOS</p>
                    </div>
                    <p className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{product.acos}%</p>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Spend: {formatCurrency(product.spend)}</p>
                  </div>
                </div>
              </div>

              {/* Insight */}
              <div className={`mt-4 p-3 rounded-lg border ${
                isDarkMode 
                  ? 'bg-gray-700/50 border-gray-600/50' 
                  : 'bg-white bg-opacity-50 border-gray-200'
              }`}>
                <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>💡 {product.insight}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="space-y-4">
        <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Rekomendasi Tindakan</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((rec) => (
            <div 
              key={rec.id}
              className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border hover:shadow-xl hover:scale-105 transition-all duration-300 p-4 ${
                isDarkMode 
                  ? rec.completed 
                    ? 'bg-gray-700/50 border-gray-600/50' 
                    : 'bg-gray-800/80 border-gray-700/50'
                  : rec.completed 
                    ? 'bg-gray-50 border-gray-200' 
                    : 'bg-white/80 border-gray-200/50'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {rec.completed ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    getRecommendationIcon(rec.type)
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={`text-sm font-semibold ${
                      rec.completed 
                        ? isDarkMode ? 'text-gray-500 line-through' : 'text-gray-500 line-through'
                        : isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {rec.title}
                    </h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(rec.priority)}`}>
                      {rec.priority === 'high' ? 'Tinggi' : rec.priority === 'medium' ? 'Sedang' : 'Rendah'}
                    </span>
                  </div>
                  
                  <p className={`text-sm mb-2 ${
                    rec.completed 
                      ? isDarkMode ? 'text-gray-500' : 'text-gray-500'
                      : isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {rec.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-medium ${
                      rec.completed 
                        ? isDarkMode ? 'text-gray-500' : 'text-gray-500'
                        : 'text-green-600'
                    }`}>
                      {rec.estimatedImpact}
                    </span>
                    {rec.completed && (
                      <span className="text-green-600 font-medium">✓ Selesai</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Insights */}
      <div className={`p-6 rounded-xl shadow-lg border ${
        isDarkMode 
          ? 'bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-700/50' 
          : 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200'
      }`}>
        <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Insight Tambahan</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-gray-800/50 border-blue-600/50' 
              : 'bg-white border-blue-200'
          }`}>
            <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-900'}`}>🔄 Cross-Sell Potensial</h4>
            <p className={`text-sm mb-2 ${isDarkMode ? 'text-blue-200' : 'text-blue-800'}`}>
              Customer yang beli "Kemeja Flanel" sering juga beli "Sepatu Sneakers"
            </p>
            <p className={`text-xs ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>Pertimbangkan bundle promo atau iklan similar product</p>
          </div>
          
          <div className={`p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-gray-800/50 border-purple-600/50' 
              : 'bg-white border-purple-200'
          }`}>
            <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-purple-300' : 'text-purple-900'}`}>📈 Estimasi Ranking Impact</h4>
            <p className={`text-sm mb-2 ${isDarkMode ? 'text-purple-200' : 'text-purple-800'}`}>
              Optimasi iklan dapat meningkatkan organic ranking 15-25%
            </p>
            <p className={`text-xs ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`}>Focus pada produk dengan ROAS sehat untuk maksimal impact</p>
          </div>
        </div>
        
        <div className={`mt-4 p-3 rounded-lg border ${
          isDarkMode 
            ? 'bg-yellow-900/20 border-yellow-700/50' 
            : 'bg-yellow-100 border-yellow-200'
        }`}>
          <p className={`text-sm ${isDarkMode ? 'text-yellow-300' : 'text-yellow-800'}`}>
            <AlertTriangle className="w-4 h-4 inline mr-1" />
            <strong>Alert:</strong> Produk "Panci Set" sudah 7 hari tanpa order → cek deskripsi/harga segera
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdsAnalysis;