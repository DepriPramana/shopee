import React, { useState } from 'react';
import { Notification } from '../../types';
import { Bell, X, Check, Info, AlertTriangle, CheckCircle, XCircle, Filter } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface NotificationCenterProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onDismiss: (id: string) => void;
  isDarkMode?: boolean;
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onDismiss,
  isDarkMode = false
}) => {
  const [filter, setFilter] = useState<'all' | 'unread' | 'info' | 'warning' | 'error' | 'success'>('all');

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'info': return <Info className="w-5 h-5 text-blue-600" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'error': return <XCircle className="w-5 h-5 text-red-600" />;
      case 'success': return <CheckCircle className="w-5 h-5 text-green-600" />;
      default: return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const getBackgroundColor = (type: Notification['type']) => {
    if (isDarkMode) {
      switch (type) {
        case 'info': return 'bg-blue-900/20 border-blue-700/50';
        case 'warning': return 'bg-yellow-900/20 border-yellow-700/50';
        case 'error': return 'bg-red-900/20 border-red-700/50';
        case 'success': return 'bg-green-900/20 border-green-700/50';
        default: return 'bg-gray-800/50 border-gray-600/50';
      }
    } else {
      switch (type) {
        case 'info': return 'bg-blue-50 border-blue-200';
        case 'warning': return 'bg-yellow-50 border-yellow-200';
        case 'error': return 'bg-red-50 border-red-200';
        case 'success': return 'bg-green-50 border-green-200';
        default: return 'bg-gray-50 border-gray-200';
      }
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.isRead;
    return notification.type === filter;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Pusat Notifikasi</h2>
          <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            {unreadCount > 0 ? `${unreadCount} notifikasi belum dibaca` : 'Semua notifikasi sudah dibaca'}
          </p>
        </div>
        
        {unreadCount > 0 && (
          <button
            onClick={onMarkAllAsRead}
            className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors ${
              isDarkMode
                ? 'text-primary-300 bg-primary-900/30 hover:bg-primary-900/50 focus:ring-primary-500 focus:ring-offset-gray-900'
                : 'text-primary-700 bg-primary-100 hover:bg-primary-200 focus:ring-primary-500'
            }`}
          >
            <Check className="w-4 h-4 mr-2" />
            Tandai Semua Dibaca
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className={`border rounded-lg p-1 ${
        isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <div className="flex space-x-1">
          {([
            { id: 'all' as const, name: 'Semua', count: notifications.length },
            { id: 'unread' as const, name: 'Belum Dibaca', count: unreadCount },
            { id: 'info' as const, name: 'Info', count: notifications.filter(n => n.type === 'info').length },
            { id: 'warning' as const, name: 'Peringatan', count: notifications.filter(n => n.type === 'warning').length },
            { id: 'error' as const, name: 'Error', count: notifications.filter(n => n.type === 'error').length },
            { id: 'success' as const, name: 'Sukses', count: notifications.filter(n => n.type === 'success').length }
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                filter === tab.id
                  ? isDarkMode
                    ? 'bg-primary-900/50 text-primary-300'
                    : 'bg-primary-100 text-primary-700'
                  : isDarkMode
                    ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {tab.name}
              {tab.count > 0 && (
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  filter === tab.id
                    ? isDarkMode
                      ? 'bg-primary-800/50 text-primary-200'
                      : 'bg-primary-200 text-primary-800'
                    : isDarkMode
                      ? 'bg-gray-700 text-gray-300'
                      : 'bg-gray-200 text-gray-600'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className={`w-12 h-12 mx-auto mb-4 ${isDarkMode ? 'text-gray-600' : 'text-gray-300'}`} />
            <h3 className={`text-lg font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Tidak ada notifikasi</h3>
            <p className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>
              {filter === 'unread' 
                ? 'Semua notifikasi sudah dibaca' 
                : 'Belum ada notifikasi untuk filter ini'}
            </p>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`border rounded-lg p-4 transition-all ${
                notification.isRead 
                  ? isDarkMode 
                    ? 'bg-gray-800 border-gray-700' 
                    : 'bg-white border-gray-200' 
                  : `${getBackgroundColor(notification.type)} border-2`
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {getIcon(notification.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className={`text-sm font-semibold ${
                        notification.isRead 
                          ? isDarkMode ? 'text-gray-300' : 'text-gray-700'
                          : isDarkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {notification.title}
                      </h3>
                      <p className={`mt-1 text-sm ${
                        notification.isRead 
                          ? isDarkMode ? 'text-gray-400' : 'text-gray-500'
                          : isDarkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {notification.message}
                      </p>
                      
                      <div className={`mt-2 flex items-center space-x-4 text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        <span>
                          {(() => {
                            try {
                              return formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true });
                            } catch (error) {
                              return 'Recently';
                            }
                          })()}
                        </span>
                        
                        {notification.actionUrl && (
                          <a
                            href={notification.actionUrl}
                            className={`font-medium ${
                              isDarkMode 
                                ? 'text-primary-400 hover:text-primary-300' 
                                : 'text-primary-600 hover:text-primary-500'
                            }`}
                          >
                            Lihat Detail →
                          </a>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      {!notification.isRead && (
                        <button
                          onClick={() => onMarkAsRead(notification.id)}
                          className={`p-1 focus:outline-none focus:ring-2 focus:ring-offset-2 rounded transition-colors ${
                            isDarkMode
                              ? 'text-gray-500 hover:text-gray-300 focus:ring-primary-500 focus:ring-offset-gray-800'
                              : 'text-gray-400 hover:text-gray-600 focus:ring-primary-500'
                          }`}
                          title="Tandai sebagai dibaca"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      )}
                      
                      <button
                        onClick={() => onDismiss(notification.id)}
                        className={`p-1 focus:outline-none focus:ring-2 focus:ring-offset-2 rounded transition-colors ${
                          isDarkMode
                            ? 'text-gray-500 hover:text-gray-300 focus:ring-primary-500 focus:ring-offset-gray-800'
                            : 'text-gray-400 hover:text-gray-600 focus:ring-primary-500'
                        }`}
                        title="Hapus notifikasi"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Quick Actions */}
      {filteredNotifications.length > 0 && (
        <div className={`rounded-lg p-4 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Aksi Cepat</h3>
          <div className="flex flex-wrap gap-2">
            <button className={`inline-flex items-center px-3 py-1.5 border text-xs font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors ${
              isDarkMode
                ? 'border-gray-600 text-gray-300 bg-gray-700 hover:bg-gray-600 focus:ring-primary-500 focus:ring-offset-gray-800'
                : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-primary-500'
            }`}>
              <Filter className="w-3 h-3 mr-1" />
              Filter Hari Ini
            </button>
            <button className={`inline-flex items-center px-3 py-1.5 border text-xs font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors ${
              isDarkMode
                ? 'border-gray-600 text-gray-300 bg-gray-700 hover:bg-gray-600 focus:ring-primary-500 focus:ring-offset-gray-800'
                : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-primary-500'
            }`}>
              Export Notifikasi
            </button>
            <button className={`inline-flex items-center px-3 py-1.5 border text-xs font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors ${
              isDarkMode
                ? 'border-gray-600 text-gray-300 bg-gray-700 hover:bg-gray-600 focus:ring-primary-500 focus:ring-offset-gray-800'
                : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-primary-500'
            }`}>
              Pengaturan Notifikasi
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;