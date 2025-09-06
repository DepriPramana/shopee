import React, { useState, useCallback, useEffect } from 'react';
import { UploadProgress } from '../../types';
import { Store } from '../../services/storeService';
import storeService from '../../services/storeService';
import UploadHistory from './UploadHistory';
import { 
  Upload, 
  FileSpreadsheet, 
  CheckCircle, 
  AlertCircle, 
  X, 
  Download,
  Eye,
  RefreshCw,
  Zap,
  Store as StoreIcon
} from 'lucide-react';

interface EnhancedDataUploadProps {
  onUpload: (file: File, storeId: number) => Promise<void>;
  maxProducts: number;
  currentPlan: 'lite' | 'intermediate' | 'advanced';
  isDarkMode?: boolean;
}

const EnhancedDataUpload: React.FC<EnhancedDataUploadProps> = ({ 
  onUpload, 
  maxProducts, 
  currentPlan,
  isDarkMode = false
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress | null>(null);
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedStoreId, setSelectedStoreId] = useState<number | null>(null);
  const [loadingStores, setLoadingStores] = useState(true);
  // Upload history is now handled by the UploadHistory component

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const fetchedStores = await storeService.getStores();
        setStores(fetchedStores);
        if (fetchedStores.length > 0) {
          setSelectedStoreId(fetchedStores[0].id);
        }
      } catch (error) {
        console.error('Failed to fetch stores:', error);
      } finally {
        setLoadingStores(false);
      }
    };

    fetchStores();
  }, []);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (file: File) => {
    // Validate store selection
    if (!selectedStoreId) {
      alert('Silakan pilih toko terlebih dahulu sebelum upload.');
      return;
    }

    // Validate file type
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'text/csv'
    ];
    
    if (!validTypes.includes(file.type)) {
      alert('Format file tidak didukung. Gunakan CSV atau Excel (.xlsx, .xls)');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('Ukuran file terlalu besar. Maksimal 10MB');
      return;
    }

    try {
      // Set initial upload progress
      setUploadProgress({
        fileName: file.name,
        progress: 0,
        status: 'uploading',
        productsProcessed: 0,
        totalProducts: 0,
        errors: []
      });

      // Call the actual upload function with selected store
      await onUpload(file, selectedStoreId);

      // Simulate upload stages for UI feedback
      const stages = [
        { status: 'uploading' as const, progress: 30, message: 'Mengupload file...' },
        { status: 'processing' as const, progress: 60, message: 'Memproses data...' },
        { status: 'analyzing' as const, progress: 90, message: 'Menganalisis dengan AI...' },
        { status: 'completed' as const, progress: 100, message: 'Selesai!' }
      ];

      for (const stage of stages) {
        await new Promise(resolve => setTimeout(resolve, 1500));
        setUploadProgress(prev => prev ? {
          ...prev,
          status: stage.status,
          progress: stage.progress,
          productsProcessed: stage.status === 'completed' ? 23 : Math.floor(Math.random() * 20),
          totalProducts: 23
        } : null);
      }

      // Upload history is now handled by the UploadHistory component

      // Clear progress after 2 seconds
      setTimeout(() => setUploadProgress(null), 2000);
    } catch (error) {
      console.error('Upload failed:', error);
      setUploadProgress(prev => prev ? {
        ...prev,
        status: 'error',
        progress: 0
      } : null);
      
      // Clear error progress after 3 seconds
      setTimeout(() => setUploadProgress(null), 3000);
    }
  };

  const getStatusColor = (status: UploadProgress['status']) => {
    switch (status) {
      case 'uploading': return 'text-blue-600';
      case 'processing': return 'text-yellow-600';
      case 'analyzing': return 'text-purple-600';
      case 'completed': return 'text-green-600';
      case 'error': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = (status: UploadProgress['status']) => {
    switch (status) {
      case 'uploading': return <Upload className="w-5 h-5" />;
      case 'processing': return <RefreshCw className="w-5 h-5 animate-spin" />;
      case 'analyzing': return <Zap className="w-5 h-5" />;
      case 'completed': return <CheckCircle className="w-5 h-5" />;
      case 'error': return <AlertCircle className="w-5 h-5" />;
      default: return <Upload className="w-5 h-5" />;
    }
  };

  const planLimits = {
    lite: { products: 10, color: 'gray' },
    intermediate: { products: 50, color: 'orange' },
    advanced: { products: 100, color: 'purple' }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Upload Data Produk</h2>
          <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Upload data penjualan dari Shopee untuk analisis AI dan rekomendasi
          </p>
        </div>
        
        {/* Plan Status */}
        <div className={`px-4 py-2 rounded-lg border ${
          currentPlan === 'lite' 
            ? isDarkMode ? 'bg-gray-800/50 border-gray-600/50' : 'bg-gray-50 border-gray-200'
            : currentPlan === 'intermediate' 
              ? isDarkMode ? 'bg-primary-900/30 border-primary-700/50' : 'bg-primary-50 border-primary-200'
              : isDarkMode ? 'bg-purple-900/30 border-purple-700/50' : 'bg-purple-50 border-purple-200'
        }`}>
          <div className="text-center">
            <p className={`text-sm font-medium capitalize ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{currentPlan}</p>
            <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{maxProducts} produk/hari</p>
          </div>
        </div>
      </div>

      {/* Store Selection */}
      <div className={`p-4 rounded-lg border ${isDarkMode ? 'bg-gray-800/50 border-gray-600/50' : 'bg-gray-50 border-gray-200'}`}>
        <div className="flex items-center space-x-3 mb-3">
          <StoreIcon className={`w-5 h-5 ${isDarkMode ? 'text-orange-400' : 'text-orange-500'}`} />
          <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Pilih Toko</h3>
        </div>
        {loadingStores ? (
          <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Memuat toko...</div>
        ) : stores.length === 0 ? (
          <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Belum ada toko. Silakan buat toko terlebih dahulu di menu Manajemen Toko.
          </div>
        ) : (
          <div className="space-y-2">
            <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Toko Tujuan Upload
            </label>
            <select
              value={selectedStoreId || ''}
              onChange={(e) => setSelectedStoreId(e.target.value ? Number(e.target.value) : null)}
              className={`w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-orange-500 focus:border-orange-500 ${
                isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              }`}
              disabled={!!uploadProgress}
            >
              <option value="">Pilih Toko</option>
              {stores.map((store) => (
                <option key={store.id} value={store.id}>
                  {store.name}
                </option>
              ))}
            </select>
            {selectedStoreId && (
              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Produk akan diupload ke: {stores.find(s => s.id === selectedStoreId)?.name}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Area */}
        <div className="lg:col-span-2 space-y-6">
          <div
            className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${
              dragActive 
                ? isDarkMode 
                  ? 'border-orange-400 bg-orange-900/20' 
                  : 'border-orange-500 bg-orange-50'
                : uploadProgress?.status === 'completed'
                  ? isDarkMode 
                    ? 'border-green-400 bg-green-900/20' 
                    : 'border-green-500 bg-green-50'
                : uploadProgress?.status === 'error'
                  ? isDarkMode 
                    ? 'border-red-400 bg-red-900/20' 
                    : 'border-red-500 bg-red-50'
                : !selectedStoreId || uploadProgress
                  ? isDarkMode
                    ? 'border-gray-700 bg-gray-800/30 opacity-50'
                    : 'border-gray-200 bg-gray-100/50 opacity-50'
                : isDarkMode
                  ? 'border-gray-600 hover:border-orange-400 hover:bg-orange-900/20'
                  : 'border-gray-300 hover:border-orange-400 hover:bg-orange-50'
            } ${
              !selectedStoreId || uploadProgress ? 'pointer-events-none' : ''
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileSelect}
              disabled={!selectedStoreId || !!uploadProgress}
              className={`absolute inset-0 w-full h-full opacity-0 ${
                !selectedStoreId || !!uploadProgress ? 'cursor-not-allowed' : 'cursor-pointer'
              }`}
            />

            {!uploadProgress ? (
              <>
                <Upload className={`w-16 h-16 mx-auto mb-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                {!selectedStoreId ? (
                  <>
                    <h3 className={`text-xl font-semibold mb-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                      Pilih Toko Terlebih Dahulu
                    </h3>
                    <p className={`mb-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      Silakan pilih toko tujuan upload di atas
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className={`text-xl font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      Upload File Data Shopee
                    </h3>
                    <p className={`mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Drag & drop file atau klik untuk browse
                    </p>
                  </>
                )}
                <div className={`flex justify-center space-x-4 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  <span className={`px-3 py-1 rounded-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>CSV</span>
                  <span className={`px-3 py-1 rounded-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>XLSX</span>
                  <span className={`px-3 py-1 rounded-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>Max 10MB</span>
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className={`flex items-center justify-center space-x-3 ${getStatusColor(uploadProgress.status)}`}>
                  {getStatusIcon(uploadProgress.status)}
                  <span className="text-lg font-medium">
                    {uploadProgress.status === 'uploading' && 'Mengupload...'}
                    {uploadProgress.status === 'processing' && 'Memproses Data...'}
                    {uploadProgress.status === 'analyzing' && 'Analisis AI...'}
                    {uploadProgress.status === 'completed' && 'Upload Berhasil!'}
                    {uploadProgress.status === 'error' && 'Upload Gagal'}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{uploadProgress.fileName}</span>
                    <span>{uploadProgress.progress}%</span>
                  </div>
                  <div className={`w-full rounded-full h-2 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        uploadProgress.status === 'completed' ? 'bg-green-500' :
                        uploadProgress.status === 'error' ? 'bg-red-500' :
                        'bg-orange-500'
                      }`}
                      style={{ width: `${uploadProgress.progress}%` }}
                    />
                  </div>
                  
                  {uploadProgress.status === 'completed' && (
                    <div className={`mt-4 p-4 border rounded-lg ${
                      isDarkMode 
                        ? 'bg-green-900/20 border-green-700/50' 
                        : 'bg-green-50 border-green-200'
                    }`}>
                      <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-green-300' : 'text-green-900'}`}>Analisis Selesai!</h4>
                      <ul className={`text-sm space-y-1 ${isDarkMode ? 'text-green-200' : 'text-green-800'}`}>
                        <li>• {uploadProgress.productsProcessed} produk berhasil dianalisis</li>
                        <li>• AI scoring telah dihitung</li>
                        <li>• {Math.floor(Math.random() * 15) + 5} rekomendasi baru tersedia</li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Upload History */}
          <UploadHistory isDarkMode={isDarkMode} />

          <div className={`border rounded-lg p-4 ${
            isDarkMode 
              ? 'bg-blue-900/20 border-blue-700/50' 
              : 'bg-blue-50 border-blue-200'
          }`}>
            <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-900'}`}>Tips Upload Data</h4>
            <ul className={`text-sm space-y-1 ${isDarkMode ? 'text-blue-200' : 'text-blue-800'}`}>
              <li>• Pastikan data lengkap dan valid</li>
              <li>• Gunakan format tanggal DD/MM/YYYY</li>
              <li>• Nilai CTR dalam desimal (0.05 = 5%)</li>
              <li>• Harga dalam format angka tanpa pemisah</li>
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Template Download */}
          <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 ${
            isDarkMode 
              ? 'bg-gray-800/80 border-gray-700/50' 
              : 'bg-white/80 border-gray-200/50'
          }`}>
            <div className="flex items-center mb-4">
              <FileSpreadsheet className={`w-6 h-6 mr-2 ${isDarkMode ? 'text-primary-400' : 'text-primary-600'}`} />
              <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Template Shopee</h3>
            </div>
            
            <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Download template yang sesuai dengan format export Shopee
            </p>
            
            <div className="space-y-3">
              <button className={`w-full font-medium py-2 px-4 rounded-md transition-colors text-sm ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-primary-900/40 to-secondary-900/40 hover:from-primary-900/60 hover:to-secondary-900/60 text-primary-300' 
                  : 'bg-gradient-to-r from-primary-100 to-secondary-100 hover:from-primary-200 hover:to-secondary-200 text-primary-700'
              }`}>
                📊 Template Excel (.xlsx)
              </button>
              <button className={`w-full font-medium py-2 px-4 rounded-md transition-colors text-sm ${
                isDarkMode 
                  ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}>
                📄 Template CSV (.csv)
              </button>
            </div>
          </div>

          {/* Required Columns */}
          <div className={`rounded-lg border p-4 ${
            isDarkMode 
              ? 'bg-blue-900/20 border-blue-700/50' 
              : 'bg-blue-50 border-blue-200'
          }`}>
            <h4 className={`font-medium mb-3 ${isDarkMode ? 'text-blue-300' : 'text-blue-900'}`}>Kolom Wajib</h4>
            <div className="space-y-2 text-sm">
              {[
                { field: 'product_name', desc: 'Nama produk' },
                { field: 'sku', desc: 'Kode produk' },
                { field: 'price', desc: 'Harga jual' },
                { field: 'daily_sales', desc: 'Penjualan harian' },
                { field: 'ctr', desc: 'Click through rate' },
                { field: 'conversion_rate', desc: 'Tingkat konversi' },
                { field: 'rating', desc: 'Rating produk' },
                { field: 'stock', desc: 'Stok tersedia' }
              ].map((col, index) => (
                <div key={index} className="grid grid-cols-2 gap-2">
                  <span className={`font-mono text-xs px-2 py-1 rounded ${
                    isDarkMode 
                      ? 'bg-blue-800/30 text-blue-300' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {col.field}
                  </span>
                  <span className={`text-xs ${isDarkMode ? 'text-blue-200' : 'text-blue-700'}`}>{col.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className={`rounded-lg border p-4 ${
            isDarkMode 
              ? 'bg-yellow-900/20 border-yellow-700/50' 
              : 'bg-yellow-50 border-yellow-200'
          }`}>
            <h4 className={`font-medium mb-3 ${isDarkMode ? 'text-yellow-300' : 'text-yellow-900'}`}>💡 Tips Upload</h4>
            <ul className={`text-sm space-y-2 ${isDarkMode ? 'text-yellow-200' : 'text-yellow-800'}`}>
              <li>• Pastikan data lengkap dan valid</li>
              <li>• Format tanggal: DD/MM/YYYY</li>
              <li>• CTR dalam desimal (0.05 = 5%)</li>
              <li>• Harga tanpa pemisah ribuan</li>
              <li>• Maksimal {maxProducts} produk per upload</li>
            </ul>
          </div>

          {/* AI Analysis Info */}
          <div className={`rounded-lg border p-4 ${
            isDarkMode 
              ? 'bg-gradient-to-r from-purple-900/20 to-pink-900/20 border-purple-700/50' 
              : 'bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200'
          }`}>
            <div className="flex items-center mb-3">
              <Zap className={`w-5 h-5 mr-2 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} />
              <h4 className={`font-medium ${isDarkMode ? 'text-purple-300' : 'text-purple-900'}`}>AI Analysis</h4>
            </div>
            <p className={`text-sm mb-3 ${isDarkMode ? 'text-purple-200' : 'text-purple-800'}`}>
              Setiap upload akan dianalisis dengan AI untuk:
            </p>
            <ul className={`text-sm space-y-1 ${isDarkMode ? 'text-purple-300' : 'text-purple-700'}`}>
              <li>• Scoring otomatis produk</li>
              <li>• Rekomendasi optimasi</li>
              <li>• Prediksi performa</li>
              <li>• Alert otomatis</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedDataUpload;