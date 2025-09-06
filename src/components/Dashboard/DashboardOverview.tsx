import React from 'react';
import { Package, TrendingUp, AlertTriangle, DollarSign, Target, BarChart3 } from 'lucide-react';
import MetricCard from './MetricCard';
import { StoreMetrics } from '../../types';

interface DashboardOverviewProps {
  metrics: StoreMetrics;
  onNavigate: (tab: string) => void;
  isDarkMode?: boolean;
}

const DashboardOverview: React.FC<DashboardOverviewProps> = ({ metrics, onNavigate, isDarkMode = false }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Dashboard Overview</h2>
        <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Ringkasan performa toko dan rekomendasi optimasi produk Anda
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3 sm:gap-4">
        <div onClick={() => onNavigate('products')} className="cursor-pointer">
          <MetricCard
            title="Total Produk"
            value={metrics.totalProducts}
            icon={Package}
            color="blue"
            subtitle="Produk aktif"
            isDarkMode={isDarkMode}
          />
        </div>

        <div onClick={() => onNavigate('products')} className="cursor-pointer">
          <MetricCard
            title="Produk Sehat"
            value={metrics.healthyProducts}
            icon={Target}
            color="green"
            subtitle={`${((metrics.healthyProducts / metrics.totalProducts) * 100).toFixed(0)}% dari total`}
            isDarkMode={isDarkMode}
          />
        </div>

        <div onClick={() => onNavigate('alerts')} className="cursor-pointer">
          <MetricCard
            title="Perlu Perhatian"
            value={metrics.atRiskProducts + metrics.problematicProducts}
            icon={AlertTriangle}
            color="yellow"
            subtitle="Produk butuh optimasi"
            isDarkMode={isDarkMode}
          />
        </div>

        <div onClick={() => onNavigate('products')} className="cursor-pointer">
          <MetricCard
            title="Skor Rata-rata"
            value={`${metrics.averageScore}/100`}
            icon={BarChart3}
            color="purple"
            subtitle="Skor AI produk"
            isDarkMode={isDarkMode}
          />
        </div>

        <div onClick={() => onNavigate('reports')} className="cursor-pointer">
          <MetricCard
            title="Revenue Bulanan"
            value={formatCurrency(metrics.totalRevenue)}
            icon={DollarSign}
            color="green"
            subtitle="Estimasi pendapatan"
            isDarkMode={isDarkMode}
          />
        </div>

        <div onClick={() => onNavigate('ads')} className="cursor-pointer">
          <MetricCard
            title="ROAS Rata-rata"
            value={`${metrics.averageROAS.toFixed(1)}x`}
            icon={TrendingUp}
            color="blue"
            subtitle="Return on Ad Spend"
            isDarkMode={isDarkMode}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
        <div className={`p-6 rounded-xl shadow-lg border cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-300 ${
          isDarkMode ? 'bg-gray-800/80 border-gray-700/50' : 'bg-white/80 border-gray-200/50'
        } backdrop-blur-sm`} onClick={() => onNavigate('products')}>
          <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Status Produk</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between hover:bg-gradient-to-r hover:from-green-50 hover:to-green-100 p-3 rounded-lg transition-all duration-200">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-gradient-to-r from-green-400 to-green-500 rounded-full shadow-sm"></div>
                <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>Produk Sehat</span>
              </div>
              <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>{metrics.healthyProducts} produk</span>
            </div>
            <div className="flex items-center justify-between hover:bg-gradient-to-r hover:from-yellow-50 hover:to-yellow-100 p-3 rounded-lg transition-all duration-200">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full shadow-sm"></div>
                <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>Perlu Perhatian</span>
              </div>
              <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>{metrics.atRiskProducts} produk</span>
            </div>
            <div className="flex items-center justify-between hover:bg-gradient-to-r hover:from-red-50 hover:to-red-100 p-3 rounded-lg transition-all duration-200">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-gradient-to-r from-red-400 to-red-500 rounded-full shadow-sm"></div>
                <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>Bermasalah</span>
              </div>
              <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>{metrics.problematicProducts} produk</span>
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-xl shadow-lg border cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-300 ${
          isDarkMode ? 'bg-gray-800/80 border-gray-700/50' : 'bg-white/80 border-gray-200/50'
        } backdrop-blur-sm`} onClick={() => onNavigate('recommendations')}>
          <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Aksi Rekomendasi</h3>
          <div className="space-y-3">
            <div className={`flex items-center justify-between p-3 rounded-lg transition-all duration-200 shadow-sm ${
              isDarkMode 
                ? 'bg-gradient-to-r from-red-900/30 to-red-800/30 hover:from-red-900/40 hover:to-red-800/40' 
                : 'bg-gradient-to-r from-red-50 to-red-100 hover:from-red-100 hover:to-red-200'
            }`}>
              <span className={`text-sm font-medium ${isDarkMode ? 'text-red-300' : 'text-red-800'}`}>Optimasi Urgent</span>
              <span className={`text-sm ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>{metrics.problematicProducts} produk</span>
            </div>
            <div className={`flex items-center justify-between p-3 rounded-lg transition-all duration-200 shadow-sm ${
              isDarkMode 
                ? 'bg-gradient-to-r from-yellow-900/30 to-yellow-800/30 hover:from-yellow-900/40 hover:to-yellow-800/40' 
                : 'bg-gradient-to-r from-yellow-50 to-yellow-100 hover:from-yellow-100 hover:to-yellow-200'
            }`}>
              <span className={`text-sm font-medium ${isDarkMode ? 'text-yellow-300' : 'text-yellow-800'}`}>Peningkatan CTR</span>
              <span className={`text-sm ${isDarkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>3 produk</span>
            </div>
            <div className={`flex items-center justify-between p-3 rounded-lg transition-all duration-200 shadow-sm ${
              isDarkMode 
                ? 'bg-gradient-to-r from-primary-900/30 to-primary-800/30 hover:from-primary-900/40 hover:to-primary-800/40' 
                : 'bg-gradient-to-r from-primary-50 to-primary-100 hover:from-primary-100 hover:to-primary-200'
            }`}>
              <span className={`text-sm font-medium ${isDarkMode ? 'text-primary-300' : 'text-blue-800'}`}>Optimasi Harga</span>
              <span className={`text-sm ${isDarkMode ? 'text-primary-400' : 'text-blue-600'}`}>2 produk</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;