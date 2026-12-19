# Apple colour library

Machine-readable copy: `kit/theme/apple-colors.json`. Visual: `gallery/palettes.html#library` (click a swatch to copy).
System colours, semantic colours and grays are in `foundations.md` §1; this file covers everything else Apple ships.

**Confidence.** **H**: Apple-published (HIG), or apple.com's own CSS matching Apple's store swatch image. **M**: one Apple
source, or several third parties agree. **L**: sampled or recreated by a third party. **Never ship an L value as "Apple's colour"
without sampling it yourself.**

## 1. Where the product colours come from
apple.com paints each colour-picker dot from CSS: `--finish-*` custom properties (iPhone 16 Pro → 18 Pro, Watch, iPad Air,
AirPods Max) or `.colornav-swatch-*` rules (older pages). These were read from the live CSS and Wayback copies, then cross-checked against
the store swatch PNGs (`store.storeimages.cdn-apple.com/.../<name>_SW_COLOR`). Many match exactly, e.g. 14 Pro Gold `#F4E8CE`.

## 2. Golds, champagnes, rose golds
| Finish | Product | Hex | Conf |
|---|---|---|---|
| Gold | iPhone 6s / 7 / SE | `#F2DAC1` | M |
| Gold | iPhone 8 | `#F7E8DD` | M |
| Gold | iPhone XS | `#FADFC6` | M |
| Gold | iPhone 11 Pro | `#FAD7BD` | H |
| Gold | iPhone 12 Pro · MacBook Air M1 | `#FCEBD3` | H |
| Gold | iPhone 13 Pro | `#FAE7CF` | H |
| Gold | iPhone 14 Pro | `#F4E8CE` | H |
| Light Gold | iPhone Air (2025) | `#FAF2E3` | H |
| Gold titanium | Watch Series 10/11 | `#F4DEC8` | H |
| Radiant Gold titanium | Watch Series 12 (2026) | `#F2E1B6` | M |
| Light Gold aluminium | Watch Series 12 | `#E3D2BA` | M |
| Gold stainless | Watch Series 7–9 | `#D4BDA1` | M |
| Dark Bronze aluminium | Watch Series 12 | `#4B372A` | M |
| Rose Gold | iPhone 6s / 7 | `#FAD2CD` | M |
| Rose Gold aluminium | Watch Series 10/11 | `#F6D9CD` | H |
| Starlight | iPhone 13/14 | `#FAF6F2` | H |
| Starlight | MacBook Air M2–M4 | `#F0E4D3` | H |

Apple's golds are **pale and low-saturation**: 80–95% lightness, hue 34–43°. They never go saturated yellow. That is the
"Apple gold" feel to copy, and why `Apple Champagne` in `palettes.json` is built on them.

## 3. Titaniums and neutrals
| Finish | Product | Hex | Conf |
|---|---|---|---|
| Desert Titanium | iPhone 16 Pro | `#BFA48F` (shade `#A8907E`) | H |
| Natural Titanium | iPhone 16 Pro | `#C2BCB2` | H |
| White Titanium | iPhone 16 Pro | `#F2F1ED` | H |
| Black Titanium | iPhone 16 Pro | `#3C3C3D` | H |
| Blue Titanium | iPhone 15 Pro | `#202630` | H |
| Slate titanium | Watch Series 10/11 | `#47423D` | H |
| Black titanium | Watch Ultra 3 | `#0F0E0E` | M |
| Space Black | iPhone 14 Pro | `#403E3D` | H |
| Graphite | iPhone 13 Pro | `#54524F` | H |
| Midnight | iPhone 13/14 · MacBook Air | `#232A31` · `#2E3642` | H |
| Silver | iPhone 18 Pro (2026) | `#F7F7F7` | H |
| Space Gray | MacBook Air M1–M3 | `#7D7E80` | H |
The iPhone 15 Pro page painted Natural Titanium `#8F8A81`; Apple shows it today as `#BAB4A9`–`#C2BCB2`. Use the newer values.

## 4. Signature Pro colours and the 2026 lineup
Midnight Green `#4E5851` (M) · Pacific Blue `#284659` · Sierra Blue `#A7C1D9` · Alpine Green `#576856` · Deep Purple `#594F63` ·
Cosmic Orange `#F77E2D` · Deep Blue `#32374A` · Burgundy `#4D1821` (18 Pro) · Glacier `#E8F2FF` (18 Pro) · iPhone Air Sky Blue `#E3F1FA` ·
iPhone 17 Lavender `#E6D5F1`, Mist Blue `#A2B9DC`, Sage `#B4C294` · 17e Soft Pink `#FCE7E6` · iPhone Duo Night Sky `#394452` ·
MacBook Air Sky Blue `#C8D8E0` · Watch ceramic Pearl White `#F0EAE4`, Night Blue `#2A3040`. (H unless marked.)

