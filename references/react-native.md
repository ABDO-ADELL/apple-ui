# React Native / Expo: getting real Apple UI (state on 2026-11-24)

Works on **Expo SDK 55+**. Two versions matter right now:
- **SDK 55**: RN 0.83, Reanimated 4.2, **Gesture Handler 2.30 (builder API)**, expo-router 55.
- **SDK 58** (Oct 2026, built for iOS 27): RN 0.88, Reanimated 4.7, **Gesture Handler 3 (hooks API)**.
Check `package.json` first and use the column for the SDK you're on. The ready-made, typechecked components are in `kit/` (see `kit/README.md`).

## 0. Version matrix: SDK 55 vs 58
| Feature | SDK 55 | SDK 58 |
|---|---|---|
| Native tabs import | `expo-router/unstable-native-tabs` | `expo-router/native-tabs` (stable) |
| Tab parts | `NativeTabs.Trigger.Icon / .Label / .Badge` (children) | same |
| `minimizeBehavior`, `role="search"`, `BottomAccessory` | yes (iOS 26) | yes |
| Trigger `disabled`, separate selected icon on Android | no (SDK 56+) | yes |
| Sidebar / `prominent` tab | no | yes (Xcode 27, iOS 27) |
| Large title option | `headerLargeTitleEnabled` (`headerLargeTitle` deprecated) | same |
| `scrollEdgeEffects`, `headerBlurEffect`, `headerTransparent` | yes | yes |
| Composition API title | `Stack.Screen.Title large` + `Stack.Screen.BackButton` (alpha) | `Stack.Title large` (alpha) |
| `Stack.Toolbar` (Button/Menu/MenuAction/Spacer/SearchBarSlot) | yes, alpha, no `@expo/ui` needed | yes, alpha, **needs `@expo/ui`** |
| `formSheet` + `sheetAllowedDetents` etc. | yes (all options) | yes |
| Headers float over content | no | yes: add `contentInsetAdjustmentBehavior="automatic"` |
| `@expo/ui` | ~55 **beta**: `@expo/ui/swift-ui` (+`/modifiers`) and jetpack-compose; **no universal root** | stable-ish; universal `@expo/ui` added |
| Expo UI switch | `Toggle` | `Toggle` (universal: `Switch`) |
| `buttonStyle('glass' \| 'glassProminent')` | yes | yes |
| `Link.Preview / Menu / AppleZoom` | yes (AppleZoom alpha, iOS 18+) | yes |
| `expo-glass-effect` | `GlassView`, `GlassContainer`, `isLiquidGlassAvailable` | same |
| `expo-symbols` `name={{ ios, android }}` | yes (Material Symbols on Android) | yes |
| `expo-haptics` `performAndroidHapticsAsync` | yes | yes |
| Gestures | **`Gesture.Pan()` builder** + `GestureDetector`; `.onBegin/.onStart/.onUpdate/.onEnd/.onFinalize(e, success)` | **hooks**: `usePanGesture({ onActivate, onUpdate, onDeactivate, onFinalize })` |
| Swipeable rows | `react-native-gesture-handler/ReanimatedSwipeable` | same |
| `withSpring` defaults | mass 4 / stiffness 900 / damping 120 (duration mode 550ms) | same |

## 1. Rules
1. **Native first.** The system draws Liquid Glass tab bars, headers, sheets, menus, switches, pickers and alerts correctly and
   keeps them current with each iOS release. A JS imitation is always a version behind.
2. Build with **Xcode 26+** (EAS SDK 58 defaults to Xcode 27.1) and run a **development build** (`npx expo run:ios`). Expo Go for SDK 58
   may lag, and Info.plist changes, custom fonts and third-party native modules need a dev build anyway.
3. **Design for glass; don't opt out.** `UIDesignRequiresCompatibility` is gone in iOS 27.
4. Every root ScrollView gets `contentInsetAdjustmentBehavior="automatic"` (required on SDK 58, where headers float; harmless and correct on 55).
5. Every spring comes from `theme/motion.ts`, and every colour from `theme/colors.ts`. No raw hex, no `duration:` springs.

