# Foundations: colour, type, layout, shape, materials, symbols

More colour: **Apple's product finishes and app palettes** → `colors-apple.md`; **gold themes** → `gold-themes.md`.

Legend: plain numbers are sourced (see `SOURCES.md`). **≈** means community-measured or unpublished; measure it in
Apple's iOS 26 Figma kit or the Simulator before you hard-code it. Gallery: `mobile.html#foundations`, `web.html#w-foundations`.

## 1. iOS colour

**Use semantic colours, never hex, in the app.** `PlatformColor('label')` adapts to Dark Mode, Increase Contrast and
glass flipping. The hex values below are for designs, the web, and Android fallbacks.

### Accent colours: iOS 26 values (Apple updated them June 2025)
| Name | Light | Dark | Inc. contrast light / dark |
|---|---|---|---|
| systemRed | #FF383C | #FF4245 | #E9152D / #FF6165 |
| systemOrange | #FF8D28 | #FF9230 | #C55300 / #FFA056 |
| systemYellow | #FFCC00 | #FFD600 | #A16A00 / #FEDF43 |
| systemGreen | #34C759 | #30D158 | #008932 / #4AD968 |
| systemMint | #00C8B3 | #00DAC3 | #008575 / #54DFCB |
| systemTeal | #00C3D0 | #00D2E0 | #008198 / #3BDDEC |
| systemCyan | #00C0E8 | #3CD3FE | #007EAE / #6DD9FF |
| systemBlue | #0088FF | #0091FF | #1E6EF4 / #5CB8FF |
| systemIndigo | #6155F5 | #6D7CFF | #564ADE / #A7AAFF |
| systemPurple | #CB30E0 | #DB34F2 | #B02FC2 / #EA8DFF |
| systemPink | #FF2D55 | #FF375F | #E7124D / #FF8AC4 |
| systemBrown | #AC7F5E | #B78A66 | #956D51 / #DBA679 |

Classic (iOS 13–18) blue was #007AFF / #0A84FF. Grays are the same in both eras:
gray #8E8E93/#8E8E93 · gray2 #AEAEB2/#636366 · gray3 #C7C7CC/#48484A · gray4 #D1D1D6/#3A3A3C · gray5 #E5E5EA/#2C2C2E · gray6 #F2F2F7/#1C1C1E.

### Semantic colours (light / dark)
| Token | Light | Dark | Use |
|---|---|---|---|
| label | #000 | #FFF | primary text |
| secondaryLabel | rgba(60,60,67,.6) | rgba(235,235,245,.6) | subtitles, values |
| tertiaryLabel / placeholderText | rgba(60,60,67,.3) | rgba(235,235,245,.3) | placeholders, chevrons, disabled |
| quaternaryLabel | rgba(60,60,67,.18) | rgba(235,235,245,.18) | watermark text |
| systemBackground | #FFF | #000 | plain screens |
| secondarySystemBackground | #F2F2F7 | #1C1C1E | content inside a plain screen |
| systemGroupedBackground | #F2F2F7 | #000 | screen behind an inset grouped list |
| secondarySystemGroupedBackground | #FFF | #1C1C1E | the rows/sections of that list |
| tertiarySystemGroupedBackground | #F2F2F7 | #2C2C2E | content inside a row |
| separator | rgba(60,60,67,.29) | rgba(84,84,88,.6) | 0.5pt hairlines |
| opaqueSeparator | #C6C6C8 | #38383A | hairlines that must not blend |
| systemFill … quaternarySystemFill | rgba(120,120,128,.20/.16) · rgba(118,118,128,.12) · rgba(116,116,128,.08) | .36/.32 · .24 · .18 | control backgrounds: switch track (secondary), segmented/search (tertiary) |

Rules: use the grouped family for Settings-style lists and the system family elsewhere. Never use `separator` as
text or a label colour as a background. Use **one tint** for every interactive element, and the other accents
only for meaning (red destroys, green confirms, orange warns).

### Dark Mode and contrast (HIG Dark Mode, Accessibility › Vision)
- Contrast floors: text ≤17pt 4.5:1 · ≥18pt or bold 3:1 · custom colours, small text above all, aim for 7:1 (`contrast.mjs` checks this).
- Dark backgrounds come in a **base** and an **elevated** set; sheets and popovers switch to elevated by themselves, so use
  the system backgrounds instead of hard-coded ones. Elevated ≈ #1C1C1E / #2C2C2E / #3A3A3C.
