import { Providers } from '@/providers';
import { Router } from './Router';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { LoadingScreen } from '@/components/feedback/LoadingScreen';
import { useTelegram } from '@/providers/TelegramProvider';
import { useEffect } from 'react';
import { analytics } from '@/services/analytics';

function AppContent() {
  const { isReady, userId } = useTelegram();

  // Initialize analytics when user is available
  useEffect(() => {
    if (userId) {
      analytics.init(userId);
    }
  }, [userId]);

  if (!isReady) {
    return <LoadingScreen message="Initializing..." />;
  }

  return <Router />;
}

export function App() {
  return (
    <ErrorBoundary>
      <Providers>
        <AppContent />
      </Providers>
    </ErrorBoundary>
  );
}
