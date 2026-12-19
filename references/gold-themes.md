# Gold themes: premium gold, the Apple way

Six palette options live in `kit/theme/palettes.json`: Apple Default plus five golds, each a complete light and dark theme.
They render side by side on real gold-app screens in `gallery/palettes.html`, and the **Palette** menu in `mobile.html` re-skins every component.
Every option passes `node kit/tools/contrast.mjs` (144 checks). Run it again after any edit.

## 1. Why gold usually looks cheap, and the fix
- **Cheap gold** is high-chroma, near-pure yellow (CSS `gold` #FFD700 is OKLCH hue 95°, chroma 0.18), used flat, on cool grey or pure black.
- **Expensive gold** sits at **OKLCH hue 75–85°, chroma 0.08–0.125**, and its hue **turns warmer as it gets darker** (82° → 60°): the darks go
  bronze, never olive. It is the **10%** of the 60/30/10 split (`reports-totals.md` §1): one gold hero per view, key numbers, the primary action.
- Real luxury maisons keep gold out of their UI chrome. Cartier is red and ink, Rolex is green, and the Amex Gold page is blue, with gold only in the logo or the photographed product.
  Gold looks precious when it is **scarce and real**. In a gold app, the product photos *are* the gold, so the UI should stay quiet around them.
- Neutrals must be **warm** (a hint of chroma at hue 70–85°). Gold on cool blue-grey looks yellow. Deep **navy** is the one cool exception (the private-bank look).
- Never darken gold with black or opacity; mix it toward brown. Never use pure #000 with bright gold (it reads as a casino).

## 2. Rules for using gold in an Apple-style app
| Do | Don't |
|---|---|
| Gold **fill + dark ink** text for the primary button (9:1+) | white text on a mid gold (fails AA) |
| `tintText` (the darker AA step) for gold-coloured text on light grounds | the bright `tint` as small text on white |
| The metallic gradient for the hero card, card art, the brand mark, tier badges and display numerals ≥ 40pt | gradients on body text, icons < 24pt, every card border, charts, buttons repeated in a list |
| Gold on **one** primary action per screen (and the tinted glass of that action) | gold on several toolbar items at once (Apple: tint one item only) |
| Green/red for gain/loss with ▲▼ arrows; neutral grey for "unchanged" | gold or amber for "warning" or "unchanged" (it fights the brand meaning) |
| A lighter, lower-chroma gold in dark mode (`dark.tint`) | the same hex in both schemes (saturated gold vibrates on dark) |
| Warm near-black surfaces that step lighter with elevation | pure #000 under gold (except in Apple Default, which is system black) |
| Selected rows: a `tintSoft` fill plus a 2pt gold leading bar | a solid gold row background |

## 3. The options
| Option | Light: bg · surface · tint · tintText · onTint | Dark: bg · surface · tint · onTint | Feels like | Pick it when |
|---|---|---|---|---|
| **Apple Default** | #FFFFFF · #FFFFFF · #0088FF · #0066CC · #FFF | #000000 · #1C1C1E · #0091FF · #FFF | stock iOS | utility screens, or as the neutral base |
| **Aurum Deep** | #FBF9F4 · #FFFFFF · #B5812A · #86601F · #16120A | #0A0E1A navy · #131A2B · #D8B46A · #16120A | private bank, vault | trading, ERP for jewellers |
| **Apple Champagne** | #FCFAF6 · #FFFFFF · #A8865A · #7A6146 · #1E1A16 | #13110F · #1D1A17 · #E3CCA2 · #1E1A16 | iPhone Gold / Starlight | customer catalogue, showcase, light-first |
| **Desert Titanium** | #F7F6F4 · #FFFFFF · #8E6E54 · #7A5C44 · #FFF | #111111 · #1B1A19 · #CDB197 · #1A1512 | iPhone 16 Pro Desert | analytics, inventory, reports |
| **Black Card** | #F6F5F2 · #FFFFFF · #1C1A17 (ink) · #86601F · #E8CE99 | #0B0A09 · #161412 · #DCB875 · #17130B | black metal card | VIP tier, owners' dashboards, dark-first |
| **Rose Gold** | #FDF9F7 · #FFFFFF · #B9786A · #865448 · #241B1A | #120E0E · #1C1717 · #DEA68D · #241B1A | iPhone Rose Gold | bridal and fashion jewellery, softer brands |

The full token sets (surfaces, label levels, fills, separators, gain/loss, status and a 5-colour chart palette) are in `palettes.json`.
Black Card's light mode is deliberate: an **ink** primary button with gold text, the "black card on white marble" look.
**Rule: the ink is solid `#000000`, never a near-black, never a black gradient.** Text is black too:
step a line back with weight (400 vs 700) and size, not with a grey `label2`. Greys stay only for placeholders, disabled
controls and hairlines. Gold (`#E8CE99`) on `#000` for hero figures.

## 4. Metallic gradients (from `metal` + `metalStops`)
- At least 3 stops, ideally 5–7, **unevenly spaced**: dark bronze → bright highlight off-centre → back down → a weaker second highlight.
  Interpolate `in oklch` on the web so the mids don't go grey.
- **Polished gold** (Aurum, Black Card): `#8A5A1E 0% · #C8963E 18% · #F6E3A1 38% · #D4A548 52% · #A87828 72% · #E9C979 90% · #B98A35 100%` at 105°.
- **Coin/medallion** (round avatars, karat badges):
  `conic-gradient(from 210deg, #A87828, #F6E3A1 12%, #C8963E 25%, #7E5219 40%, #D9B060 55%, #FBEFC4 65%, #B98A35 80%, #A87828)`
  with a specular dot `radial-gradient(circle at 35% 30%, rgba(255,250,230,.55), transparent 45%)` on top.
- **Edge glow** (dark hero cards): surface `#2A1F15 → #110F0D`, plus a 1px top border `linear-gradient(90deg, transparent, #DCB875, transparent)`.
- **Brushed/satin** (private bank): the polished gradient at ~70% chroma, plus a `repeating-linear-gradient(90deg, rgba(255,255,255,.04) 0 1px, transparent 1px 3px)` overlay.
- RN: `expo-linear-gradient` with `colors={c.metal}` and `locations={c.metalStops}`. For a conic gradient use `react-native-svg` or a pre-rendered image.
- Animate a **sheen sweep** at most once, on reveal (translateX a narrow highlight band across the card over ≈1.2s). Never loop it,
  and skip it under Reduce Motion.

## 5. Gold-app screen recipes
- **Price home:** grouped background; a hero card with the metallic gradient or the edge glow, showing the live 21K/24K price in Rounded
  semibold 40–48pt with tabular figures and a ▲/▼ change in gain/loss; a segmented control for 18K / 21K / 24K; an inset grouped list for holdings.
- **Inventory list:** plain rows on `surface`, a thumbnail (expo-image, r10), the title, weight · karat in `label2`, and the price right-aligned and tabular.
  Swipe actions: sell (tint fill with onTint text), more (fill2), delete (danger).
- **Item detail:** a large photo first (the product is the gold), the price in `tintText`, specs in an inset group, one primary button
  (gold fill + dark ink) pinned above the home indicator, and a sheet for "Sell / Reserve".
- **Charts:** a thin line in `tint`, a fill fading from `tintSoft` to transparent, gain/loss only for deltas, and the `chart` palette for categories.
  Full chart rules, including the single-slice (100%) case: `reports-totals.md` §5.
- **Reports and totals:** answer first, then grouped totals (segmented groups, swipe cards, docked remainder): `reports-totals.md`.

## 6. Choosing
Shortlist two in `gallery/palettes.html` and view both in light and dark. Then open `mobile.html` with each palette and check the
controls you use most. Decide by the **dark** mode if the shop staff work in low light, and by the **light** mode for customer-facing screens.
To mix options, keep one option's surfaces and labels and take only the `tint` family from another, then re-run the contrast script.
