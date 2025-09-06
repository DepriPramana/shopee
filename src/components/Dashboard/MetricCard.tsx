import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
  isDarkMode?: boolean;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color = 'blue',
  isDarkMode = false
}) => {
  const colorClasses = {
    blue: isDarkMode 
      ? 'bg-gradient-to-br from-primary-900/40 to-primary-800/40 text-primary-300 border-primary-700/50'
      : 'bg-gradient-to-br from-primary-50 to-primary-100 text-primary-600 border-primary-200',
    green: isDarkMode
      ? 'bg-gradient-to-br from-accent-900/40 to-accent-800/40 text-accent-300 border-accent-700/50'
      : 'bg-gradient-to-br from-accent-50 to-accent-100 text-accent-600 border-accent-200',
    yellow: isDarkMode
      ? 'bg-yellow-900/40 text-yellow-300 border-yellow-700/50'
      : 'bg-yellow-50 text-yellow-600 border-yellow-100',
    red: isDarkMode
      ? 'bg-red-900/40 text-red-300 border-red-700/50'
      : 'bg-red-50 text-red-600 border-red-100',
    purple: isDarkMode
      ? 'bg-gradient-to-br from-secondary-900/40 to-secondary-800/40 text-secondary-300 border-secondary-700/50'
      : 'bg-gradient-to-br from-secondary-50 to-secondary-100 text-secondary-600 border-secondary-200'
  };

  return (
    <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border hover:shadow-xl hover:scale-105 transition-all duration-300 ${
      isDarkMode 
        ? 'bg-gray-800/80 border-gray-700/50' 
        : 'bg-white/80 border-gray-200/50'
    }`}>
      <div className="p-3 sm:p-4">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shadow-sm ${colorClasses[color]}`}>
              <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
          </div>
          <div className="ml-3 sm:ml-5 w-0 flex-1">
            <dl>
              <dt className={`text-xs sm:text-sm font-medium truncate ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>{title}</dt>
              <dd className="flex items-baseline">
                <div className={`text-xl sm:text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{value}</div>
                {trend && (
                  <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                    trend.isPositive ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <span>{trend.isPositive ? '+' : ''}{trend.value}%</span>
                  </div>
                )}
              </dd>
              {subtitle && (
                <dd className={`text-xs sm:text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{subtitle}</dd>
              )}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricCard;