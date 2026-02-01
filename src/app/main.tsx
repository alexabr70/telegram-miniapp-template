import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import '@/styles/globals.css';

// Initialize mock environment for browser development SYNCHRONOUSLY before React renders
function initMockEnv() {
  if (typeof window !== 'undefined' && !window.Telegram?.WebApp) {
    // Create mock Telegram WebApp object
    const mockUser = {
      id: 99281932,
      first_name: 'Dev',
      last_name: 'User',
      username: 'devuser',
      language_code: 'en',
      is_premium: false,
    };

    const mockThemeParams = {
      bg_color: '#17212b',
      text_color: '#f5f5f5',
      hint_color: '#708499',
      link_color: '#6ab3f3',
      button_color: '#5288c1',
      button_text_color: '#ffffff',
      secondary_bg_color: '#232e3c',
      header_bg_color: '#17212b',
      accent_text_color: '#6ab2f2',
      section_bg_color: '#17212b',
      section_header_text_color: '#6ab2f2',
      subtitle_text_color: '#708499',
      destructive_text_color: '#ec3942',
    };

    const initDataUnsafe = {
      user: mockUser,
      auth_date: Math.floor(Date.now() / 1000),
      hash: 'mock_hash_for_development',
      start_param: 'dev',
    };

    // Mock WebApp object
    window.Telegram = {
      WebApp: {
        ready: () => console.log('[Mock] WebApp.ready()'),
        expand: () => console.log('[Mock] WebApp.expand()'),
        close: () => console.log('[Mock] WebApp.close()'),
        initData: new URLSearchParams([
          ['user', JSON.stringify(mockUser)],
          ['auth_date', String(initDataUnsafe.auth_date)],
          ['hash', initDataUnsafe.hash],
        ]).toString(),
        initDataUnsafe,
        themeParams: mockThemeParams,
        platform: 'tdesktop',
        version: '7.2',
        colorScheme: 'dark',
        isExpanded: true,
        viewportHeight: window.innerHeight,
        viewportStableHeight: window.innerHeight,
        MainButton: {
          text: '',
          color: mockThemeParams.button_color,
          textColor: mockThemeParams.button_text_color,
          isVisible: false,
          isActive: true,
          isProgressVisible: false,
          setText: function(text: string) { this.text = text; },
          onClick: () => {},
          offClick: () => {},
          show: function() { this.isVisible = true; },
          hide: function() { this.isVisible = false; },
          enable: function() { this.isActive = true; },
          disable: function() { this.isActive = false; },
          showProgress: () => {},
          hideProgress: () => {},
          setParams: () => {},
        },
        BackButton: {
          isVisible: false,
          onClick: () => {},
          offClick: () => {},
          show: function() { this.isVisible = true; },
          hide: function() { this.isVisible = false; },
        },
        HapticFeedback: {
          impactOccurred: (style: string) => console.log('[Mock] Haptic impact:', style),
          notificationOccurred: (type: string) => console.log('[Mock] Haptic notification:', type),
          selectionChanged: () => console.log('[Mock] Haptic selection'),
        },
        CloudStorage: {
          setItem: (_key: string, _value: string, callback?: (err: Error | null, success: boolean) => void) => {
            callback?.(null, true);
          },
          getItem: (_key: string, callback: (err: Error | null, value: string) => void) => {
            callback(null, '');
          },
          getItems: (_keys: string[], callback: (err: Error | null, values: Record<string, string>) => void) => {
            callback(null, {});
          },
          removeItem: (_key: string, callback?: (err: Error | null, success: boolean) => void) => {
            callback?.(null, true);
          },
          removeItems: (_keys: string[], callback?: (err: Error | null, success: boolean) => void) => {
            callback?.(null, true);
          },
          getKeys: (callback: (err: Error | null, keys: string[]) => void) => {
            callback(null, []);
          },
        },
        setHeaderColor: () => {},
        setBackgroundColor: () => {},
        enableVerticalSwipes: () => {},
        disableVerticalSwipes: () => {},
        showPopup: (_params: unknown, callback?: (buttonId: string) => void) => {
          callback?.('ok');
        },
        showAlert: (_message: string, callback?: () => void) => {
          alert(_message);
          callback?.();
        },
        showConfirm: (_message: string, callback?: (confirmed: boolean) => void) => {
          const result = confirm(_message);
          callback?.(result);
        },
        showScanQrPopup: () => {},
        closeScanQrPopup: () => {},
        openLink: (url: string) => window.open(url, '_blank'),
        openTelegramLink: (url: string) => window.open(url, '_blank'),
        openInvoice: (_url: string, callback?: (status: string) => void) => {
          callback?.('cancelled');
        },
      },
    };

    // Apply CSS variables to document root
    const root = document.documentElement;
    root.style.setProperty('--tg-theme-bg-color', mockThemeParams.bg_color);
    root.style.setProperty('--tg-theme-text-color', mockThemeParams.text_color);
    root.style.setProperty('--tg-theme-hint-color', mockThemeParams.hint_color);
    root.style.setProperty('--tg-theme-link-color', mockThemeParams.link_color);
    root.style.setProperty('--tg-theme-button-color', mockThemeParams.button_color);
    root.style.setProperty('--tg-theme-button-text-color', mockThemeParams.button_text_color);
    root.style.setProperty('--tg-theme-secondary-bg-color', mockThemeParams.secondary_bg_color);
    root.style.setProperty('--tg-theme-header-bg-color', mockThemeParams.header_bg_color);
    root.style.setProperty('--tg-theme-accent-text-color', mockThemeParams.accent_text_color);
    root.style.setProperty('--tg-theme-section-bg-color', mockThemeParams.section_bg_color);
    root.style.setProperty('--tg-theme-section-header-text-color', mockThemeParams.section_header_text_color);
    root.style.setProperty('--tg-theme-subtitle-text-color', mockThemeParams.subtitle_text_color);
    root.style.setProperty('--tg-theme-destructive-text-color', mockThemeParams.destructive_text_color);

    console.log('🔧 Telegram environment mocked for development');
  }
}

// Initialize mock BEFORE React renders
initMockEnv();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
