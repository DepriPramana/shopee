import React from 'react';
import { useStore } from '../contexts/StoreContext';
import StoreManagement from '../components/Shop/StoreManagement';
import { useTheme } from '../contexts/ThemeContext';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';

const StorePage: React.FC = () => {
  const {
    stores,
    loading,
    error,
    createStore,
    updateStore,
    deleteStore,
    setDefaultStore
  } = useStore();
  const { isDarkMode } = useTheme();

  if (loading && stores.length === 0) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-300`}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error && stores.length === 0) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300`}>
        <ErrorMessage 
          message={error} 
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300`}>
      <div className="container mx-auto px-4 py-8">
        <StoreManagement
          stores={stores}
          onCreateStore={createStore}
          onUpdateStore={updateStore}
          onDeleteStore={deleteStore}
          onSetDefaultStore={setDefaultStore}
          isDarkMode={isDarkMode}
        />
      </div>
    </div>
  );
};

export default StorePage;