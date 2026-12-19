# One Apple look on iOS and Android

The goal is that an app built in Expo looks Apple-premium on **both** platforms. iOS gets the real system components where they
exist, because they are always current and free. Android gets custom components that **look and move the same**, built
from the same tokens and springs. A screen imports one component; the platform split lives inside it.

## 1. Decide per component
| Component | iOS | Android | Kit file |
|---|---|---|---|
| Stack, push/pop, back swipe | native Stack (react-native-screens) | native Stack: set `animation: 'slide_from_right'` (iOS-like), and keep `predictiveBackGestureEnabled` as the app decides | — |
| Header with large title | native large title | custom: a collapsing title driven by the scroll offset, or a plain inline 17pt semibold title (Material top bar options are no-ops) | — |
| Tabs | `NativeTabs` (Liquid Glass) | NativeTabs gives a **Material** bar; for the Apple look use a custom floating bar on Android, or accept Material if the app uses a drawer anyway | — |
| Sheet with detents | `formSheet` | `formSheet` = Material bottom sheet (max 3 detents, no header); put the header row in the content on both platforms | — |
| Alert, action sheet | `Alert.alert`, `ActionSheetIOS` | Alert renders Material; for an Apple-look confirm on Android, use a custom centred dialog (r28, capsule buttons) | — |
| Switch | RN `Switch` (UISwitch) | RN `Switch` is Material; set `trackColor={{ false: fill, true: tint }}` and `thumbColor="#fff"` for a close match, or the custom kit switch | — |
| Segmented control | custom (one look on both) | custom | `SegmentedControl.tsx` |
| Button | Expo UI glass styles on iOS 26 where wanted; otherwise custom | custom | `AppleButton.tsx` |
| Grouped list + cells | custom (or Expo UI `Form` on iOS-only screens) | custom | `InsetGroup.tsx` |
| Glass surface | `GlassView` (iOS 26+), BlurView below that | solid elevated surface + hairline | `GlassSurface.tsx` |
| Icons | `SymbolView` (SF Symbols) | the same `SymbolView` with `name={{ ios, android }}` (Material Symbols), or Ionicons | `Symbol.tsx` |
| Haptics | `expo-haptics` generators | `performAndroidHapticsAsync` where available, else a light `impactAsync` | `haptics.ts` |
| Context menu | `Link.Menu` / Expo UI `ContextMenu` | long-press → custom action sheet (same items) | — |
| Pickers (date, wheel) | native pickers | native Material pickers are fine; keep the trigger chip Apple-styled | — |

Rule of thumb: **chrome can be native on iOS; content is custom on both.** Lists, cards, buttons, prices and segmented controls should be
pixel-identical across platforms, because that's where the brand is.

## 2. Material → Apple: what to change on Android
- **Ripple off, dim on.** `Pressable` on Android draws a ripple only if `android_ripple` is set, so don't set it. Use the Apple press
  highlight (dim to 0.3–0.75 instantly, fade back over ≈250ms) or the 0.96 press scale (`PressableScale`).
- **No elevation shadows on content.** Cards get a 0.5–1px hairline (`separator`) and a surface step (grouped bg → cell bg).
  Use `elevation` 2–4 only for floating chrome (a floating tab bar, a FAB-like primary).
- **Glass fallback:** a solid `elevated` surface (dark: `#1C1C1E`/`#2C2C2E` steps; light: white at 0.92) with a top hairline
  (`rgba(255,255,255,.08)` in dark mode). Don't fake glass with a low-alpha colour over content, which looks muddy without blur.
- **Corners:** `borderCurve` is iOS-only; Android draws circular corners. Keep radii moderate (≤ 22) so the difference is invisible,
  and use capsules (height/2) where Apple does.
- **Status and navigation bars:** edge-to-edge, transparent; draw your own background. Match the system bar icon style to the scheme.
- **Overscroll:** set `overScrollMode="never"` on hero screens (the Android glow/stretch isn't Apple); keep it on long lists if the app prefers.
- **Type:** Roboto lacks SF's optical sizes, so with the system font use a slightly tighter letter-spacing on large titles (−0.5) and a semibold weight for
  headings. A brand font (IBM Plex Sans Arabic) gives an identical look on both platforms.
- **Springs are identical.** Reanimated runs the same physics on Android, so use the same tokens, with no platform-specific timing.
- **Keyboard:** `softwareKeyboardLayoutMode: 'pan'`; avoid jumpy `KeyboardAvoidingView` on Android: use
  `react-native-keyboard-controller` if the forms need it.

## 3. Pattern for a dual component
```tsx
// components/GlassSurface.tsx — one API, platform split inside
import { Platform, View, type ViewProps } from 'react-native';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
export function GlassSurface({ style, tinted, ...rest }: ViewProps & { tinted?: boolean }) {
  const t = useTheme();
  if (Platform.OS === 'ios' && isLiquidGlassAvailable())
    return <GlassView glassEffectStyle="regular" tintColor={tinted ? t.tint : undefined} isInteractive={tinted} style={style} {...rest} />;
  return <View style={[{ backgroundColor: t.elevated, borderWidth: StyleSheet.hairlineWidth, borderColor: t.hairline }, style]} {...rest} />;
}
```
The kit (`kit/components/`) applies this pattern to every primitive. Keep `Platform.OS` checks **inside** primitives, never in screens.

## 4. Test matrix
iOS 26 Simulator (glass) · iOS 18 device or Simulator (no glass → blur fallback) · the slowest Android shop device (release build) ·
an Android 12+ phone. On each: light, dark, Arabic RTL, the largest font scale. The two platforms side by side should read as the same app.
