/**
 * Settings-style inset grouped list (iOS look on both platforms).
 * Section: rounded card inset by 16, header (title case) above, footer below.
 * Cell: 52pt rows (iOS 26), optional icon squircle, value, accessory; separators start at the text, RTL-aware chevron.
 */
import { Children, Fragment, isValidElement, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useAppleTheme } from '../theme';
import { ramp } from '../theme/type';
import { Symbol } from './Symbol';

export function InsetGroup({ header, footer, children, style }: { header?: string; footer?: string; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { c, type } = useAppleTheme();
  const items = Children.toArray(children).filter(isValidElement);
  return (
    <View style={[{ marginHorizontal: 16, marginBottom: 24 }, style]}>
      {header ? <Text dynamicTypeRamp={ramp.subheadline} style={[type.subheadline, { fontWeight: '600', color: c.label2, paddingHorizontal: 20, paddingBottom: 7 }]}>{header}</Text> : null}
      <View style={{ backgroundColor: c.surface, borderRadius: 26, borderCurve: 'continuous', overflow: 'hidden' }}>
        {items.map((child, i) => (
          <Fragment key={child.key ?? i}>
            {i > 0 ? <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: c.separator, marginStart: (child.props as CellProps).icon ? 56 : 20 }} /> : null}
            {child}
          </Fragment>
        ))}
      </View>
      {footer ? <Text dynamicTypeRamp={ramp.footnote} style={[type.footnote, { color: c.label2, paddingHorizontal: 20, paddingTop: 7 }]}>{footer}</Text> : null}
    </View>
  );
}

export type CellProps = {
  title: string; subtitle?: string; value?: string;
  /** icon squircle: SF Symbol + Ionicons fallback, background colour */
  icon?: { ios: string; android: string; bg: string };
  accessory?: 'chevron' | 'check' | 'none' | ReactNode;
  destructive?: boolean; tinted?: boolean; onPress?: () => void;
};

export function Cell({ title, subtitle, value, icon, accessory = 'none', destructive, tinted, onPress }: CellProps) {
  const { c, type, isRTL } = useAppleTheme();
  const hl = useSharedValue(0);
  const overlay = useAnimatedStyle(() => ({ opacity: hl.value }));
  const color = destructive ? c.danger : tinted ? c.tintText : c.label;
  const acc = accessory === 'chevron'
    ? <Symbol ios="chevron.right" android={isRTL ? 'chevron-back' : 'chevron-forward'} size={14} weight="semibold" color={c.label3} />
    : accessory === 'check' ? <Symbol ios="checkmark" android="checkmark" size={17} weight="semibold" color={c.tintText} />
    : accessory === 'none' ? null : accessory;
  return (
    <Pressable
      disabled={!onPress}
      onPress={onPress}
      onPressIn={() => { hl.value = 1; }}
      onPressOut={() => { hl.value = withTiming(0, { duration: 350 }); }}
      accessibilityRole={onPress ? 'button' : undefined}
    >
      <View style={styles.row}>
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: c.fill3 }, overlay]} />
        {icon ? (
          <View style={[styles.ico, { backgroundColor: icon.bg }]}>
            <Symbol ios={icon.ios} android={icon.android} size={17} color="#fff" />
          </View>
        ) : null}
        <View style={styles.text}>
          <Text dynamicTypeRamp={ramp.body} style={[type.body, { color }]} numberOfLines={1}>{title}</Text>
          {subtitle ? <Text dynamicTypeRamp={ramp.subheadline} style={[type.subheadline, { color: c.label2 }]} numberOfLines={2}>{subtitle}</Text> : null}
        </View>
        {value ? <Text dynamicTypeRamp={ramp.body} style={[type.body, { color: c.label2 }]} numberOfLines={1}>{value}</Text> : null}
        {acc}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 52, flexDirection: 'row', alignItems: 'center', paddingStart: 20, paddingEnd: 16, gap: 12 },
  ico: { width: 30, height: 30, borderRadius: 8, borderCurve: 'continuous', alignItems: 'center', justifyContent: 'center', marginStart: -6 },
  text: { flex: 1, paddingVertical: 10 },
});