- Never offer an in-app light/dark switch: follow the system setting. The kit's `scheme` prop is for galleries and tests only.
- Dim white-backed photos slightly in dark mode (product shots on white glare). Icons may need a dark variant (a thin outline drawn for light only).
- Test dark + Increase Contrast + Reduce Transparency together, not only one at a time.

## 2. iOS type (SF Pro, Dynamic Type at the default "Large" size)
| Style | Size/leading | Weight | Tracking (pt) | RN `dynamicTypeRamp` |
|---|---|---|---|---|
| Large Title | 34/41 | Regular (Bold in nav bars) | +0.40 | largeTitle |
| Title 1 | 28/34 | Regular | +0.38 | title1 |
| Title 2 | 22/28 | Regular | −0.26 | title2 |
| Title 3 | 20/25 | Regular | −0.45 | title3 |
| Headline | 17/22 | Semibold | −0.43 | headline |
| Body | 17/22 | Regular | −0.43 | body |
| Callout | 16/21 | Regular | −0.31 | callout |
| Subheadline | 15/20 | Regular | −0.23 | subheadline |
| Footnote | 13/18 | Regular | −0.08 | footnote |
| Caption 1 | 12/16 | Regular | 0 | caption1 |
| Caption 2 | 11/13 | Regular | +0.06 | caption2 |

- Emphasised weight (HIG, Dec 2025): Large Title, Title 1, Title 2 → Bold; Title 3 and everything below → Semibold. 11pt is the floor.
  Avoid Ultralight, Thin and Light for small text.
- Text must enlarge to at least 200%. At accessibility sizes: stack side-by-side items, use fewer columns, let rows grow,
  grow meaningful icons with the text, truncate as little as possible, keep primary items at the top.
- Leading: loose for long passages, tight only in height-limited rows, never tight for 3+ lines.
- A custom font (IBM Plex Sans Arabic) must honour Bold Text: `AccessibilityInfo.isBoldTextEnabled()` → switch to the bold family.
- SF Pro is variable now, so the optical size changes by itself and there is no Text/Display switch to manage.
- Use SF Pro Rounded for big numbers in widgets and timers, and tabular figures (`fontVariant: ['tabular-nums']`) for anything that ticks.
- Never hard-code a size without a ramp. Text must grow with the user's setting (xSmall to AX5). Cap only chrome such as
  tab labels, with `maxFontSizeMultiplier`.
- Web CSS: `letter-spacing` = tracking ÷ size, in em (17px → −0.026em on iOS; apple.com uses its own −0.022em).

