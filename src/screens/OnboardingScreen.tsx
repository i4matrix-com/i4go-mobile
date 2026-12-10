import { StatusBar } from 'expo-status-bar';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GradientButton } from '@/components/GradientButton';
import { PageDots } from '@/components/PageDots';
import { useDesignScale } from '@/hooks/useDesignScale';
import { colors, fonts } from '@/theme';

/** Onboarding mockup is 1024 px wide. All numbers below are mockup pixels. */
const DESIGN_WIDTH = 1024;
const LINE_HEIGHT = 1.4; // Poppins ascent + descent

// ── Header block: mockup y 0 → 680 ──────────────────────────────────────────
const HEADER_HEIGHT = 680;
const SKIP = { top: 56, right: 52, fontSize: 38 };
const LOGO = { left: 389, top: 89, width: 246, height: 242 };
const TITLE = { line1Top: 372, line2Top: 458, fontSize: 70, tracking: -1.5 };
const SUBTITLE = { line1Top: 579, line2Top: 623.5, fontSize: 37 };

// ── Illustration: mockup y 680 → 1227 ───────────────────────────────────────
const ILLUSTRATION_SLOT = 547;
const ILLUSTRATION_RATIO = 558 / 1024;
const ILLUSTRATION_MAX_SCALE = 1.25;

// ── Footer block: pager dots + full-width Next button ───────────────────────
const FOOTER_HEIGHT = 224;
const DOTS = { top: 33.5, size: 21, gap: 19.5 };
const BUTTON = { left: 32, top: 88, width: 960, height: 136, fontSize: 48 };
const BOTTOM_SPACE = 80;

/** Number of onboarding steps shown in the design (3 dots). */
const TOTAL_STEPS = 3;

type Props = {
  onNext?: () => void;
  onSkip?: () => void;
};

export function OnboardingScreen({ onNext, onSkip }: Props) {
  const insets = useSafeAreaInsets();
  const { width, height, contentWidth, s } = useDesignScale(DESIGN_WIDTH);

  const topOffset = Math.max(0, insets.top + 4 - s(SKIP.top));
  const bottomPad = Math.max(s(BOTTOM_SPACE), insets.bottom + 12);

  // Let the illustration use the spare height on tall phones (and shrink on short ones).
  const available = height - topOffset - s(HEADER_HEIGHT) - s(FOOTER_HEIGHT) - bottomPad;
  const illustrationScale = Math.max(
    0.5,
    Math.min(ILLUSTRATION_MAX_SCALE, available / s(ILLUSTRATION_SLOT)),
  );
  const illustrationWidth = contentWidth * illustrationScale;

  const text = (fontSize: number) => ({
    fontSize: s(fontSize),
    lineHeight: s(fontSize * LINE_HEIGHT),
  });

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />

      <View style={{ height: topOffset }} />

      {/* Header: logo, title, subtitle */}
      <View style={[styles.canvas, { width: contentWidth, height: s(HEADER_HEIGHT) }]}>
        <Image
          source={require('../../assets/images/logo-onboarding.png')}
          accessibilityLabel="i4Go"
          resizeMode="contain"
          style={{
            position: 'absolute',
            left: s(LOGO.left),
            top: s(LOGO.top),
            width: s(LOGO.width),
            height: s(LOGO.height),
          }}
        />

        <Text
          allowFontScaling={false}
          style={[
            styles.title,
            text(TITLE.fontSize),
            { top: s(TITLE.line1Top), letterSpacing: s(TITLE.tracking) },
          ]}
        >
          Book your ride
        </Text>
        <Text
          allowFontScaling={false}
          style={[
            styles.title,
            text(TITLE.fontSize),
            { top: s(TITLE.line2Top), letterSpacing: s(TITLE.tracking) },
          ]}
        >
          in <Text style={styles.titleAccent}>seconds</Text>
        </Text>

        <Text
          allowFontScaling={false}
          style={[styles.subtitle, text(SUBTITLE.fontSize), { top: s(SUBTITLE.line1Top) }]}
        >
          Get a safe, quick and reliable ride
        </Text>
        <Text
          allowFontScaling={false}
          style={[styles.subtitle, text(SUBTITLE.fontSize), { top: s(SUBTITLE.line2Top) }]}
        >
          to your destination.
        </Text>
      </View>

      {/* Illustration */}
      <View style={styles.illustrationSlot}>
        <Image
          source={require('../../assets/images/onboarding-1.png')}
          accessibilityIgnoresInvertColors
          resizeMode="contain"
          style={{ width: illustrationWidth, height: illustrationWidth * ILLUSTRATION_RATIO }}
        />
      </View>

      {/* Footer: pager dots + Next */}
      <View style={[styles.canvas, { width: contentWidth, height: s(FOOTER_HEIGHT) }]}>
        <PageDots
          count={TOTAL_STEPS}
          activeIndex={0}
          size={s(DOTS.size)}
          gap={s(DOTS.gap)}
          style={[styles.dots, { top: s(DOTS.top) }]}
        />
        <GradientButton
          label="Next"
          onPress={onNext}
          showArrow
          width={s(BUTTON.width)}
          height={s(BUTTON.height)}
          fontSize={s(BUTTON.fontSize)}
          arrowSize={s(54)}
          arrowInset={s(60)}
          style={{ position: 'absolute', left: s(BUTTON.left), top: s(BUTTON.top) }}
        />
      </View>

      <View style={{ height: bottomPad }} />

      {/* Skip (rendered last so it sits on top) */}
      <Pressable
        onPress={onSkip}
        accessibilityRole="button"
        hitSlop={12}
        style={{
          position: 'absolute',
          top: topOffset + s(SKIP.top),
          right: (width - contentWidth) / 2 + s(SKIP.right),
        }}
      >
        <Text allowFontScaling={false} style={[styles.skip, text(SKIP.fontSize)]}>
          Skip
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
    overflow: 'hidden',
  },
  canvas: {
    alignSelf: 'center',
  },
  title: {
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
    color: colors.heading,
    fontFamily: fonts.bold,
    includeFontPadding: false,
  },
  titleAccent: {
    color: colors.primary,
  },
  subtitle: {
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
    color: colors.body,
    fontFamily: fonts.medium,
    includeFontPadding: false,
  },
  illustrationSlot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dots: {
    position: 'absolute',
    left: 0,
    right: 0,
    justifyContent: 'center',
  },
  skip: {
    color: colors.muted,
    fontFamily: fonts.medium,
    includeFontPadding: false,
  },
});
