import React from 'react';
import { ShopMetrics, AdsMetrics } from '../../types';
import { Store, Users, ShoppingCart, MessageCircle, Target, TrendingUp } from 'lucide-react';

interface ShopPerformanceProps {
  shopMetrics: ShopMetrics;
  adsMetrics: AdsMetrics;
  isDarkMode?: boolean;
}

const ShopPerformance: React.FC<ShopPerformanceProps> = ({ shopMetrics, adsMetrics, isDarkMode = false }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('id-ID').format(num);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Performa Toko & Iklan</h2>
        <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Ringkasan lengkap performa toko dan analisis iklan Shopee
        </p>
      </div>

      {/* Shop Overview */}
      <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 ${
        isDarkMode 
          ? 'bg-gray-800/80 border-gray-700/50' 
          : 'bg-white/80 border-gray-200/50'
      }`}>
        <h3 className={`text-lg font-semibold mb-4 flex items-center ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          <Store className="w-5 h-5 mr-2 text-blue-600" />
          Ringkasan Toko
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className={`p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-gradient-to-r from-green-900/20 to-emerald-900/20 border-green-700/50' 
              : 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${isDarkMode ? 'text-green-300' : 'text-green-800'}`}>Sales Organik</p>
                <p className={`text-2xl font-bold ${isDarkMode ? 'text-green-100' : 'text-green-900'}`}>{formatCurrency(shopMetrics.organicSales)}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className={`p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-gradient-to-r from-blue-900/20 to-cyan-900/20 border-blue-700/50' 
              : 'bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${isDarkMode ? 'text-blue-300' : 'text-blue-800'}`}>Sales Iklan</p>
                <p className={`text-2xl font-bold ${isDarkMode ? 'text-blue-100' : 'text-blue-900'}`}>{formatCurrency(shopMetrics.adsSales)}</p>
              </div>
              <Target className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className={`p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-gradient-to-r from-purple-900/20 to-violet-900/20 border-purple-700/50' 
              : 'bg-gradient-to-r from-purple-50 to-violet-50 border-purple-200'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${isDarkMode ? 'text-purple-300' : 'text-purple-800'}`}>Total Pengunjung</p>
                <p className={`text-2xl font-bold ${isDarkMode ? 'text-purple-100' : 'text-purple-900'}`}>{formatNumber(shopMetrics.totalVisitors)}</p>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </div>

          <div className={`p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-gradient-to-r from-orange-900/20 to-red-900/20 border-orange-700/50' 
              : 'bg-gradient-to-r from-orange-50 to-red-50 border-orange-200'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${isDarkMode ? 'text-orange-300' : 'text-orange-800'}`}>Total Order</p>
                <p className={`text-2xl font-bold ${isDarkMode ? 'text-orange-100' : 'text-orange-900'}`}>{formatNumber(shopMetrics.totalOrders)}</p>
              </div>
              <ShoppingCart className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className={`text-center p-4 rounded-lg ${
            isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
          }`}>
            <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Conversion Rate Toko</p>
            <p className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{shopMetrics.shopCVR}%</p>
          </div>
          <div className={`text-center p-4 rounded-lg ${
            isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
          }`}>
            <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Waktu Respon Chat</p>
            <p className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{shopMetrics.chatResponseTime} menit</p>
          </div>
          <div className={`text-center p-4 rounded-lg ${
            isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
          }`}>
            <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Repeat Buyer</p>
            <p className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{(shopMetrics.repeatBuyerRatio * 100).toFixed(1)}%</p>
          </div>
        </div>
      </div>

      {/* Ads Overview */}
      <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 ${
        isDarkMode 
          ? 'bg-gray-800/80 border-gray-700/50' 
          : 'bg-white/80 border-gray-200/50'
      }`}>
        <h3 className={`text-lg font-semibold mb-4 flex items-center ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          <Target className="w-5 h-5 mr-2 text-blue-600" />
          Overview Iklan
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className={`text-center p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-blue-900/20 border-blue-700/50' 
              : 'bg-blue-50 border-blue-200'
          }`}>
            <p className={`text-sm ${isDarkMode ? 'text-blue-300' : 'text-blue-800'}`}>Total Spend</p>
            <p className={`text-xl font-bold ${isDarkMode ? 'text-blue-100' : 'text-blue-900'}`}>{formatCurrency(adsMetrics.totalSpend)}</p>
          </div>
          <div className={`text-center p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-green-900/20 border-green-700/50' 
              : 'bg-green-50 border-green-200'
          }`}>
            <p className={`text-sm ${isDarkMode ? 'text-green-300' : 'text-green-800'}`}>Revenue Iklan</p>
            <p className={`text-xl font-bold ${isDarkMode ? 'text-green-100' : 'text-green-900'}`}>{formatCurrency(adsMetrics.totalRevenue)}</p>
          </div>
          <div className={`text-center p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-purple-900/20 border-purple-700/50' 
              : 'bg-purple-50 border-purple-200'
          }`}>
            <p className={`text-sm ${isDarkMode ? 'text-purple-300' : 'text-purple-800'}`}>Avg ROAS</p>
            <p className={`text-xl font-bold ${isDarkMode ? 'text-purple-100' : 'text-purple-900'}`}>{adsMetrics.avgROAS.toFixed(1)}x</p>
          </div>
          <div className={`text-center p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-secondary-900/20 border-secondary-700/50' 
              : 'bg-secondary-50 border-secondary-200'
          }`}>
            <p className={`text-sm ${isDarkMode ? 'text-secondary-300' : 'text-secondary-800'}`}>Avg ACOS</p>
            <p className={`text-xl font-bold ${isDarkMode ? 'text-secondary-100' : 'text-secondary-900'}`}>{adsMetrics.avgACOS}%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className={`font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Performa Iklan</h4>
            <div className="space-y-3">
              <div className={`flex justify-between items-center p-3 rounded-lg ${
                isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
              }`}>
                <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Click Through Rate</span>
                <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{(adsMetrics.avgCTR * 100).toFixed(2)}%</span>
              </div>
              <div className={`flex justify-between items-center p-3 rounded-lg ${
                isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
              }`}>
                <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Conversion Rate</span>
                <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{(adsMetrics.avgCVR * 100).toFixed(2)}%</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className={`font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Distribusi Iklan</h4>
            <div className="space-y-3">
              <div className={`flex justify-between items-center p-3 rounded-lg ${
                isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
              }`}>
                <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Product Ads</span>
                <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{adsMetrics.productAds} kampanye</span>
              </div>
              <div className={`flex justify-between items-center p-3 rounded-lg ${
                isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
              }`}>
                <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Auto Ads</span>
                <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{adsMetrics.autoAds} kampanye</span>
              </div>
              <div className={`flex justify-between items-center p-3 rounded-lg ${
                isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
              }`}>
                <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Similar Ads</span>
                <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{adsMetrics.similarAds} kampanye</span>
              </div>
              <div className={`flex justify-between items-center p-3 rounded-lg ${
                isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
              }`}>
                <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Shop Ads</span>
                <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{adsMetrics.shopAds} kampanye</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPerformance;