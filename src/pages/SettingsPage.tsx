import { PageContainer } from '@/components/layout/PageContainer';
import { useAppStore } from '@/store/appStore';
import { usePopup } from '@/hooks/telegram/usePopup';
import { useHaptic } from '@/hooks/telegram/useHaptic';
import { useTelegram } from '@/providers/TelegramProvider';
import { RefreshCw, Trash2, Info, Moon, Bell } from 'lucide-react';

export default function SettingsPage() {
  const { resetOnboarding } = useAppStore();
  const popup = usePopup();
  const haptic = useHaptic();
  const { platform } = useTelegram();

  const handleResetOnboarding = async () => {
    haptic.impact('light');
    const confirmed = await popup.confirm(
      'This will show the onboarding screens again on next app launch.',
      'Reset Onboarding?'
    );
    if (confirmed) {
      resetOnboarding();
      haptic.notification('success');
    }
  };

  const handleClearData = async () => {
    haptic.impact('light');
    const confirmed = await popup.confirmDestructive(
      'This will clear all local data. You will need to set up the app again.',
      'Clear All Data?',
      'Clear'
    );
    if (confirmed) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const handleAbout = () => {
    haptic.impact('light');
    popup.alert(
      `Version: 1.0.0\nPlatform: ${platform}\n\nBuilt with Telegram Mini Apps SDK`,
      'About'
    );
  };

  return (
    <PageContainer>
      <div className="settings">
        <h1 className="settings__title">Settings</h1>

        <section className="settings__section">
          <h2 className="settings__section-title">Preferences</h2>
          <div className="settings__cards">
            <div className="settings__card">
              <div className="settings__card-icon">
                <Moon size={20} />
              </div>
              <div className="settings__card-content">
                <span className="settings__card-title">Theme</span>
                <span className="settings__card-description">Follows Telegram theme</span>
              </div>
            </div>

            <div className="settings__card">
              <div className="settings__card-icon">
                <Bell size={20} />
              </div>
              <div className="settings__card-content">
                <span className="settings__card-title">Notifications</span>
                <span className="settings__card-description">Managed by Telegram</span>
              </div>
            </div>
          </div>
        </section>

        <section className="settings__section">
          <h2 className="settings__section-title">Data</h2>
          <div className="settings__cards">
            <button className="settings__card settings__card--button" onClick={handleResetOnboarding}>
              <div className="settings__card-icon">
                <RefreshCw size={20} />
              </div>
              <div className="settings__card-content">
                <span className="settings__card-title">Reset Onboarding</span>
                <span className="settings__card-description">Show welcome screens again</span>
              </div>
            </button>

            <button className="settings__card settings__card--button settings__card--danger" onClick={handleClearData}>
              <div className="settings__card-icon">
                <Trash2 size={20} />
              </div>
              <div className="settings__card-content">
                <span className="settings__card-title">Clear All Data</span>
                <span className="settings__card-description">Remove all local storage</span>
              </div>
            </button>
          </div>
        </section>

        <section className="settings__section">
          <h2 className="settings__section-title">About</h2>
          <div className="settings__cards">
            <button className="settings__card settings__card--button" onClick={handleAbout}>
              <div className="settings__card-icon">
                <Info size={20} />
              </div>
              <div className="settings__card-content">
                <span className="settings__card-title">App Info</span>
                <span className="settings__card-description">Version and platform details</span>
              </div>
            </button>
          </div>
        </section>
      </div>

      <style>{`
        .settings {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-lg);
        }

        .settings__title {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--tg-theme-text-color);
        }

        .settings__section {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .settings__section-title {
          font-size: var(--font-size-sm);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--tg-theme-section-header-text-color);
        }

        .settings__cards {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xs);
        }

        .settings__card {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          padding: var(--spacing-md);
          background-color: var(--tg-theme-secondary-bg-color);
          border-radius: var(--border-radius-lg);
          border: none;
          text-align: left;
          color: var(--tg-theme-text-color);
        }

        .settings__card--button {
          cursor: pointer;
          transition: opacity var(--transition-fast);
        }

        .settings__card--button:active {
          opacity: 0.8;
        }

        .settings__card--danger .settings__card-icon {
          color: var(--tg-theme-destructive-text-color);
        }

        .settings__card-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--tg-theme-bg-color);
          border-radius: var(--border-radius-md);
          color: var(--tg-theme-button-color);
          flex-shrink: 0;
        }

        .settings__card-content {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .settings__card-title {
          font-size: var(--font-size-md);
          font-weight: 500;
        }

        .settings__card-description {
          font-size: var(--font-size-sm);
          color: var(--tg-theme-hint-color);
        }
      `}</style>
    </PageContainer>
  );
}
