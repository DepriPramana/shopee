import React, { useState, useCallback, useEffect } from 'react';
import { UploadProgress } from '../../types';
import { Store } from '../../services/storeService';
import storeService from '../../services/storeService';
import uploadService from '../../services/uploadService';
import UploadHistory from '../Upload/UploadHistory';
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
  Store as StoreIcon,
  TrendingUp
} from 'lucide-react';

interface AdsDataUploadProps {
  isDarkMode?: boolean;
}

const AdsDataUpload: React.FC<AdsDataUploadProps> = ({ 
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

      // Call the advertising data upload function
      await uploadService.uploadAdsPerformanceFile(file, {
        storeId: selectedStoreId,
        onProgress: (progress) => {
          setUploadProgress(prev => prev ? { ...prev, progress } : null);
        }
      });

      // Simulate upload stages for UI feedback
      const stages = [
        { status: 'uploading' as const, progress: 30, message: 'Mengupload file...' },
        { status: 'processing' as const, progress: 60, message: 'Memproses data iklan...' },
        { status: 'analyzing' as const, progress: 90, message: 'Menganalisis performa iklan...' },
        { status: 'completed' as const, progress: 100, message: 'Selesai!' }
      ];

      for (const stage of stages) {
        await new Promise(resolve => setTimeout(resolve, 800));
        setUploadProgress(prev => prev ? {
          ...prev,
          status: stage.status,
          progress: stage.progress
        } : null);
      }

      // Upload history will be automatically updated by the UploadHistory component

      // Clear progress after 3 seconds
      setTimeout(() => {
        setUploadProgress(null);
      }, 3000);

    } catch (error) {
      console.error('Upload failed:', error);
      setUploadProgress(prev => prev ? {
        ...prev,
        status: 'error',
        errors: ['Upload gagal. Silakan coba lagi.']
      } : null);

      setTimeout(() => {
        setUploadProgress(null);
      }, 5000);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'uploading':
      case 'processing':
      case 'analyzing':
        return <RefreshCw className="w-6 h-6 animate-spin" />;
      case 'completed':
        return <CheckCircle className="w-6 h-6" />;
      case 'error':
        return <AlertCircle className="w-6 h-6" />;
      default:
        return <Upload className="w-6 h-6" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'uploading':
      case 'processing':
      case 'analyzing':
        return isDarkMode ? 'text-orange-400' : 'text-orange-600';
      case 'completed':
        return isDarkMode ? 'text-green-400' : 'text-green-600';
      case 'error':
        return isDarkMode ? 'text-red-400' : 'text-red-600';
      default:
        return isDarkMode ? 'text-gray-400' : 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          Upload Data Performa Iklan
        </h2>
        <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Upload data performa iklan Shopee untuk analisis dan optimasi kampanye
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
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
                  onChange={(e) => setSelectedStoreId(Number(e.target.value))}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                    isDarkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                >
                  {stores.map((store) => (
                    <option key={store.id} value={store.id}>
                      {store.name} ({store.platform})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Upload Area */}
          <div
            className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all ${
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
                <TrendingUp className={`w-16 h-16 mx-auto mb-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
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
                      Upload Data Performa Iklan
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
                    {uploadProgress.status === 'processing' && 'Memproses Data Iklan...'}
                    {uploadProgress.status === 'analyzing' && 'Analisis Performa...'}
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
                        <li>• Data iklan berhasil diproses</li>
                        <li>• Metrik performa telah dihitung</li>
                        <li>• Rekomendasi optimasi tersedia</li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Upload History */}
          <UploadHistory />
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
              <TrendingUp className={`w-6 h-6 mr-2 ${isDarkMode ? 'text-primary-400' : 'text-primary-600'}`} />
              <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Template Iklan</h3>
            </div>
            
            <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Download template yang sesuai dengan format export data iklan Shopee
            </p>
            
            <div className="space-y-3">
              <button className={`w-full px-4 py-2 rounded-lg border transition-colors ${
                isDarkMode 
                  ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}>
                <Download className="w-4 h-4 inline mr-2" />
                Template CSV
              </button>
              <button className={`w-full px-4 py-2 rounded-lg border transition-colors ${
                isDarkMode 
                  ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}>
                <Download className="w-4 h-4 inline mr-2" />
                Template Excel
              </button>
            </div>
          </div>

          {/* Field Mapping */}
          <div className={`rounded-lg border p-4 ${
            isDarkMode 
              ? 'bg-blue-900/20 border-blue-700/50' 
              : 'bg-blue-50 border-blue-200'
          }`}>
            <h4 className={`font-medium mb-3 ${isDarkMode ? 'text-blue-300' : 'text-blue-900'}`}>Format Data Iklan</h4>
            <div className="space-y-2">
              {[
                { field: 'campaign_name', desc: 'Nama kampanye' },
                { field: 'ad_name', desc: 'Nama iklan' },
                { field: 'impressions', desc: 'Jumlah tayangan' },
                { field: 'clicks', desc: 'Jumlah klik' },
                { field: 'conversions', desc: 'Jumlah konversi' },
                { field: 'cost', desc: 'Biaya iklan' },
                { field: 'revenue', desc: 'Pendapatan' },
                { field: 'acos', desc: 'ACOS (%)' }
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
              <li>• Pastikan data iklan lengkap dan valid</li>
              <li>• Format tanggal: DD/MM/YYYY</li>
              <li>• Nilai ACOS dalam persen (25 = 25%)</li>
              <li>• Biaya dan pendapatan dalam rupiah</li>
              <li>• Gunakan data dari Shopee Ads Manager</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdsDataUpload;