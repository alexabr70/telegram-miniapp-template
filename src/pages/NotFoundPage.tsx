import { PageContainer } from '@/components/layout/PageContainer';
import { useNavigate } from 'react-router-dom';
import { useHaptic } from '@/hooks/telegram/useHaptic';
import { Home, AlertCircle } from 'lucide-react';

export default function NotFoundPage() {
  const navigate = useNavigate();
  const haptic = useHaptic();

  const handleGoHome = () => {
    haptic.impact('light');
    navigate('/home');
  };

  return (
    <PageContainer centered>
      <div className="not-found">
        <div className="not-found__icon">
          <AlertCircle size={48} />
        </div>
        <h1 className="not-found__title">Page Not Found</h1>
        <p className="not-found__description">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <button className="not-found__button" onClick={handleGoHome}>
          <Home size={18} />
          Go to Home
        </button>
      </div>

      <style>{`
        .not-found {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: var(--spacing-lg);
        }

        .not-found__icon {
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--tg-theme-secondary-bg-color);
          border-radius: var(--border-radius-full);
          color: var(--tg-theme-hint-color);
          margin-bottom: var(--spacing-lg);
        }

        .not-found__title {
          font-size: var(--font-size-xl);
          font-weight: 700;
          color: var(--tg-theme-text-color);
          margin-bottom: var(--spacing-sm);
        }

        .not-found__description {
          font-size: var(--font-size-md);
          color: var(--tg-theme-hint-color);
          margin-bottom: var(--spacing-lg);
          max-width: 280px;
        }

        .not-found__button {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          padding: var(--spacing-md) var(--spacing-lg);
          background-color: var(--tg-theme-button-color);
          color: var(--tg-theme-button-text-color);
          border: none;
          border-radius: var(--border-radius-md);
          font-size: var(--font-size-md);
          font-weight: 500;
          cursor: pointer;
          transition: opacity var(--transition-fast);
        }

        .not-found__button:active {
          opacity: 0.8;
        }
      `}</style>
    </PageContainer>
  );
}
