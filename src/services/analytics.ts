type EventName =
  | 'app_opened'
  | 'onboarding_started'
  | 'onboarding_skipped'
  | 'onboarding_completed'
  | 'page_viewed'
  | 'button_clicked'
  | 'wallet_connected'
  | 'wallet_disconnected'
  | 'transaction_initiated'
  | 'transaction_completed'
  | 'transaction_failed'
  | 'error_occurred';

interface EventParams {
  [key: string]: string | number | boolean | undefined;
}

interface ErrorInfo {
  type: string;
  message: string;
  stack?: string;
  componentStack?: string;
}

class AnalyticsService {
  private userId: string | null = null;
  private sessionId: string;

  constructor() {
    this.sessionId = this.generateSessionId();
  }

  private generateSessionId(): string {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  }

  init(userId: string | number) {
    this.userId = String(userId);
    this.track('app_opened', {
      platform: window.Telegram?.WebApp?.platform,
      version: window.Telegram?.WebApp?.version,
    });
  }

  track(event: EventName, params?: EventParams) {
    const payload = {
      event,
      userId: this.userId,
      sessionId: this.sessionId,
      timestamp: Date.now(),
      platform: window.Telegram?.WebApp?.platform || 'unknown',
      ...params,
    };

    // Development logging
    if (import.meta.env.DEV) {
      console.log('[Analytics]', event, params);
    }

    // Production: send to backend
    if (import.meta.env.PROD) {
      this.sendToBackend(payload);
    }
  }

  trackError(error: ErrorInfo) {
    this.track('error_occurred', {
      errorType: error.type,
      errorMessage: error.message,
    });

    // In production, also send to error tracking service
    if (import.meta.env.PROD) {
      // Example: Sentry.captureException(error);
    }
  }

  trackPageView(pageName: string) {
    this.track('page_viewed', { page: pageName });
  }

  trackButtonClick(buttonName: string, context?: string) {
    this.track('button_clicked', { button: buttonName, context });
  }

  private async sendToBackend(payload: unknown) {
    try {
      const initData = window.Telegram?.WebApp?.initData || '';
      await fetch('/api/analytics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Telegram-Init-Data': initData,
        },
        body: JSON.stringify(payload),
      });
    } catch {
      // Silently fail - analytics should not break the app
    }
  }
}

export const analytics = new AnalyticsService();
