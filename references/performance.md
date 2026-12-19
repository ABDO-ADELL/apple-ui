# Performance: Apple-smooth means 60/120fps, every frame

Apple's motion only feels right when it never drops a frame. One jank during a sheet drag undoes all the spring tuning.
iPhones with ProMotion run at 120Hz, which gives an 8.3ms frame budget, and mid-range Android shop devices are much slower than an iPhone.

## 1. Animate on the UI thread, and only cheap properties
- Drive motion with Reanimated shared values plus `useAnimatedStyle`. Never use React state per frame: no `setState` in `onScroll`,
  in gesture callbacks or in timers.
- Animate **`transform` and `opacity` only**. Width, height, padding, `top`/`left`, `borderRadius` and colours re-run layout or
  repaint. If a size must change, animate `scale` on a fixed-size view, or use a layout animation (`LinearTransition.springify()`) once.
- Colour transitions: `interpolateColor` inside `useAnimatedStyle` is fine for a few views, but don't run it on every row of a list.
- Gesture callbacks are worklets (RNGH 2: `Gesture.Pan().onUpdate(e => { 'worklet'; … })` is implicit with Reanimated). Call JS
  (haptics, navigation, state) through `runOnJS` and only on discrete events, never per frame.
- `useDerivedValue` for values computed from other shared values. `useAnimatedReaction` to fire a haptic when a threshold is crossed.

## 2. Lists
- Use **FlashList** (`@shopify/flash-list`) for anything longer than a screen: inventory, invoices, transactions. `FlatList` is
  acceptable under ~50 rows. Give each row a fixed or estimated height, `keyExtractor`, and a memoised row component.
- Rows stay simple: no `GlassView`, no `BlurView`, no shadows, no gradients. Lists are content, not chrome.
- Images go through **`expo-image`** with a `recyclingKey`, `contentFit`, `transition={150}` and cached thumbnails sized to the cell.
- Swipe actions: one `ReanimatedSwipeable` per row is fine. Close the open row through a ref rather than re-rendering the list.

## 3. Glass, blur, shadows, gradients: the expensive four
| Effect | Cost | Rule |
|---|---|---|
| `GlassView` (iOS 26) | a live `UIVisualEffectView` that re-samples what's behind it every frame | ≤ a handful on screen: bars, one floating button, a sheet. Never per row. Group neighbours in one `GlassContainer` |
| `BlurView` (iOS) | same as glass | the same budget as glass |
| `BlurView` (Android) | needs `BlurTargetView` and is slow before Android 12 | **avoid on Android**: use a solid surface + hairline (`cross-platform.md` §2) |
| Shadows (iOS) | offscreen render unless `shadowPath` is known | set a background colour on the shadowed view; keep shadows on a few cards, not rows |
| `elevation` (Android) | cheap, but grey and directional | use 1–3 for cards; prefer a hairline border plus a slight surface step |
| `LinearGradient` | cheap static, expensive animated | static gradients only: hero, card art, metallic gold. Don't animate gradient stops; animate a translateX sheen layer instead |

- Never animate the `opacity` of a GlassView (the glass disappears) or of a parent that contains blur. Animate a sibling instead.

## 4. Re-renders
- Theme context: memoise the theme object and the styles (`useMemo` on scheme + option). A context value that changes identity on every render
  re-renders all 89 themed screens.
- With the React Compiler on (`experiments.reactCompiler`), don't hand-roll `useCallback`/`useMemo` everywhere, but keep shared
  values and gesture objects stable (create gestures with `useMemo` in RNGH 2, or with the hooks in RNGH 3).
- Price tickers: update one `Animated.Text`/`TextInput` via `useAnimatedProps`, or re-render only the price component. Never re-render
  the whole screen each tick.
- Defer heavy screens: `InteractionManager` is removed in RN 0.88, so use `requestIdleCallback`, `useFocusEffect`, or render a skeleton first.

## 5. Startup and navigation
- Native stack and native tabs run their transitions natively and cost no JS. JS-driven stack or drawer animations do, so keep their screens light.
- Load fonts before the splash hides (the usual Expo pattern), but load **only the weights you use**.
- Preload the first screen's data while the splash is up; show redacted placeholders, never a spinner over an empty screen.

## 6. Measure before and after
- Turn on the perf monitor in the dev menu: the JS and UI frame rates must stay ~60 (120 on ProMotion) during every drag, sheet and list fling.
- Reanimated: `useFrameCallback` to log dropped frames during a demo gesture. Android: Profile GPU rendering, and the
  Systrace/Perfetto "Janky frames" track. iOS: Instruments → Animation Hitches.
- Test on the **slowest device the shops use** (the RFID handheld), in a release build (`--variant release` / EAS preview). Dev builds
  are 2–5× slower and lie about jank.

## 7. Checklist
- [ ] No `setState` in scroll, gesture or timer paths that run per frame.
- [ ] Only transform/opacity animate; layout changes use a layout transition, once.
- [ ] Lists use FlashList/FlatList with memoised, glass-free rows; images use expo-image.
- [ ] ≤ 5 live glass/blur views on screen; no blur on Android.
- [ ] Theme value and styles memoised; tickers re-render only the number.
- [ ] Release build profiled on the slowest target device, with no frames dropped in the five key interactions (open sheet, push, list fling, swipe action, tab or drawer switch).
