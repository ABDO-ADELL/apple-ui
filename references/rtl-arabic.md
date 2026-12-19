# Apple UI in Arabic (RTL)

iOS is fully mirrored in Arabic, and Apple's own apps are the reference: open Settings, Wallet and Stocks with the device in Arabic
and copy what they do. Gallery: the **RTL** toggle in `mobile.html` mirrors every component.

## 1. Font
| Choice | When | Notes |
|---|---|---|
| **System font** (SF Arabic on iOS, Noto/Roboto on Android) | the most "Apple" feel on iOS | omit `fontFamily`. SF Arabic is designed with SF Pro, so mixed Arabic/Latin lines match. Weights via `fontWeight` work on iOS |
| **IBM Plex Sans Arabic** (a common brand choice) | one identical brand font on both platforms | load only the weights you use; pick the weight by **family name**, not `fontWeight` (Android fakes bold on custom fonts) |
- A good split: the system font on iOS for UI chrome and lists, the brand font for display numbers and the brand mark. Decide per app and write it in `theme/type.ts`.
- **Arabic needs more leading**: about +15–25% over Latin at the same size. The kit's `type.ts` has an `ar` scale
  (Body 17/26, Subheadline 15/23, Footnote 13/20, Caption 12/18). Arabic text never goes below 12pt; Apple's 11pt Caption 2 becomes 12 in Arabic.
- No letter-spacing on Arabic (tracking breaks the joins). Apply the iOS tracking table only to Latin text.
- Don't use all caps or small caps for section headers in Arabic (there are none); a semibold weight carries the hierarchy instead.

## 2. Mirroring: what flips and what doesn't
| Flips in RTL | Never flips |
|---|---|
| layout direction (flex row, padding/margin start/end) | media playback controls (play ▶ points right everywhere) |
| back chevron, disclosure chevron (`chevron.right` → points left) | clocks, the clockwise direction of spinners and rings |
| navigation push direction (new screen enters from the **left**) | phone numbers, prices, numeric keypads |
| swipe actions (trailing actions are on the **left**) | logos, the brand mark |
| progress bars and sliders fill from the **right** | charts' time axis (Apple keeps time left → right in Stocks; follow the app's existing decision) |
| the edge-swipe back gesture starts from the **right** edge | checkmarks |
| segmented control order, tab order | symbols with a built-in direction that isn't "forward" (e.g. `arrow.clockwise`) |
- Use logical styles everywhere: `marginStart`/`End`, `paddingStart`/`End`, `start`/`end`, `borderStartWidth`. Never use `left`/`right` for layout.
- Directional SF Symbols mirror automatically on iOS when the layout is RTL. With Ionicons/Material, flip them yourself:
  `transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }]` on `chevron-forward`, `arrow-forward` and similar.
- **Gestures and springs:** multiply horizontal translations and velocities by `dir = I18nManager.isRTL ? -1 : 1`. A swipe-to-reveal
  that opens with `translateX < 0` in LTR opens with `> 0` in RTL. Projections and detent maths work on `dir * x`.
- Native stack and native tabs mirror themselves. JS drawers open from the **right** in RTL (`drawerPosition` follows `isRTL`).
- Text alignment: use `textAlign: 'auto'` (or omit it) so Arabic aligns right and embedded Latin keeps its own direction. Set
  `writingDirection: 'rtl'` only when a field is Arabic-only.
- More flips (HIG Right to left): numerals that show progress or order (page dots, steps 1-2-3) reverse their **order**, never the
  digits inside one number; images whose order means something; icons that depict text or reading direction.
  Never flip photos, illustrations or icons of real-world objects (unless they show motion).
- Align each paragraph by its own language, and give every item in one list the same alignment.
- Arabic beside Latin at the same pt size can read smaller: nudge the Arabic ≈1–2pt to balance them.

## 3. Numbers and prices (a gold app lives on them)
- Decide **one** digit system per app and keep to it: Arabic-Indic (٠١٢٣) or Latin (0123). Egyptian and Gulf finance apps commonly
  use Latin digits for prices even in Arabic UI, so the choice belongs to the business; expose it as one helper such as `num()`.
- Always use **tabular figures** for anything that updates or lines up in columns: `fontVariant: ['tabular-nums']`.
  Prices that tick must not jitter in width.
- Currency: `Intl.NumberFormat('ar-EG', { style: 'currency', currency: 'EGP' })` places the symbol and separators correctly.
  Per-gram prices: show the karat (عيار ٢١) next to the price, not inside the number.
- Gain/loss colour plus an arrow, never colour alone (accessibility). The ▲/▼ glyph doesn't mirror.
- Mixed runs such as "٢١ عيار — 3,250.00 ج.م": wrap the number in a Unicode isolate (`⁨…⁩`) so the bidi algorithm doesn't reorder signs and units.

## 4. Text styles with Arabic leading (iOS sizes, Arabic line heights)
| Style | Size | Line (Latin) | Line (Arabic) | Weight |
|---|---|---|---|---|
| Large Title | 34 | 41 | 52 | Bold |
| Title 1 | 28 | 34 | 42 | Bold (Arabic reads better bold at large sizes) |
| Title 2 | 22 | 28 | 34 | Bold |
| Title 3 | 20 | 25 | 31 | Semibold |
| Headline | 17 | 22 | 26 | Semibold |
| Body | 17 | 22 | 26 | Regular |
| Callout | 16 | 21 | 25 | Regular |
| Subheadline | 15 | 20 | 23 | Regular |
| Footnote | 13 | 18 | 20 | Regular |
| Caption 1 | 12 | 16 | 18 | Regular |
| Caption 2 | 11 → **12** | 13 | 18 | Regular |
(The Arabic line heights are our measured defaults for SF Arabic / IBM Plex Sans Arabic. Check them by eye: descenders such as ي and ج must not touch the next line.)

## 5. Checklist
- [ ] No `left`/`right` in layout styles; every chevron and arrow mirrors; edge swipe and drawer come from the right.
- [ ] Swipe actions, sliders, progress and segmented order are mirrored; the clock, play and logos are not.
- [ ] Gesture maths multiplied by `dir`.
- [ ] Arabic leading applied; no tracking on Arabic; nothing under 12pt.
- [ ] One digit system, tabular, with bidi isolates around mixed number/unit runs.
- [ ] Screenshots taken in Arabic on both platforms, compared with Apple's own Arabic Settings and Wallet.