## 3. iOS layout
| Thing | Value |
|---|---|
| iPhone 15/16 | 393 × 852 pt · status bar 54 · safe area 59 top / 34 bottom |
| iPhone 16 Pro | 402 × 874 · safe area 62 / 34 |
| Pro Max | 440 × 956 · 62 / 34 |
| Side margins | 16 (20 on large phones and in many Apple apps) |
| Hit target | ≥ 44 × 44 pt, always, even when the visible glyph is smaller |
| Absolute floor | 28 × 28 pt (Apple's minimum; 44 stays our default and the P0 line) |
| Space between controls | ≈12pt around bezelled controls, ≈24pt around the visible edge of borderless ones |
| Spacing | 4/8pt steps (house rule: Apple publishes no spacing scale) |
| Nav bar | 44 + status bar · large title row +52 (34pt bold) |
| Tab bar | classic 49 + 34 · iOS 26 floating glass capsule inset 21 from left/right/bottom, ≈62 tall |
| Toolbar | 44 (classic) · iOS 26 floating glass groups |
| List row | 44 classic · ≈52 iOS 26 · separator starts at the text, not at the icon |

Lay out by window size (`useWindowDimensions`), never by device model or `Dimensions.get('screen')`.
Always lay out inside `useSafeAreaInsets()`. Nothing tappable goes under the Dynamic Island or the home indicator's 21pt zone.

## 4. Shape
- **Continuous corners everywhere.** The curve eases into the straight edge (a squircle), with no visible seam.
  RN: `borderCurve: 'continuous'` next to every `borderRadius`. Web: a superellipse SVG path, or `corner-shape: squircle` where the browser supports it.
- **Concentric nesting (iOS 26):** inner radius = outer radius − the padding between them. Three shape kinds:
  **fixed** (a constant), **capsule** (height ÷ 2) and **concentric** (derived from the container, up to the
  display corner). Sheets and bars inset from the screen take their radius from the display corner.
- Typical radii: settings icon 29–30pt with r7–8 · app icon superellipse (≈64 on Home Screen) · widget ≈22 ·
  inset grouped section 10 classic / ≈26 iOS 26 · card ≈16–22 · large buttons capsule (iOS 26) or 12 (classic).

## 5. Materials and Liquid Glass
**Standard materials (content layer):** ultraThin, thin, regular (the default), thick, plus chrome/bar. Thicker is more
opaque and reads fine text better. Text on materials uses vibrant label levels; avoid quaternary on thin/ultraThin.
RN: `expo-blur` `tint="systemThinMaterial"` and the rest of the `system…Material` names.

**Liquid Glass (iOS 26+), the floating navigation layer:**
- Use it only for things that float over content: tab bars, toolbars, nav bar buttons, sheets, menus, popovers,
  and controls on media. Never put it on content, cards or list rows.
- **Regular** is the default. **Clear** is only for use over photos and video, with a 35% dark dim behind it on bright media.
- **No glass on glass.** Group neighbours into one container (`GlassContainer` / `GlassEffectContainer`) so they share one surface and can morph.
- **Tint** only the single primary action (Done ✓, Compose). Tint the glass background, not the glyph. Never tint several items in one bar.
- Small glass (bars) flips light/dark to suit the content beneath it, so use dynamic colours on it.
- Scroll edge effects replace bar hairlines: **soft** is the default, **hard** is for dense UIs. Never mix or stack them.
- Sliders, switches and segmented thumbs turn to glass **only while touched**.
- Reduce Transparency makes glass frostier; Increase Contrast gives it a border. Test both.
- Glass materialises by changing lensing, not by fading. Never animate its `opacity` below 1 (in RN the glass disappears).

## 6. SF Symbols
- Symbols are type. They inherit the font size and weight of the text they sit next to and align to its baseline.
- 9 weights (ultralight to black) × 3 scales (small/medium/large). Rendering modes: monochrome (the default),
  hierarchical, palette, multicolor.
- Use the `.fill` variant for selected states and tab bars, and outline for unselected toolbar actions.
- Symbol effects: `bounce` (on activate), `pulse`, `scale`, `replace` (swap two symbols). Play them once on a state
  change, never in a loop.
- Don't mix in another icon set. RN: `expo-symbols` `<SymbolView name={{ ios: 'heart.fill', android: 'favorite' }} />`.
  A plain string renders nothing on Android.

## 7. apple.com web tokens
| Role | Light | Dark |
|---|---|---|
| Text | #1d1d1f | #f5f5f7 |
| Secondary / tertiary text | #6e6e73 / #86868b | #86868b / #6e6e73 |
| Link | #0066cc | #2997ff |
| Button | #0071e3 · hover #0076df · active #006edb | same |
| Page / alt section | #fff / #f5f5f7 | #000 / #1d1d1f |
| Nav / solid fill | rgba(250,250,252,.8) blurred · #fafafc | rgba(22,22,23,.8) · #161617 |
| Dividers | #d2d2d7, #e8e8ed, rgba(0,0,0,.16) | #424245 |
| Status | green #008009 · orange #b64400 · red #e30000 | #03a10e · #ff791b · #ff3037 |
| Focus ring | 2px #0071e3, offset 1px | |
| Disabled | opacity .42 | .36 |

**Type:** root `html{font-size:106.25%}` = 17px. Body is 17px / 1.47059 / −0.022em, weight 400. Only 400 and 600 are in
real use. SF Pro Text up to 17px, Display from 19px. Each size has a fixed size/tracking pair:
12 −.01em · 14 −.016em · 17 −.022em · 19 +.012em · 21 +.011em · 24 +.009em · 28 +.007em · 32 +.004em · 40 0 ·
48 −.003em · 56 −.005em · 64 −.009em · 80 −.015em · 96 −.015em.
Named steps (large → ≤1068 → ≤734): hero 80→64→40 · headline-elevated 64→48→40 · headline 48→40→32 ·
headline-reduced 40→32→28 · eyebrow/card headline 28→24→21 · intro 21/1.381 → 19 · body 17 · reduced 14 · caption 12.

**Layout:** breakpoints `max-width:1068px` and `734px` (the nav switches at 833/834). The classic column is 980 → 692 → 87.5%.
The newest grid is 12 columns with a 20px gap, 87.5% wide, max 1260 (hero 1680). Section padding is 144/120/112, and homepage tiles sit 12px apart.
**Shape:** pills `border-radius:980px` · product/store cards 28 · support tiles and modal cards 18 · choice cards 12 ·
selects 5. Shadows only on store cards: rest `2px 4px 12px rgba(0,0,0,.08)`, hover `2px 4px 16px rgba(0,0,0,.16)`.
