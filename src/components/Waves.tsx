import { StyleProp, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

type WaveProps = {
  /** Rendered width; height follows the artwork's aspect ratio. */
  width: number;
  style?: StyleProp<ViewStyle>;
};

/**
 * Bottom wave on the splash screen: a pale peach ribbon on the right,
 * a light orange wave on the left and the main amber → orange wave in front.
 * Paths are traced from the mockup in its own 900 × 450 px coordinate space.
 */
export function SplashWaves({ width, style }: WaveProps) {
  const height = width * (450 / 900);
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 900 450"
      preserveAspectRatio="none"
      style={style}
      pointerEvents="none"
    >
      <Defs>
        <LinearGradient id="splashFront" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#FFA204" />
          <Stop offset="0.33" stopColor="#FF8C03" />
          <Stop offset="0.5" stopColor="#FF7D04" />
          <Stop offset="0.67" stopColor="#FF7404" />
          <Stop offset="1" stopColor="#FE6603" />
        </LinearGradient>
        <LinearGradient id="splashBack" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#FF8A1E" stopOpacity="0.16" />
          <Stop offset="0.35" stopColor="#FF8A1E" stopOpacity="0.24" />
          <Stop offset="1" stopColor="#FF8A1E" stopOpacity="0.25" />
        </LinearGradient>
      </Defs>

      {/* Pale peach ribbon (right) */}
      <Path
        d="M420 322 C428 318 452 308 470 297 C488 286 503 271 525 253 C547 235 575 208 600 187 C625 166 650 146 675 129 C700 112 725 97 750 85 C775 73 800 64 825 56 C850 48 888 43 900 40 L900 450 L420 450 Z"
        fill="url(#splashBack)"
      />
      {/* Light orange wave (left) */}
      <Path
        d="M0 286 C12 280 50 260 75 252 C100 244 125 240 150 239 C175 238 200 241 225 245 C250 249 275 256 300 263 C325 270 350 278 375 285 C400 292 422 297 450 303 C478 309 525 319 540 322 L540 450 L0 450 Z"
        fill="#FF8C00"
        fillOpacity={0.52}
      />
      {/* Main orange wave (front) */}
      <Path
        d="M0 389 C12 381 50 351 75 339 C100 327 125 322 150 318 C175 314 200 315 225 316 C250 317 275 323 300 326 C325 329 350 333 375 334 C400 335 425 335 450 331 C475 327 500 321 525 312 C550 303 575 290 600 276 C625 262 650 242 675 227 C700 212 725 196 750 183 C775 170 800 158 825 149 C850 140 888 130 900 126 L900 450 L0 450 Z"
        fill="url(#splashFront)"
      />
    </Svg>
  );
}
