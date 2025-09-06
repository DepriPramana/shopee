import React, { useState, useEffect } from 'react';
import LoginForm from './components/Auth/LoginForm';
import RegisterForm from './components/Auth/RegisterForm';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import DashboardOverview from './components/Dashboard/DashboardOverview';
import ProductTable from './components/Products/ProductTable';
import ProductVariantTable from './components/Products/ProductVariantTable';
import ProductVariantDetail from './components/Products/ProductVariantDetail';
import RecommendationCard from './components/Recommendations/RecommendationCard';
import AlertPanel from './components/Alerts/AlertPanel';
import EnhancedDataUpload from './components/Upload/EnhancedDataUpload';
import ShopPerformance from './components/Shop/ShopPerformance';
import ForecastingPanel from './components/Forecasting/ForecastingPanel';
import CustomerInsights from './components/Customer/CustomerInsights';
import AdsAnalysisReal from './components/Ads/AdsAnalysisReal';
import AdsDataUpload from './components/Ads/AdsDataUpload';
import TeamManagement from './components/Team/TeamManagement';
import UserSettings from './components/Settings/UserSettings';
import SubscriptionPlans from './components/Subscription/SubscriptionPlans';
import NotificationCenter from './components/Notifications/NotificationCenter';
import StorePage from './pages/StorePage';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { StoreProvider } from './contexts/StoreContext';
import { 
  authService,
  productService,
  aiService,
  notificationService,
  uploadService,
  type Product,
  type User,
  type Notification
} from './services';
import { ProductVariant } from './types';
import storeService from './services/storeService';
import { generateRecommendations } from './utils/aiScoring';
import { 
  mockStoreMetrics, 
  mockAlerts, 
  mockShopMetrics, 
  mockAdsMetrics, 
  mockForecasts, 
  mockCustomerInsights,
  mockAdsProducts,
  mockAdsOverview,
  mockAdsRecommendations,
  mockTeam,
  mockSubscription,
  mockNotifications
} from './utils/mockData';

