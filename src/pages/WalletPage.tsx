import { PageContainer } from '@/components/layout/PageContainer';
import { WalletConnect } from '@/components/features/wallet/WalletConnect';

export default function WalletPage() {
  return (
    <PageContainer>
      <div className="wallet-page">
        <h1 className="wallet-page__title">Wallet</h1>
        <p className="wallet-page__subtitle">
          Connect your TON wallet to send and receive payments
        </p>

        <WalletConnect />
      </div>

      <style>{`
        .wallet-page {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-lg);
        }

        .wallet-page__title {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--tg-theme-text-color);
        }

        .wallet-page__subtitle {
          font-size: var(--font-size-md);
          color: var(--tg-theme-hint-color);
          margin-top: calc(-1 * var(--spacing-sm));
        }
      `}</style>
    </PageContainer>
  );
}
