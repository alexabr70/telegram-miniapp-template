import { useCallback } from 'react';
import { useHaptic } from './useHaptic';

interface PopupButton {
  id: string;
  type?: 'default' | 'ok' | 'close' | 'cancel' | 'destructive';
  text?: string;
}

interface PopupOptions {
  title?: string;
  message: string;
  buttons?: PopupButton[];
}

export function usePopup() {
  const haptic = useHaptic();

  const show = useCallback(
    async (options: PopupOptions): Promise<string | null> => {
      const tg = window.Telegram?.WebApp;

      if (!tg?.showPopup) {
        // Fallback for non-Telegram environment
        const confirmed = window.confirm(
          options.title ? `${options.title}\n\n${options.message}` : options.message
        );
        return confirmed ? 'ok' : 'cancel';
      }

      haptic.impact('light');

      return new Promise((resolve) => {
        tg.showPopup(
          {
            title: options.title,
            message: options.message,
            buttons: options.buttons || [{ id: 'ok', type: 'ok' }],
          },
          (buttonId) => {
            resolve(buttonId || null);
          }
        );
      });
    },
    [haptic]
  );

  const alert = useCallback(
    async (message: string, title?: string): Promise<void> => {
      await show({
        title,
        message,
        buttons: [{ id: 'ok', type: 'ok' }],
      });
    },
    [show]
  );

  const confirm = useCallback(
    async (message: string, title?: string): Promise<boolean> => {
      const result = await show({
        title,
        message,
        buttons: [
          { id: 'cancel', type: 'cancel', text: 'Cancel' },
          { id: 'ok', type: 'ok', text: 'OK' },
        ],
      });
      return result === 'ok';
    },
    [show]
  );

  const confirmDestructive = useCallback(
    async (message: string, title?: string, actionText = 'Delete'): Promise<boolean> => {
      const result = await show({
        title,
        message,
        buttons: [
          { id: 'cancel', type: 'cancel', text: 'Cancel' },
          { id: 'delete', type: 'destructive', text: actionText },
        ],
      });
      return result === 'delete';
    },
    [show]
  );

  return {
    show,
    alert,
    confirm,
    confirmDestructive,
  };
}
