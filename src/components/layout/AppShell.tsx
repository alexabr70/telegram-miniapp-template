import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { TabBar } from './TabBar';
import { SafeArea } from './SafeArea';
import { useMainButtonVisible } from '@/hooks/telegram/useMainButton';
import { useBackButton } from '@/hooks/telegram/useBackButton';

interface AppShellProps {
  children: ReactNode;
  showTabBar?: boolean;
  header?: ReactNode;
}

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

const pageTransition = {
  type: 'tween',
  ease: 'easeOut',
  duration: 0.2,
};

export function AppShell({ children, showTabBar = true, header }: AppShellProps) {
  const location = useLocation();
  const isMainButtonVisible = useMainButtonVisible();

  // Initialize back button behavior
  useBackButton();

  return (
    <div className="app-shell">
      <SafeArea position="top" />

      {header}

      <main className="app-shell__content">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
            className="app-shell__page"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Spacer for MainButton */}
      {isMainButtonVisible && <div className="app-shell__main-button-spacer" />}

      {/* Spacer for TabBar */}
      {showTabBar && <div className="app-shell__tab-bar-spacer" />}

      {showTabBar && <TabBar />}

      <style>{`
        .app-shell {
          display: flex;
          flex-direction: column;
          min-height: var(--viewport-height);
          background-color: var(--tg-theme-bg-color);
        }

        .app-shell__content {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow-x: hidden;
        }

        .app-shell__page {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .app-shell__main-button-spacer {
          height: 64px;
          flex-shrink: 0;
        }

        .app-shell__tab-bar-spacer {
          height: calc(60px + var(--safe-area-bottom));
          flex-shrink: 0;
        }
      `}</style>
    </div>
  );
}
