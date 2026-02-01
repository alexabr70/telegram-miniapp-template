import { useTonAddress, useTonConnectUI, useTonWallet } from '@tonconnect/ui-react';
import { useCallback, useState } from 'react';
import { useHaptic } from './telegram/useHaptic';
import { analytics } from '@/services/analytics';

interface SendTransactionParams {
  to: string;
  amount: string; // in nanotons
  comment?: string;
}

interface TransactionResult {
  boc: string;
}

export function useWallet() {
  const address = useTonAddress();
  const rawAddress = useTonAddress(false);
  const wallet = useTonWallet();
  const [tonConnectUI] = useTonConnectUI();
  const haptic = useHaptic();
  const [isTransacting, setIsTransacting] = useState(false);

  const connect = useCallback(async () => {
    haptic.impact('medium');
    await tonConnectUI.openModal();
  }, [tonConnectUI, haptic]);

  const disconnect = useCallback(async () => {
    haptic.impact('light');
    await tonConnectUI.disconnect();
    analytics.track('wallet_disconnected');
  }, [tonConnectUI, haptic]);

  const sendTransaction = useCallback(
    async (params: SendTransactionParams): Promise<TransactionResult> => {
      if (!wallet) {
        throw new Error('Wallet not connected');
      }

      setIsTransacting(true);
      haptic.impact('medium');
      analytics.track('transaction_initiated', { to: params.to, amount: params.amount });

      try {
        const transaction = {
          validUntil: Math.floor(Date.now() / 1000) + 300, // 5 minutes
          messages: [
            {
              address: params.to,
              amount: params.amount,
              ...(params.comment && {
                payload: params.comment,
              }),
            },
          ],
        };

        const result = await tonConnectUI.sendTransaction(transaction);

        haptic.notification('success');
        analytics.track('transaction_completed', { to: params.to, amount: params.amount });

        return result;
      } catch (error) {
        haptic.notification('error');
        analytics.track('transaction_failed', {
          to: params.to,
          amount: params.amount,
          error: error instanceof Error ? error.message : 'Unknown error',
        });
        throw error;
      } finally {
        setIsTransacting(false);
      }
    },
    [wallet, tonConnectUI, haptic]
  );

  // Helpers
  const formatAddress = useCallback((addr: string, chars = 4): string => {
    if (!addr) return '';
    return `${addr.slice(0, chars)}...${addr.slice(-chars)}`;
  }, []);

  const shortAddress = address ? formatAddress(address) : null;

  return {
    // Connection state
    isConnected: !!wallet,
    address,
    rawAddress,
    shortAddress,
    wallet,

    // Actions
    connect,
    disconnect,
    sendTransaction,

    // Transaction state
    isTransacting,

    // Helpers
    formatAddress,
  };
}

// Hook for listening to wallet connection changes
export function useWalletConnection(onConnect?: () => void, onDisconnect?: () => void) {
  const [tonConnectUI] = useTonConnectUI();

  const wallet = useTonWallet();

  // Track connection changes
  useState(() => {
    if (wallet && onConnect) {
      onConnect();
      analytics.track('wallet_connected', {
        walletName: wallet.device.appName,
        platform: wallet.device.platform,
      });
    }
  });

  return {
    isConnected: !!wallet,
    openModal: () => tonConnectUI.openModal(),
    closeModal: () => tonConnectUI.closeModal(),
  };
}
