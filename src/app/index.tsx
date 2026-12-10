import { router } from 'expo-router';
import { useEffect } from 'react';

import { SplashScreen } from '@/screens/SplashScreen';

/** How long the branded splash stays on screen. */
const SPLASH_DURATION_MS = 15000; // long for the demo recording; lower it (e.g. 2500) for release

export default function SplashRoute() {
  useEffect(() => {
    // TODO(backend): check the stored session here and route signed-in users straight home.
    const timer = setTimeout(() => router.replace('/onboarding'), SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, []);

  return <SplashScreen />;
}
