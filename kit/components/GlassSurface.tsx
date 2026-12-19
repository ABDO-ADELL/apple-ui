/**
 * Liquid Glass on iOS 26+, a quiet solid surface everywhere else (iOS < 26 and Android).
 * Navigation layer only: bars, floating buttons, sheets, menus. Never on list rows or content cards.
 * Never animate this view's opacity (the glass disappears) — animate a parent transform or a sibling instead.
 */
import { Platform, StyleSheet, View, type ViewProps } from 'react-native';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { useAppleTheme } from '../theme';

const GLASS = Platform.OS === 'ios' && isLiquidGlassAvailable();

export function GlassSurface({ style, tinted, interactive, clear, children, ...rest }: ViewProps & {
  /** the single primary action on glass (Done ✓, Buy): tint the glass, not the glyph */
  tinted?: boolean; interactive?: boolean; /** clear glass: only over photos/video */ clear?: boolean;
}) {
  const { c, isDark } = useAppleTheme();
  if (GLASS) {
    return (
      <GlassView glassEffectStyle={clear ? 'clear' : 'regular'} tintColor={tinted ? c.tint : undefined}
        isInteractive={interactive || tinted} style={style} {...rest}>
        {children}
      </GlassView>
    );
  }
  return (
    <View
      style={[{
        backgroundColor: tinted ? c.tint : c.elevated,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: tinted ? 'transparent' : isDark ? 'rgba(255,255,255,0.10)' : c.hairline,
        ...(Platform.OS === 'android' ? { elevation: 3 } : { shadowColor: '#000', shadowOpacity: isDark ? 0.4 : 0.1, shadowRadius: 12, shadowOffset: { width: 0, height: 4 } }),
      }, style]}
      {...rest}
    >
      {children}
    </View>
  );
}
