// API Services
export { default as api } from './api';
export { default as authService } from './authService';
export { default as productService } from './productService';
export { default as aiService } from './aiService';
export { default as uploadService } from './uploadService';
export { default as notificationService } from './notificationService';

// Types
export type { LoginCredentials, RegisterData, User, AuthResponse } from './authService';
export type { Product, ProductCreate, ProductUpdate, ProductAnalysis } from './productService';
export type { AIInsight, InsightsResponse, MarketTrend, MarketTrendsResponse, ListingOptimization, ProductPerformance } from './aiService';
export type { UploadSession, UploadResponse, ProcessingStatus } from './uploadService';
export type { Notification, NotificationCreate } from './notificationService';