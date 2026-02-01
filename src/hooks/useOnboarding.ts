import { useCallback } from 'react';
import { useAppStore } from '@/store/appStore';
import { useCloudStorage } from './telegram/useCloudStorage';
import { analytics } from '@/services/analytics';

interface OnboardingState {
  completed: boolean;
  completedAt?: number;
  skipped?: boolean;
}

export function useOnboarding() {
  const {
    hasSeenOnboarding,
    onboardingStep,
    completeOnboarding,
    setOnboardingStep,
    resetOnboarding,
  } = useAppStore();

  const { value: cloudOnboarding, save: saveToCloud } = useCloudStorage<OnboardingState>(
    'onboarding',
    { completed: false }
  );

  // Sync with cloud storage on mount
  if (cloudOnboarding.completed && !hasSeenOnboarding) {
    completeOnboarding();
  }

  const complete = useCallback(async () => {
    completeOnboarding();
    await saveToCloud({
      completed: true,
      completedAt: Date.now(),
      skipped: false,
    });
    analytics.track('onboarding_completed', { step: onboardingStep });
  }, [completeOnboarding, saveToCloud, onboardingStep]);

  const skip = useCallback(async () => {
    completeOnboarding();
    await saveToCloud({
      completed: true,
      completedAt: Date.now(),
      skipped: true,
    });
    analytics.track('onboarding_skipped', { step: onboardingStep });
  }, [completeOnboarding, saveToCloud, onboardingStep]);

  const nextStep = useCallback(() => {
    setOnboardingStep(onboardingStep + 1);
  }, [onboardingStep, setOnboardingStep]);

  const prevStep = useCallback(() => {
    if (onboardingStep > 0) {
      setOnboardingStep(onboardingStep - 1);
    }
  }, [onboardingStep, setOnboardingStep]);

  const goToStep = useCallback(
    (step: number) => {
      setOnboardingStep(step);
    },
    [setOnboardingStep]
  );

  const reset = useCallback(async () => {
    resetOnboarding();
    await saveToCloud({ completed: false });
  }, [resetOnboarding, saveToCloud]);

  return {
    // State
    isOnboarding: !hasSeenOnboarding,
    currentStep: onboardingStep,
    hasCompleted: hasSeenOnboarding,

    // Actions
    complete,
    skip,
    nextStep,
    prevStep,
    goToStep,
    reset,
  };
}