function App() {
  const { isAuthenticated, user, loading, login, register } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [analyticsTab, setAnalyticsTab] = useState('shop');
  const [notificationTab, setNotificationTab] = useState('notifications');
  const [alerts, setAlerts] = useState(mockAlerts);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [team, setTeam] = useState<any | null>(mockTeam);
  const [subscription, setSubscription] = useState<any | null>(mockSubscription);
  const [products, setProducts] = useState<Product[]>([]);
  const [productVariants, setProductVariants] = useState<ProductVariant[]>([]);
  const [stores, setStores] = useState<any[]>([]);
  const [selectedStoreId, setSelectedStoreId] = useState<number | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [authError, setAuthError] = useState<string>('');
  
  const unreadNotifications = notifications.filter(n => !n.isRead);
  
  const allRecommendations = products.flatMap(product => 
    generateRecommendations(product).map(rec => ({
      ...rec,
      productName: product.name
    }))
  );

  // Load initial data when authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      loadInitialData();
    }
  }, [isAuthenticated, user]);

  // Load initial data when authenticated
  const loadInitialData = async () => {
    try {
      const [productsData, notificationsData, storesData] = await Promise.all([
        productService.getProducts(),
        notificationService.getNotifications(),
        storeService.getStores()
      ]);
      setProducts(productsData);
      setNotifications(notificationsData);
      setStores(storesData);
      
      // Set default store if available
      const defaultStore = storesData.find(store => store.is_default);
      if (defaultStore) {
        setSelectedStoreId(defaultStore.id);
        await loadProductVariants(defaultStore.id);
      } else {
        await loadProductVariants();
      }
    } catch (error) {
      console.error('Failed to load initial data:', error);
    }
  };

  // Load product variants for selected store
  const loadProductVariants = async (storeId?: number) => {
    try {
      const { variants } = await productService.getProductVariants(storeId);
      setProductVariants(variants);
    } catch (error) {
      console.error('Failed to load product variants:', error);
      setProductVariants([]);
    }
  };

  const handleLogin = async (email: string, password: string) => {
    try {
      setAuthError('');
      await login({ email, password });
    } catch (error) {
      console.error('Login failed:', error);
      console.error('Error details:', {
        name: error instanceof Error ? error.name : 'Unknown',
        message: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : 'No stack trace'
      });
      setAuthError(error instanceof Error ? error.message : 'Login failed');
      throw error;
    }
  };

  const handleRegister = async (data: {
    name: string;
    email: string;
    password: string;
    teamName: string;
    plan: 'lite' | 'intermediate' | 'advanced';
  }) => {
    try {
      setAuthError('');
      await register({
        name: data.name,
        email: data.email,
        password: data.password,
        team_name: data.teamName,
        plan: data.plan
      });
      setTeam(prev => ({ ...prev, name: data.teamName, plan: data.plan }));
      setSubscription(prev => ({ ...prev, plan: data.plan }));
    } catch (error) {
      console.error('Registration failed:', error);
      setAuthError(error instanceof Error ? error.message : 'Registration failed');
      throw error;
    }
  };

  const handleUpload = async (file: File, storeId: number) => {
    try {
      const response = await uploadService.uploadFile(file, {
        storeId,
        onProgress: (progress) => {
          console.log('Upload progress:', progress);
        }
      });
      console.log('Upload completed:', response);
      // Reload products and product variants after upload
      const [updatedProducts] = await Promise.all([
        productService.getProducts(selectedStoreId || undefined),
        loadProductVariants(selectedStoreId || undefined)
      ]);
      setProducts(updatedProducts);
    } catch (error) {
      console.error('Upload failed:', error);
      throw error;
    }
  };

  const handleInviteUser = (email: string, role: any) => {
    // Simulate user invitation
    console.log('Inviting user:', email, role);
  };

  const handleUpdateUserRole = (userId: string, role: any) => {
    setTeam(prev => ({
      ...prev,
      members: prev.members.map(member =>
        member.id === userId ? { ...member, role } : member
      )
    }));
  };

  const handleRemoveUser = (userId: string) => {
    setTeam(prev => ({
      ...prev,
      members: prev.members.filter(member => member.id !== userId)
    }));
  };

  const handleUpdateProfile = (data: any) => {
    setUser(prev => ({ ...prev, ...data }));
  };

  const handleUpdateSettings = (settings: any) => {
    setTeam(prev => ({ ...prev, settings: { ...prev.settings, ...settings } }));
  };

  const handleUpgrade = (plan: any) => {
    setSubscription(prev => ({ ...prev, plan }));
    setTeam(prev => ({ ...prev, plan }));
  };

  const handleStoreChange = async (storeId: number | null) => {
    setSelectedStoreId(storeId);
    setCurrentPage(1); // Reset to first page when changing store filter
    try {
      const [productsData] = await Promise.all([
        productService.getProducts(storeId || undefined),
        loadProductVariants(storeId || undefined)
      ]);
      setProducts(productsData);
    } catch (error) {
      console.error('Failed to load data for store:', error);
    }
  };

  const filteredProducts = selectedStoreId 
    ? products.filter(product => product.store_id === selectedStoreId)
    : products;

  const handleMarkNotificationAsRead = async (id: string) => {
    try {
      await notificationService.markAsRead(id);
      setNotifications(prev => prev.map(n => 
        n.id === id ? { ...n, isRead: true } : n
      ));
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  const handleMarkAllNotificationsAsRead = async () => {
    try {
      await notificationService.markAllAsRead();
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    } catch (error) {
      console.error('Failed to mark all notifications as read:', error);
    }
  };

  const handleDismissNotification = async (id: string) => {
    try {
      await notificationService.deleteNotification(id);
      setNotifications(prev => prev.filter(n => n.id !== id));
    } catch (error) {
      console.error('Failed to dismiss notification:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await authService.logout();
      setIsAuthenticated(false);
      setUser(null);
      setProducts([]);
      setNotifications([]);
      setActiveTab('dashboard');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleToggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const handleMobileMenuToggle = () => {
    setIsMobileSidebarOpen(prev => !prev);
  };

  const handleMobileSidebarClose = () => {
    setIsMobileSidebarOpen(false);
  };

  const handleMarkAsRead = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, isRead: true } : alert
    ));
  };

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show auth forms if not authenticated
  if (!isAuthenticated) {
    if (authMode === 'login') {
      return (
        <LoginForm
          onLogin={handleLogin}
          onSwitchToRegister={() => {
            setAuthMode('register');
            setAuthError('');
          }}
          error={authError}
        />
      );
    } else {
      return (
        <RegisterForm
          onRegister={handleRegister}
          onSwitchToLogin={() => {
            setAuthMode('login');
            setAuthError('');
          }}
          error={authError}
        />
      );
    }
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview metrics={mockStoreMetrics} onNavigate={setActiveTab} isDarkMode={isDarkMode} />;
      
      case 'products':
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>AI Product Score</h2>
                <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Monitoring performa dan skor AI untuk semua produk
                </p>
              </div>
              <div className="flex items-center gap-3">
                <label className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Filter Toko:
                </label>
                <select
                  value={selectedStoreId || ''}
                  onChange={(e) => handleStoreChange(e.target.value ? parseInt(e.target.value) : null)}
                  className={`px-3 py-2 rounded-lg border text-sm min-w-[200px] ${
                    isDarkMode 
                      ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500' 
                      : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                >
                  <option value="">Semua Toko</option>
                  {stores.map((store) => (
                    <option key={store.id} value={store.id}>
                      {store.name} {store.is_default ? '(Default)' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <ProductTable products={filteredProducts} isDarkMode={isDarkMode} />
          </div>
        );
      
      case 'product_variants':
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Product Variants</h2>
                <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Kelola dan monitor semua varian produk
                </p>
              </div>
              <div className="flex items-center gap-3">
                <label className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Filter Toko:
                </label>
                <select
                  value={selectedStoreId || ''}
                  onChange={(e) => handleStoreChange(e.target.value ? parseInt(e.target.value) : null)}
                  className={`px-3 py-2 rounded-lg border text-sm min-w-[200px] ${
                    isDarkMode 
                      ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500' 
                      : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                >
                  <option value="">Semua Toko</option>
                  {stores.map((store) => (
                    <option key={store.id} value={store.id}>
                      {store.name} {store.is_default ? '(Default)' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {selectedVariant ? (
              <div className="space-y-4">
                <button
                  onClick={() => setSelectedVariant(null)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span>Back to Product Variants</span>
                </button>
                <ProductVariantDetail variant={selectedVariant} isDarkMode={isDarkMode} />
              </div>
            ) : (
              <div className="space-y-4">
                {(() => {
                  // Calculate pagination
                  const totalPages = Math.ceil(productVariants.length / itemsPerPage);
                  const startIndex = (currentPage - 1) * itemsPerPage;
                  const endIndex = startIndex + itemsPerPage;
                  const paginatedVariants = productVariants.slice(startIndex, endIndex);
                  
                  return (
                    <>
                      <ProductVariantTable 
                        variants={paginatedVariants} 
                        onVariantClick={setSelectedVariant}
                        isDarkMode={isDarkMode} 
                      />
                      
                      {/* Pagination Controls */}
                      {totalPages > 1 && (
                        <div className={`flex items-center justify-between px-4 py-3 border-t ${
                          isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
                        } rounded-b-lg`}>
                          <div className={`text-sm ${
                            isDarkMode ? 'text-gray-300' : 'text-gray-700'
                          }`}>
                            Showing {startIndex + 1} to {Math.min(endIndex, productVariants.length)} of {productVariants.length} results
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            {/* Previous Button */}
                            <button
                              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                              disabled={currentPage === 1}
                              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                                currentPage === 1
                                  ? isDarkMode
                                    ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                  : isDarkMode
                                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              Previous
                            </button>
                            
                            {/* Page Numbers */}
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                              <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                                  currentPage === page
                                    ? isDarkMode
                                      ? 'bg-blue-600 text-white'
                                      : 'bg-blue-500 text-white'
                                    : isDarkMode
                                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                              >
                                {page}
                              </button>
                            ))}
                            
                            {/* Next Button */}
                            <button
                              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                              disabled={currentPage === totalPages}
                              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                                currentPage === totalPages
                                  ? isDarkMode
                                    ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                  : isDarkMode
                                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              Next
                            </button>
                          </div>
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        );
      
      case 'recommendations':
        return (
          <div className="space-y-6">
            <div>
              <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Rekomendasi AI</h2>
              <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Saran optimasi berdasarkan analisis data dan algoritma AI
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {allRecommendations.map((rec) => (
                <RecommendationCard 
                  key={rec.id} 
                  recommendation={rec} 
                  productName={rec.productName}
                  isDarkMode={isDarkMode}
                />
              ))}
            </div>
          </div>
        );
      
      case 'analytics':
        return (
          <div className="space-y-6">
            <div>
              <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Analytics & Insights</h2>
              <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Analisis mendalam performa toko, forecasting, dan customer insights
              </p>
            </div>
            
            {/* Tab Navigation */}
            <div className={`border rounded-lg p-1 ${
              isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <div className="flex space-x-1">
                {[
                  { id: 'shop', name: 'Performa Toko' },
                  { id: 'forecasting', name: 'Forecasting' },
                  { id: 'customers', name: 'Customer Insights' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setAnalyticsTab(tab.id)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      analyticsTab === tab.id
                        ? isDarkMode
                          ? 'bg-primary-900/50 text-primary-300'
                          : 'bg-primary-100 text-primary-700'
                        : isDarkMode
                          ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Tab Content */}
            {analyticsTab === 'shop' && <ShopPerformance shopMetrics={mockShopMetrics} adsMetrics={mockAdsMetrics} isDarkMode={isDarkMode} />}
            {analyticsTab === 'forecasting' && <ForecastingPanel forecasts={mockForecasts} isDarkMode={isDarkMode} />}
            {analyticsTab === 'customers' && <CustomerInsights insights={mockCustomerInsights} isDarkMode={isDarkMode} />}
          </div>
        );
      
      case 'notifications':
        return (
          <div className="space-y-6">
            <div>
              <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Notifikasi & Alert</h2>
              <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Kelola notifikasi dan peringatan penting
              </p>
            </div>
            
            {/* Tab Navigation */}
            <div className={`border rounded-lg p-1 ${
              isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <div className="flex space-x-1">
                {[
                  { id: 'notifications', name: 'Notifikasi' },
                  { id: 'alerts', name: 'Alert' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setNotificationTab(tab.id)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      notificationTab === tab.id
                        ? isDarkMode
                          ? 'bg-primary-900/50 text-primary-300'
                          : 'bg-primary-100 text-primary-700'
                        : isDarkMode
                          ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Tab Content */}
            {notificationTab === 'notifications' && (
              <NotificationCenter
                notifications={notifications}
                onMarkAsRead={handleMarkNotificationAsRead}
                onMarkAllAsRead={handleMarkAllNotificationsAsRead}
                onDismiss={handleDismissNotification}
                isDarkMode={isDarkMode}
              />
            )}
            {notificationTab === 'alerts' && (
              <AlertPanel alerts={alerts} onMarkAsRead={handleMarkAsRead} isDarkMode={isDarkMode} />
            )}
          </div>
        );
      
      case 'upload':
        return (
          <EnhancedDataUpload
            onUpload={handleUpload}
            maxProducts={subscription.productsLimit}
            currentPlan={subscription.plan}
            isDarkMode={isDarkMode}
          />
        );
      
      case 'ads':
        return (
          <AdsAnalysisReal 
            isDarkMode={isDarkMode}
          />
        );
      
      case 'ads-upload':
        return (
          <AdsDataUpload
            isDarkMode={isDarkMode}
          />
        );
      
      case 'team':
        return (
          <TeamManagement
            team={team}
            currentUser={user}
            onInviteUser={handleInviteUser}
            onUpdateUserRole={handleUpdateUserRole}
            onRemoveUser={handleRemoveUser}
            isDarkMode={isDarkMode}
          />
        );
      
      case 'subscription':
        return (
          <SubscriptionPlans
            currentSubscription={subscription}
            onUpgrade={handleUpgrade}
            isDarkMode={isDarkMode}
          />
        );
      
      case 'settings':
        return (
          <UserSettings
            user={user}
            teamSettings={team.settings}
            onUpdateProfile={handleUpdateProfile}
            onUpdateSettings={handleUpdateSettings}
            isDarkMode={isDarkMode}
          />
        );
      
      case 'stores':
        return <StorePage />;
      
      default:
        return <DashboardOverview metrics={mockStoreMetrics} onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'
    }`}>
      <Header 
        onNotificationClick={() => setActiveTab('notifications')} 
        unreadCount={unreadNotifications.length}
        isDarkMode={isDarkMode}
        onMenuClick={handleMobileMenuToggle}
        onLogout={handleLogout}
        user={user}
        team={team}
      />
      
      <div className="flex">
        <Sidebar 
          activeTab={activeTab} 
          onTabChange={setActiveTab}
          isDarkMode={isDarkMode}
          onToggleDarkMode={handleToggleDarkMode}
          isOpen={isMobileSidebarOpen}
          onClose={handleMobileSidebarClose}
        />
        
        <main className="flex-1 pt-16">
          <div className={`max-w-none mx-auto px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-3 md:py-4 lg:py-6 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

function AppWithProviders() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <StoreProvider>
          <App />
        </StoreProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default AppWithProviders;