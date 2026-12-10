# i4Go

Ride-hailing app built with React Native (Expo SDK 58, Expo Router, TypeScript).
This first version contains the **Splash** and **Onboarding** screens. The backend is developed separately.

## Run it

```bash
npm install
npx expo start          # scan the QR code with the Expo Go app (Android / iOS)
npx expo start --web    # or preview in the browser
```

Checks: `npx tsc --noEmit` · `npx expo lint` · `npx expo-doctor`

## Flow

`/` (Splash, 15 s for the demo recording) → `/onboarding`

## Project structure

```
src/
  app/                    routes (Expo Router)
    _layout.tsx           loads Poppins fonts, holds the native splash, Stack navigator
    index.tsx             Splash route → redirects to /onboarding
    onboarding.tsx        Onboarding route (wire onNext / onSkip here)
  screens/
    SplashScreen.tsx
    OnboardingScreen.tsx
  components/
    Waves.tsx             orange wave backgrounds (SVG)
    LoadingSpinner.tsx    rotating orange-arc loader
    GradientButton.tsx    "Next" pill button
    PageDots.tsx          pager dots
  hooks/useDesignScale.ts scales mockup pixel values to the device width
  theme/index.ts          colors + font names
assets/images/            logo + illustration (cut from the approved mockups)
```

## How the layout matches the design

Both screens are laid out in the pixel units of the original mockups (splash 900 px wide,
onboarding 1024 px wide). `useDesignScale` converts those values to device points, so the
proportions stay the same on every phone. On tall phones the onboarding illustration grows
(up to 1.25×) to use the extra height.

## Notes for the next screens

- `src/app/index.tsx` has a `TODO(backend)` where a signed-in user can be routed straight to home.
- `onNext` / `onSkip` in `src/app/onboarding.tsx` are empty until onboarding steps 2–3 and the
  sign-in screen are designed.
- The logo and illustration PNGs were cut from the mockup images. If the designer has the
  original high-resolution / vector files, drop them into `assets/images/` with the same names
  for sharper results on large screens.
