import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import storeService, { Store, CreateStoreRequest, UpdateStoreRequest } from '../services/storeService';
import { useAuth } from './AuthContext';
import { toast } from 'react-hot-toast';

interface StoreContextType {
  stores: Store[];
  selectedStore: Store | null;
  defaultStore: Store | null;
  loading: boolean;
  error: string | null;
  
  // Actions
  fetchStores: () => Promise<void>;
  createStore: (storeData: CreateStoreRequest) => Promise<void>;
  updateStore: (storeId: number, storeData: UpdateStoreRequest) => Promise<void>;
  deleteStore: (storeId: number) => Promise<void>;
  setDefaultStore: (storeId: number) => Promise<void>;
  selectStore: (store: Store | null) => void;
  refreshStores: () => Promise<void>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const useStore = () => {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};

interface StoreProviderProps {
  children: ReactNode;
}

export const StoreProvider: React.FC<StoreProviderProps> = ({ children }) => {
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [defaultStore, setDefaultStoreState] = useState<Store | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const fetchStores = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      const storesData = await storeService.getStores();
      console.log('Fetched stores:', storesData);
      setStores(storesData);
      
      // Find and set default store
      const defaultStoreData = storesData.find(store => store.is_default) || null;
      setDefaultStoreState(defaultStoreData);
      
      // Set selected store to default if none selected
      if (!selectedStore && defaultStoreData) {
        setSelectedStore(defaultStoreData);
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch stores');
      toast.error('Failed to fetch stores');
    } finally {
      setLoading(false);
    }
  };

  const createStore = async (storeData: CreateStoreRequest) => {
    try {
      setLoading(true);
      const newStore = await storeService.createStore(storeData);
      console.log('Created new store:', newStore);
      setStores(prev => {
        const updatedStores = [...prev, newStore];
        console.log('Updated stores after creation:', updatedStores);
        return updatedStores;
      });
      
      // If this is set as default or it's the first store, update default
      if (storeData.is_default || stores.length === 0) {
        setDefaultStoreState(newStore);
        setSelectedStore(newStore);
      }
      
      toast.success('Store created successfully');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to create store');
      toast.error('Failed to create store');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateStore = async (storeId: number, storeData: UpdateStoreRequest) => {
    try {
      setLoading(true);
      const updatedStore = await storeService.updateStore(storeId, storeData);
      
      setStores(prev => prev.map(store => 
        store.id === storeId ? updatedStore : store
      ));
      
      // Update default store if this store is now default
      if (updatedStore.is_default) {
        setDefaultStoreState(updatedStore);
      }
      
      // Update selected store if it's the one being updated
      if (selectedStore?.id === storeId) {
        setSelectedStore(updatedStore);
      }
      
      toast.success('Store updated successfully');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to update store');
      toast.error('Failed to update store');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteStore = async (storeId: number) => {
    try {
      setLoading(true);
      await storeService.deleteStore(storeId);
      
      const storeToDelete = stores.find(store => store.id === storeId);
      setStores(prev => prev.filter(store => store.id !== storeId));
      
      // If deleted store was default, find new default
      if (storeToDelete?.is_default) {
        const remainingStores = stores.filter(store => store.id !== storeId);
        const newDefault = remainingStores.length > 0 ? remainingStores[0] : null;
        setDefaultStoreState(newDefault);
        
        if (newDefault) {
          await storeService.setDefaultStore(newDefault.id);
        }
      }
      
      // If deleted store was selected, select default or first available
      if (selectedStore?.id === storeId) {
        const remainingStores = stores.filter(store => store.id !== storeId);
        const newSelected = defaultStore && defaultStore.id !== storeId 
          ? defaultStore 
          : remainingStores.length > 0 ? remainingStores[0] : null;
        setSelectedStore(newSelected);
      }
      
      toast.success('Store deleted successfully');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to delete store');
      toast.error('Failed to delete store');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const setDefaultStore = async (storeId: number) => {
    try {
      setLoading(true);
      const updatedStore = await storeService.setDefaultStore(storeId);
      
      // Update stores list - unset previous default and set new default
      setStores(prev => prev.map(store => ({
        ...store,
        is_default: store.id === storeId
      })));
      
      setDefaultStoreState(updatedStore);
      toast.success('Default store updated successfully');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to set default store');
      toast.error('Failed to set default store');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const selectStore = (store: Store | null) => {
    setSelectedStore(store);
  };

  const refreshStores = async () => {
    await fetchStores();
  };

  // Fetch stores when user changes
  useEffect(() => {
    if (user) {
      fetchStores();
    } else {
      setStores([]);
      setSelectedStore(null);
      setDefaultStoreState(null);
    }
  }, [user]);

  const value: StoreContextType = {
    stores,
    selectedStore,
    defaultStore,
    loading,
    error,
    fetchStores,
    createStore,
    updateStore,
    deleteStore,
    setDefaultStore,
    selectStore,
    refreshStores
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
};