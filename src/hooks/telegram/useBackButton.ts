import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useCallback, useRef } from 'react';
import { useHaptic } from './useHaptic';

interface UseBackButtonOptions {
  /**
   * Show/hide the back button manually
   */
  visible?: boolean;
  /**
   * Custom handler. If not provided, navigates back
   */
  onBack?: () => void;
  /**
   * Paths where the back button should be hidden (e.g., ['/home', '/'])
   */
  hideOnPaths?: string[];
}

export function useBackButton(options: UseBackButtonOptions = {}) {
  const navigate = useNavigate();
  const location = useLocation();
  const haptic = useHaptic();
  const callbackRef = useRef(options.onBack);

  const { visible, hideOnPaths = ['/', '/home'] } = options;

  // Keep callback ref updated
  callbackRef.current = options.onBack;

  const handleBack = useCallback(() => {
    haptic.impact('light');

    if (callbackRef.current) {
      callbackRef.current();
    } else {
      navigate(-1);
    }
  }, [navigate, haptic]);

  useEffect(() => {
    const backButton = window.Telegram?.WebApp?.BackButton;
    if (!backButton) return;

    // Determine visibility
    const isHiddenPath = hideOnPaths.includes(location.pathname);
    const shouldShow = visible !== undefined ? visible : !isHiddenPath;

    if (shouldShow) {
      backButton.show();
    } else {
      backButton.hide();
    }

    backButton.onClick(handleBack);

    return () => {
      backButton.offClick(handleBack);
    };
  }, [location.pathname, visible, hideOnPaths, handleBack]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      window.Telegram?.WebApp?.BackButton?.hide();
    };
  }, []);

  const backButton = window.Telegram?.WebApp?.BackButton;

  return {
    show: () => backButton?.show(),
    hide: () => backButton?.hide(),
    isVisible: backButton?.isVisible ?? false,
  };
}
