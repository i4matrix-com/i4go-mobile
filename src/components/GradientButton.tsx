import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { colors, fonts } from '@/theme';

type Props = {
  label: string;
  onPress?: () => void;
  width: number;
  height: number;
  fontSize: number;
  /** Show the → arrow on the right side (as on the onboarding "Next" button). */
  showArrow?: boolean;
  /** Arrow size and its distance from the right edge. */
  arrowSize?: number;
  arrowInset?: number;
  style?: StyleProp<ViewStyle>;
};

/** Pill-shaped orange gradient button with a soft orange glow. */
export function GradientButton({
  label,
  onPress,
  width,
  height,
  fontSize,
  showArrow = false,
  arrowSize = height * 0.4,
  arrowInset = height * 0.5,
  style,
}: Props) {
  const radius = height / 2;
  const arrowStroke = Math.max(1.5, arrowSize * 0.095);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        {
          width,
          height,
          borderRadius: radius,
          boxShadow: `0px ${height * 0.05}px ${height * 0.14}px rgba(238, 92, 8, 0.16)`,
          opacity: pressed ? 0.92 : 1,
          transform: [{ scale: pressed ? 0.985 : 1 }],
        },
        style,
      ]}
    >
      <LinearGradient
        colors={['#FF8A00', '#FA6B03', '#F15C02']}
        locations={[0, 0.32, 1]}
        start={{ x: 0, y: 0.3 }}
        end={{ x: 1, y: 0.7 }}
        style={[StyleSheet.absoluteFill, { borderRadius: radius }]}
      />
      {/* Slightly deeper tone along the bottom edge, as in the mockup */}
      <LinearGradient
        colors={['rgba(255,255,255,0.03)', 'rgba(205,60,0,0.16)']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={[StyleSheet.absoluteFill, { borderRadius: radius }]}
      />

      <View style={styles.content}>
        <Text
          allowFontScaling={false}
          style={[styles.label, { fontSize, lineHeight: fontSize * 1.4 }]}
        >
          {label}
        </Text>
      </View>

      {showArrow && (
        <View
          style={[styles.arrow, { right: arrowInset, top: (height - arrowSize) / 2 }]}
          pointerEvents="none"
        >
          <Svg width={arrowSize} height={arrowSize} viewBox="0 0 24 24">
            <Path
              d="M2.5 12 H21.2 M13.2 3.8 L21.4 12 L13.2 20.2"
              stroke={colors.white}
              strokeWidth={(arrowStroke * 24) / arrowSize}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </Svg>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: colors.white,
    fontFamily: fonts.semiBold,
    includeFontPadding: false,
  },
  arrow: {
    position: 'absolute',
  },
});
