import { useEffect, useState } from 'react';
import { Animated, Easing, StyleProp, ViewStyle } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { colors } from '@/theme';

type Props = {
  size: number;
  strokeWidth: number;
  color?: string;
  trackColor?: string;
  style?: StyleProp<ViewStyle>;
};

/** Point on a circle, angle in degrees measured clockwise from 12 o'clock. */
function polar(c: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: c + r * Math.sin(rad), y: c - r * Math.cos(rad) };
}

/** Grey ring with a rotating orange arc (matches the splash mockup loader). */
export function LoadingSpinner({
  size,
  strokeWidth,
  color = colors.primary,
  trackColor = colors.spinnerTrack,
  style,
}: Props) {
  const [spin] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [spin]);

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  const c = size / 2;
  const r = (size - strokeWidth) / 2;
  // In the mockup the arc runs from just before 12 o'clock to about 3 o'clock.
  const start = polar(c, r, -5);
  const end = polar(c, r, 95);
  const arc = `M ${start.x} ${start.y} A ${r} ${r} 0 0 1 ${end.x} ${end.y}`;

  return (
    <Animated.View
      accessibilityRole="progressbar"
      accessibilityLabel="Loading"
      style={[{ width: size, height: size, transform: [{ rotate }] }, style]}
    >
      <Svg width={size} height={size}>
        <Circle cx={c} cy={c} r={r} stroke={trackColor} strokeWidth={strokeWidth} fill="none" />
        <Path d={arc} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" fill="none" />
      </Svg>
    </Animated.View>
  );
}