## 2. Component → API map
| Component | Native route (preferred) | Fallback |
|---|---|---|
| Tab bar (glass, minimise, search, accessory) | `NativeTabs` from `expo-router/native-tabs` (SDK 55: `expo-router/unstable-native-tabs`) | — |
| Nav stack, large title, edge swipe | expo-router `Stack` (`headerLargeTitleEnabled`, `headerTransparent`) | — |
| Header buttons, menus, bottom toolbar, bottom search | `Stack.Toolbar` (+`.Button`, `.Menu`, `.MenuAction`, `.Spacer`, `.SearchBarSlot`) — alpha (SDK 58 needs `@expo/ui`) | `headerRight` |
| Search | `headerSearchBarOptions` / `<Stack.SearchBar>`; `role="search"` tab | — |
| Sheet + detents | `presentation: 'formSheet'` + `sheetAllowedDetents` | Expo UI `BottomSheet` |
| Full-screen cover | `presentation: 'fullScreenModal'` | — |
| Alert / action sheet | `Alert.alert`, `Alert.prompt`, `ActionSheetIOS` | Expo UI `Alert`, `ConfirmationDialog` |
| Context menu (navigating row) | `<Link>` + `Link.Preview` + `Link.Menu` | Expo UI `ContextMenu` |
| Pull-down / pop-up menu | Expo UI `Menu` | `Stack.Toolbar.Menu` in headers |
| Button styles incl. glass | Expo UI `Button` + `buttonStyle('glass' \| 'glassProminent' \| 'borderedProminent' …)` + `controlSize` | `AppleButton` (§5) |
| Switch | RN core `Switch` (real UISwitch) | Expo UI `Toggle` |
| Segmented control | `@react-native-segmented-control/segmented-control` | Expo UI `Picker` + `pickerStyle('segmented')` |
| Slider | `@react-native-community/slider` | Expo UI `Slider` |
| Wheel / menu picker | `@react-native-picker/picker` | Expo UI `Picker` + `pickerStyle('wheel' \| 'menu')` |
| Date / time | `@react-native-community/datetimepicker` (`compact`/`inline`/`spinner`) | Expo UI `DatePicker` |
| Colour | Expo UI `ColorPicker` | — |
| Grouped form | Expo UI `Form` + `Section` (+ `Toggle`, `Picker`, `TextField`) | `SectionList` + tokens |
| Swipe actions | `ReanimatedSwipeable` (gesture-handler) | Expo UI `List` + `SwipeActions` |
| Pull to refresh | `RefreshControl` | — |
| Activity / progress | `ActivityIndicator`; Expo UI `ProgressView`, `Gauge` | SVG + Reanimated |
| Glass surface (custom) | `expo-glass-effect` `GlassView` / `GlassContainer` | solid surface + hairline |
| Blur material | `expo-blur` `BlurView tint="systemThinMaterial"` | — |
| SF Symbols | `expo-symbols` `SymbolView` (`name={{ ios, android }}`) | — |
| Haptics | `expo-haptics` | — |
| Zoom transition (card → screen) | `Link.AppleZoom` / `Link.AppleZoomTarget` (alpha, iOS 18+) | Reanimated layout springs |
| Stepper, page control, badges, banners, HUD | — (no native wrapper) | custom recipes, matched to `components-mobile.md` |

Expo UI views must sit inside `<Host>` (`matchContents` or a style). `@expo/ui/swift-ui` **renders nothing on Android**: use
the universal `@expo/ui` (SDK 58+) or `@expo/ui/jetpack-compose` in a `.android.tsx` file, or the `kit/` components, which render the same Apple look on Android.