## 5. Metal, as Apple photographs it
Measured luminance stops (shadow → specular) from Apple's own Watch case photos (M):
| Metal | Stops |
|---|---|
| Radiant Gold, polished | `#594A2E` · `#6E5F3F` · `#DFD0A6` · `#F9ECCC` · `#FEF8E8` · `#FEFBF4` |
| Rose Gold aluminium | `#A38175` · `#B29083` · `#D2AFA1` · `#F0D0C3` · `#FCE2D7` · `#FEEEE8` |
| Light Gold, bead-blast | `#8B7C6D` · `#928475` · `#A39789` · `#CAB8A5` · `#E5D3C0` · `#F2E0CE` |
| Natural titanium, polished | `#3A3632` · `#4E4742` · `#BCB6B0` · `#DCD5CD` · `#ECE4DC` · `#F2ECE4` |
- Polished gold has a **hard terminator**: dark olive-brown shadow jumps to pale cream, and highlights go almost white. Bead-blasted gold is a narrow,
  low-contrast range that reads champagne. Full CSS approximation (ours, not Apple's code):
  `linear-gradient(135deg, #FEFBF4 0%, #F9ECCC 22%, #DFD0A6 45%, #6E5F3F 62%, #594A2E 70%, #DFD0A6 88%, #F9ECCC 100%)`.
- Use the full polished gradient for **text-free** art (product renders, the logo, onboarding art; not the launch screen, which HIG keeps unbranded). For cards that carry text, use a satin version
  without the dark band (`palettes.json` → champagne `metal`).

## 6. How apple.com draws a colour swatch
A flat 28px fill inside a 36px hit circle. A 1px **lit-edge hairline** is a conic gradient masked to a ring, darkest (48% black) along
the top in light mode and lit white along the bottom in dark mode. The selected swatch gets a 2px `#0071E3` ring. Two-tone products split
50/50 with a hard `linear-gradient`. The CSS:
```css
.swatch { width: 28px; height: 28px; border-radius: 50%; background: var(--finish); position: relative; }
.swatch::after { content: ""; position: absolute; inset: 0; border-radius: inherit;
  background: conic-gradient(from 270deg, rgba(0,0,0,.08) 0deg, rgba(0,0,0,.48) 64.8deg, rgba(0,0,0,.48) 115.2deg,
    rgba(0,0,0,.08) 180deg, rgba(0,0,0,0) 208.8deg, rgba(0,0,0,0) 331.2deg, rgba(0,0,0,.08) 360deg);
  mask: radial-gradient(circle, transparent calc(50% - 1.5px), black calc(50% - .5px)); }
.swatch-link { padding: 2px; border: 2px solid transparent; border-radius: 50%; }
.swatch-link[aria-checked="true"] { border-color: #0071E3; }
```
For karat or finish pickers in a gold app, copy this exactly, with the gold finishes from §2 as the fills.

## 7. App and service palettes
| Colour | Hex | Conf | Notes |
|---|---|---|---|
| Activity Move / Exercise / Stand | `#FA114F` / `#A6FF00` / `#00FFF6` | H | always on black; never filter, fade, add a gradient or a shadow |
| Apple Music red | `#FA243C` | M | apple.com brand use |
| Apple Intelligence glow | `#0894FF` → `#C959DD` → `#FF2E54` → `#FF9004` | L | conic sweep in this order, tuned for dark backgrounds |
| apple.com | ink `#1D1D1F`, alt section `#F5F5F7`, button `#0071E3`, link `#0066CC` (dark `#2997FF`) | H | see `components-web.md` |
| macOS selection | `#0064E1` (Blue accent `#007AFF`) | M | other accents are from memory only (L) |
| Stocks | dark-only app; green = up in English, **red = up in Chinese** | H (behaviour) | hex likely system green/red dark |
| Apple Pay button | system `PKPaymentButton` only: Black, White, White-outline | H | never recreate it; min 100×30 |
Not published anywhere reliable: Apple Card category colours, Health category colours, Weather sky gradients, Apple TV/Arcade/App Store
brand gradients. Sample them from screenshots before using.

## 8. Rules for using Apple colours in your app
- **Use system colours for UI semantics** (`PlatformColor`). Use product-finish colours for **brand surfaces and art**, never as text.
- A finish that looks rich on aluminium can look flat on screen. Pair it with a darker, lower-chroma step for text (see `gold-themes.md` §2)
  and verify with `kit/tools/contrast.mjs`.
- Region matters: Chinese users read red as up. If the app ever serves those markets, make the gain/loss colours a setting.
