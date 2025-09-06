import React from 'react';
import { Alert } from '../../types';
import { AlertTriangle, Package, TrendingDown, Target, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';

interface AlertPanelProps {
  alerts: Alert[];
  onMarkAsRead?: (alertId: string) => void;
  isDarkMode?: boolean;
}

const AlertPanel: React.FC<AlertPanelProps> = ({ alerts, onMarkAsRead, isDarkMode = false }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'stock': return <Package className="w-5 h-5" />;
      case 'performance': return <TrendingDown className="w-5 h-5" />;
      case 'ads': return <Target className="w-5 h-5" />;
      default: return <AlertTriangle className="w-5 h-5" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    if (isDarkMode) {
      switch (severity) {
        case 'high': return 'bg-red-900/20 border-red-700/50';
        case 'medium': return 'bg-yellow-900/20 border-yellow-700/50';
        case 'low': return 'bg-blue-900/20 border-blue-700/50';
        default: return 'bg-gray-800/50 border-gray-600/50';
      }
    } else {
      switch (severity) {
        case 'high': return 'bg-red-50 border-red-200';
        case 'medium': return 'bg-yellow-50 border-yellow-200';
        case 'low': return 'bg-blue-50 border-blue-200';
        default: return 'bg-gray-50 border-gray-200';
      }
    }
  };

  const getIconColor = (severity: string) => {
    if (isDarkMode) {
      switch (severity) {
        case 'high': return 'text-red-400';
        case 'medium': return 'text-yellow-400';
        case 'low': return 'text-blue-400';
        default: return 'text-gray-400';
      }
    } else {
      switch (severity) {
        case 'high': return 'text-red-600';
        case 'medium': return 'text-yellow-600';
        case 'low': return 'text-blue-600';
        default: return 'text-gray-600';
      }
    }
  };

  return (
    <div className="space-y-4">
      {alerts.map((alert) => (
        <div 
          key={alert.id}
          className={`border rounded-lg p-4 ${getSeverityColor(alert.severity)} ${
            !alert.isRead 
              ? isDarkMode 
                ? 'ring-2 ring-offset-2 ring-primary-500/50 ring-offset-gray-900' 
                : 'ring-2 ring-offset-2 ring-primary-200'
              : ''
          }`}
        >
          <div className="flex items-start space-x-3">
            <div className={`flex-shrink-0 ${getIconColor(alert.severity)}`}>
              {getIcon(alert.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{alert.title}</h3>
                {!alert.isRead && (
                  <button
                    onClick={() => onMarkAsRead?.(alert.id)}
                    className={`text-xs font-medium ${
                      isDarkMode 
                        ? 'text-primary-400 hover:text-primary-300' 
                        : 'text-primary-600 hover:text-primary-700'
                    }`}
                  >
                    Tandai dibaca
                  </button>
                )}
              </div>
              
              <p className={`text-sm mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{alert.message}</p>
              
              <div className={`flex items-center text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                <Clock className="w-3 h-3 mr-1" />
                {formatDistanceToNow(alert.createdAt, { addSuffix: true, locale: idLocale })}
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {alerts.length === 0 && (
        <div className={`text-center py-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          <AlertTriangle className={`w-12 h-12 mx-auto mb-4 ${isDarkMode ? 'text-gray-600' : 'text-gray-300'}`} />
          <p>Tidak ada alert saat ini</p>
        </div>
      )}
    </div>
  );
};

export default AlertPanel;