# Is it Apple-grade? Review procedure

Review first, then fix. Give one report: a table of findings (severity · where · what is wrong · the fix, citing the rule), then a
verdict, **Block** or **Approve**. Block on any P0.

Lens first: which of Apple's eight principles (Purpose, Agency, Responsibility, Familiarity, Flexibility, Simplicity, Craft,
Delight; HIG, June 2026) does the screen break? A principle break outranks any single P2.

## P0: blocks shipping
- [ ] A system component was rebuilt in JS where a native one exists: tab bar, nav stack, sheet, alert, action sheet, menu,
      switch, picker, date picker (`react-native.md` §2).
- [ ] The edge-swipe back gesture is disabled or covered, or a horizontal pan sits in the left 24pt.
- [ ] A hit target is under 44×44pt (check `hitSlop` on icon buttons), a visible control under 28×28pt, or under ≈12pt between bezelled targets.
- [ ] Apple Pay button drawn in JS/CSS, a restyled mark, "ApplePay", or a translated/transliterated name («أبل باي», «آبل باي»);
      the button under 100×30pt (140×30 for typed buttons such as "Buy with").
- [ ] Content or controls sit under the Dynamic Island, status bar or home indicator (no safe-area insets).
- [ ] Text doesn't scale: a fixed `fontSize` with no `dynamicTypeRamp`, or `allowFontScaling={false}` on content. At AX5 it truncates or overlaps.
- [ ] Hard-coded colours where a semantic one exists: it breaks in dark mode, in Increase Contrast, or on glass.
- [ ] An animation blocks input (taps ignored until it ends), or can't be interrupted.
- [ ] Reduce Motion is ignored, or handled by Reanimated's jump-to-end instead of crossfades.

## P1: clearly not Apple
- [ ] Duration curves (`withTiming` + easing) on something the user touched. Use springs from `theme/motion.ts`.
- [ ] `withSpring(x, { duration })` used as if it were Apple's duration (it settles at 1.5×). Use the physics form.
- [ ] No velocity hand-off: release springs start from zero speed, so flicks feel dead.
- [ ] The finger doesn't move content 1:1 (easing or lag while dragging).
- [ ] Things leave a different way than they came.
- [ ] More than one tint, or accent colours used for decoration instead of meaning.
- [ ] Glass on content (cards, rows), glass on glass, several tinted glass items in one bar, or glass faded with opacity.
- [ ] Bounce on navigation, sheets or lists that weren't flicked (bounce belongs to playful confirmations and momentum dismissals only).
- [ ] A Pressable with no instant touch-down state, or one that fires on press-in or can't be cancelled by dragging off.
- [ ] Swipe-only actions with no on-screen alternative.
- [ ] An opaque or semi-opaque fill painted under a tab bar/toolbar instead of the scroll edge effect.
- [ ] An in-app light/dark appearance setting.
- [ ] Anything the user must read or act on that auto-dismisses on a timer (HUDs only for non-essential confirmations).
- [ ] Brand ink filling chrome (tab bar pill, nav bar, toolbar), gold on non-primary controls, or a branded launch screen.
      Brand colour goes on the primary action, status and content only; the selected tab just takes the `tint` (HIG Branding).
- [ ] Toast pop-ups (iOS has none). Use a HUD, an inline change, or nothing.
- [ ] Rounded corners without `borderCurve: 'continuous'`, or nested radii that aren't concentric.
- [ ] Chevrons on rows that don't navigate. Destructive actions not red, not last, or with no confirmation.
- [ ] Haptics missing on discrete events (picker ticks, detent snaps, full-swipe), doubled on system controls, or used for decoration.
- [ ] Settings-style content not in an inset grouped list. Cards used as wrappers around rows.

