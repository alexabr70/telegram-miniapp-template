import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Wallet, User, Settings } from 'lucide-react';
import { useHaptic } from '@/hooks/telegram/useHaptic';

interface Tab {
  path: string;
  icon: React.ComponentType<{ size?: number }>;
  label: string;
}

const TABS: Tab[] = [
  { path: '/home', icon: Home, label: 'Home' },
  { path: '/wallet', icon: Wallet, label: 'Wallet' },
  { path: '/profile', icon: User, label: 'Profile' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export function TabBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const haptic = useHaptic();

  const handleTabClick = (path: string) => {
    if (location.pathname !== path) {
      haptic.selection();
      navigate(path);
    }
  };

  return (
    <nav className="tab-bar">
      {TABS.map(({ path, icon: Icon, label }) => {
        const isActive = location.pathname === path;

        return (
          <button
            key={path}
            className={`tab-bar__item ${isActive ? 'tab-bar__item--active' : ''}`}
            onClick={() => handleTabClick(path)}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
          >
            <div className="tab-bar__icon">
              <Icon size={24} />
              {isActive && (
                <motion.div
                  className="tab-bar__indicator"
                  layoutId="activeTab"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </div>
            <span className="tab-bar__label">{label}</span>
          </button>
        );
      })}

      <style>{`
        .tab-bar {
          display: flex;
          justify-content: space-around;
          align-items: center;
          padding: var(--spacing-sm) var(--spacing-md);
          padding-bottom: calc(var(--spacing-sm) + var(--safe-area-bottom));
          background-color: var(--tg-theme-bg-color);
          border-top: 1px solid var(--tg-theme-secondary-bg-color);
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 100;
        }

        .tab-bar__item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          padding: var(--spacing-xs) var(--spacing-md);
          border: none;
          background: none;
          color: var(--tg-theme-hint-color);
          cursor: pointer;
          transition: color var(--transition-fast);
          min-width: 64px;
        }

        .tab-bar__item--active {
          color: var(--tg-theme-button-color);
        }

        .tab-bar__icon {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .tab-bar__indicator {
          position: absolute;
          inset: -4px;
          background-color: var(--tg-theme-button-color);
          opacity: 0.1;
          border-radius: var(--border-radius-md);
        }

        .tab-bar__label {
          font-size: var(--font-size-xs);
          font-weight: 500;
        }
      `}</style>
    </nav>
  );
}
