import type { ReactNode } from 'react';
import { TelegramProvider } from './TelegramProvider';
import { QueryProvider } from './QueryProvider';
import { TonConnectProvider } from './TonConnectProvider';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <TelegramProvider>
      <QueryProvider>
        <TonConnectProvider>
          {children}
        </TonConnectProvider>
      </QueryProvider>
    </TelegramProvider>
  );
}

export { TelegramProvider, useTelegram, useTelegramUser } from './TelegramProvider';
export { QueryProvider, queryClient } from './QueryProvider';
export { TonConnectProvider } from './TonConnectProvider';
