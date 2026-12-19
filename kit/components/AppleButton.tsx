/**
 * iOS button styles on both platforms: filled / tinted / gray / plain / metal (gold gradient, brand moments only).
 * Highlight like UIKit: instant on touch-down, fades back on release. Loading keeps the width.
 */
import { ActivityIndicator, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, Easing } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { useAppleTheme } from '../theme';
import { ramp } from '../theme/type';

export type ButtonVariant = 'filled' | 'tinted' | 'gray' | 'plain' | 'metal';
export type ButtonSize = 'small' | 'medium' | 'large';

const H: Record<ButtonSize, number> = { small: 28, medium: 34, large: 50 };

export function AppleButton(props: {
  title: string; onPress?: () => void; variant?: ButtonVariant; size?: ButtonSize;
  destructive?: boolean; disabled?: boolean; loading?: boolean; icon?: ReactNode; full?: boolean;
  /** capsule (iOS 26) or rounded (classic r8/r12) */
  capsule?: boolean; style?: StyleProp<ViewStyle>;
}) {
  const { variant = 'filled', size = 'large', destructive, disabled, loading, icon, full, capsule = true, style } = props;
  const { c, type } = useAppleTheme();
  const o = useSharedValue(1);
  const anim = useAnimatedStyle(() => ({ opacity: o.value }));
  const h = H[size];
  const accent = destructive ? c.danger : c.tint;
  const off = disabled || loading;

  const bg = disabled ? c.fill3
    : variant === 'filled' ? accent
    : variant === 'tinted' ? (destructive ? c.fill3 : c.tintSoft)
    : variant === 'gray' ? c.fill2
    : 'transparent';
  const fg = disabled ? c.label3
    : variant === 'filled' || variant === 'metal' ? c.onTint
    : destructive ? c.danger : c.tintText;
  const textStyle = size === 'large' ? type.headline : size === 'medium' ? { ...type.subheadline, fontWeight: '600' as const } : type.subheadline;
  const radius = capsule ? h / 2 : size === 'large' ? 12 : 8;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled, busy: !!loading }}
      accessibilityLabel={props.title}
      disabled={off}
      onPress={props.onPress}
      onPressIn={() => { o.value = variant === 'plain' ? 0.3 : 0.72; }}
      onPressOut={() => { o.value = withTiming(1, { duration: 250, easing: Easing.out(Easing.quad) }); }}
      hitSlop={Math.max(0, (44 - h) / 2)}
      style={[full && { alignSelf: 'stretch' }, style]}
    >
      <Animated.View style={[styles.base, { height: h, borderRadius: radius, backgroundColor: bg, paddingHorizontal: variant === 'plain' ? 6 : size === 'large' ? 20 : 14 }, anim]}>
        {variant === 'metal' && !disabled && (
          <LinearGradient colors={c.metal as [string, string, ...string[]]} locations={c.metalStops as [number, number, ...number[]]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[StyleSheet.absoluteFill, { borderRadius: radius }]} />
        )}
        {loading ? <ActivityIndicator color={fg} /> : (
          <View style={styles.row}>
            {icon}
            <Text dynamicTypeRamp={size === 'large' ? ramp.headline : ramp.subheadline} maxFontSizeMultiplier={1.4} style={[textStyle, { color: fg }]}>{props.title}</Text>
          </View>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderCurve: 'continuous' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});
