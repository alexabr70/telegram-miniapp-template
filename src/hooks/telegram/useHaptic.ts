import { useCallback } from 'react';

type ImpactStyle = 'light' | 'medium' | 'heavy' | 'rigid' | 'soft';
type NotificationType = 'success' | 'warning' | 'error';

export function useHaptic() {
  const hapticFeedback = window.Telegram?.WebApp?.HapticFeedback;

  const impact = useCallback(
    (style: ImpactStyle = 'medium') => {
      try {
        hapticFeedback?.impactOccurred(style);
      } catch {
        // Haptic feedback not available
      }
    },
    [hapticFeedback]
  );

  const notification = useCallback(
    (type: NotificationType) => {
      try {
        hapticFeedback?.notificationOccurred(type);
      } catch {
        // Haptic feedback not available
      }
    },
    [hapticFeedback]
  );

  const selection = useCallback(() => {
    try {
      hapticFeedback?.selectionChanged();
    } catch {
      // Haptic feedback not available
    }
  }, [hapticFeedback]);

  return {
    impact,
    notification,
    selection,
    // Convenience methods
    light: () => impact('light'),
    medium: () => impact('medium'),
    heavy: () => impact('heavy'),
    success: () => notification('success'),
    warning: () => notification('warning'),
    error: () => notification('error'),
  };
}
