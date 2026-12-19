---
checked: 2026-11-24
review-every-days: 30
---

# Sources for apple-ui

Rules are rewritten in our own words from the sources below. Values were measured or read on 2026-11-24 and nothing is vendored.
The galleries are our own code; the icons are our own drawings in the SF Symbols style (SF Symbols themselves can't be
redistributed). Product names in `web.html` are invented. Review it once `checked:` is older than `review-every-days:`.

## Current sources
| Source | Kind | Read at last check | What we take | Feeds |
|---|---|---|---|---|
| [HIG: Typography](https://developer.apple.com/design/human-interface-guidelines/typography) | Apple docs | 2026-11-24 | Dynamic Type table, SF Pro tracking table, 11pt floor | foundations §2 |
| [HIG: Color](https://developer.apple.com/design/human-interface-guidelines/color) | Apple docs | 2026-11-24 | iOS 26 accent colours (+ increased contrast), Liquid Glass colour rules | foundations §1, §5 |
| [HIG: Materials](https://developer.apple.com/design/human-interface-guidelines/materials) | Apple docs | 2026-11-24 | standard materials, glass regular/clear, navigation-layer-only, dimming | foundations §5 |
| [HIG: Motion](https://developer.apple.com/design/human-interface-guidelines/motion) · [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) | Apple docs | 2026-11-24 | motion purpose, Reduce Motion substitutions | motion §1, §6 |
| HIG component pages (tab bars, sheets, buttons, toggles, segmented controls, menus, alerts…) | Apple docs | 2026-11-24 | behaviour, roles, counts (2–5 tabs, ≤5 segments) | components-mobile |
| [WWDC18 Designing Fluid Interfaces](https://developer.apple.com/videos/play/wwdc2018/803/) | Apple session | 2026-11-24 | 1:1 tracking, interruption, velocity hand-off, projection formula, 10pt threshold | motion §1, §4 |
| [WWDC23 Animate with springs](https://developer.apple.com/videos/play/wwdc2023/10158/) | Apple session | 2026-11-24 | duration/bounce model, conversion formula, bounce guidance | motion §2 |
| [WWDC25 Meet Liquid Glass](https://developer.apple.com/videos/play/wwdc2025/219/) · [Get to know the new design system](https://developer.apple.com/videos/play/wwdc2025/356/) | Apple sessions | 2026-11-24 | glass behaviour, scroll edge effects, concentricity, control sizes | foundations §4–5, motion §1 |
| SwiftUI `Animation` / UIKit `UISpringTimingParameters` docs | Apple docs | 2026-11-24 | exact preset parameters (.smooth/.snappy/.bouncy/.default/interactiveSpring) | motion §2 |
| [Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass) | Apple docs | 2026-11-24 | iOS 26 list/sheet/tab changes | components-mobile |
| [noahgilmore.com UIColor dump](https://noahgilmore.com/blog/dark-mode-uicolor-compatibility) | community | 2026-11-24 | exact semantic colour values | foundations §1 |
| [learnui.design iOS 26 guide](https://learnui.design/blog/ios-design-guidelines-templates.html) · [useyourloaf iPhone sizes](https://useyourloaf.com/blog/iphone-16-screen-sizes) | community | 2026-11-24 | tab bar inset 21, safe areas, title sizes | foundations §3 |
| apple.com live CSS: global header, ac-localnav, ac-globalfooter, homepage, iPhone product/compare, store, support stylesheets | measured | 2026-11-24 | every web token, timing and easing | components-web, foundations §7, motion §7 |
| [Expo docs](https://docs.expo.dev) + [SDK 58 changelog](https://expo.dev/changelog) (native tabs, stack, modals, Expo UI, glass-effect, blur, symbols, haptics, link preview, zoom) | docs | 2026-11-24 | every RN API name and status | react-native, components-mobile |
| [Reanimated](https://docs.swmansion.com/react-native-reanimated/) (withSpring, springUtils source, reduced motion) · [Gesture Handler 3](https://docs.swmansion.com/react-native-gesture-handler/) | docs + source | 2026-11-24 | spring defaults, the 1.5×duration solver, hooks API | motion §2, react-native §4 |
| Rubber-band c=0.55 ([gist](https://gist.github.com/originell/6961057)) · Tamagui spring.ts | community | 2026-11-24 | overscroll formula, damping-formula cross-check | motion §2, §4 |
| apple.com product-page CSS (`--finish-*`, `.colornav-swatch-*`) for iPhone 12 Pro → 18 Pro, Air, 17, Watch S9–S12/Ultra, MacBook Air, iPad Air, AirPods Max (live + Wayback) | measured | 2026-11-24 | ~100 product finish hex values, the swatch lit-edge CSS | colors-apple §2–6, apple-colors.json |
| Apple store swatch images (`…/is/<name>_SW_COLOR`) | sampled | 2026-11-24 | cross-check of the finish CSS; metal stops from Watch case photos | colors-apple §5 |
| [HIG Activity rings](https://developer.apple.com/design/human-interface-guidelines/activity-rings) · [Dark mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode) · [Apple Pay](https://developer.apple.com/design/human-interface-guidelines/apple-pay) | Apple docs | 2026-11-24 | ring colours and rules, elevated dark bases, Apple Pay button rules | colors-apple §7 |
| Live CSS of goldmoney.com, bullionvault.com, vaulted.com, kitco.com, binance.com, rolex.com, cartier.com, Amex Gold, glintpay.com | measured | 2026-11-24 | how premium brands use (or avoid) gold; gold ramps | gold-themes §1, palettes.json |
| [Gradient Studio gold](https://gradientstudio.io/gradients/gold) · [The dark yellow problem](https://uxdesign.cc/the-dark-yellow-problem-in-design-system-color-palettes-a0db1eedc99d) · [Material dark theme](https://m2.material.io/design/color/dark-theme.html) | community / docs | 2026-11-24 | metallic recipes, hue rotation to avoid olive, desaturated dark-mode accents | gold-themes §1, §4 |
| HIG [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) (Vision, Mobility, Cognitive) · [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode) · [Right to left](https://developer.apple.com/design/human-interface-guidelines/right-to-left) · [Layout](https://developer.apple.com/design/human-interface-guidelines/layout) (size classes) · [Branding](https://developer.apple.com/design/human-interface-guidelines/branding) · [Apple Pay](https://developer.apple.com/design/human-interface-guidelines/apple-pay) · Design principles (June 2026) | Apple docs | 2026-12-12 | 28pt floor, control spacing, contrast tiers, 200% text, Dec 2025 emphasised weights, dark base/elevated, RTL flips, brand colour off chrome, Apple Pay button rules, the eight principles | foundations §1–3, review, rtl-arabic §2, SKILL 60/30/10 |
| WWDC18 Designing Fluid Interfaces (re-read) · [WWDC17 Designing Audio-Haptic Experiences](https://developer.apple.com/videos/play/wwdc2017/803/) | Apple sessions | 2026-12-12 | tap cancel/re-arm, parallel gestures + double-tap cost, grab offset, hint toward end state, 100/80% damping split, projection for scale/rotation; haptic on the visual's frame | motion §1, §4, §5 |
| Expo SDK 55 installed typings (expo-router 55.0.17, screens 4.23, RNGH 2.30.1, Reanimated 4.2.1, expo-glass-effect/symbols/haptics 55) + `@expo/ui@55.0.17` tarball | typings | 2026-11-24 | the SDK 55 column of the version matrix; the kit typecheck | react-native §0, kit/ |

## Verification tools
- `node kit/tools/contrast.mjs`: WCAG check of all palette pairs (144 checks; documented Apple exceptions are flagged, not failed).
- Kit typecheck: a scratch tsconfig with `paths` pointing at an SDK 55 app's `node_modules` (`@types/*` first), then `tsc -p` (see the review procedure, step 4).

## Known gaps (measure, don't guess)
These are marked ≈ in the references. Close them by measuring Apple's iOS 26 Figma kit (Apple Design Resources) or the Simulator:
iOS 26 tab bar height, sheet/alert/list corner radii, switch and slider thumb sizes, XL button height, menu radius, and every per-interaction
duration in motion §3 (record at 120fps). Also confirm whether iOS 26 nudged the label/fill alphas.

## Watched, not used (re-judge at each review)
| Source | Why not yet |
|---|---|
| Apple Design Resources iOS 26 Figma/Sketch kit | the best source for the ≈ values; needs a Figma session to measure |
| zeego / react-native-ios-context-menu | last zeego release 2025-03; Expo UI + Link.Menu cover it |
| Third-party "apple.com design system" write-ups (designlang, refero) | they contradict the live CSS (e.g. a 13–56px scale) |
| [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) @ 244c446 (MIT; its `references/hig/` is Apple's text, not MIT) | a local HIG snapshot for re-checking values; never vendor or quote it. Its tokens (systemBlue, `cubic-bezier(.32,.72,0,1)`) are its own guesses |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) `apple-design` (MIT) | WWDC paraphrases: trace each rule to the talk before using it. Its 100ms ease-out press and negative tracking for in-app large text are rejected (springs-only; SF Pro uses +0.38–0.40pt at 28–34pt) |

## Rejected (don't re-add without a new reason)
- JS reimplementations of tab bars, headers, sheets or alerts when a native route exists.
- Reanimated `duration`-mode springs as Apple equivalents (they settle at 1.5×).
- Count-up numbers, loading shimmer and toasts: Apple doesn't use them.

## Review procedure (strict: do every step)
Time-box about 40 minutes. Delegate reading to agents, **one area per agent** (Apple HIG + WWDC, apple.com CSS, Expo/Reanimated), and do the writing yourself.
1. **Pull what changed upstream.**
   - Apple: HIG "What's new" page (https://developer.apple.com/design/whats-new/) and WWDC sessions since `checked:`.
   - apple.com: re-download the global header, local nav and one product-page stylesheet, and diff the tokens and easings against `components-web.md`.
   - Expo: the changelog since `checked:` (new SDK? renamed APIs? anything that left alpha?). Reanimated and RNGH release notes.
   Fold the changes in, in our own words. Update the galleries when a component changes (and run `gallery/sync-engine.py`).
2. **Search for better sources:** web-search "iOS <version> design guidelines measurements", "Liquid Glass Figma kit measurements",
   "SwiftUI spring presets values", "Expo native components <current year>", "apple.com css teardown <year>". A source that measures
   a ≈ value replaces the ≈; a better one replaces a weaker one rather than sitting beside it.
3. **Judge each candidate:** it must give specific, checkable numbers or API names, be current (since the last WWDC or the last Expo SDK), and agree with the live CSS
   or Apple docs where they overlap. Record the licence of anything quoted.
4. **Verify:** `node kit/tools/contrast.mjs` passes; the kit typechecks against the target app's `node_modules`; `python gallery/sync-engine.py`;
   serve `gallery/` and check all three pages for zero console errors and every `#` link resolving.
5. **Update this file**: the tables, the dates, and `checked:`. Bump `checked:` even when nothing changed.
6. Commit `apple-ui: source review <date>` listing what changed.
