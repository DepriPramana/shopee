import React, { useState } from 'react';
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle } from 'lucide-react';

const DataUpload: React.FC = () => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [fileName, setFileName] = useState<string>('');

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (file: File) => {
    setFileName(file.name);
    setUploadStatus('uploading');
    
    // Simulate upload process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (file.type.includes('csv') || file.type.includes('spreadsheet')) {
      setUploadStatus('success');
    } else {
      setUploadStatus('error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Upload Data Produk</h2>
        <p className="mt-2 text-sm text-gray-600">
          Upload data penjualan dari Shopee untuk analisis AI dan rekomendasi
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div
            className={`relative border-2 border-dashed rounded-lg p-8 text-center ${
              dragActive 
                ? 'border-orange-500 bg-orange-50' 
                : uploadStatus === 'success'
                ? 'border-green-500 bg-green-50'
                : uploadStatus === 'error'
                ? 'border-red-500 bg-red-50'
                : 'border-gray-300 hover:border-orange-400 hover:bg-orange-50'
            } transition-colors`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />

            {uploadStatus === 'idle' && (
              <>
                <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-lg font-medium text-gray-900 mb-2">
                  Upload file CSV atau Excel
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  Drag & drop file atau klik untuk browse
                </p>
              </>
            )}

            {uploadStatus === 'uploading' && (
              <>
                <div className="w-12 h-12 mx-auto mb-4">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
                </div>
                <p className="text-lg font-medium text-gray-900 mb-2">
                  Mengupload {fileName}...
                </p>
              </>
            )}

            {uploadStatus === 'success' && (
              <>
                <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-600" />
                <p className="text-lg font-medium text-green-900 mb-2">
                  Upload Berhasil!
                </p>
                <p className="text-sm text-green-700">
                  {fileName} telah diproses
                </p>
              </>
            )}

            {uploadStatus === 'error' && (
              <>
                <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-600" />
                <p className="text-lg font-medium text-red-900 mb-2">
                  Upload Gagal
                </p>
                <p className="text-sm text-red-700">
                  Format file tidak didukung
                </p>
              </>
            )}

            <div className="mt-4 flex justify-center">
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs">
                Format: CSV, XLSX, XLS (Max 10MB)
              </span>
            </div>
          </div>

          {uploadStatus === 'success' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-medium text-green-900 mb-2">Data Berhasil Diproses</h4>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• 5 produk baru ditambahkan</li>
                <li>• AI scoring telah dihitung</li>
                <li>• 12 rekomendasi baru tersedia</li>
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <FileSpreadsheet className="w-6 h-6 text-orange-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Template CSV</h3>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">
              Pastikan file CSV Anda memiliki kolom-kolom berikut:
            </p>
            
            <div className="space-y-2 text-sm">
              <div className="grid grid-cols-2 gap-2">
                <span className="font-medium">product_name</span>
                <span className="text-gray-600">Nama produk</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <span className="font-medium">sku</span>
                <span className="text-gray-600">Kode produk</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <span className="font-medium">price</span>
                <span className="text-gray-600">Harga produk</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <span className="font-medium">daily_sales</span>
                <span className="text-gray-600">Penjualan harian</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <span className="font-medium">ctr</span>
                <span className="text-gray-600">Click through rate</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <span className="font-medium">conversion_rate</span>
                <span className="text-gray-600">Tingkat konversi</span>
              </div>
            </div>
            
            <button className="mt-4 w-full bg-orange-100 hover:bg-orange-200 text-orange-700 font-medium py-2 px-4 rounded-md transition-colors">
              Download Template
            </button>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">Tips Upload Data</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Pastikan data lengkap dan valid</li>
              <li>• Gunakan format tanggal DD/MM/YYYY</li>
              <li>• Nilai CTR dalam desimal (0.05 = 5%)</li>
              <li>• Harga dalam format angka tanpa pemisah</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataUpload;