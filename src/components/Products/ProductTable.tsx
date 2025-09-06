import React from 'react';
import { Product } from '../../types';
import { Star, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';

interface ProductTableProps {
  products: Product[];
  onProductClick?: (product: Product) => void;
  isDarkMode?: boolean;
}

const ProductTable: React.FC<ProductTableProps> = ({ products, onProductClick, isDarkMode = false }) => {
  const getStatusColor = (status: string) => {
    if (isDarkMode) {
      switch (status) {
        case 'healthy': return 'bg-green-900/30 text-green-300';
        case 'at-risk': return 'bg-yellow-900/30 text-yellow-300';
        case 'problematic': return 'bg-red-900/30 text-red-300';
        default: return 'bg-gray-700/30 text-gray-300';
      }
    } else {
      switch (status) {
        case 'healthy': return 'bg-green-100 text-green-800';
        case 'at-risk': return 'bg-yellow-100 text-yellow-800';
        case 'problematic': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return <TrendingUp className="w-4 h-4" />;
      case 'at-risk': return <AlertTriangle className="w-4 h-4" />;
      case 'problematic': return <TrendingDown className="w-4 h-4" />;
      default: return null;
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

  return (
    <div className={`shadow-sm rounded-lg overflow-hidden border ${
      isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className={isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}>
            <tr>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                isDarkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>
                Produk
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                isDarkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>
                Harga
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                isDarkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>
                Skor AI
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                isDarkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>
                CTR
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                isDarkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>
                Conversion
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                isDarkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>
                Rating
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                isDarkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>
                ROAS
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                isDarkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>
                Status
              </th>
            </tr>
          </thead>
          <tbody className={`divide-y ${
            isDarkMode ? 'bg-gray-800 divide-gray-700' : 'bg-white divide-gray-200'
          }`}>
            {products.map((product) => (
              <tr 
                key={product.id}
                onClick={() => onProductClick?.(product)}
                className={`cursor-pointer transition-colors ${
                  isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                }`}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{product.name}</div>
                    <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{product.sku}</div>
                  </div>
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatCurrency(product.price)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{product.score}</div>
                    <div className="ml-2 w-16 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          product.score >= 75 ? 'bg-green-500' : 
                          product.score >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${product.score}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {(product.ctr * 100).toFixed(2)}%
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {(product.conversionRate * 100).toFixed(2)}%
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span className={`text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{product.rating.toFixed(1)}</span>
                    <span className={`text-sm ml-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>({product.reviewCount})</span>
                  </div>
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {product.roas.toFixed(1)}x
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}>
                    {getStatusIcon(product.status)}
                    <span className="ml-1 capitalize">{product.status === 'healthy' ? 'Sehat' : product.status === 'at-risk' ? 'Perhatian' : 'Bermasalah'}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Mobile Card View */}
      <div className="lg:hidden space-y-3 p-2 sm:p-4">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => onProductClick?.(product)}
            className={`p-3 sm:p-4 rounded-lg border cursor-pointer hover:shadow-md transition-all duration-200 ${
              isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className={`font-medium text-sm ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>{product.name}</h3>
                <p className={`text-xs mt-1 ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>{formatCurrency(product.price)}</p>
              </div>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}>
                {getStatusIcon(product.status)}
                <span className="ml-1 capitalize">{product.status === 'healthy' ? 'Sehat' : product.status === 'at-risk' ? 'Perhatian' : 'Bermasalah'}</span>
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className={`block font-medium ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>Skor AI</span>
                <span className={`text-lg font-bold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>{product.aiScore}/100</span>
              </div>
              <div>
                <span className={`block font-medium ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>CTR</span>
                <span className={`text-lg font-bold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>{product.ctr}%</span>
              </div>
              <div>
                <span className={`block font-medium ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>Conversion</span>
                <span className={`text-lg font-bold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>{product.conversionRate}%</span>
              </div>
              <div>
                <span className={`block font-medium ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>ROAS</span>
                <span className={`text-lg font-bold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>{product.roas.toFixed(1)}x</span>
              </div>
            </div>
            
            <div className="mt-3 flex items-center">
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className={`ml-1 text-sm font-medium ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>{product.rating}</span>
                <span className={`ml-1 text-xs ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>({product.reviews} reviews)</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductTable;