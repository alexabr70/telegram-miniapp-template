import { PageContainer } from '@/components/layout/PageContainer';
import { useTelegram } from '@/providers/TelegramProvider';
import { User, Crown, Globe, Hash } from 'lucide-react';

export default function ProfilePage() {
  const { userId, username, firstName, lastName, isPremium, languageCode } = useTelegram();

  const fullName = [firstName, lastName].filter(Boolean).join(' ') || 'Unknown';

  return (
    <PageContainer>
      <div className="profile">
        {/* Avatar */}
        <div className="profile__avatar">
          <User size={48} />
          {isPremium && (
            <div className="profile__premium-badge">
              <Crown size={14} />
            </div>
          )}
        </div>

        {/* Name */}
        <h1 className="profile__name">{fullName}</h1>
        {username && <p className="profile__username">@{username}</p>}

        {/* Info Cards */}
        <div className="profile__info">
          <div className="profile__info-card">
            <div className="profile__info-icon">
              <Hash size={20} />
            </div>
            <div className="profile__info-content">
              <span className="profile__info-label">User ID</span>
              <span className="profile__info-value">{userId || 'N/A'}</span>
            </div>
          </div>

          <div className="profile__info-card">
            <div className="profile__info-icon">
              <Globe size={20} />
            </div>
            <div className="profile__info-content">
              <span className="profile__info-label">Language</span>
              <span className="profile__info-value">{languageCode.toUpperCase()}</span>
            </div>
          </div>

          <div className="profile__info-card">
            <div className="profile__info-icon">
              <Crown size={20} />
            </div>
            <div className="profile__info-content">
              <span className="profile__info-label">Premium</span>
              <span className="profile__info-value">{isPremium ? 'Yes' : 'No'}</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .profile {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding-top: var(--spacing-lg);
        }

        .profile__avatar {
          position: relative;
          width: 100px;
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--tg-theme-secondary-bg-color);
          border-radius: var(--border-radius-full);
          color: var(--tg-theme-hint-color);
          margin-bottom: var(--spacing-md);
        }

        .profile__premium-badge {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--tg-theme-accent-text-color);
          color: white;
          border-radius: var(--border-radius-full);
          border: 2px solid var(--tg-theme-bg-color);
        }

        .profile__name {
          font-size: var(--font-size-xl);
          font-weight: 700;
          color: var(--tg-theme-text-color);
          margin-bottom: var(--spacing-xs);
        }

        .profile__username {
          font-size: var(--font-size-md);
          color: var(--tg-theme-hint-color);
          margin-bottom: var(--spacing-lg);
        }

        .profile__info {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .profile__info-card {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          padding: var(--spacing-md);
          background-color: var(--tg-theme-secondary-bg-color);
          border-radius: var(--border-radius-lg);
        }

        .profile__info-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--tg-theme-bg-color);
          border-radius: var(--border-radius-md);
          color: var(--tg-theme-button-color);
        }

        .profile__info-content {
          display: flex;
          flex-direction: column;
        }

        .profile__info-label {
          font-size: var(--font-size-sm);
          color: var(--tg-theme-hint-color);
        }

        .profile__info-value {
          font-size: var(--font-size-md);
          font-weight: 500;
          color: var(--tg-theme-text-color);
        }
      `}</style>
    </PageContainer>
  );
}
