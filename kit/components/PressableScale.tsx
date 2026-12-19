/**
 * Apple press feedback for cards, tiles and rows: sinks to `scale` on touch-down, springs back on release.
 * Runs on the UI thread. No Android ripple (Material), on purpose.
 */
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, ReduceMotion } from 'react-native-reanimated';
import { spring } from '../theme/motion';

const APressable = Animated.createAnimatedComponent(Pressable);

export type PressableScaleProps = Omit<PressableProps, 'style'> & {
  style?: StyleProp<ViewStyle>;
  /** 0.96 for cards (Apple), 0.97 for large tiles; 1 disables */
  scale?: number;
  /** also dim while pressed (rows): 1 = no dim */
  dim?: number;
};

export function PressableScale({ scale = 0.96, dim = 1, style, onPressIn, onPressOut, disabled, ...rest }: PressableScaleProps) {
  const s = useSharedValue(1);
  const o = useSharedValue(1);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: s.value }], opacity: o.value }));
  return (
    <APressable
      {...rest}
      disabled={disabled}
      onPressIn={e => {
        s.value = withSpring(scale, { ...spring.snappyS, reduceMotion: ReduceMotion.Never });
        if (dim < 1) o.value = dim; // instant, like UIKit highlight
        onPressIn?.(e);
      }}
      onPressOut={e => {
        s.value = withSpring(1, { ...spring.snappy, reduceMotion: ReduceMotion.Never });
        if (dim < 1) o.value = withSpring(1, { ...spring.smooth, reduceMotion: ReduceMotion.Never });
        onPressOut?.(e);
      }}
      style={[style, anim]}
    />
  );
}
