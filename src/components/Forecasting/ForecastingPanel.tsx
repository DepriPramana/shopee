import React from 'react';
import { Forecast } from '../../types';
import { TrendingUp, TrendingDown, Minus, Package, DollarSign, Calendar } from 'lucide-react';

interface ForecastingPanelProps {
  forecasts: Forecast[];
  isDarkMode?: boolean;
}

const ForecastingPanel: React.FC<ForecastingPanelProps> = ({ forecasts, isDarkMode = false }) => {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-5 h-5 text-green-600" />;
      case 'down': return <TrendingDown className="w-5 h-5 text-red-600" />;
      default: return <Minus className="w-5 h-5 text-gray-600" />;
    }
  };

  const getTrendColor = (trend: string) => {
    if (isDarkMode) {
      switch (trend) {
        case 'up': return 'bg-green-900/20 border-green-700/50';
        case 'down': return 'bg-red-900/20 border-red-700/50';
        default: return 'bg-gray-800/50 border-gray-600/50';
      }
    } else {
      switch (trend) {
        case 'up': return 'bg-green-50 border-green-200';
        case 'down': return 'bg-red-50 border-red-200';
        default: return 'bg-gray-50 border-gray-200';
      }
    }
  };

  const getTypeIcon = (type: string) => {
    return type === 'sales' ? <DollarSign className="w-4 h-4" /> : <Package className="w-4 h-4" />;
  };

  const formatValue = (value: number, type: string) => {
    if (type === 'sales') {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(value * 50000); // Assuming value is in units, convert to currency
    }
    return `${value} unit`;
  };

  const getPeriodText = (period: string) => {
    switch (period) {
      case '7d': return '7 hari';
      case '30d': return '30 hari';
      case '90d': return '90 hari';
      default: return period;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Forecasting & Simulasi</h2>
        <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Prediksi sales dan stok berdasarkan tren data historis
        </p>
      </div>

      {/* Simulation Tool */}
      <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 ${
        isDarkMode 
          ? 'bg-gray-800/80 border-gray-700/50' 
          : 'bg-white/80 border-gray-200/50'
      }`}>
        <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Simulasi Budget Iklan</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-blue-900/20 border-blue-700/50' 
              : 'bg-blue-50 border-blue-200'
          }`}>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-800'}`}>
              Naikkan Budget
            </label>
            <select className={`w-full p-2 border rounded-md text-sm ${
              isDarkMode 
                ? 'bg-gray-700 border-blue-600 text-white' 
                : 'border-blue-300 bg-white text-gray-900'
            }`}>
              <option value="10">+10%</option>
              <option value="25">+25%</option>
              <option value="50">+50%</option>
              <option value="100">+100%</option>
            </select>
          </div>
          <div className={`p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-green-900/20 border-green-700/50' 
              : 'bg-green-50 border-green-200'
          }`}>
            <p className={`text-sm font-medium mb-2 ${isDarkMode ? 'text-green-300' : 'text-green-800'}`}>Estimasi Sales</p>
            <p className={`text-2xl font-bold ${isDarkMode ? 'text-green-100' : 'text-green-900'}`}>+15%</p>
            <p className={`text-xs ${isDarkMode ? 'text-green-200' : 'text-green-700'}`}>Rp 8.5M tambahan</p>
          </div>
          <div className={`p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-purple-900/20 border-purple-700/50' 
              : 'bg-purple-50 border-purple-200'
          }`}>
            <p className={`text-sm font-medium mb-2 ${isDarkMode ? 'text-purple-300' : 'text-purple-800'}`}>Estimasi ROAS</p>
            <p className={`text-2xl font-bold ${isDarkMode ? 'text-purple-100' : 'text-purple-900'}`}>2.8x</p>
            <p className={`text-xs ${isDarkMode ? 'text-purple-200' : 'text-purple-700'}`}>Confidence: 82%</p>
          </div>
        </div>
      </div>

      {/* Forecasts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {forecasts.map((forecast) => (
          <div 
            key={forecast.id}
            className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 ${getTrendColor(forecast.trend)}`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                {getTypeIcon(forecast.type)}
                <h3 className={`text-lg font-semibold capitalize ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Prediksi {forecast.type === 'sales' ? 'Penjualan' : 'Stok'}
                </h3>
              </div>
              {getTrendIcon(forecast.trend)}
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Nilai Saat Ini</span>
                <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatValue(forecast.currentValue, forecast.type)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Prediksi {getPeriodText(forecast.period)}</span>
                <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatValue(forecast.predictedValue, forecast.type)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Perubahan</span>
                <span className={`font-medium ${
                  forecast.trend === 'up' ? 'text-green-600' : 
                  forecast.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {forecast.trend === 'up' ? '+' : forecast.trend === 'down' ? '-' : ''}
                  {Math.abs(((forecast.predictedValue - forecast.currentValue) / forecast.currentValue) * 100).toFixed(1)}%
                </span>
              </div>

              <div className={`pt-2 border-t ${isDarkMode ? 'border-gray-600' : 'border-gray-200'}`}>
                <div className="flex items-center justify-between text-sm">
                  <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>Confidence Level</span>
                  <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{(forecast.confidence * 100).toFixed(0)}%</span>
                </div>
                <div className={`mt-2 w-full rounded-full h-2 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                  <div 
                    className={`h-2 rounded-full ${isDarkMode ? 'bg-blue-500' : 'bg-blue-600'}`}
                    style={{ width: `${forecast.confidence * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {forecast.type === 'stock' && forecast.trend === 'down' && (
              <div className={`mt-4 p-3 border rounded-lg ${
                isDarkMode 
                  ? 'bg-red-900/20 border-red-700/50' 
                  : 'bg-red-100 border-red-200'
              }`}>
                <p className={`text-sm font-medium ${isDarkMode ? 'text-red-300' : 'text-red-800'}`}>
                  ⚠️ Restock diperlukan dalam {Math.ceil(forecast.predictedValue / (forecast.currentValue / 7))} hari
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Trend Analysis */}
      <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 ${
        isDarkMode 
          ? 'bg-gray-800/80 border-gray-700/50' 
          : 'bg-white/80 border-gray-200/50'
      }`}>
        <h3 className={`text-lg font-semibold mb-4 flex items-center ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          <Calendar className={`w-5 h-5 mr-2 ${isDarkMode ? 'text-primary-400' : 'text-blue-600'}`} />
          Analisis Tren
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`text-center p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-green-900/20 border-green-700/50' 
              : 'bg-green-50 border-green-200'
          }`}>
            <TrendingUp className={`w-8 h-8 mx-auto mb-2 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} />
            <p className={`text-sm font-medium ${isDarkMode ? 'text-green-300' : 'text-green-800'}`}>Produk Trending Up</p>
            <p className={`text-2xl font-bold ${isDarkMode ? 'text-green-100' : 'text-green-900'}`}>3</p>
          </div>
          
          <div className={`text-center p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-red-900/20 border-red-700/50' 
              : 'bg-red-50 border-red-200'
          }`}>
            <TrendingDown className={`w-8 h-8 mx-auto mb-2 ${isDarkMode ? 'text-red-400' : 'text-red-600'}`} />
            <p className={`text-sm font-medium ${isDarkMode ? 'text-red-300' : 'text-red-800'}`}>Produk Trending Down</p>
            <p className={`text-2xl font-bold ${isDarkMode ? 'text-red-100' : 'text-red-900'}`}>1</p>
          </div>
          
          <div className={`text-center p-4 rounded-lg border ${
            isDarkMode 
              ? 'bg-gray-700/50 border-gray-600/50' 
              : 'bg-gray-50 border-gray-200'
          }`}>
            <Minus className={`w-8 h-8 mx-auto mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
            <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}`}>Produk Stabil</p>
            <p className={`text-2xl font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>1</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForecastingPanel;