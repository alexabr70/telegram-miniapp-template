import { TonConnectUIProvider } from '@tonconnect/ui-react';
import type { ReactNode } from 'react';

const MANIFEST_URL = import.meta.env.VITE_TONCONNECT_MANIFEST_URL || '/tonconnect-manifest.json';
const BOT_USERNAME = import.meta.env.VITE_BOT_USERNAME || 'your_bot';
const APP_NAME = import.meta.env.VITE_APP_NAME || 'app';

interface TonConnectProviderProps {
  children: ReactNode;
}

export function TonConnectProvider({ children }: TonConnectProviderProps) {
  return (
    <TonConnectUIProvider
      manifestUrl={MANIFEST_URL}
      actionsConfiguration={{
        twaReturnUrl: `https://t.me/${BOT_USERNAME}/${APP_NAME}`,
      }}
    >
      {children}
    </TonConnectUIProvider>
  );
}
