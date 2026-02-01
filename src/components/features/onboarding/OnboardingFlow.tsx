import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Shield, Zap } from 'lucide-react';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useMainButton } from '@/hooks/telegram/useMainButton';
import { useHaptic } from '@/hooks/telegram/useHaptic';
import { analytics } from '@/services/analytics';
import { useEffect } from 'react';

interface OnboardingStep {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
}

const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    icon: Sparkles,
    title: 'Welcome!',
    description: 'Experience the future of Telegram apps. Get started in seconds.',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your data stays safe. We use Telegram authentication - no passwords needed.',
  },
  {
    icon: Zap,
    title: 'Ready to Go',
    description: "You're all set! Explore the app and discover what you can do.",
  },
];

export function OnboardingFlow() {
  const { currentStep, nextStep, complete, skip } = useOnboarding();
  const haptic = useHaptic();

  const isLastStep = currentStep === ONBOARDING_STEPS.length - 1;
  const step = ONBOARDING_STEPS[currentStep];
  const StepIcon = step?.icon;

  // Track onboarding start
  useEffect(() => {
    analytics.track('onboarding_started');
  }, []);

  const handleNext = async () => {
    haptic.impact('light');
    if (isLastStep) {
      await complete();
    } else {
      nextStep();
    }
  };

  const handleSkip = async () => {
    haptic.impact('light');
    await skip();
  };

  useMainButton({
    text: isLastStep ? 'Get Started' : 'Continue',
    onClick: handleNext,
  });

  if (!step) {
    return null;
  }

  return (
    <div className="onboarding">
      <button className="onboarding__skip" onClick={handleSkip}>
        Skip
      </button>

      <div className="onboarding__content">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="onboarding__step"
          >
            <div className="onboarding__icon">
              <StepIcon size={64} />
            </div>
            <h1 className="onboarding__title">{step.title}</h1>
            <p className="onboarding__description">{step.description}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="onboarding__indicators">
        {ONBOARDING_STEPS.map((_, index) => (
          <div
            key={index}
            className={`onboarding__indicator ${
              index === currentStep ? 'onboarding__indicator--active' : ''
            }`}
          />
        ))}
      </div>

      <style>{`
        .onboarding {
          display: flex;
          flex-direction: column;
          min-height: var(--viewport-height);
          padding: var(--spacing-lg);
          padding-top: calc(var(--spacing-lg) + var(--safe-area-top));
          padding-bottom: calc(var(--spacing-2xl) + 64px);
          background-color: var(--tg-theme-bg-color);
        }

        .onboarding__skip {
          align-self: flex-end;
          padding: var(--spacing-sm) var(--spacing-md);
          border: none;
          background: none;
          color: var(--tg-theme-hint-color);
          font-size: var(--font-size-md);
          cursor: pointer;
        }

        .onboarding__content {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .onboarding__step {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          max-width: 300px;
        }

        .onboarding__icon {
          width: 120px;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--spacing-lg);
          border-radius: var(--border-radius-xl);
          background-color: var(--tg-theme-secondary-bg-color);
          color: var(--tg-theme-button-color);
        }

        .onboarding__title {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          margin-bottom: var(--spacing-sm);
          color: var(--tg-theme-text-color);
        }

        .onboarding__description {
          font-size: var(--font-size-md);
          color: var(--tg-theme-hint-color);
          line-height: 1.5;
        }

        .onboarding__indicators {
          display: flex;
          justify-content: center;
          gap: var(--spacing-sm);
        }

        .onboarding__indicator {
          width: 8px;
          height: 8px;
          border-radius: var(--border-radius-full);
          background-color: var(--tg-theme-secondary-bg-color);
          transition: all var(--transition-normal);
        }

        .onboarding__indicator--active {
          width: 24px;
          background-color: var(--tg-theme-button-color);
        }
      `}</style>
    </div>
  );
}