## 3. Token files to copy
**Prefer `kit/theme/`**: six palette options (Apple Default and five golds), type with an Arabic variant, motion, and haptics, typechecked on SDK 55.
The minimal stock-iOS version below suits apps that want only system semantics on iOS.
```ts
// theme/colors.ts
import { PlatformColor, DynamicColorIOS, Platform } from 'react-native';
const ios = (name: string, fallback: string) => Platform.select({ ios: PlatformColor(name), default: fallback }) as any;
export const colors = {
  label: ios('label', '#000'), label2: ios('secondaryLabel', 'rgba(60,60,67,.6)'), label3: ios('tertiaryLabel', 'rgba(60,60,67,.3)'),
  bg: ios('systemBackground', '#fff'), groupedBg: ios('systemGroupedBackground', '#f2f2f7'), cell: ios('secondarySystemGroupedBackground', '#fff'),
  separator: ios('separator', 'rgba(60,60,67,.29)'), fill: ios('systemFill', 'rgba(120,120,128,.2)'), fill3: ios('tertiarySystemFill', 'rgba(118,118,128,.12)'),
  red: ios('systemRed', '#FF383C'), green: ios('systemGreen', '#34C759'), orange: ios('systemOrange', '#FF8D28'),
  tint: Platform.select({ ios: DynamicColorIOS({ light: '#0088FF', dark: '#0091FF' }), default: '#0088FF' }) as any, // ONE tint per app
};
```
```ts
// theme/type.ts — use with <Text style={type.body} dynamicTypeRamp="body">
export const type = {
  largeTitle: { fontSize: 34, lineHeight: 41, fontWeight: '700', letterSpacing: 0.4 },
  title1: { fontSize: 28, lineHeight: 34, fontWeight: '400', letterSpacing: 0.38 },
  title2: { fontSize: 22, lineHeight: 28, fontWeight: '400', letterSpacing: -0.26 },
  title3: { fontSize: 20, lineHeight: 25, fontWeight: '400', letterSpacing: -0.45 },
  headline: { fontSize: 17, lineHeight: 22, fontWeight: '600', letterSpacing: -0.43 },
  body: { fontSize: 17, lineHeight: 22, fontWeight: '400', letterSpacing: -0.43 },
  callout: { fontSize: 16, lineHeight: 21, fontWeight: '400', letterSpacing: -0.31 },
  subheadline: { fontSize: 15, lineHeight: 20, fontWeight: '400', letterSpacing: -0.23 },
  footnote: { fontSize: 13, lineHeight: 18, fontWeight: '400', letterSpacing: -0.08 },
  caption1: { fontSize: 12, lineHeight: 16, fontWeight: '400', letterSpacing: 0 },
  caption2: { fontSize: 11, lineHeight: 13, fontWeight: '400', letterSpacing: 0.06 },
} as const; // no fontFamily → SF Pro on iOS. Pair every style with its dynamicTypeRamp.
```
`theme/motion.ts` is in `motion.md` §2 (`appleSpring`, `spring.smooth | snappy | snappyS | bouncy | interactive | open`).

## 4. Motion wiring
**SDK 55 / RNGH 2 (builder API):**
```tsx
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { snapTarget, spring } from '@/apple/theme/motion';
const y = useSharedValue(CLOSED);
const pan = useMemo(() => Gesture.Pan()
  .onUpdate(e => { y.value = start + e.translationY; })                       // 1:1 while the finger is down
  .onEnd(e => {                                                              // release: projection picks the detent
    y.value = withSpring(snapTarget(y.value, e.velocityY, [OPEN, MEDIUM, CLOSED]), { ...spring.smooth, velocity: e.velocityY, reduceMotion: ReduceMotion.Never });
  }), []);
<GestureDetector gesture={pan}><Animated.View style={sheetStyle} /></GestureDetector>
```
**SDK 58 / RNGH 3 (hooks API):**
```tsx
import Animated, { useSharedValue, useAnimatedStyle, withSpring, ReduceMotion } from 'react-native-reanimated';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import { spring } from '@/theme/motion';

const y = useSharedValue(0);
const pan = usePanGesture({                       // RNGH 3 hooks API (builder API replaced)
  onUpdate: e => { y.value = e.translationY; },   // 1:1 while the finger is down
  onDeactivate: e => {                            // release: projection picks the detent, velocity hands off
    const projected = y.value + (e.velocityY / 1000) * 0.998 / (1 - 0.998);
    const target = nearest([0, MEDIUM, CLOSED], projected);
    y.value = withSpring(target, { ...spring.smooth, velocity: e.velocityY, reduceMotion: ReduceMotion.Never });
  },
});
```
- Under Reduce Motion, branch yourself: crossfade (`withTiming(opacity, { duration: 220 })`) instead of translate/scale, and use bounce 0.
  Don't rely on Reanimated's default, which jumps to the end. Read the setting with `AccessibilityInfo.isReduceMotionEnabled()` plus a listener.
- Layout changes: `layout={LinearTransition.springify().mass(1).stiffness(157.9).damping(25.13)}`.
- Haptics fire on the discrete event, in JS: `runOnJS(Haptics.selectionAsync)()` from a worklet.

