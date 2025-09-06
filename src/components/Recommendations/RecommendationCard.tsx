import React from 'react';
import { Recommendation } from '../../types';
import { TrendingUp, AlertTriangle, Info, DollarSign, Package, Target } from 'lucide-react';

interface RecommendationCardProps {
  recommendation: Recommendation;
  productName: string;
  isDarkMode?: boolean;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation, productName, isDarkMode = false }) => {
  const getIcon = () => {
    switch (recommendation.type) {
      case 'price': return <DollarSign className="w-5 h-5" />;
      case 'title': return <Target className="w-5 h-5" />;
      case 'description': return <Info className="w-5 h-5" />;
      case 'ads': return <TrendingUp className="w-5 h-5" />;
      case 'stock': return <Package className="w-5 h-5" />;
      default: return <AlertTriangle className="w-5 h-5" />;
    }
  };

  const getPriorityColor = () => {
    if (isDarkMode) {
      switch (recommendation.priority) {
        case 'high': return 'bg-red-900/20 border-red-700/50 text-red-300';
        case 'medium': return 'bg-yellow-900/20 border-yellow-700/50 text-yellow-300';
        case 'low': return 'bg-green-900/20 border-green-700/50 text-green-300';
        default: return 'bg-gray-800/50 border-gray-600/50 text-gray-300';
      }
    } else {
      switch (recommendation.priority) {
        case 'high': return 'bg-red-50 border-red-200 text-red-800';
        case 'medium': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
        case 'low': return 'bg-green-50 border-green-200 text-green-800';
        default: return 'bg-gray-50 border-gray-200 text-gray-800';
      }
    }
  };

  const getIconColor = () => {
    if (isDarkMode) {
      switch (recommendation.priority) {
        case 'high': return 'text-red-400';
        case 'medium': return 'text-yellow-400';
        case 'low': return 'text-green-400';
        default: return 'text-gray-400';
      }
    } else {
      switch (recommendation.priority) {
        case 'high': return 'text-red-600';
        case 'medium': return 'text-yellow-600';
        case 'low': return 'text-green-600';
        default: return 'text-gray-600';
      }
    }
  };

  return (
    <div className={`border rounded-lg p-4 hover:shadow-md transition-shadow ${getPriorityColor()}`}>
      <div className="flex items-start space-x-3">
        <div className={`flex-shrink-0 ${getIconColor()}`}>
          {getIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{recommendation.title}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              recommendation.priority === 'high' 
                ? isDarkMode ? 'bg-red-900/30 text-red-300' : 'bg-red-100 text-red-800'
                : recommendation.priority === 'medium' 
                  ? isDarkMode ? 'bg-yellow-900/30 text-yellow-300' : 'bg-yellow-100 text-yellow-800'
                  : isDarkMode ? 'bg-green-900/30 text-green-300' : 'bg-green-100 text-green-800'
            }`}>
              {recommendation.priority === 'high' ? 'Tinggi' : 
               recommendation.priority === 'medium' ? 'Sedang' : 'Rendah'}
            </span>
          </div>
          
          <p className={`text-sm mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{productName}</p>
          
          <p className={`text-sm mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{recommendation.description}</p>
          
          <div className={`flex items-center justify-between text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            <span>{recommendation.impact}</span>
            <span className="font-medium text-green-600">+{recommendation.estimatedImpact}% potensi</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationCard;