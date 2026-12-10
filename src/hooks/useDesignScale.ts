import { useWindowDimensions } from 'react-native';

/** Content never grows wider than this (keeps tablets / web looking like a phone layout). */
const MAX_CONTENT_WIDTH = 480;

/**
 * The screens are laid out in the pixel units of the original mockup
 * (e.g. 1024px wide for onboarding). `s(px)` converts a mockup pixel value
 * into device points so the layout keeps the exact proportions of the design
 * on every screen width.
 */
export function useDesignScale(designWidth: number) {
  const { width, height } = useWindowDimensions();
  const contentWidth = Math.min(width, MAX_CONTENT_WIDTH);
  const k = contentWidth / designWidth;
  const s = (px: number) => px * k;
  return { width, height, contentWidth, s };
}
