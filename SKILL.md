---
name: apple-ui
description: Use when building or reviewing anything that should look, move and feel like Apple - an Apple-premium React Native / Expo app on iOS AND Android (cards, switches, buttons, sheets, tab bars, lists, Liquid Glass, springs, haptics, Arabic/RTL), a premium gold or jewellery theme and palette, Apple's exact colours and product finishes (gold, titanium, champagne), or an apple.com-style website. Gives a typechecked Expo kit (SDK 55+), six contrast-checked palettes (Apple + five golds), exact sizes, spring values, per-component behaviour, and live HTML galleries.
metadata:
  tags: [ui, ios, android, apple, liquid-glass, react-native, expo, motion, springs, gold, palette, rtl, web, design-system]
---

# Apple UI

## Quick start (read this first)
1. **Pick a palette.** Open `gallery/palettes.html`: six themes (Apple Default, Aurum Deep, Apple Champagne, Desert Titanium,
   Black Card, Rose Gold) on real gold-app screens, light and dark, English and Arabic. The values live in `kit/theme/palettes.json`.
2. **Copy `kit/` into the app** (`kit/README.md`). It is typechecked on Expo SDK 55: theme provider, type with Arabic leading,
   Apple springs, haptics, and `AppleButton`, `InsetGroup`/`Cell`, `SegmentedControl`, `GlassSurface`, `Symbol`, `PriceText`, `PressableScale`.
   In an app with its own tokens, **alias** them to the kit's keys; don't rewrite 80 screens.
3. **Build each screen from `gallery/mobile.html`.** It has 56 components, each with numbers and an RN route. Use the Palette menu and the RTL switch to preview them in your gold.
4. **Five rules:** springs from `theme/motion.ts` only (physics form, not `duration`) · gold `tint` for fills with `onTint` ink, and `tintText` for text ·
   glass only on floating chrome · native on iOS where it exists, the same look custom on Android · Reduce Motion = fades, not jumps.
5. **Before calling it done:** `node kit/tools/contrast.mjs` after any colour change, `references/review.md`, and a release build on the slowest Android device plus an iOS 26 Simulator,
   in light, dark, Arabic and the largest text size.

## Which reference for what
| Task | Read |
|---|---|
| Colours, type, layout, shape, materials, Liquid Glass | `references/foundations.md` |
| **Gold themes**: rules, the five options, metallic gradients, gold-app screen recipes | `references/gold-themes.md` |
| **Apple's own colours**: product finishes (every gold and titanium), app palettes, the swatch CSS | `references/colors-apple.md` |
| Springs, timings, gestures, haptics, Reduce Motion | `references/motion.md` |
| Every iOS component: numbers, states, motion, RN route | `references/components-mobile.md` |
| Expo APIs, **SDK 55 vs 58 matrix**, recipes, Android fallbacks | `references/react-native.md` |
| **Same Apple look on Android** | `references/cross-platform.md` |
| **Arabic / RTL**: fonts, mirroring, numbers and prices | `references/rtl-arabic.md` |
| **Performance**: 60/120fps, lists, glass cost, re-renders | `references/performance.md` |
| apple.com-style websites | `references/components-web.md` + `gallery/web.html` |
| **Reports, totals, dashboards, charts**: the 60/30/10 split, the three totals patterns, chart rules (100% slice) | `references/reports-totals.md` + `gallery/totals.html` |
| Reviewing a screen or a PR | `references/review.md` |

## Building for iOS + Android (React Native / Expo)
1. Look the component up in `components-mobile.md`. Route: **native on iOS** (NativeTabs, native Stack, formSheet, Expo UI SwiftUI,
   RN core Switch/Alert) → **kit component** (identical on both platforms) → custom Reanimated with the exact numbers.
2. Tokens from the kit theme: palette colours, text styles with `dynamicTypeRamp`, 16/20pt margins, 44pt hit targets, `borderCurve: 'continuous'`.
3. Motion: pick a token (smooth / snappy / snappyS / bouncy / interactive / open), track fingers 1:1, hand off the release velocity, and make everything interruptible.
   Pair state changes with `haptic()`.
4. Platform splits live **inside** primitives (`cross-platform.md`). Arabic: logical styles, mirrored gestures, isolated numbers (`rtl-arabic.md`).
5. Keep it fast: transform/opacity only, FlashList, ≤5 glass views, no blur on Android (`performance.md`).

## Building for the web
Find the pattern in `components-web.md` and copy its numbers and easing. Tokens: `#1d1d1f` text, `#f5f5f7` sections, `#0071e3` buttons,
`#0066cc` links, 17px/−0.022em, 980px pills, 28px cards, breakpoints 1068/734, easing `cubic-bezier(.4,0,.6,1)`. Hover is instant;
motion is for state. Render at 1440/1068/734/390, light and dark.

## Rules for every target
- Springs, not duration curves, for anything a user touches. Never block input on an animation.
- Things leave the way they came. Glass is for the floating navigation layer only, never on content, never glass on glass.
- **60/30/10 on every screen.** 60% ground: `bg`/`bgGrouped` and neutral surfaces. 30% the palette's brand ink: hero and summary
  cards, the docked total, the primary button. 10% accent (`tint`, gold in the gold palettes): key figures,
  active icons, one primary action. Gold stays the 10%: one gold hero per view, warm neutrals, the hue warming as it darkens (`gold-themes.md`).
  Chrome stays system (HIG Branding): no brand-ink tab pill or nav bar, no branded launch screen; the selected tab just takes the `tint`.
- **Reports and totals:** never a wall of figures. One answer first, at most four loose figures per region, the rest in
  segmented groups, swipe cards or a docked total (`reports-totals.md`, `gallery/totals.html`). Charts only where they answer a question.
- No invented values: every number is sourced (`SOURCES.md`) or marked ≈. Measure a ≈ value before you hard-code it.

## Taste
Apple Default keeps systemBlue to stay faithful. For a gold app, choose a gold palette. The tint is one token everywhere (`c.tint` in RN, `--tint` in the galleries).

## Maintenance
- `python gallery/sync-engine.py` after editing the gallery engine or any palette: it copies the engine into `web.html` and injects
  `palettes.json` and `apple-colors.json` into `palettes.html` and `mobile.html`.
- `node kit/tools/contrast.mjs` after any colour edit. It must print "all … contrast checks pass".
- `SOURCES.md` holds the sources and the review procedure. Apple ships a new design each June and Expo an SDK about every quarter; review when
  `checked:` is overdue.

## Related
Pairs well with a business-screen patterns skill and a brand/visual-direction skill; this one owns the Apple look, motion and gold palettes.
