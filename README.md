# apple-ui

An agent skill for building and reviewing interfaces that look, move and feel like Apple: React Native / Expo apps on
**iOS and Android**, premium **gold and jewellery** themes, and **apple.com-style websites**.

It gives an AI coding agent (Claude Code, or any agent that reads `SKILL.md` skills) exact numbers instead of guesses:
sizes, colours, spring values, per-component behaviour, an Expo component kit that typechecks, six contrast-checked
palettes and three live HTML galleries.

**Live galleries:** [mobile](https://abdo-adell.github.io/apple-ui/gallery/mobile.html) ·
[palettes](https://abdo-adell.github.io/apple-ui/gallery/palettes.html) ·
[web](https://abdo-adell.github.io/apple-ui/gallery/web.html) ·
[totals](https://abdo-adell.github.io/apple-ui/gallery/totals.html)

---

## What's inside

| Part | What it is |
|---|---|
| `SKILL.md` | The entry point the agent reads: quick start, which reference to open for which task, the rules for every target |
| `references/` | 12 deep references (below), every value sourced or marked ≈ |
| `kit/` | A drop-in Expo kit: theme provider, palettes, type, springs, haptics and 7 components |
| `gallery/` | Standalone HTML galleries: 56 iOS components, 51 apple.com patterns, 6 palettes, 3 totals patterns |
| `SOURCES.md` | Every source, the date it was read, what was taken from it, known gaps and the review procedure |

### References

| File | Covers |
|---|---|
| `foundations.md` | iOS colour (semantic values, light/dark), SF Pro type and Dynamic Type, layout and safe areas, shape and continuous corners, materials and **Liquid Glass**, SF Symbols, apple.com web tokens |
| `motion.md` | Apple's motion principles (WWDC18 *Designing Fluid Interfaces*, WWDC23 *Animate with springs*), spring tokens, a per-interaction table, gestures (1:1 tracking, velocity hand-off, projection, rubber band), haptics, Reduce Motion / Reduce Transparency, apple.com motion |
| `components-mobile.md` | Every iOS component (navigation, presentation, controls, content, feedback, onboarding): numbers, states, motion and the React Native / Expo route for each |
| `react-native.md` | Expo **SDK 55 vs 58** version matrix, component → API map, token files, motion wiring, recipes for components with no native wrapper, Android, pitfalls |
| `cross-platform.md` | The same Apple look on Android: per-component decision, Material → Apple changes, the dual-component pattern, a test matrix |
| `rtl-arabic.md` | Arabic / RTL: font choice, what mirrors and what doesn't, digits and prices, Arabic text styles with extra leading, checklist |
| `performance.md` | 60/120 fps: UI-thread animation, lists, the cost of glass/blur/shadows/gradients, re-renders, startup, measuring |
| `colors-apple.md` | Apple's product finishes (~100 measured hex values: every gold, champagne, rose gold, titanium), how apple.com draws a swatch, app and service palettes, rules for using them |
| `gold-themes.md` | Why gold usually looks cheap and the fix, rules for gold in an Apple-style app, the five gold options, metallic gradients, gold-app screen recipes |
| `components-web.md` | apple.com patterns measured from the live CSS: nav, buttons, heroes, tiles, cards, galleries, scroll-driven effects, forms, overlays, accordions, compare tables, footer |
| `reports-totals.md` | Screens full of numbers: the 60/30/10 colour split, a figure budget, three totals patterns, lists of figures, chart rules |
| `review.md` | An "is it Apple-grade?" review: P0/P1/P2 checks, gold/Android/Arabic/performance/web sections, a React Native grep list |

### The Expo kit (`kit/`)

Typechecked against Expo SDK 55 (React Native 0.83, Reanimated 4.2, Gesture Handler 2.30); works on SDK 58.

```
kit/
  theme/palettes.json     6 palettes x light/dark. Source of truth for the kit and the galleries
  theme/apple-colors.json Apple product finishes and metal gradients
  theme/index.tsx         AppleThemeProvider, useAppleTheme(), getTheme(option, scheme)
  theme/type.ts           iOS text styles + Arabic variant, dynamicTypeRamp map, tabular figures
  theme/motion.ts         appleSpring(), spring tokens, project / rubberBand / snapTarget, Reduce Motion
  theme/haptics.ts        haptic('selection' | 'light' | ...) on iOS and Android
  components/             PressableScale, AppleButton, GlassSurface, Symbol, InsetGroup + Cell,
                          SegmentedControl, PriceText
  tools/contrast.mjs      WCAG check of every palette pair (144 checks)
```

Spring tokens, converted from Apple's `spring(duration, bounce)` to the physics form Reanimated reproduces exactly:

| Token | Apple equivalent | Use |
|---|---|---|
| `smooth` | `.smooth` (0.5 s, 0) | navigation, sheets, cards, most UI |
| `snappy` | `.snappy` (0.5 s, 0.15) | switches, segmented thumb, selection |
| `snappyS` | `.snappy(duration: 0.3)` | press feedback, small controls |
| `bouncy` | `.bouncy` (0.5 s, 0.3) | likes, confirmations, badge pops |
| `interactive` | `.interactiveSpring` | following a finger |
| `open` | App Store card (0.55 s, 0.12) | card expansion |

### Palettes

| Palette | Feels like | Pick it for |
|---|---|---|
| **Apple Default** | stock iOS 26, system blue | utility screens, a neutral base |
| **Aurum Deep** | private-bank gold on navy and ivory | trading, vaults, ERP for jewellers |
| **Apple Champagne** | iPhone Gold / Starlight | catalogues, showcases, light-first apps |
| **Desert Titanium** | iPhone 16 Pro Desert Titanium | analytics, inventory, reports |
| **Black Card** | a black metal card with restrained gold | VIP tiers, owners' dashboards, dark-first |
| **Rose Gold** | iPhone Rose Gold era | bridal and fashion jewellery |

Each has a full light and dark token set: backgrounds, surfaces, four label levels, fills, separators, tint / tintText / onTint,
gain/loss, status colours, a 5-colour chart palette and a metallic gradient. All pass WCAG AA except a few documented
cases where Apple's own values are kept faithful.

---

## Install

**As a Claude Code skill**

```bash
git clone https://github.com/ABDO-ADELL/apple-ui ~/.claude/skills/apple-ui
```

Restart Claude Code. The skill triggers on requests like "make this screen feel like iOS", "build a gold theme",
"apple.com-style landing page" or "review this screen for Apple quality". Any agent that reads `SKILL.md` folders works the same way.

**Using the kit in an Expo app**

1. Copy `kit/` into the app (e.g. `src/apple/`). Peer packages: `react-native-reanimated`, `react-native-gesture-handler`,
   `expo-glass-effect`, `expo-symbols`, `expo-haptics`, `expo-linear-gradient`, `@expo/vector-icons`.
2. Wrap the app once:
   ```tsx
   <AppleThemeProvider option="aurum">
     <App />
   </AppleThemeProvider>
   ```
   Leave `families` out for the system font (SF Pro / SF Arabic), or pass your brand font's weights.
3. In an app that already has tokens, alias them to the kit's keys in one place rather than rewriting screens. `kit/README.md` has the mapping table.

**Browsing the galleries locally**

Open any file in `gallery/` in a browser. `mobile.html` and `palettes.html` have a palette menu and an RTL switch.

---

## Core rules

- Springs, not duration curves, for anything a user touches. Track the finger 1:1, hand off the release velocity, make everything interruptible.
- Glass only on the floating navigation layer: never on content, never glass on glass.
- 60/30/10 on every screen: 60% neutral ground, 30% brand ink, 10% accent. Gold stays the 10%.
- Native on iOS where it exists; the same look, custom-built, on Android. `Platform.OS` checks live inside primitives, never in screens.
- Reduce Motion means fades, not jumps.
- No invented values: every number is sourced in `SOURCES.md` or marked ≈ until measured.

## Maintenance

- `node kit/tools/contrast.mjs` after any colour change; it must print "all … contrast checks pass".
- `python gallery/sync-engine.py` after editing a palette or the gallery engine; it injects `palettes.json` and `apple-colors.json` into the galleries.
- `SOURCES.md` is reviewed every 30 days and after each WWDC and Expo SDK release.

## Credits and licence

Rules are written in our own words from Apple's Human Interface Guidelines, WWDC sessions, the live apple.com CSS, and the
Expo, Reanimated and Gesture Handler docs (full list in `SOURCES.md`). Nothing from those sources is vendored. The icons are
original drawings in the SF Symbols style; SF Symbols and SF Pro themselves are Apple's and are not included. Product names
in the web gallery are invented.

Not affiliated with or endorsed by Apple Inc. Apple, iPhone, Liquid Glass and SF Symbols are trademarks of Apple Inc.

Code and docs: [MIT](LICENSE).
