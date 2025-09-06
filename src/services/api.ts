import axios, { AxiosInstance, AxiosResponse } from 'axios';

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
const API_VERSION = '/api/v1';

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: `${API_BASE_URL}${API_VERSION}`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error) => {
    // If unauthorized, clear token and redirect to login
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      // Don't redirect if we're already on login page
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }

    // Extract error message from response
    let errorMessage = 'An error occurred';
    if (error.response?.data?.detail) {
      // Handle both string and array formats
      if (Array.isArray(error.response.data.detail)) {
        errorMessage = error.response.data.detail.map(err => 
          typeof err === 'object' ? err.msg || JSON.stringify(err) : err
        ).join(', ');
      } else {
        errorMessage = error.response.data.detail;
      }
    } else if (error.response?.data?.message) {
      // Handle both string and array formats
      if (Array.isArray(error.response.data.message)) {
        errorMessage = error.response.data.message.map(err => 
          typeof err === 'object' ? err.msg || JSON.stringify(err) : err
        ).join(', ');
      } else {
        errorMessage = error.response.data.message;
      }
    } else if (error.message) {
      errorMessage = error.message;
    }

    // Create a new error with the extracted message
    const customError = new Error(errorMessage);
    customError.name = 'APIError';
    
    // Add additional debugging information
    console.error('API Error Details:', {
      message: errorMessage,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      url: error.config?.url
    });
    
    return Promise.reject(customError);
  }
);

export default api;