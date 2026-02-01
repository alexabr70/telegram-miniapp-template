import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

interface TelegramContextValue {
  isReady: boolean;
  platform: string;
  startParam: string | null;
  initData: string;
  userId: number | null;
  username: string | null;
  firstName: string | null;
  lastName: string | null;
  isPremium: boolean;
  languageCode: string;
}

const TelegramContext = createContext<TelegramContextValue | null>(null);

interface TelegramProviderProps {
  children: ReactNode;
}

export function TelegramProvider({ children }: TelegramProviderProps) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (!tg) {
      // Not in Telegram and no mock - still mark as ready
      console.warn('Telegram WebApp not available');
      setIsReady(true);
      return;
    }

    // Core initialization
    tg.ready();
    tg.expand();

    // Disable vertical swipes to prevent accidental app closure
    if (tg.disableVerticalSwipes) {
      tg.disableVerticalSwipes();
    }

    // Set header and background colors from theme
    const bgColor = tg.themeParams?.bg_color || '#ffffff';
    if (tg.setHeaderColor) {
      tg.setHeaderColor(bgColor);
    }
    if (tg.setBackgroundColor) {
      tg.setBackgroundColor(bgColor);
    }

    setIsReady(true);

    return () => {
      if (tg.enableVerticalSwipes) {
        tg.enableVerticalSwipes();
      }
    };
  }, []);

  const tg = window.Telegram?.WebApp;
  const user = tg?.initDataUnsafe?.user;

  const value: TelegramContextValue = {
    isReady,
    platform: tg?.platform || 'unknown',
    startParam: tg?.initDataUnsafe?.start_param || null,
    initData: tg?.initData || '',
    userId: user?.id || null,
    username: user?.username || null,
    firstName: user?.first_name || null,
    lastName: user?.last_name || null,
    isPremium: user?.is_premium || false,
    languageCode: user?.language_code || 'en',
  };

  return (
    <TelegramContext.Provider value={value}>
      {children}
    </TelegramContext.Provider>
  );
}

export function useTelegram() {
  const context = useContext(TelegramContext);
  if (!context) {
    throw new Error('useTelegram must be used within TelegramProvider');
  }
  return context;
}

export function useTelegramUser() {
  const { userId, username, firstName, lastName, isPremium, languageCode } = useTelegram();
  return { userId, username, firstName, lastName, isPremium, languageCode };
}
