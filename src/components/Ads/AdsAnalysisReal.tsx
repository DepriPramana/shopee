import React, { useState, useEffect } from 'react';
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
  StopCircle,
  Loader2
} from 'lucide-react';
import api from '../../services/api';

interface AdsPerformanceData {
  id: number;
  ad_name: string;
  ad_order: number;
  status: string;
  ad_type: string;
  impressions: number;
  clicks: number;
  click_rate: number;
  conversions: number;
  conversion_rate: number;
  ad_cost: number;
  sales_revenue: number;
  ad_effectiveness: number | null;
  acos: number | null;
  product_code: string | null;
  created_at: string;
}

interface AdsOverviewData {
  total_ads: number;
  active_ads: number;
  total_impressions: number;
  total_clicks: number;
  total_conversions: number;
  total_spend: number;
  total_revenue: number;
  average_ctr: number;
  average_conversion_rate: number;
  average_roas: number;
  average_acos: number;
}

interface AdsAnalyticsData {
  overview: AdsOverviewData;
  top_performing_ads: AdsPerformanceData[];
  underperforming_ads: AdsPerformanceData[];
  recommendations: Array<{
    id: string;
    ad_id: number;
    type: string;
    title: string;
    description: string;
    priority: string;
  }>;
}

interface AdsAnalysisRealProps {
  isDarkMode?: boolean;
}

