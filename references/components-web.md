# apple.com patterns: measured from the live CSS (2026-11-24)

Gallery: `gallery/web.html`. Tokens are in `foundations.md` §7; motion is in `motion.md` §7. All values come from apple.com's own
stylesheets (global header, local nav, footer, homepage, product, store, compare and support CSS) unless marked ≈.
Use invented product names and your own imagery: copy the system, not the brand.

## Navigation
### Global nav — `#w-globalnav`
- 44px tall (48 at ≤833), `position:absolute`, background `rgba(250,250,252,.8)` + `backdrop-filter: saturate(180%) blur(20px)`
  (fallback .92; dark `rgba(22,22,23,.8)`). Content max 1024 (classic 980), padding `0 max(22px, safe-area)`.
- Links: 12px/1, −.01em, colour `rgba(0,0,0,.8)` → #000 on hover, 44px tall, padding 0 8px. The logo leads; search and bag trail.
- **Flyout:** opens after 120ms of hover. One panel grows from 44px to its content height over `clamp(240, h/2, 480)` ms with
  `cubic-bezier(.4,0,.6,1)`, and switching menus morphs the height over 120ms. While it is open the bar turns solid #fafafc (blur removed).
  Elevated items are 24px semibold; normal items 12px semibold; group headers 12px #6e6e73. Items fade in from −4px over .32s, at
  `delay = groupDelay + i×20ms + 80ms` (groups +80ms elevated, +40ms normal). Closing is quicker, with no delay (≤.24s). Close delay .12s.
- **Curtain:** the page below gets `rgba(232,232,237,.4)` + `blur(20px)`, opacity .32s at 80ms delay. Clicking it closes the menu.

### Mobile menu and hamburger — `#w-mobilemenu`
- ≤833px: a 48px bar. The icon is two 1.2px lines (18×18). It morphs over 0.24s: the lines collapse to the middle with ease-in (.42,0,1,1), then rotate
  into an X with ease-out (0,0,.58,1), and close reverses it. The menu grows to full height (rate = viewport/2 clamped 240–480ms, house
  curve, 80ms delay). Items are 28px semibold and drop 8px over .24s, starting at .2s + i×20ms.

### Local nav (sticky) — `#w-localnav`
- 52px (48 ≤833), sticky, title 21px semibold +.011em, links 12px at opacity .8, and the current link has a 1px underline.
- Transparent until it sticks; then the blur background and an `rgba(0,0,0,.16)` keyline appear over .24s `cubic-bezier(.28,.11,.32,1)`.
- **Buy pill:** 12px, padding 4px 11px, min-width 45, radius 980, #0071e3, 24px after the menu.

### Floating local nav (2026 pages) — `#w-floatingnav`
- A blurred panel, not a full bar: max-width 1024, 10px from the top, padding 10, min-height 52, `rgba(255,255,255,.8)` + blur(20px)
  + `box-shadow:0 0 0 1px #e6e6e8`. It expands into a product picker; the radius follows the progress `32 − 14×(1−p)` (18 → 32), over .4s ease-out.
  CTA pills are padding 6/10; *Explore* is outlined with `0 0 0 1px #6e6e73`.

### Chapter nav and breadcrumbs — `#w-chapternav`
- A centred row of product icons with 12px labels and an orange "New". Breadcrumbs: 12px with 9px chevrons, at the top of the footer.

## Buttons and links — `#w-button-variants` `#w-button-sizes` `#w-links` `#w-icon-buttons`
| Variant | Padding (v/h) | Min width | Type | Radius |
|---|---|---|---|---|
| reduced | 4 / 11 | 45 | 12px/1.333 −.01em | 980 |
| default | 9 / 16 | 60 | 14px/1.286 −.016em | 980 |
| elevated | 12 / 22 | 70 | 17px/1.176 −.022em | 980 |
| super | 18 / 31 | 90 | 17px | 980 |
| block | full width | — | — | 8 (elevated 10, super 12, reduced 5) |
- The padding is 1px less than listed, to make room for a 1px border. Primary #0071e3 → hover **#0076df** → active #006edb.
  **Secondary:** transparent with a 1px #0066cc border and #0066cc text, which fills blue with white text on hover. **Neutral** #1d1d1f.
  **Blur:** a translucent fill + blur(20) for use over media. **Disabled:** opacity .42.
