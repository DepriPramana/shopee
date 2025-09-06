import React from 'react';
import { CustomerInsight } from '../../types';
import { Users, Heart, ShoppingCart, Star, MessageSquare, TrendingUp } from 'lucide-react';

interface CustomerInsightsProps {
  insights: CustomerInsight;
  isDarkMode?: boolean;
}

const CustomerInsights: React.FC<CustomerInsightsProps> = ({ insights, isDarkMode = false }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getSentimentColor = (type: string) => {
    switch (type) {
      case 'positive': return 'bg-green-500';
      case 'negative': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Customer & Market Insights</h2>
        <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Analisis mendalam tentang perilaku customer dan performa produk
        </p>
      </div>

      {/* Customer Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 ${
          isDarkMode 
            ? 'bg-gray-800/80 border-gray-700/50' 
            : 'bg-white/80 border-gray-200/50'
        }`}>
          <div className="flex items-center">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${
              isDarkMode 
                ? 'bg-gradient-to-br from-primary-900/40 to-primary-800/40 text-primary-300 border-primary-700/50'
                : 'bg-gradient-to-br from-primary-50 to-primary-100 text-primary-600 border-primary-200'
            }`}>
              <Users className="w-6 h-6" />
            </div>
            <div className="ml-4">
              <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Total Customer</p>
              <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{insights.totalCustomers.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 ${
          isDarkMode 
            ? 'bg-gray-800/80 border-gray-700/50' 
            : 'bg-white/80 border-gray-200/50'
        }`}>
          <div className="flex items-center">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${
              isDarkMode 
                ? 'bg-gradient-to-br from-accent-900/40 to-accent-800/40 text-accent-300 border-accent-700/50'
                : 'bg-gradient-to-br from-accent-50 to-accent-100 text-accent-600 border-accent-200'
            }`}>
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="ml-4">
              <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Repeat Buyers</p>
              <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{insights.repeatBuyers}</p>
              <p className={`text-xs ${isDarkMode ? 'text-accent-400' : 'text-green-600'}`}>
                {((insights.repeatBuyers / insights.totalCustomers) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>

        <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 ${
          isDarkMode 
            ? 'bg-gray-800/80 border-gray-700/50' 
            : 'bg-white/80 border-gray-200/50'
        }`}>
          <div className="flex items-center">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${
              isDarkMode 
                ? 'bg-gradient-to-br from-secondary-900/40 to-secondary-800/40 text-secondary-300 border-secondary-700/50'
                : 'bg-gradient-to-br from-secondary-50 to-secondary-100 text-secondary-600 border-secondary-200'
            }`}>
              <ShoppingCart className="w-6 h-6" />
            </div>
            <div className="ml-4">
              <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Avg Order Value</p>
              <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{formatCurrency(insights.avgOrderValue)}</p>
            </div>
          </div>
        </div>

        <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 ${
          isDarkMode 
            ? 'bg-gray-800/80 border-gray-700/50' 
            : 'bg-white/80 border-gray-200/50'
        }`}>
          <div className="flex items-center">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${
              isDarkMode 
                ? 'bg-gradient-to-br from-orange-900/40 to-orange-800/40 text-orange-300 border-orange-700/50'
                : 'bg-gradient-to-br from-orange-50 to-orange-100 text-orange-600 border-orange-200'
            }`}>
              <Star className="w-6 h-6" />
            </div>
            <div className="ml-4">
              <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Review Positif</p>
              <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{insights.reviewSentiment.positive}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Review Sentiment Analysis */}
      <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 ${
        isDarkMode 
          ? 'bg-gray-800/80 border-gray-700/50' 
          : 'bg-white/80 border-gray-200/50'
      }`}>
        <h3 className={`text-lg font-semibold mb-4 flex items-center ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          <MessageSquare className={`w-5 h-5 mr-2 ${isDarkMode ? 'text-primary-400' : 'text-blue-600'}`} />
          Analisis Sentimen Review
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Sentimen Review</span>
            <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total 100%</span>
          </div>
          
          <div className={`w-full rounded-full h-4 overflow-hidden ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
            <div className="h-full flex">
              <div 
                className="bg-green-500 h-full" 
                style={{ width: `${insights.reviewSentiment.positive}%` }}
              />
              <div 
                className={`h-full ${isDarkMode ? 'bg-gray-600' : 'bg-gray-500'}`}
                style={{ width: `${insights.reviewSentiment.neutral}%` }}
              />
              <div 
                className="bg-red-500 h-full" 
                style={{ width: `${insights.reviewSentiment.negative}%` }}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="flex items-center justify-center mb-1">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2" />
                <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Positif</span>
              </div>
              <p className={`text-lg font-bold ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>{insights.reviewSentiment.positive}%</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-1">
                <div className={`w-3 h-3 rounded-full mr-2 ${isDarkMode ? 'bg-gray-600' : 'bg-gray-500'}`} />
                <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Netral</span>
              </div>
              <p className={`text-lg font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{insights.reviewSentiment.neutral}%</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-1">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2" />
                <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Negatif</span>
              </div>
              <p className={`text-lg font-bold ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>{insights.reviewSentiment.negative}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Products & Favorites */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 ${
          isDarkMode 
            ? 'bg-gray-800/80 border-gray-700/50' 
            : 'bg-white/80 border-gray-200/50'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Produk Terlaris</h3>
          <div className="space-y-3">
            {insights.topProducts.map((product, index) => (
              <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${
                isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
              }`}>
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isDarkMode 
                      ? 'bg-primary-900/40 text-primary-300' 
                      : 'bg-blue-100 text-blue-600'
                  }`}>
                    <span className="text-sm font-bold">#{index + 1}</span>
                  </div>
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{product}</span>
                </div>
                <TrendingUp className={`w-4 h-4 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} />
              </div>
            ))}
          </div>
        </div>

        <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 ${
          isDarkMode 
            ? 'bg-gray-800/80 border-gray-700/50' 
            : 'bg-white/80 border-gray-200/50'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Produk Favorit & Keranjang</h3>
          <div className="space-y-3">
            {insights.favoriteProducts.map((product) => (
              <div key={product.productId} className={`p-3 rounded-lg ${
                isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{product.name}</span>
                </div>
                <div className={`flex items-center space-x-4 text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <div className="flex items-center">
                    <Heart className={`w-3 h-3 mr-1 ${isDarkMode ? 'text-red-400' : 'text-red-500'}`} />
                    <span>{product.favoriteCount} favorit</span>
                  </div>
                  <div className="flex items-center">
                    <ShoppingCart className={`w-3 h-3 mr-1 ${isDarkMode ? 'text-blue-400' : 'text-blue-500'}`} />
                    <span>{product.cartCount} keranjang</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Engagement Recommendations */}
      <div className={`p-6 rounded-xl shadow-lg border ${
        isDarkMode 
          ? 'bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-700/50' 
          : 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200'
      }`}>
        <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Rekomendasi Engagement</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-gray-800/50 border-blue-600/50' 
              : 'bg-white border-blue-200'
          }`}>
            <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-900'}`}>Campaign Review Bintang 5</h4>
            <p className={`text-sm mb-3 ${isDarkMode ? 'text-blue-200' : 'text-blue-800'}`}>
              Follow-up otomatis untuk customer yang memberikan rating tinggi
            </p>
            <button className={`w-full text-white text-sm font-medium py-2 px-4 rounded-md transition-colors ${
              isDarkMode 
                ? 'bg-blue-700 hover:bg-blue-600' 
                : 'bg-blue-600 hover:bg-blue-700'
            }`}>
              Setup Campaign
            </button>
          </div>
          
          <div className={`p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-gray-800/50 border-purple-600/50' 
              : 'bg-white border-purple-200'
          }`}>
            <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-purple-300' : 'text-purple-900'}`}>Reminder Live Shopee</h4>
            <p className={`text-sm mb-3 ${isDarkMode ? 'text-purple-200' : 'text-purple-800'}`}>
              Notifikasi otomatis untuk jadwal live streaming
            </p>
            <button className="w-full bg-gradient-to-r from-secondary-600 to-primary-600 hover:from-secondary-700 hover:to-primary-700 text-white text-sm font-medium py-2 px-4 rounded-md transition-colors">
              Atur Reminder
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerInsights;