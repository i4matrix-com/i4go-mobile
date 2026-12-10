import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';

import { LoadingSpinner } from '@/components/LoadingSpinner';
import { SplashWaves } from '@/components/Waves';
import { useDesignScale } from '@/hooks/useDesignScale';
import { colors, fonts } from '@/theme';

/** Splash mockup is 900 × 1600 px. All numbers below are mockup pixels. */
const DESIGN_WIDTH = 900;
const DESIGN_HEIGHT = 1600;

// Content block = logo top (371) → spinner bottom (1141)
const BLOCK_TOP = 371;
const BLOCK_HEIGHT = 770;
const BLOCK_CENTER_RATIO = (BLOCK_TOP + BLOCK_HEIGHT / 2) / DESIGN_HEIGHT; // ≈ 0.47

const LOGO = { left: 236, top: 371, width: 429, height: 423 };
const TAGLINE = { top: 821, fontSize: 47.5 };
const SPINNER = { left: 397, top: 1033, size: 108, stroke: 12 };

export function SplashScreen() {
  const { width, height, contentWidth, s } = useDesignScale(DESIGN_WIDTH);
  const [fade] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 450, useNativeDriver: true }).start();
  }, [fade]);

  const blockHeight = s(BLOCK_HEIGHT);
  const blockTop = height * BLOCK_CENTER_RATIO - blockHeight / 2;
  const y = (mockupY: number) => s(mockupY - BLOCK_TOP);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />

      <SplashWaves width={width} style={styles.waves} />

      <Animated.View
        style={[
          styles.block,
          { top: blockTop, width: contentWidth, height: blockHeight, opacity: fade },
        ]}
      >
        <Image
          source={require('../../assets/images/logo-splash.png')}
          accessibilityLabel="i4Go"
          resizeMode="contain"
          style={{
            position: 'absolute',
            left: s(LOGO.left),
            top: y(LOGO.top),
            width: s(LOGO.width),
            height: s(LOGO.height),
          }}
        />

        <Text
          allowFontScaling={false}
          style={[
            styles.tagline,
            {
              top: y(TAGLINE.top),
              fontSize: s(TAGLINE.fontSize),
              lineHeight: s(TAGLINE.fontSize * 1.4),
            },
          ]}
        >
          Your Ride. One Tap Away.
        </Text>

        <LoadingSpinner
          size={s(SPINNER.size)}
          strokeWidth={s(SPINNER.stroke)}
          style={{ position: 'absolute', left: s(SPINNER.left), top: y(SPINNER.top) }}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.splashBackground,
    overflow: 'hidden',
  },
  waves: {
    position: 'absolute',
    left: 0,
    bottom: 0,
  },
  block: {
    position: 'absolute',
    alignSelf: 'center',
  },
  tagline: {
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
    color: colors.tagline,
    fontFamily: fonts.medium,
    includeFontPadding: false,
  },
});
