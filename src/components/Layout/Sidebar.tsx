import React, { useState } from 'react';
import { 
  BarChart3, 
  Package, 
  TrendingUp, 
  AlertTriangle, 
  Upload, 
  Settings,
  PieChart,
  Target,
  Store,
  Activity,
  Users,
  Bell,
  CreditCard,
  UserCheck,
  Search,
  Sun,
  Moon,
  ChevronDown,
  X
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, isDarkMode, onToggleDarkMode, isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const navigationSections = [
    {
      title: 'OVERVIEW',
      items: [
        { name: 'Dashboard', id: 'dashboard', icon: BarChart3 },
      ]
    },
    {
      title: 'MANAGEMENT',
      items: [
        { name: 'Manajemen Toko', id: 'stores', icon: Store },
        { name: 'AI Product Score', id: 'products', icon: Package },
        { name: 'Product Variants', id: 'product_variants', icon: Package },
        { name: 'AI Rekomendasi', id: 'recommendations', icon: Target },
        { name: 'Performa Iklan', id: 'ads', icon: TrendingUp },
        { name: 'Upload Data Iklan', id: 'ads-upload', icon: Upload },
        { name: 'Performa Toko', id: 'analytics', icon: Activity },
        { name: 'Upload Data', id: 'upload', icon: Upload },
      ]
    },
    {
      title: 'ENGAGEMENT',
      items: [
        { name: 'Notifikasi & Alert', id: 'notifications', icon: Bell },
        { name: 'Tim', id: 'team', icon: UserCheck },
      ]
    },
    {
      title: 'SETTINGS',
      items: [
        { name: 'Subscription', id: 'subscription', icon: CreditCard },
        { name: 'Pengaturan', id: 'settings', icon: Settings },
      ]
    }
  ];

  const filteredSections = navigationSections.map(section => ({
    ...section,
    items: section.items.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(section => section.items.length > 0);

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 flex flex-col pt-16 lg:pt-16 transition-transform duration-300 ease-in-out ${
        isDarkMode ? 'bg-gray-900' : 'bg-white'
      } border-r ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex-1 flex flex-col min-h-0">
          {/* Mobile Close Button */}
          <div className="lg:hidden flex justify-end p-4">
            <button
              onClick={onClose}
              className={`p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-lg transition-colors ${
                isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Search Bar */}
          <div className="p-3 sm:p-4">
            <div className="relative">
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                isDarkMode ? 'text-gray-400' : 'text-gray-500'
              }`} />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2 text-sm rounded-lg border ${
                  isDarkMode 
                    ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500' 
                    : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-500 focus:border-purple-500'
                } focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
              />
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 px-3 sm:px-4 pb-4 overflow-y-auto">
            <nav className="space-y-6">
              {filteredSections.map((section) => (
                <div key={section.title}>
                  <h3 className={`px-3 text-xs font-semibold uppercase tracking-wider ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-500'
                  } mb-3`}>
                    {section.title}
                  </h3>
                  <div className="space-y-1">
                    {section.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => onTabChange(item.id)}
                          className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                            isActive
                              ? isDarkMode
                                ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg'
                                : 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg'
                              : isDarkMode
                                ? 'text-gray-300 hover:bg-gray-800 hover:text-white'
                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                          }`}
                        >
                          <Icon className={`mr-3 h-5 w-5 ${
                            isActive 
                              ? 'text-white' 
                              : isDarkMode 
                                ? 'text-gray-400' 
                                : 'text-gray-500'
                          }`} />
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </div>

          {/* User Profile & Theme Toggle */}
          <div className={`p-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            {/* User Profile */}
            <div className={`flex items-center p-3 rounded-lg mb-3 ${
              isDarkMode ? 'bg-gray-800' : 'bg-gray-50'
            }`}>
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-white">FS</span>
              </div>
              <div className="ml-3 flex-1">
                <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Sellora Admin
                </p>
                <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  sellora@gmail.com
                </p>
              </div>
              <ChevronDown className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
            </div>

            {/* Theme Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={onToggleDarkMode}
                  className={`p-2 rounded-lg transition-colors ${
                    !isDarkMode
                      ? 'bg-yellow-100 text-yellow-600'
                      : isDarkMode 
                        ? 'text-gray-400 hover:text-gray-300' 
                        : 'text-gray-500 hover:text-gray-600'
                  }`}
                >
                  <Sun className="w-4 h-4" />
                </button>
                <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Light
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Dark
                </span>
                <button
                  onClick={onToggleDarkMode}
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-500 hover:text-gray-600'
                  }`}
                >
                  <Moon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;