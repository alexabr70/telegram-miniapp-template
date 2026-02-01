import { PageContainer } from '@/components/layout/PageContainer';
import { useTelegram } from '@/providers/TelegramProvider';
import { useHaptic } from '@/hooks/telegram/useHaptic';
import { Sparkles, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const { firstName, isPremium } = useTelegram();
  const haptic = useHaptic();
  const navigate = useNavigate();

  const handleCardClick = (path: string) => {
    haptic.impact('light');
    navigate(path);
  };

  return (
    <PageContainer>
      <div className="home">
        {/* Header */}
        <div className="home__header">
          <h1 className="home__greeting">
            Hello, {firstName || 'User'}!
            {isPremium && <Sparkles size={20} className="home__premium" />}
          </h1>
          <p className="home__subtitle">Welcome to your Mini App</p>
        </div>

        {/* Quick Actions */}
        <section className="home__section">
          <h2 className="home__section-title">Quick Actions</h2>
          <div className="home__cards">
            <button className="home__card" onClick={() => handleCardClick('/wallet')}>
              <div className="home__card-content">
                <span className="home__card-title">Wallet</span>
                <span className="home__card-description">Manage your TON wallet</span>
              </div>
              <ChevronRight size={20} />
            </button>

            <button className="home__card" onClick={() => handleCardClick('/profile')}>
              <div className="home__card-content">
                <span className="home__card-title">Profile</span>
                <span className="home__card-description">View your profile</span>
              </div>
              <ChevronRight size={20} />
            </button>

            <button className="home__card" onClick={() => handleCardClick('/settings')}>
              <div className="home__card-content">
                <span className="home__card-title">Settings</span>
                <span className="home__card-description">App preferences</span>
              </div>
              <ChevronRight size={20} />
            </button>
          </div>
        </section>
      </div>

      <style>{`
        .home {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-lg);
        }

        .home__header {
          padding: var(--spacing-md) 0;
        }

        .home__greeting {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--tg-theme-text-color);
          margin-bottom: var(--spacing-xs);
        }

        .home__premium {
          color: var(--tg-theme-accent-text-color);
        }

        .home__subtitle {
          font-size: var(--font-size-md);
          color: var(--tg-theme-hint-color);
        }

        .home__section {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .home__section-title {
          font-size: var(--font-size-sm);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--tg-theme-section-header-text-color);
        }

        .home__cards {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .home__card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--spacing-md);
          background-color: var(--tg-theme-secondary-bg-color);
          border: none;
          border-radius: var(--border-radius-lg);
          cursor: pointer;
          text-align: left;
          color: var(--tg-theme-text-color);
          transition: transform var(--transition-fast), opacity var(--transition-fast);
        }

        .home__card:active {
          transform: scale(0.98);
          opacity: 0.9;
        }

        .home__card-content {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .home__card-title {
          font-size: var(--font-size-md);
          font-weight: 600;
        }

        .home__card-description {
          font-size: var(--font-size-sm);
          color: var(--tg-theme-hint-color);
        }
      `}</style>
    </PageContainer>
  );
}
