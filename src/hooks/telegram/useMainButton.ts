import { useEffect, useCallback, useRef, useState } from 'react';
import { useHaptic } from './useHaptic';

interface UseMainButtonOptions {
  text: string;
  onClick: () => void | Promise<void>;
  disabled?: boolean;
  loading?: boolean;
  visible?: boolean;
  color?: string;
  textColor?: string;
}

export function useMainButton(options: UseMainButtonOptions) {
  const haptic = useHaptic();
  const isProcessingRef = useRef(false);
  const callbackRef = useRef(options.onClick);

  // Keep callback ref updated
  callbackRef.current = options.onClick;

  useEffect(() => {
    const mainButton = window.Telegram?.WebApp?.MainButton;
    if (!mainButton) return;

    const handleClick = async () => {
      if (options.disabled || options.loading || isProcessingRef.current) {
        return;
      }

      isProcessingRef.current = true;
      haptic.impact('medium');

      try {
        await callbackRef.current();
      } catch (error) {
        haptic.notification('error');
        console.error('MainButton click error:', error);
      } finally {
        isProcessingRef.current = false;
      }
    };

    // Configure button
    mainButton.setText(options.text);

    if (options.color) {
      mainButton.color = options.color;
    }
    if (options.textColor) {
      mainButton.textColor = options.textColor;
    }

    if (options.loading) {
      mainButton.showProgress();
    } else {
      mainButton.hideProgress();
    }

    if (options.disabled || options.loading) {
      mainButton.disable();
    } else {
      mainButton.enable();
    }

    if (options.visible !== false) {
      mainButton.show();
    } else {
      mainButton.hide();
    }

    mainButton.onClick(handleClick);

    return () => {
      mainButton.offClick(handleClick);
    };
  }, [options.text, options.disabled, options.loading, options.visible, options.color, options.textColor, haptic]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      window.Telegram?.WebApp?.MainButton?.hide();
    };
  }, []);

  const mainButton = window.Telegram?.WebApp?.MainButton;

  return {
    show: () => mainButton?.show(),
    hide: () => mainButton?.hide(),
    setLoading: (loading: boolean) => {
      if (loading) {
        mainButton?.showProgress();
      } else {
        mainButton?.hideProgress();
      }
    },
    setText: (text: string) => mainButton?.setText(text),
    enable: () => mainButton?.enable(),
    disable: () => mainButton?.disable(),
  };
}

// Hook to check if MainButton is visible (for layout purposes)
export function useMainButtonVisible(): boolean {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const checkVisibility = () => {
      setIsVisible(window.Telegram?.WebApp?.MainButton?.isVisible ?? false);
    };

    checkVisibility();
    const interval = setInterval(checkVisibility, 100);

    return () => clearInterval(interval);
  }, []);

  return isVisible;
}