- **No transition on hover.** Colours swap instantly.
- Spacing between buttons: 14 (elevated 18, super 22, reduced 10). Tiles pair a filled *Learn more* with an outlined *Buy*, 17px apart.
- **"Learn more ›":** link colour #0066cc, and the chevron glyph comes `.24em` after the words. On hover only the words underline.
- **Paddles:** 36px (56 large) circles, `rgba(210,210,215,.64)`, hover `.6976`, active `.6544`, arrow `rgba(0,0,0,.56)`,
  `transition: background 100ms linear`, inset 18px from the edges, 9px between a pair.
- **Close:** a 36px #e8e8ed circle in a 44px target, icon `rgba(0,0,0,.56)`, sticky at a 16px offset.

## Heroes and tiles — `#w-hero` `#w-tiles` `#w-ribbon`
- **Hero order:** eyebrow (product name, 28px) → claim (80/64/40) → one intro line (21px #6e6e73) → two CTAs → the product image. Centred.
  A dark hero may use a gradient-filled headline.
- **Homepage tiles:** full-bleed, **no radius**, #f5f5f7 or black, stacked with **12px** gaps. Padding 48/56 (39/43 at ≤734).
  Headline 56→48→32, subhead 28→24→19, CTA row 17px below (gap 17, 14 small), with the image anchored to the bottom. The 2-up promo row becomes one column at 734.
- **Ribbon:** 83.33% wide (87.5 small), r10, 14px text. It drops in on first load over .8s with `cubic-bezier(.42,0,.58,1)`.

## Cards — `#w-store-cards` `#w-feature-cards` `#w-bento` `#w-stats`
- **Store card:** white, r28, padding 28, shadow `2px 4px 12px rgba(0,0,0,.08)`. On hover: `2px 4px 16px rgba(0,0,0,.16)` + `scale3d(1.01,1.01,1.01)`,
  both over .3s `cubic-bezier(0,0,.5,1)`. Shelf gap 20. This is the **only** hover motion on the site.
- **Feature card:** r28 in a horizontal snap row, a 17px semibold label, a 28px headline, an image, and a "+" (36px) that opens a modal.
- **Support bento:** r18, shadow `8px 8px 16px rgba(0,0,0,.08)`, hover scale 1.02 (.3s).
- **Stats:** 48px semibold value with a 17px secondary label. **Never count numbers up**; fade the block in once.

## Galleries — `#w-card-scroller` `#w-timed-gallery` `#w-tab-gallery` `#w-colornav`
- **Card scroller:** native horizontal scroll with `scroll-snap-type:x mandatory`, cards snapping to the start edge. Paddles advance one card and disable at either end.
  It must still work with touch, trackpad and keys.
- **Timed dots:** 8px dots on a 16px pitch, `rgba(0,0,0,.42)` (hover .54, current .8). On autoplay the current dot grows into a
  **32px pill** (250ms ease-in) and a fill runs across it linearly for **3000ms**. They sit on a 56px blurred scrim pill, with a 36–56px play/pause
  button beside it. Pause freezes the fill. Reduce Motion means no autoplay.
- **Tab gallery:** pill tabs, media crossfade 400ms ease-in-out, caption fade 300ms `cubic-bezier(.33,1,.68,1)`. Nothing slides.
- **Colour swatches:** 28px swatches inside 36px rings, `2px solid #0071e3` on the current one, its name shown underneath, and a lit hairline edge on each swatch.

## Scroll-driven — `#w-stagger` `#w-words` `#w-sticky` `#w-scrub`
- **Triggered** effects play once on a timer when the section comes into view:
  - **StaggeredFadeIn:** y 30→0 over 0.7s, opacity over 0.9s, items 0.15s apart, easeInOutQuad.
  - **WordAnim:** starts when the text top reaches 85% of the viewport; each word slides up over 0.5s easeOutQuad.
- **Scrubbed** effects map scroll position to progress, so they reverse when you scroll back:
  - **Sticky sequence:** `position:sticky; top: var(--localnav-height)` inside a tall container; progress picks the step and the media crossfades.
  - **VideoScrub:** `video.currentTime = duration × progress`, with one MP4 per breakpoint (no canvas frame sequences).
- Typical ranges: start at `top − 100vh`, end at `bottom`. Add `will-change` only inside a ±100vh window.
- Reduce Motion: show the end state, with no stagger, no autoplay and no scrubbed transforms (keep crossfades).

## Forms and selection — `#w-choice-cards` `#w-fields` `#w-select` `#w-search`
- **Choice card:** r12, 1px #86868b border, padding 15, min-height 83, hover border #8f8f94. **Selected:** 2px #0071e3 with padding 14, so the size stays the same.
  Disabled .42. Make it a real radio group (arrow keys).
- **Text field:** 56px tall, r12, a floating label that shrinks to 70% at the top on focus or when filled, a blue focus border with a soft ring, and on error a red tint plus a one-line message with an icon.
- **Compare select:** the native `<select>` restyled: 19px semibold Display, padding 17/14, a 1px #e8e8ed border (hover #1d1d1f, 200ms ease), r5, and a 20px blue chevron.
- **Checkbox:** 22px, r6. The tick pops on a small overshoot. **Pill toggle:** a near-black thumb slides between options on a snappy spring.
- **Search flyout:** a 24px semibold field; *Quick Links* (14px semibold) drop in 20ms apart, and their hover background is #f5f5f7 with r5.

## Overlays — `#w-modal`
- **Page overlay:** scrim `rgba(0,0,0,.48)`, card 816px, r18, padding 76 (full-bleed 96), margin-top 40 (20 ≤480).
- **Full-screen:** the background colour covers the page. Both crossfade over **.4s ease**; they never slide or scale.
- The close button is sticky. Escape and a click on the scrim close it. Focus moves to the close button and returns to the trigger. Lock the page scroll while it is open.

## Content — `#w-accordion` `#w-compare` `#w-tabs` `#w-footer`
- **Accordion:** `1px #d2d2d7` rules, a full-row button with a 24px semibold title, height 400ms ease-in-out, plus → × (45°, .32s ease-out),
  icon #86868b → #6e6e73. Use `aria-expanded`.
- **Compare:** columns headed by selects, rows of a bold 21px value plus a 14px label, `1px #d2d2d7` rules. Three columns become two at 833.
- **Text tabs:** underlined tabs, and the pane crossfades in.
- **Footer:** #f5f5f7, **12px/1.333 −.01em**, text `rgba(0,0,0,.56)`, links `.72`, rules `rgba(0,0,0,.16)`. Order: footnotes
  (padding 17/11) → breadcrumbs → a five-column directory (titles `.88`) → the legal row. At ≤833 the directory columns become accordions (.3s ease).

## iOS controls on the web — `#w-ios-controls` `#w-ios-list`
- For web apps that should feel native on an iPhone, use the same components and springs as the mobile gallery. The engine is shared:
  `gallery/sync-engine.py` copies it from `mobile.html`. Keep apple.com pills for marketing pages and iOS controls for app UIs; don't mix them on one screen.
- App-style blur panels appear by animating blur radius and scale together, not opacity alone. Never stack a light translucent
  surface on another; a bigger surface gets more blur and a deeper shadow. (apple.com modals keep their .4s fade above.)
