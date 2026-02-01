// App constants

export const APP_NAME = 'Telegram Mini App';
export const APP_VERSION = '1.0.0';

// API
export const API_TIMEOUT = 30000; // 30 seconds

// Storage keys
export const STORAGE_KEYS = {
  APP_STATE: 'app-storage',
  ONBOARDING: 'onboarding',
  USER_PREFERENCES: 'user-preferences',
} as const;

// Routes
export const ROUTES = {
  HOME: '/home',
  PROFILE: '/profile',
  WALLET: '/wallet',
  SETTINGS: '/settings',
} as const;

// TON
export const TON_DECIMALS = 9;
export const NANOTON_MULTIPLIER = 1_000_000_000;

// Timing
export const DEBOUNCE_DELAY = 300;
export const THROTTLE_DELAY = 100;

// Limits
export const MAX_CLOUD_STORAGE_KEYS = 1024;
export const MAX_CLOUD_STORAGE_VALUE_SIZE = 4096;
