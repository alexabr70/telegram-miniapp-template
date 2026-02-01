import { Loader2 } from 'lucide-react';

interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({ message = 'Loading...' }: LoadingScreenProps) {
  return (
    <div className="loading-screen">
      <div className="loading-screen__spinner">
        <Loader2 size={40} className="animate-spin" />
      </div>
      <p className="loading-screen__message">{message}</p>

      <style>{`
        .loading-screen {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          padding: var(--spacing-lg);
          background-color: var(--tg-theme-bg-color);
          color: var(--tg-theme-text-color);
        }

        .loading-screen__spinner {
          color: var(--tg-theme-button-color);
          margin-bottom: var(--spacing-md);
        }

        .loading-screen__message {
          font-size: var(--font-size-md);
          color: var(--tg-theme-hint-color);
        }
      `}</style>
    </div>
  );
}
