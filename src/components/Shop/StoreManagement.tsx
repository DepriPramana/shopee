import React, { useState, useEffect } from 'react';
import { Store, Plus, Edit3, Trash2, Globe, ShoppingBag, Star, MoreVertical, Check, X } from 'lucide-react';

interface StoreData {
  id: number;
  name: string;
  description?: string;
  store_url?: string;
  platform?: string;
  is_active: boolean;
  is_default: boolean;
  total_products: number;
  created_at: string;
  updated_at?: string;
}

interface StoreManagementProps {
  stores: StoreData[];
  onCreateStore: (storeData: Omit<StoreData, 'id' | 'total_products' | 'created_at' | 'updated_at'>) => void;
  onUpdateStore: (storeId: number, storeData: Partial<StoreData>) => void;
  onDeleteStore: (storeId: number) => void;
  onSetDefaultStore: (storeId: number) => void;
  isDarkMode?: boolean;
}

const StoreManagement: React.FC<StoreManagementProps> = ({
  stores,
  onCreateStore,
  onUpdateStore,
  onDeleteStore,
  onSetDefaultStore,
  isDarkMode = false
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingStore, setEditingStore] = useState<StoreData | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    store_url: '',
    platform: '',
    is_active: true,
    is_default: false
  });

  const platforms = [
    { id: 'shopee', name: 'Shopee' },
    { id: 'tokopedia', name: 'Tokopedia' },
    { id: 'lazada', name: 'Lazada' },
    { id: 'bukalapak', name: 'Bukalapak' },
    { id: 'blibli', name: 'Blibli' },
    { id: 'other', name: 'Other' }
  ];

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      store_url: '',
      platform: '',
      is_active: true,
      is_default: false
    });
  };

  const handleCreateStore = () => {
    if (formData.name.trim()) {
      onCreateStore(formData);
      setShowCreateModal(false);
      resetForm();
    }
  };

  const handleEditStore = (store: StoreData) => {
    setEditingStore(store);
    setFormData({
      name: store.name,
      description: store.description || '',
      store_url: store.store_url || '',
      platform: store.platform || '',
      is_active: store.is_active,
      is_default: store.is_default
    });
  };

  const handleUpdateStore = () => {
    if (editingStore && formData.name.trim()) {
      onUpdateStore(editingStore.id, formData);
      setEditingStore(null);
      resetForm();
    }
  };

  const handleDeleteStore = (storeId: number) => {
    if (window.confirm('Are you sure you want to delete this store? This action cannot be undone.')) {
      onDeleteStore(storeId);
    }
  };

  const getPlatformIcon = (platform?: string) => {
    switch (platform?.toLowerCase()) {
      case 'shopee':
        return '🛒';
      case 'tokopedia':
        return '🏪';
      case 'lazada':
        return '🛍️';
      default:
        return '🏬';
    }
  };

  useEffect(() => {
    const handleClickOutside = () => setActiveDropdown(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 ${
        isDarkMode 
          ? 'bg-gray-800/90 border-gray-700/50' 
          : 'bg-white/90 border-gray-200/50'
      }`}>
        <div className="flex justify-between items-center">
          <div>
            <h2 className={`text-2xl font-bold flex items-center gap-2 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <Store className="h-6 w-6 text-blue-600" />
              Store Management
            </h2>
            <p className={`mt-1 ${
              isDarkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>Manage your online stores and marketplaces</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Plus className="h-4 w-4" />
            Add Store
          </button>
        </div>
      </div>

      {/* Stores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {stores.map((store) => (
          <div
            key={store.id}
            className={`relative backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 ${
              isDarkMode 
                ? 'bg-gray-800/90 border-gray-700/50' 
                : 'bg-white/90 border-gray-200/50'
            }`}
          >
            {/* Store Header */}
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="text-2xl">{getPlatformIcon(store.platform)}</div>
                <div>
                  <h3 className={`font-semibold text-lg flex items-center gap-2 ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {store.name}
                    {store.is_default && (
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    )}
                  </h3>
                  {store.platform && (
                    <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {store.platform}
                    </p>
                  )}
                </div>
              </div>
              
              {/* Actions Dropdown */}
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveDropdown(activeDropdown === store.id ? null : store.id);
                  }}
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode 
                      ? 'text-gray-300 hover:bg-gray-700/50 hover:text-white' 
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
                
                {activeDropdown === store.id && (
                  <div className={`absolute right-0 mt-2 w-48 rounded-xl shadow-xl z-10 backdrop-blur-sm border ${
                    isDarkMode 
                      ? 'bg-gray-800/95 border-gray-700/50' 
                      : 'bg-white/95 border-gray-200/50'
                  }`}>
                    <div className="py-1">
                      <button
                        onClick={() => {
                          handleEditStore(store);
                          setActiveDropdown(null);
                        }}
                        className={`flex items-center gap-2 w-full px-4 py-2 text-sm rounded-lg transition-colors ${
                          isDarkMode 
                            ? 'text-gray-300 hover:bg-gray-700/50 hover:text-blue-400' 
                            : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                        }`}
                      >
                        <Edit3 className="w-4 h-4" />
                        Edit Store
                      </button>
                      {!store.is_default && (
                        <button
                          onClick={() => {
                            onSetDefaultStore(store.id);
                            setActiveDropdown(null);
                          }}
                          className={`flex items-center gap-2 w-full px-4 py-2 text-sm rounded-lg transition-colors ${
                            isDarkMode 
                              ? 'text-gray-300 hover:bg-gray-700/50 hover:text-yellow-400' 
                              : 'text-gray-700 hover:bg-gray-100 hover:text-yellow-600'
                          }`}
                        >
                          <Star className="w-4 h-4" />
                          Set as Default
                        </button>
                      )}
                      <button
                        onClick={() => {
                          handleDeleteStore(store.id);
                          setActiveDropdown(null);
                        }}
                        className={`flex items-center gap-2 w-full px-4 py-2 text-sm rounded-lg transition-colors ${
                          isDarkMode 
                            ? 'text-red-400 hover:bg-red-900/50 hover:text-red-300' 
                            : 'text-red-600 hover:bg-red-50 hover:text-red-700'
                        }`}
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete Store
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Store Info */}
            {store.description && (
              <p className={`text-sm mb-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {store.description}
              </p>
            )}

            {/* Store URL */}
            {store.store_url && (
              <div className="flex items-center gap-2 mb-3">
                <Globe className="w-4 h-4 text-gray-500" />
                <a
                  href={store.store_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-sm truncate transition-colors ${
                    isDarkMode 
                      ? 'text-primary-400 hover:text-primary-300' 
                      : 'text-primary-600 hover:text-primary-700'
                  }`}
                >
                  {store.store_url}
                </a>
              </div>
            )}

            {/* Store Stats */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {store.total_products} products
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                  store.is_active
                    ? isDarkMode 
                      ? 'bg-green-900/50 text-green-300' 
                      : 'bg-green-100 text-green-800'
                    : isDarkMode 
                      ? 'bg-red-900/50 text-red-300' 
                      : 'bg-red-100 text-red-800'
                }`}>
                  {store.is_active ? 'Active' : 'Inactive'}
                </div>
                {store.is_default && (
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    isDarkMode 
                      ? 'bg-blue-900/50 text-blue-300' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    Default
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Store Modal */}
      {showCreateModal && (
        <div className={`fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 ${
          isDarkMode ? 'bg-black/50' : 'bg-white/50'
        }`}>
          <div className={`rounded-xl shadow-2xl border p-6 w-full max-w-md mx-4 backdrop-blur-sm ${
            isDarkMode 
              ? 'bg-gray-800/95 border-gray-700/50' 
              : 'bg-white/95 border-gray-200/50'
          }`}>
            <h3 className={`text-lg font-semibold mb-4 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>Create New Store</h3>
            
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>Store Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:border-transparent transition-all duration-200 ${
                    isDarkMode 
                      ? 'bg-gray-700/90 border-gray-600/50 text-white placeholder-gray-400 focus:ring-primary-500/50 focus:border-primary-500' 
                      : 'bg-white/90 border-gray-300/50 focus:ring-primary-500/50 focus:border-primary-500'
                  }`}
                  placeholder="Enter store name"
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-1 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>Platform</label>
                <select
                  value={formData.platform}
                  onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:border-transparent transition-all duration-200 ${
                    isDarkMode 
                      ? 'bg-gray-700/90 border-gray-600/50 text-white focus:ring-primary-500/50 focus:border-primary-500' 
                      : 'bg-white/90 border-gray-300/50 focus:ring-primary-500/50 focus:border-primary-500'
                  }`}
                >
                  <option value="">Select platform</option>
                  {platforms.map((platform) => (
                    <option key={platform.id} value={platform.id}>
                      {platform.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-1 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:border-transparent transition-all duration-200 ${
                    isDarkMode 
                      ? 'bg-gray-700/90 border-gray-600/50 text-white placeholder-gray-400 focus:ring-primary-500/50 focus:border-primary-500' 
                      : 'bg-white/90 border-gray-300/50 focus:ring-primary-500/50 focus:border-primary-500'
                  }`}
                  rows={3}
                  placeholder="Store description (optional)"
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-1 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>Store URL</label>
                <input
                  type="url"
                  value={formData.store_url}
                  onChange={(e) => setFormData({ ...formData, store_url: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:border-transparent transition-all duration-200 ${
                    isDarkMode 
                      ? 'bg-gray-700/90 border-gray-600/50 text-white placeholder-gray-400 focus:ring-primary-500/50 focus:border-primary-500' 
                      : 'bg-white/90 border-gray-300/50 focus:ring-primary-500/50 focus:border-primary-500'
                  }`}
                  placeholder="https://..."
                />
              </div>
              
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="is_default"
                  checked={formData.is_default}
                  onChange={(e) => setFormData({ ...formData, is_default: e.target.checked })}
                  className="rounded text-primary-600 focus:ring-primary-500 focus:ring-offset-0"
                />
                <label htmlFor="is_default" className={`text-sm ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Set as default store
                </label>
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  resetForm();
                }}
                className={`px-4 py-2 rounded-lg border transition-all duration-200 ${
                  isDarkMode 
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-700/50' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleCreateStore}
                disabled={!formData.name.trim()}
                className="px-4 py-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white rounded-lg transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Store
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Store Modal */}
      {editingStore && (
        <div className={`fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 ${
          isDarkMode ? 'bg-black/50' : 'bg-white/50'
        }`}>
          <div className={`rounded-xl shadow-2xl border p-6 w-full max-w-md mx-4 backdrop-blur-sm ${
            isDarkMode 
              ? 'bg-gray-800/95 border-gray-700/50' 
              : 'bg-white/95 border-gray-200/50'
          }`}>
            <h3 className={`text-lg font-semibold mb-4 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>Edit Store</h3>
            
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>Store Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:border-transparent transition-all duration-200 ${
                    isDarkMode 
                      ? 'bg-gray-700/90 border-gray-600/50 text-white placeholder-gray-400 focus:ring-primary-500/50 focus:border-primary-500' 
                      : 'bg-white/90 border-gray-300/50 focus:ring-primary-500/50 focus:border-primary-500'
                  }`}
                  placeholder="Enter store name"
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-1 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>Platform</label>
                <select
                  value={formData.platform}
                  onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:border-transparent transition-all duration-200 ${
                    isDarkMode 
                      ? 'bg-gray-700/90 border-gray-600/50 text-white focus:ring-primary-500/50 focus:border-primary-500' 
                      : 'bg-white/90 border-gray-300/50 focus:ring-primary-500/50 focus:border-primary-500'
                  }`}
                >
                  <option value="">Select platform</option>
                  {platforms.map((platform) => (
                    <option key={platform.id} value={platform.id}>
                      {platform.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-1 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:border-transparent transition-all duration-200 ${
                    isDarkMode 
                      ? 'bg-gray-700/90 border-gray-600/50 text-white placeholder-gray-400 focus:ring-primary-500/50 focus:border-primary-500' 
                      : 'bg-white/90 border-gray-300/50 focus:ring-primary-500/50 focus:border-primary-500'
                  }`}
                  rows={3}
                  placeholder="Store description (optional)"
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-1 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>Store URL</label>
                <input
                  type="url"
                  value={formData.store_url}
                  onChange={(e) => setFormData({ ...formData, store_url: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:border-transparent transition-all duration-200 ${
                    isDarkMode 
                      ? 'bg-gray-700/90 border-gray-600/50 text-white placeholder-gray-400 focus:ring-primary-500/50 focus:border-primary-500' 
                      : 'bg-white/90 border-gray-300/50 focus:ring-primary-500/50 focus:border-primary-500'
                  }`}
                  placeholder="https://..."
                />
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="rounded text-primary-600 focus:ring-primary-500 focus:ring-offset-0"
                  />
                  <label htmlFor="is_active" className={`text-sm ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Active
                  </label>
                </div>
                
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="is_default_edit"
                    checked={formData.is_default}
                    onChange={(e) => setFormData({ ...formData, is_default: e.target.checked })}
                    className="rounded text-primary-600 focus:ring-primary-500 focus:ring-offset-0"
                  />
                  <label htmlFor="is_default_edit" className={`text-sm ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Default store
                  </label>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setEditingStore(null);
                  resetForm();
                }}
                className={`px-4 py-2 rounded-lg border transition-all duration-200 ${
                  isDarkMode 
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-700/50' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateStore}
                disabled={!formData.name.trim()}
                className="px-4 py-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white rounded-lg transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Update Store
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoreManagement;