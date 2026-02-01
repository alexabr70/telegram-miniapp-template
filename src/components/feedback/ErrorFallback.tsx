import { AlertCircle, RefreshCw, RotateCcw } from 'lucide-react';

interface ErrorFallbackProps {
  error: Error | null;
  onRetry?: () => void;
  onReload?: () => void;
}

export function ErrorFallback({ error, onRetry, onReload }: ErrorFallbackProps) {
  return (
    <div className="error-fallback">
      <div className="error-fallback__icon">
        <AlertCircle size={48} />
      </div>

      <h2 className="error-fallback__title">Something went wrong</h2>

      <p className="error-fallback__message">
        {error?.message || 'An unexpected error occurred'}
      </p>

      <div className="error-fallback__actions">
        {onRetry && (
          <button className="error-fallback__button" onClick={onRetry}>
            <RotateCcw size={18} />
            Try Again
          </button>
        )}

        {onReload && (
          <button className="error-fallback__button error-fallback__button--secondary" onClick={onReload}>
            <RefreshCw size={18} />
            Reload App
          </button>
        )}
      </div>

      <style>{`
        .error-fallback {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          padding: var(--spacing-lg);
          text-align: center;
          background-color: var(--tg-theme-bg-color);
          color: var(--tg-theme-text-color);
        }

        .error-fallback__icon {
          color: var(--tg-theme-destructive-text-color);
          margin-bottom: var(--spacing-md);
        }

        .error-fallback__title {
          font-size: var(--font-size-xl);
          font-weight: 600;
          margin-bottom: var(--spacing-sm);
        }

        .error-fallback__message {
          font-size: var(--font-size-md);
          color: var(--tg-theme-hint-color);
          margin-bottom: var(--spacing-lg);
          max-width: 300px;
        }

        .error-fallback__actions {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
          width: 100%;
          max-width: 200px;
        }

        .error-fallback__button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--spacing-sm);
          padding: var(--spacing-md);
          border: none;
          border-radius: var(--border-radius-md);
          font-size: var(--font-size-md);
          font-weight: 500;
          cursor: pointer;
          transition: opacity var(--transition-fast);
          background-color: var(--tg-theme-button-color);
          color: var(--tg-theme-button-text-color);
        }

        .error-fallback__button:active {
          opacity: 0.8;
        }

        .error-fallback__button--secondary {
          background-color: var(--tg-theme-secondary-bg-color);
          color: var(--tg-theme-text-color);
        }
      `}</style>
    </div>
  );
}
