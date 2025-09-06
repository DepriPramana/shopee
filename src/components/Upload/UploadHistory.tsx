import React, { useState, useEffect } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import uploadService from '../../services/uploadService';
import {
  FileSpreadsheet,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Clock,
  RefreshCw,
  Calendar,
  BarChart3,
  Package
} from 'lucide-react';

interface UploadSession {
  id: number;
  filename: string;
  status: 'uploading' | 'processing' | 'analyzing' | 'completed' | 'error';
  progress: number;
  total_products: number;
  products_processed: number;
  products_created: number;
  products_updated: number;
  errors: string[];
  created_at: string;
}

interface UploadHistoryProps {
  isDarkMode?: boolean;
}

const UploadHistory: React.FC<UploadHistoryProps> = ({ isDarkMode: propIsDarkMode }) => {
  const { isDarkMode: contextIsDarkMode } = useTheme();
  const isDarkMode = propIsDarkMode !== undefined ? propIsDarkMode : contextIsDarkMode;
  const [uploadHistory, setUploadHistory] = useState<UploadSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUploadHistory();
  }, []);

  const fetchUploadHistory = async () => {
    try {
      setLoading(true);
      const history = await uploadService.getUploadHistory();
      setUploadHistory(history);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch upload history:', err);
      setError('Gagal memuat riwayat upload');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'uploading':
      case 'processing':
      case 'analyzing':
        return <Clock className="w-5 h-5 text-orange-500" />;
      default:
        return <FileSpreadsheet className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Selesai';
      case 'error':
        return 'Error';
      case 'uploading':
        return 'Mengupload';
      case 'processing':
        return 'Memproses';
      case 'analyzing':
        return 'Menganalisis';
      default:
        return status;
    }
  };

  const getFileTypeIcon = (filename: string) => {
    if (filename.toLowerCase().includes('iklan') || filename.toLowerCase().includes('ads')) {
      return <TrendingUp className="w-5 h-5" />;
    }
    return <Package className="w-5 h-5" />;
  };

  const getFileTypeLabel = (filename: string) => {
    if (filename.toLowerCase().includes('iklan') || filename.toLowerCase().includes('ads')) {
      return 'Data Iklan';
    }
    return 'Data Produk';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border ${
        isDarkMode 
          ? 'bg-gray-800/80 border-gray-700/50' 
          : 'bg-white/80 border-gray-200/50'
      }`}>
        <div className={`px-6 py-4 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Riwayat Upload</h3>
        </div>
        <div className="px-6 py-8 text-center">
          <RefreshCw className={`w-6 h-6 animate-spin mx-auto mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
          <p className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>Memuat riwayat upload...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border ${
      isDarkMode 
        ? 'bg-gray-800/80 border-gray-700/50' 
        : 'bg-white/80 border-gray-200/50'
    }`}>
      <div className={`px-6 py-4 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} flex items-center justify-between`}>
        <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Riwayat Upload</h3>
        <button
          onClick={fetchUploadHistory}
          className={`p-2 rounded-lg transition-colors ${
            isDarkMode 
              ? 'hover:bg-gray-700 text-gray-400 hover:text-white'
              : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
          }`}
          title="Refresh"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>
      
      <div className={`divide-y ${isDarkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
        {error ? (
          <div className={`px-6 py-8 text-center ${isDarkMode ? 'text-red-400' : 'text-red-500'}`}>
            <AlertCircle className="w-6 h-6 mx-auto mb-2" />
            <p>{error}</p>
            <button
              onClick={fetchUploadHistory}
              className={`mt-2 px-4 py-2 rounded-lg text-sm transition-colors ${
                isDarkMode
                  ? 'bg-red-900/30 hover:bg-red-900/50 text-red-300'
                  : 'bg-red-100 hover:bg-red-200 text-red-700'
              }`}
            >
              Coba Lagi
            </button>
          </div>
        ) : uploadHistory.length === 0 ? (
          <div className={`px-6 py-8 text-center ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            <FileSpreadsheet className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Belum ada riwayat upload</p>
            <p className="text-sm mt-1">Upload file pertama Anda untuk melihat riwayat di sini</p>
          </div>
        ) : (
          uploadHistory.map((upload) => (
            <div key={upload.id} className={`px-6 py-4 ${isDarkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    upload.status === 'completed' 
                      ? isDarkMode ? 'bg-green-900/30' : 'bg-green-100'
                      : upload.status === 'error'
                      ? isDarkMode ? 'bg-red-900/30' : 'bg-red-100'
                      : isDarkMode ? 'bg-orange-900/30' : 'bg-orange-100'
                  }`}>
                    {getFileTypeIcon(upload.filename)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        {upload.filename}
                      </p>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        getFileTypeLabel(upload.filename) === 'Data Iklan'
                          ? isDarkMode ? 'bg-purple-900/30 text-purple-300' : 'bg-purple-100 text-purple-700'
                          : isDarkMode ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {getFileTypeLabel(upload.filename)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(upload.created_at)}</span>
                      </div>
                      {upload.total_products > 0 && (
                        <div className="flex items-center space-x-1">
                          <BarChart3 className="w-3 h-3" />
                          <span>{upload.products_processed}/{upload.total_products} item</span>
                        </div>
                      )}
                    </div>
                    {upload.status !== 'completed' && upload.progress > 0 && (
                      <div className="mt-2">
                        <div className={`w-full bg-gray-200 rounded-full h-1.5 ${
                          isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
                        }`}>
                          <div 
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              upload.status === 'error' ? 'bg-red-500' : 'bg-orange-500'
                            }`}
                            style={{ width: `${upload.progress}%` }}
                          />
                        </div>
                        <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {upload.progress}% - {getStatusText(upload.status)}
                        </p>
                      </div>
                    )}
                    {upload.errors && upload.errors.length > 0 && (
                      <div className={`mt-2 p-2 rounded text-xs ${
                        isDarkMode ? 'bg-red-900/20 text-red-300' : 'bg-red-50 text-red-700'
                      }`}>
                        <p className="font-medium mb-1">Error:</p>
                        <ul className="list-disc list-inside space-y-1">
                          {upload.errors.slice(0, 3).map((error, index) => (
                            <li key={index}>{error}</li>
                          ))}
                          {upload.errors.length > 3 && (
                            <li>... dan {upload.errors.length - 3} error lainnya</li>
                          )}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {getStatusIcon(upload.status)}
                  <span className={`text-xs font-medium ${
                    upload.status === 'completed' 
                      ? isDarkMode ? 'text-green-400' : 'text-green-600'
                      : upload.status === 'error'
                      ? isDarkMode ? 'text-red-400' : 'text-red-600'
                      : isDarkMode ? 'text-orange-400' : 'text-orange-600'
                  }`}>
                    {getStatusText(upload.status)}
                  </span>
                </div>
              </div>
              
              {upload.status === 'completed' && (upload.products_created > 0 || upload.products_updated > 0) && (
                <div className={`mt-3 p-3 rounded-lg border ${
                  isDarkMode 
                    ? 'bg-green-900/10 border-green-700/30' 
                    : 'bg-green-50 border-green-200'
                }`}>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    {upload.products_created > 0 && (
                      <div>
                        <span className={isDarkMode ? 'text-green-300' : 'text-green-700'}>Dibuat:</span>
                        <span className={`ml-1 font-medium ${isDarkMode ? 'text-green-200' : 'text-green-800'}`}>
                          {upload.products_created} item
                        </span>
                      </div>
                    )}
                    {upload.products_updated > 0 && (
                      <div>
                        <span className={isDarkMode ? 'text-green-300' : 'text-green-700'}>Diperbarui:</span>
                        <span className={`ml-1 font-medium ${isDarkMode ? 'text-green-200' : 'text-green-800'}`}>
                          {upload.products_updated} item
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UploadHistory;