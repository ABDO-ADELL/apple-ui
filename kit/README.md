# apple-ui kit: drop-in Apple look for Expo apps (iOS + Android)

Typechecked against Expo SDK 55 (RN 0.83, Reanimated 4.2, RNGH 2.30, expo-glass-effect 55, expo-symbols 55, expo-haptics 55).
It also works on SDK 58, which is a superset.

```
kit/
  theme/palettes.json     6 palette options x light/dark (Apple Default + 5 golds). Source of truth.
  theme/index.tsx         AppleThemeProvider, useAppleTheme(), getTheme(option, scheme)
  theme/type.ts           iOS text styles + Arabic variant (leading, no tracking, 12pt floor), dynamicTypeRamp map
  theme/motion.ts         appleSpring(), spring tokens, project/rubberBand/snapTarget, Reduce Motion the Apple way
  theme/haptics.ts        haptic('selection' | 'light' | ... ) -> iOS generators / Android native haptics
  components/             PressableScale, AppleButton, GlassSurface, Symbol, InsetGroup + Cell, SegmentedControl, PriceText
  tools/contrast.mjs      WCAG check of every palette (run after any colour edit)
```

## Install
1. Copy `kit/` into the app, e.g. `src/apple/`. Peer packages: `react-native-reanimated`, `react-native-gesture-handler`,
   `expo-glass-effect`, `expo-symbols`, `expo-haptics`, `expo-linear-gradient`, `@expo/vector-icons`.
2. `resolveJsonModule` must be on (it is in Expo's base tsconfig).
3. Wrap the app once, inside the existing providers:
   ```tsx
   <AppleThemeProvider option="aurum" families={{ regular: FONT.regular, medium: FONT.medium, semibold: FONT.semibold, bold: FONT.bold }}>
   ```
   Leave `families` out for the system font (SF Pro / SF Arabic). Set `systemOnIOS` to use SF on iOS and the brand font on Android.

## Fitting an existing token system (e.g. a `src/theme/tokens.ts`)
**Alias, don't rewrite.** The app's ~89 screens read `useTheme().colors.*`. Map the kit's semantic keys onto those names in one place,
so changing the palette option re-skins everything:
| App token | Kit key |
|---|---|
| `bg` | `c.bgGrouped` (grouped screens) / `c.bg` |
| `surface*` | `c.surface`, `c.elevated`, `c.elevated2` |
| `border*` | `c.separator`, `c.hairline` |
| `text`, `textMuted` | `c.label`, `c.label2` (`c.label3` for placeholders) |
| `gold`, `goldText`, `onGold` | `c.tint`, `c.tintText`, `c.onTint` |
| `success`, `danger`, `warning`, `info` | `c.gain`/`c.success`, `c.danger`, `c.warning`, `c.info` |
| `gradients.gold` | `c.metal` + `c.metalStops` |
| `chart` | `c.chart` (5 colours) |
Keep app-only brand constants (the `BRAND_INK` navy plate) as they are. Update the app's design doc (`docs/UI-MAP.md`) when the palette changes.

## Rules the kit encodes
- Springs from `motion.ts` only, using the physics form (Reanimated's `duration` is not Apple's).
- No Android ripple; an Apple press dim or scale instead. Glass only via `GlassSurface`, only on floating chrome.
- `Platform.OS` checks stay inside primitives, never in screens.
- Gold text uses `tintText`, gold fills use `tint` with `onTint` on top, and gradients use `metal` on hero moments only.
- Prices go through `PriceText`: tabular, with arrow + colour, and bidi-isolated for Arabic.

## Verify after copying
`npx tsc --noEmit`, then the app on an iOS 26 Simulator, an iOS 18 device (no glass), and the slowest Android shop device in a release build.
Check light and dark, Arabic, and the largest font size (`references/performance.md` §6, `references/cross-platform.md` §4).
