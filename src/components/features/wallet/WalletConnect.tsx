import { TonConnectButton } from '@tonconnect/ui-react';
import { Wallet, LogOut, ExternalLink } from 'lucide-react';
import { useWallet } from '@/hooks/useWallet';
import { useHaptic } from '@/hooks/telegram/useHaptic';

interface WalletConnectProps {
  showBalance?: boolean;
}

export function WalletConnect({ showBalance = false }: WalletConnectProps) {
  const { isConnected, shortAddress, disconnect } = useWallet();
  const haptic = useHaptic();

  const handleDisconnect = async () => {
    haptic.impact('light');
    await disconnect();
  };

  if (!isConnected) {
    return (
      <div className="wallet-connect">
        <div className="wallet-connect__prompt">
          <div className="wallet-connect__icon">
            <Wallet size={32} />
          </div>
          <h3 className="wallet-connect__title">Connect Wallet</h3>
          <p className="wallet-connect__description">
            Connect your TON wallet to send and receive payments
          </p>
        </div>
        <TonConnectButton />

        <style>{`
          .wallet-connect {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: var(--spacing-lg);
            background-color: var(--tg-theme-secondary-bg-color);
            border-radius: var(--border-radius-lg);
          }

          .wallet-connect__prompt {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            margin-bottom: var(--spacing-lg);
          }

          .wallet-connect__icon {
            width: 64px;
            height: 64px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: var(--spacing-md);
            border-radius: var(--border-radius-full);
            background-color: var(--tg-theme-button-color);
            color: var(--tg-theme-button-text-color);
          }

          .wallet-connect__title {
            font-size: var(--font-size-lg);
            font-weight: 600;
            margin-bottom: var(--spacing-xs);
            color: var(--tg-theme-text-color);
          }

          .wallet-connect__description {
            font-size: var(--font-size-sm);
            color: var(--tg-theme-hint-color);
            max-width: 250px;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="wallet-connected">
      <div className="wallet-connected__info">
        <div className="wallet-connected__icon">
          <Wallet size={24} />
        </div>
        <div className="wallet-connected__details">
          <span className="wallet-connected__label">Connected Wallet</span>
          <span className="wallet-connected__address">{shortAddress}</span>
        </div>
      </div>

      <div className="wallet-connected__actions">
        <button className="wallet-connected__button" onClick={handleDisconnect}>
          <LogOut size={18} />
          Disconnect
        </button>
      </div>

      <style>{`
        .wallet-connected {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
          padding: var(--spacing-md);
          background-color: var(--tg-theme-secondary-bg-color);
          border-radius: var(--border-radius-lg);
        }

        .wallet-connected__info {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }

        .wallet-connected__icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--border-radius-full);
          background-color: var(--tg-theme-button-color);
          color: var(--tg-theme-button-text-color);
        }

        .wallet-connected__details {
          display: flex;
          flex-direction: column;
        }

        .wallet-connected__label {
          font-size: var(--font-size-sm);
          color: var(--tg-theme-hint-color);
        }

        .wallet-connected__address {
          font-size: var(--font-size-md);
          font-weight: 600;
          color: var(--tg-theme-text-color);
          font-family: monospace;
        }

        .wallet-connected__actions {
          display: flex;
          gap: var(--spacing-sm);
        }

        .wallet-connected__button {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          padding: var(--spacing-sm) var(--spacing-md);
          border: none;
          border-radius: var(--border-radius-md);
          background-color: var(--tg-theme-bg-color);
          color: var(--tg-theme-text-color);
          font-size: var(--font-size-sm);
          cursor: pointer;
          transition: opacity var(--transition-fast);
        }

        .wallet-connected__button:active {
          opacity: 0.7;
        }
      `}</style>
    </div>
  );
}
