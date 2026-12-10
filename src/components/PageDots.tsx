import { StyleProp, View, ViewStyle } from 'react-native';

import { colors } from '@/theme';

type Props = {
  count: number;
  activeIndex: number;
  size: number;
  gap: number;
  style?: StyleProp<ViewStyle>;
};

/** Onboarding pager indicator: orange active dot, beige inactive dots. */
export function PageDots({ count, activeIndex, size, gap, style }: Props) {
  return (
    <View
      style={[{ flexDirection: 'row', alignItems: 'center', gap }, style]}
      accessibilityLabel={`Step ${activeIndex + 1} of ${count}`}
    >
      {Array.from({ length: count }, (_, i) => (
        <View
          key={i}
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: i === activeIndex ? colors.primary : colors.dotInactive,
          }}
        />
      ))}
    </View>
  );
}
