import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  // UI State
  activeTab: string;
  isMenuOpen: boolean;

  // Onboarding
  hasSeenOnboarding: boolean;
  onboardingStep: number;

  // Notifications
  notificationPermission: 'default' | 'granted' | 'denied';

  // Actions
  setActiveTab: (tab: string) => void;
  setMenuOpen: (open: boolean) => void;
  completeOnboarding: () => void;
  setOnboardingStep: (step: number) => void;
  resetOnboarding: () => void;
  setNotificationPermission: (permission: 'default' | 'granted' | 'denied') => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Initial state
      activeTab: 'home',
      isMenuOpen: false,
      hasSeenOnboarding: false,
      onboardingStep: 0,
      notificationPermission: 'default',

      // Actions
      setActiveTab: (tab) => set({ activeTab: tab }),
      setMenuOpen: (open) => set({ isMenuOpen: open }),
      completeOnboarding: () => set({ hasSeenOnboarding: true, onboardingStep: 0 }),
      setOnboardingStep: (step) => set({ onboardingStep: step }),
      resetOnboarding: () => set({ hasSeenOnboarding: false, onboardingStep: 0 }),
      setNotificationPermission: (permission) => set({ notificationPermission: permission }),
    }),
    {
      name: 'app-storage',
      // Only persist these fields
      partialize: (state) => ({
        hasSeenOnboarding: state.hasSeenOnboarding,
        activeTab: state.activeTab,
        notificationPermission: state.notificationPermission,
      }),
    }
  )
);

// Selectors
export const useActiveTab = () => useAppStore((state) => state.activeTab);
export const useIsMenuOpen = () => useAppStore((state) => state.isMenuOpen);
export const useHasSeenOnboarding = () => useAppStore((state) => state.hasSeenOnboarding);
export const useOnboardingStep = () => useAppStore((state) => state.onboardingStep);