## P2: polish
- [ ] Mixed icon sets; symbols not matching the weight of the text next to them; outline/fill not following the state.
- [ ] Section headers in CAPS on iOS 26 (they should be title case); separators running to the edge instead of starting at the text.
- [ ] Numbers that change without tabular figures; large numbers not in SF Pro Rounded where Apple would use it.
- [ ] Loading shimmer (Apple uses static redacted placeholders).
- [ ] Empty state is more than symbol + title + one line + one action.
- [ ] The preferred choice shown by size instead of style; a destructive action given the primary role; the logo repeated on screens.

## Gold, Android, Arabic, performance
- [ ] Gold used as small text on light grounds (use `tintText`), white text on mid gold, gold for warning/unchanged, or gold on > 10% of the screen.
- [ ] 60/30/10 broken: the brand ink missing (a screen of only neutrals and gold), or the 30% spread over rows and borders instead of hero/summary cards.
- [ ] More than four loose totals in one region; a report that opens on rows instead of its answer; a total of what is on screen instead of the server's.
- [ ] A chart that doesn't answer a question; a pie with more than five parts; a single 100% slice drawn as a pie with "100%" alone (`reports-totals.md` §5).
- [ ] Metallic gradient on body text, small icons, repeated buttons or chart lines; a looping sheen; text over the dark terminator band.
- [ ] `node kit/tools/contrast.mjs` not run after a colour change, or failing.
- [ ] Android shows Material tells: ripples, elevation shadows on rows, Material dialogs where the iOS side has Apple ones (`cross-platform.md`).
- [ ] `Platform.OS` checks in screens instead of primitives.
- [ ] RTL: `left`/`right` in layout styles, unmirrored chevrons and swipe directions, tracking on Arabic, or unisolated numbers with units.
- [ ] Per-frame `setState`, animating layout props, glass/blur in list rows, more than 5 live glass views, blur on Android (`performance.md`).

## Web (apple.com style)
- [ ] Hover transitions on buttons or links (they should swap instantly); any hover motion other than store/support cards.
- [ ] Not the house curve `(.4,0,.6,1)` for nav, flyouts and curtains; modals that slide or scale instead of fading over .4s.
- [ ] Wrong type pairs (e.g. 17px without −0.022em), weights other than 400/600, Text/Display at the wrong size.
- [ ] Breakpoints other than 1068/734, or content wider than 980 (classic) / 1260 (grid).
- [ ] Buttons not 980px pills; cards not r28; shadows on anything other than store cards.
- [ ] Counting-up numbers, looping animations, autoplay that ignores Reduce Motion.
- [ ] Galleries that only work with paddles (touch, trackpad and keys must work).
- [ ] Modal without Escape / scrim close, focus move, focus return and scroll lock.

## Grep list (React Native)
```
rg "withTiming\(" src            # each one: a touched element? → should be withSpring
rg "duration:\s*\d+" src | rg withSpring   # Reanimated duration-mode springs
rg "#[0-9a-fA-F]{6}" src --glob '!theme/**'   # raw hex outside the theme
rg "fontSize:" src --glob '!theme/**'          # raw sizes outside the type tokens
rg "borderRadius" src | rg -v borderCurve      # radii missing continuous curve (check each)
rg "allowFontScaling=\{false\}" src
rg "gestureEnabled:\s*false" src
rg "Toast|toast" src
rg "Dimensions\.get\('screen'\)" src            # lay out by window, not screen
rg -i "apple ?pay|أبل باي|آبل باي|fa-apple-pay" src  # each one: the official button and name?
rg "UIDesignRequiresCompatibility" app.json app.config.*   # opts out of Liquid Glass; ignored once built with the iOS 27 SDK
```

## Evidence
Screenshots from the **iOS Simulator** for: light and dark, AX5 text, Reduce Motion, Reduce Transparency, Increase Contrast, and dark +
Increase Contrast + Reduce Transparency together.
Record any animation you changed at 120fps and compare it with the gallery card. For the web, screenshot at 1440/1068/734/390, light and dark.
Say which device or Simulator produced the evidence.
