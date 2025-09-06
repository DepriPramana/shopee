import React from 'react';
import { ProductVariant } from '../../types';
import { Star, TrendingUp, TrendingDown, AlertTriangle, Package } from 'lucide-react';

interface ProductVariantTableProps {
  variants: ProductVariant[];
  onVariantClick?: (variant: ProductVariant) => void;
  isDarkMode?: boolean;
}

const ProductVariantTable: React.FC<ProductVariantTableProps> = ({ variants, onVariantClick, isDarkMode = false }) => {
  const getPerformanceStatus = (variant: ProductVariant) => {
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

  if (variants.length === 0) {
    return (
      <div className={`text-center py-12 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p className="text-lg font-medium mb-2">Belum ada data produk variant</p>
        <p className="text-sm">Upload file CSV atau Excel untuk melihat data produk variant</p>
      </div>
    );
  }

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
                Variasi
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                isDarkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>
                Harga
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                isDarkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>
                Stok
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                isDarkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>
                CTR
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                isDarkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>
                ROAS
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                isDarkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>
                Orders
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
            {variants.map((variant) => {
              const status = getPerformanceStatus(variant);
              return (
                <tr
                  key={variant.id}
                  onClick={() => onVariantClick?.(variant)}
                  className={`cursor-pointer transition-colors ${
                    isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className={`text-sm font-medium ${
                        isDarkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {variant.product_name}
                      </div>
                      <div className={`text-sm ${
                        isDarkMode ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        {variant.variant_sku || variant.parent_sku || 'N/A'}
                      </div>
                    </div>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    <div>
                      {variant.variation_1_name && variant.variation_1_value && (
                        <div className="text-xs">
                          <span className="font-medium">{variant.variation_1_name}:</span> {variant.variation_1_value}
                        </div>
                      )}
                      {variant.variation_2_name && variant.variation_2_value && (
                        <div className="text-xs">
                          <span className="font-medium">{variant.variation_2_name}:</span> {variant.variation_2_value}
                        </div>
                      )}
                      {!variant.variation_1_name && !variant.variation_2_name && (
                        <span className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>-</span>
                      )}
                    </div>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {formatCurrency(variant.price)}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {formatNumber(variant.stock)}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {formatPercentage(variant.ctr)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`text-sm font-medium ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {variant.roas ? variant.roas.toFixed(2) : '0.00'}
                    </div>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {formatNumber(variant.orders)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      getStatusColor(status)
                    }`}>
                      {getStatusIcon(status)}
                      <span className="ml-1 capitalize">
                        {status === 'healthy' ? 'Sehat' : status === 'at-risk' ? 'Perhatian' : 'Bermasalah'}
                      </span>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {/* Mobile Card View */}
      <div className="lg:hidden space-y-3 p-2 sm:p-4">
        {variants.map((variant) => {
          const status = getPerformanceStatus(variant);
          return (
            <div
              key={variant.id}
              onClick={() => onVariantClick?.(variant)}
              className={`p-3 sm:p-4 rounded-lg border cursor-pointer hover:shadow-md transition-all duration-200 ${
                isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className={`font-medium text-sm ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {variant.product_name}
                  </h3>
                  <p className={`text-xs mt-1 ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    {variant.variant_sku || variant.parent_sku || 'N/A'}
                  </p>
                  {(variant.variation_1_name || variant.variation_2_name) && (
                    <div className={`text-xs mt-1 ${
                      isDarkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {variant.variation_1_name && variant.variation_1_value && (
                        <span>{variant.variation_1_name}: {variant.variation_1_value}</span>
                      )}
                      {variant.variation_2_name && variant.variation_2_value && (
                        <span className="ml-2">{variant.variation_2_name}: {variant.variation_2_value}</span>
                      )}
                    </div>
                  )}
                </div>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  getStatusColor(status)
                }`}>
                  {getStatusIcon(status)}
                  <span className="ml-1 capitalize">
                    {status === 'healthy' ? 'Sehat' : status === 'at-risk' ? 'Perhatian' : 'Bermasalah'}
                  </span>
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className={`block font-medium ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    Harga
                  </span>
                  <span className={`text-sm font-bold ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {formatCurrency(variant.price)}
                  </span>
                </div>
                <div>
                  <span className={`block font-medium ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    Stok
                  </span>
                  <span className={`text-sm font-bold ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {formatNumber(variant.stock)}
                  </span>
                </div>
                <div>
                  <span className={`block font-medium ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    CTR
                  </span>
                  <span className={`text-sm font-bold ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {formatPercentage(variant.ctr)}
                  </span>
                </div>
                <div>
                  <span className={`block font-medium ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    ROAS
                  </span>
                  <span className={`text-sm font-bold ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {variant.roas ? variant.roas.toFixed(2) : '0.00'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductVariantTable;