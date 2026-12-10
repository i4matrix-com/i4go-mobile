import { OnboardingScreen } from '@/screens/OnboardingScreen';

export default function OnboardingRoute() {
  return (
    <OnboardingScreen
      // The next onboarding steps and the sign-in screen are not designed yet.
      // Wire these up when those screens are added.
      onNext={() => {}}
      onSkip={() => {}}
    />
  );
}