## 5. Recipes for components with no native wrapper
**AppleButton** (classic highlight: instant dim on press, fade back on release; no scale):
```tsx
function AppleButton({ title, onPress, variant = 'filled', size = 'large', disabled, loading }) {
  const o = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ opacity: o.value }));
  const h = { small: 28, medium: 34, large: 50 }[size];
  return (
    <Pressable disabled={disabled || loading} onPress={onPress}
      onPressIn={() => { o.value = variant === 'plain' ? 0.3 : 0.75; }}                      // instant
      onPressOut={() => { o.value = withTiming(1, { duration: 250, easing: Easing.out(Easing.quad) }); }}
      accessibilityRole="button" accessibilityState={{ disabled, busy: loading }} hitSlop={Math.max(0, (44 - h) / 2)}>
      <Animated.View style={[{ height: h, borderRadius: size === 'large' ? h / 2 : 8, borderCurve: 'continuous',
        paddingHorizontal: size === 'large' ? 20 : 14, alignItems: 'center', justifyContent: 'center',
        backgroundColor: disabled ? colors.fill3 : variant === 'filled' ? colors.tint : variant === 'gray' ? colors.fill : 'transparent' }, style]}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={[size === 'large' ? type.headline : type.subheadline, { color: variant === 'filled' ? '#fff' : colors.tint }]}>{title}</Text>}
      </Animated.View>
    </Pressable>
  );
}
```
(For the filled style the highlight should darken rather than dim. Overlay a black 15% view on press if you want it exact.
On iOS 26 prefer Expo UI `Button` with `buttonStyle('glassProminent')` for glass.)

**PressableScale** (cards and tiles): scale to 0.96 on press-in with `spring.snappyS`, back to 1 with `spring.snappy` on press-out.

**Stepper:** two 47×32 halves in a capsule (`borderRadius: 16, borderCurve: 'continuous'`) on `fill3` with a 1×16 separator. Press highlight `fill`;
`onLongPress` starts a repeat at 500ms, then every max(40, 140 − 8n) ms. Disable minus at the minimum.

**Page control, badge pop, HUD, banner, Dynamic-Island-style blobs:** follow the numbers in `components-mobile.md`.
Badge pop = `withSequence(withTiming(0.5, {duration:0}), withSpring(1, spring.bouncy))`.

## 6. Android
| iOS | Android gets |
|---|---|
| NativeTabs | Material bottom navigation (max 5, `md` icons). Glass-only props are ignored |
| Stack large title, blur, scroll edge | Material top app bar; those options do nothing |
| formSheet | Material bottom sheet, max 3 detents, no header |
| `@expo/ui/swift-ui` | **nothing**: use universal `@expo/ui` or `jetpack-compose` |
| GlassView | a plain View, so style a fallback and gate it with `isLiquidGlassAvailable()` |
| BlurView | real blur only with `BlurTargetView` + `blurMethod="dimezisBlurView"` |
| SymbolView | Material Symbols when `name` is `{ ios, android }`; a plain string renders nothing |
| Link.Preview / Menu / AppleZoom | skipped; the link still navigates (≈) |
| Haptics | use `performAndroidHapticsAsync(AndroidHaptics.*)` |
| PlatformColor('label') | invalid, so wrap it in `Platform.select` (see `colors.ts`) |

## 7. Pitfalls
- SDK 58 headers float, so content hides under them unless you set `contentInsetAdjustmentBehavior="automatic"`.
- The large-title collapse, sheet expand-on-scroll and tab minimise-on-scroll all need the ScrollView **first** in the child chain (or `collapsable={false}`). FlatList in native tabs is only partly supported.
- `headerBlurEffect` + `scrollEdgeEffects` overlap, so use one. A `GlassView` with `opacity < 1` vanishes. A BlurView must render **after** dynamic content.
- Native tabs are static (no runtime add/remove) and render every tab eagerly; defer work with `useIsFocused`.
- Reanimated 3 → 4: the defaults changed and Reanimated 4 needs `react-native-worklets`. RNGH 3: `onStart` → `onActivate`, `onEnd` → `onDeactivate`, `success` → `e.canceled` (inverted).
- The alpha APIs (`Stack.Title`, `Stack.Header`, `Stack.Toolbar`, `Link.AppleZoom`) can change between SDKs, so check the docs for your SDK before copying.
- The header-item prop spelling (`headerRightItems` vs `unstable_headerRightItems`) depends on the installed version, so check the types.
- Test in the **Simulator**: light, dark, the largest Dynamic Type size (AX5), Reduce Motion, Reduce Transparency, Increase Contrast. Use `xcrun simctl ui booted appearance dark`, and `xcrun simctl io booted screenshot <path>` for screenshots.
