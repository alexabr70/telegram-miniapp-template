// Re-export types
export * from './telegram.d';

// Common types
export interface User {
  id: number;
  firstName: string;
  lastName?: string;
  username?: string;
  languageCode: string;
  isPremium: boolean;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// State types
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface AsyncState<T> {
  data: T | null;
  status: LoadingState;
  error: Error | null;
}
