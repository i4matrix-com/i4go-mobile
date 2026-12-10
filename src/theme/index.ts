/**
 * i4Go design tokens.
 * Colors were sampled directly from the approved splash / onboarding mockups.
 */
export const colors = {
  /** Screen backgrounds (near-white, as in the mockups) */
  splashBackground: '#FDFDFD',
  background: '#FEFEFE',

  /** Brand orange */
  primary: '#FF6E00',
  primaryAccent: '#FE7402',

  /** Text */
  heading: '#041622',
  tagline: '#343537',
  body: '#4B5265',
  muted: '#495064',
  white: '#FFFFFF',

  /** Loader + pager */
  spinnerTrack: '#E2E2E2',
  dotInactive: '#E7D9CC',
} as const;

export const fonts = {
  medium: 'Poppins_500Medium',
  semiBold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
} as const;
