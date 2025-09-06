import api from './api';

export interface UploadSession {
  id: number;
  filename: string;
  size: number;
  status: 'uploading' | 'processing' | 'completed' | 'failed';
  progress: number;
  user_id: number;
  created_at: string;
  updated_at: string;
}

export interface UploadResponse {
  id: number;
  filename: string;
  size: number;
  status: string;
  upload_url?: string;
}

export interface UploadOptions {
  storeId: number;
  onProgress?: (progress: number) => void;
}

export interface ProcessingStatus {
  status: 'processing' | 'completed' | 'failed';
  progress: number;
  message?: string;
  results?: any;
}

class UploadService {
  async uploadFile(file: File, options: UploadOptions): Promise<UploadResponse> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('store_id', options.storeId.toString());

    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (options?.onProgress && progressEvent.total) {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          options.onProgress(progress);
        }
      },
    });

    return response.data;
  }

  async uploadAdsPerformanceFile(file: File, options: UploadOptions): Promise<UploadResponse> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('store_id', options.storeId.toString());

    const response = await api.post('/upload/ads-performance', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (options?.onProgress && progressEvent.total) {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          options.onProgress(progress);
        }
      },
    });

    return response.data;
  }

  async getUploadHistory(): Promise<UploadSession[]> {
    const response = await api.get('/upload/history');
    return response.data;
  }

  async getUploadSessions(): Promise<UploadSession[]> {
    const response = await api.get('/upload/sessions');
    return response.data;
  }

  async getUploadSession(id: number): Promise<UploadSession> {
    const response = await api.get(`/upload/sessions/${id}`);
    return response.data;
  }

  async processUpload(uploadId: number): Promise<ProcessingStatus> {
    const response = await api.post(`/upload/${uploadId}/process`);
    return response.data;
  }

  async getProcessingStatus(uploadId: number): Promise<ProcessingStatus> {
    const response = await api.get(`/upload/${uploadId}/status`);
    return response.data;
  }

  async deleteUpload(uploadId: number): Promise<void> {
    await api.delete(`/upload/${uploadId}`);
  }

  async downloadResults(uploadId: number): Promise<Blob> {
    const response = await api.get(`/upload/${uploadId}/download`, {
      responseType: 'blob',
    });
    return response.data;
  }

  async validateFile(file: File): Promise<{ valid: boolean; errors?: string[] }> {
    // Client-side validation
    const errors: string[] = [];
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = ['.csv', '.xlsx', '.xls'];
    
    if (file.size > maxSize) {
      errors.push('File size must be less than 10MB');
    }

    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!allowedTypes.includes(fileExtension)) {
      errors.push('File type must be CSV or Excel (.csv, .xlsx, .xls)');
    }

    return {
      valid: errors.length === 0,
      errors: errors.length > 0 ? errors : undefined,
    };
  }
}

export default new UploadService();