const AdsAnalysisReal: React.FC<AdsAnalysisRealProps> = ({ isDarkMode }) => {
  const [analyticsData, setAnalyticsData] = useState<AdsAnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<string>('30d');

  useEffect(() => {
    fetchAdsAnalytics();
  }, [selectedPeriod]);

  const fetchAdsAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/ads/analytics');
      setAnalyticsData(response.data);
    } catch (err: any) {
      console.error('Error fetching ads analytics:', err);
      setError(err.response?.data?.detail || 'Gagal memuat data analisis iklan');
    } finally {
      setLoading(false);
    }
  };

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

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return <Play className="w-4 h-4 text-green-600" />;
      case 'paused': return <Pause className="w-4 h-4 text-yellow-600" />;
      case 'ended': return <StopCircle className="w-4 h-4 text-red-600" />;
      default: return null;
    }
  };

  const getHealthStatus = (roas: number | null, acos: number | null) => {
    if (!roas) return 'critical';
    if (roas >= 3.0) return 'healthy';
    if (roas >= 2.0) return 'warning';
    return 'critical';
  };

  const getHealthIndicator = (status: string) => {
    switch (status) {
      case 'healthy': return <div className="w-3 h-3 bg-green-500 rounded-full" />;
      case 'warning': return <div className="w-3 h-3 bg-yellow-500 rounded-full" />;
      case 'critical': return <div className="w-3 h-3 bg-red-500 rounded-full" />;
      default: return <div className="w-3 h-3 bg-gray-500 rounded-full" />;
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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex items-center space-x-2">
          <Loader2 className="w-6 h-6 animate-spin text-primary-600" />
          <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Memuat data analisis iklan...
          </span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`p-6 rounded-lg border ${isDarkMode ? 'bg-red-900/20 border-red-700' : 'bg-red-50 border-red-200'}`}>
        <div className="flex items-center space-x-2">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          <span className={`font-medium ${isDarkMode ? 'text-red-300' : 'text-red-800'}`}>Error</span>
        </div>
        <p className={`mt-2 text-sm ${isDarkMode ? 'text-red-400' : 'text-red-700'}`}>{error}</p>
        <button
          onClick={fetchAdsAnalytics}
          className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className={`p-6 rounded-lg border text-center ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
        <AlertTriangle className={`w-12 h-12 mx-auto mb-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
        <h3 className={`text-lg font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          Belum Ada Data Iklan
        </h3>
        <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Upload data performa iklan terlebih dahulu untuk melihat analisis.
        </p>
      </div>
    );
  }

  const { overview, top_performing_ads, underperforming_ads, recommendations } = analyticsData;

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
                      {formatNumber(overview.total_clicks)}
                    </div>
                  </dd>
                  <dd className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    klik dari {overview.total_ads} iklan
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
                      {overview.average_conversion_rate.toFixed(1)}%
                    </div>
                  </dd>
                  <dd className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {overview.total_conversions} konversi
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
                    ROAS Rata-rata
                  </dt>
                  <dd className="flex items-baseline">
                    <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {overview.average_roas.toFixed(1)}x
                    </div>
                  </dd>
                  <dd className={`text-sm ${
                    overview.average_roas >= 3.0 
                      ? 'text-green-600' 
                      : overview.average_roas >= 2.0
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }`}>
                    {overview.average_roas >= 3.0 ? 'Sangat Baik' : overview.average_roas >= 2.0 ? 'Baik' : 'Perlu Optimasi'}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performing Ads */}
      {top_performing_ads.length > 0 && (
        <div className="space-y-4">
          <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Iklan Terbaik</h3>
          <div className="grid grid-cols-1 gap-4">
            {top_performing_ads.map((ad) => {
              const healthStatus = getHealthStatus(ad.ad_effectiveness, ad.acos);
              return (
                <div 
                  key={ad.id}
                  className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border hover:shadow-xl hover:scale-105 transition-all duration-300 p-4 ${
                    isDarkMode 
                      ? 'bg-gray-800/80 border-gray-700/50' 
                      : 'bg-white/80 border-gray-200/50'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                    {/* Ad Info */}
                    <div className="flex items-center space-x-4">
                      {getHealthIndicator(healthStatus)}
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{ad.ad_name}</h4>
                          {getStatusIcon(ad.status)}
                        </div>
                        <p className={`text-sm capitalize ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Status: {ad.status}</p>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-1 mb-1">
                          <Eye className={`w-4 h-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Traffic</p>
                        </div>
                        <p className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{formatNumber(ad.clicks)}</p>
                        <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>CTR: {ad.click_rate.toFixed(1)}%</p>
                      </div>

                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-1 mb-1">
                          <ShoppingCart className={`w-4 h-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Konversi</p>
                        </div>
                        <p className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{ad.conversions}</p>
                        <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Rate: {ad.conversion_rate.toFixed(1)}%</p>
                      </div>

                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-1 mb-1">
                          <Target className={`w-4 h-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>ROAS</p>
                        </div>
                        <p className={`text-lg font-bold ${
                          (ad.ad_effectiveness || 0) >= 3.0 ? 'text-green-600' : 
                          (ad.ad_effectiveness || 0) >= 2.0 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {ad.ad_effectiveness?.toFixed(1) || '0.0'}x
                        </p>
                        <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Revenue: {formatCurrency(ad.sales_revenue)}</p>
                      </div>

                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-1 mb-1">
                          <DollarSign className={`w-4 h-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>ACOS</p>
                        </div>
                        <p className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{ad.acos?.toFixed(1) || '0.0'}%</p>
                        <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Spend: {formatCurrency(ad.ad_cost)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Underperforming Ads */}
      {underperforming_ads.length > 0 && (
        <div className="space-y-4">
          <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Iklan Perlu Optimasi</h3>
          <div className="grid grid-cols-1 gap-4">
            {underperforming_ads.slice(0, 3).map((ad) => {
              const healthStatus = getHealthStatus(ad.ad_effectiveness, ad.acos);
              return (
                <div 
                  key={ad.id}
                  className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-4 ${
                    isDarkMode 
                      ? 'bg-red-900/20 border-red-700/50' 
                      : 'bg-red-50/80 border-red-200/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getHealthIndicator(healthStatus)}
                      <div>
                        <h4 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{ad.ad_name}</h4>
                        <p className={`text-sm ${isDarkMode ? 'text-red-300' : 'text-red-700'}`}>
                          ROAS: {ad.ad_effectiveness?.toFixed(1) || '0.0'}x | ACOS: {ad.acos?.toFixed(1) || '0.0'}%
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-red-300' : 'text-red-700'}`}>
                        Spend: {formatCurrency(ad.ad_cost)}
                      </p>
                      <p className={`text-xs ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>
                        Revenue: {formatCurrency(ad.sales_revenue)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="space-y-4">
          <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Rekomendasi Tindakan</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.map((rec) => (
              <div 
                key={rec.id}
                className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border hover:shadow-xl hover:scale-105 transition-all duration-300 p-4 ${
                  isDarkMode 
                    ? 'bg-gray-800/80 border-gray-700/50'
                    : 'bg-white/80 border-gray-200/50'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    {getRecommendationIcon(rec.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        {rec.title}
                      </h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(rec.priority)}`}>
                        {rec.priority === 'high' ? 'Tinggi' : rec.priority === 'medium' ? 'Sedang' : 'Rendah'}
                      </span>
                    </div>
                    
                    <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {rec.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Summary Stats */}
      <div className={`p-6 rounded-xl shadow-lg border ${
        isDarkMode 
          ? 'bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-700/50' 
          : 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200'
      }`}>
        <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Ringkasan Performa</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className={`text-2xl font-bold ${isDarkMode ? 'text-blue-300' : 'text-blue-600'}`}>
              {formatCurrency(overview.total_spend)}
            </p>
            <p className={`text-sm ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>Total Spend</p>
          </div>
          <div className="text-center">
            <p className={`text-2xl font-bold ${isDarkMode ? 'text-green-300' : 'text-green-600'}`}>
              {formatCurrency(overview.total_revenue)}
            </p>
            <p className={`text-sm ${isDarkMode ? 'text-green-400' : 'text-green-700'}`}>Total Revenue</p>
          </div>
          <div className="text-center">
            <p className={`text-2xl font-bold ${isDarkMode ? 'text-purple-300' : 'text-purple-600'}`}>
              {overview.average_ctr.toFixed(1)}%
            </p>
            <p className={`text-sm ${isDarkMode ? 'text-purple-400' : 'text-purple-700'}`}>Avg CTR</p>
          </div>
          <div className="text-center">
            <p className={`text-2xl font-bold ${isDarkMode ? 'text-orange-300' : 'text-orange-600'}`}>
              {overview.average_acos.toFixed(1)}%
            </p>
            <p className={`text-sm ${isDarkMode ? 'text-orange-400' : 'text-orange-700'}`}>Avg ACOS</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdsAnalysisReal;