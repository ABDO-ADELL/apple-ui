# Reports, totals, dashboards and charts

How a screen full of numbers stays calm. Written for a gold-shop app, where a
day report showed 20–40 figures and one report section sent 42 totals. Live demo of the three patterns: `gallery/totals.html`.

## 1. Colour: 60 / 30 / 10 on every screen
| Share | What | Tokens | Where |
|---|---|---|---|
| **60%** | Ground | `bg`, `bgGrouped`, `surface`, `elevated` | the page, plain cards, list rows |
| **30%** | Brand ink | the palette's dark secondary (Black Card: ink `#1C1A17` light, hero `#241C15`→`#110F0D` dark) | the hero/summary card, the sales card, the docked total, the primary button (never chrome: tab bar and nav bar stay system, HIG Branding) |
| **10%** | Accent | `tint` / `tintText` (gold in the gold palettes) | the key figure on a hero card, active icons, one primary action, the selected segment's marker |

- Check a screenshot, not the code: squint. If the screen is all beige and gold, the 30% is missing; if every card is ink, the 60% is.
- The 30% goes on **one or two blocks**, never on rows, borders or every card. Text on it uses `onTint`-style light ink (≥ 4.5:1).
- Gain/loss green and red, warning and info are **meaning**, outside the split. They colour numbers, never surfaces.
- Re-run `node kit/tools/contrast.mjs` after touching any token.

## 2. The budget
- **One answer first.** Every report opens on the figure the user came for (closing balance, net profit, remainder, total weight).
- **At most four loose figures per region** below it. Past four, group them.
- Figures come from the server, never summed from the rows on screen (a page of 150 of 771 rows sums to a lie).
- **Absent is not zero:** a missing figure shows an em dash, never `0`. A zero that means "not applicable" is hidden.
- Signed numbers and numbers with units are isolated LTR (`writingDirection: 'ltr'`, `unicode-bidi: isolate` on web), tabular figures.
- Order of a report screen: **answer → grouped totals → rows → export**. Filters and period sit above the answer.

## 3. The three patterns (pick by the shape of the data)
| Pattern | Use when | Limits |
|---|---|---|
| **A. Segmented groups** | 7+ totals that fall into natural groups (Weight / Money / Payments; Gold / Diamond / Stone) | 2–4 groups, ≤ 6 lines each |
| **B. Swipe groups** | a dashboard or summary of 2–4 self-contained groups, each with its own headline figure | ≤ 4 lines per card, ≤ 5 cards |
| **C. Docked total** | a document being built or paid (invoice, checkout, return): one number answers "how much is left" | one figure docked, breakdown ≤ 8 lines |

### A. Segmented groups
- The kit `SegmentedControl` above one inset group; the group swaps with a crossfade (≈ 0.2s), not a slide.
- Remember the last segment per screen. Default to the group holding the answer's components.
- Each line: label (start) and value (end), tone colour only for in/out. No chevrons; lines don't navigate.
- Accessibility: segments are a `tablist`; the group announces its name.

### B. Swipe groups
- Horizontal `ScrollView` with `snapToInterval = cardWidth + gap`, `decelerationRate="fast"`, card ≈ 85% of the width so the next one
  peeks. No new dependency.
- **RTL:** the first card sits on the right and the swipe goes leftward; the page dots mirror too.
- Each card: group name (`label2`), its headline figure (title size), then ≤ 4 lines. Dots below, the active dot a 16pt pill in the 30% ink.
- Accessibility: `accessibilityRole="adjustable"` with increment/decrement moving one card; each card readable on its own.

### C. Docked total
- A bar in the 30% ink, pinned above the safe area (and above the tab bar), radius 22, 16pt side margins: the label («المتبقي»)
  and the figure in the 10% accent, with a **chevron-up** at the end.
- Tap the bar, or drag it up, to open the breakdown inside the same surface (spring `open`); the chevron turns 180°. Tap or drag down
  closes it. Under Reduce Motion it cross-fades.
- `accessibilityRole="button"`, `accessibilityState={{ expanded }}`, a 44pt minimum target. The scroll content gets bottom padding equal to
  the closed bar's height so nothing hides under it.
- Only one docked total per screen. It replaces the inline total list; don't show both.

## 4. Lists of figures that stay
- Inset grouped lists, not cards around rows. Value at the end, tabular, `label` colour; tone only for in/out.
- A row that needs a subtitle to be understood is two facts; split it or drop one.
- "Show all (N)" folds a long tail only when the figures are a tail under a table, never when they are the report itself.

## 5. Charts
**Only when a chart answers faster than a list:**
- a **trend over time** → line (one or two series) or columns (≤ 14 bars);
- a **share of a whole, 2–5 parts** → donut;
- **comparing ≤ 7 items** → horizontal bars, sorted, with direct labels.
Anything else is a list. One chart per screen region; never a chart and a table saying the same thing side by side.

**The modern look:**
- Donut, not a solid pie: stroke ≈ 18% of the diameter, rounded caps, a visible 2pt gap between parts (rounded caps add half the stroke at each end,
  so leave gap = stroke + 2pt), the answer in the middle.
- Bars with rounded ends (radius = half the bar width, capped at 6), no outlines, at most two soft gridlines or none; values labelled
  directly at the bar end instead of a y-axis.
- Lines 2–2.5pt, round joins, a fill fading from `tintSoft` to transparent, the last point marked.
- No legends when labels fit; when a legend is needed, it is the list under the chart (dot, name, value, share).
- Colours: the first series in the 30% ink or the 10% gold, the rest from `chart`. Gain/loss colours only for deltas.
- Draw in once on first show (Reanimated, ≈ 0.6s, the path's stroke-dashoffset or a scale from the baseline); no animation on refresh;
  Reduce Motion shows it drawn.
- Tap (or drag across) to inspect: a marker plus the value in a small label; haptic `selection` per step.
- Tabular numerals everywhere; Arabic digits follow the app's setting; the time axis keeps the app's direction (`rtl-arabic.md`).

**The single slice (100%):** never a filled circle with "100%". Draw the full ring in that part's colour and put the **part's name
and amount** in the centre (e.g. «مصنعية · ٤٦٬٨٠٠»). If the chart's only job was to show shares, replace it with a single stat.
**Empty data:** no chart at all; the empty state is the list's own (symbol + one line).

## 6. Review checklist (add to `review.md` runs)
- [ ] The screen opens on its answer; ≤ 4 loose figures per region; the rest in A, B or C.
- [ ] 60/30/10 visible in a screenshot, light and dark.
- [ ] Null shows an em dash; signed numbers isolated LTR; tabular figures.
- [ ] Each chart answers a question; ≤ 5 donut parts; the 100% case shows name + amount; nothing drawn for empty data.
- [ ] Docked total: safe-area aware, content padded, expanded state announced, Reduce Motion handled.
- [ ] RTL: swipe cards start on the right; dots and chevrons mirror.
